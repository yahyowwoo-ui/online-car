(()=>{var Sg=0,Wd=1,wg=2;var Ec=1,Tg=2,Si=3,ri=0,ln=1,dn=2,is=0,_r=1,Xd=2,qd=3,Yd=4,Eg=5,As=100,Ag=101,Rg=102,Cg=103,Ig=104,Pg=200,Lg=201,Dg=202,Ng=203,Lh=204,Dh=205,Ug=206,Og=207,Fg=208,Bg=209,kg=210,zg=211,Hg=212,Vg=213,Gg=214,Nh=0,Uh=1,Oh=2,br=3,Fh=4,Bh=5,kh=6,zh=7,qu=0,Wg=1,Xg=2,si=0,qg=1,Yg=2,$g=3,Zg=4,Kg=5,Jg=6,jg=7,$d="attached",Qg="detached",fm=300,Sr=301,wr=302,Hh=303,Vh=304,Ac=306,Cs=1e3,Ti=1001,Ao=1002,qe=1003,Yu=1004;var gr=1005;var cn=1006,So=1007;var ii=1008;var Ri=1009,dm=1010,pm=1011,Ro=1012,$u=1013,Is=1014,$n=1015,Fo=1016,Zu=1017,Ku=1018,Tr=1020,mm=35902,gm=1021,xm=1022,Nn=1023,_m=1024,ym=1025,yr=1026,Er=1027,Ju=1028,ju=1029,vm=1030,Qu=1031;var tf=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,Gh=35840,Wh=35841,Xh=35842,qh=35843,Yh=36196,$h=37492,Zh=37496,Kh=37808,Jh=37809,jh=37810,Qh=37811,tu=37812,eu=37813,nu=37814,iu=37815,su=37816,ru=37817,ou=37818,au=37819,cu=37820,lu=37821,Za=36492,hu=36494,uu=36495,Mm=36283,fu=36284,du=36285,pu=36286;var Ar=2300,Rr=2301,Kl=2302,Zd=2400,Kd=2401,Jd=2402,tx=2500;var bm=0,Rc=1,Bo=2,ex=3200,nx=3201;var ef=0,ix=1,ts="",Te="srgb",hn="srgb-linear",Cc="linear",he="srgb";var Js=7680;var Sm=7682;var wm=514;var jd=519,sx=512,rx=513,ox=514,Tm=515,ax=516,cx=517,lx=518,hx=519,mu=35044,Ds=35048;var Qd="300 es",Ei=2e3,Ka=2001,ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tp=1234567,wo=Math.PI/180,Cr=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function nf(i,t){return(i%t+t)%t}function ux(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fx(i,t,e){return i!==t?(e-i)/(t-i):0}function To(i,t,e){return(1-e)*i+e*t}function dx(i,t,e,n){return To(i,t,1-Math.exp(-e*n))}function px(i,t=1){return t-Math.abs(nf(i,t*2)-t)}function mx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _x(i,t){return i+Math.random()*(t-i)}function yx(i){return i*(.5-Math.random())}function vx(i){i!==void 0&&(tp=i);let t=tp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mx(i){return i*wo}function bx(i){return i*Cr}function Sx(i){return(i&i-1)===0&&i!==0}function wx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ex(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qe={DEG2RAD:wo,RAD2DEG:Cr,generateUUID:Zn,clamp:Xe,euclideanModulo:nf,mapLinear:ux,inverseLerp:fx,lerp:To,damp:dx,pingpong:px,smoothstep:mx,smootherstep:gx,randInt:xx,randFloat:_x,randFloatSpread:yx,seededRandom:vx,degToRad:Mx,radToDeg:bx,isPowerOfTwo:Sx,ceilPowerOfTwo:wx,floorPowerOfTwo:Tx,setQuaternionFromProperEuler:Ex,normalize:le,denormalize:Yn},It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],I=s[2],E=s[5],T=s[8];return r[0]=o*x+a*y+c*I,r[3]=o*g+a*_+c*E,r[6]=o*p+a*v+c*T,r[1]=l*x+h*y+u*I,r[4]=l*g+h*_+u*E,r[7]=l*p+h*v+u*T,r[2]=f*x+d*y+m*I,r[5]=f*g+d*_+m*E,r[8]=f*p+d*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new Vt;function Em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ax(){let i=Co("canvas");return i.style.display="block",i}var ep={};function Mo(i){i in ep||(ep[i]=!0,console.warn(i))}function Rx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cx(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ix(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?Cc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var np=[.64,.33,.3,.6,.15,.06],ip=[.2126,.7152,.0722],sp=[.3127,.329],rp=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[hn]:{primaries:np,whitePoint:sp,transfer:Cc,toXYZ:rp,fromXYZ:op,luminanceCoefficients:ip,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:np,whitePoint:sp,transfer:he,toXYZ:rp,fromXYZ:op,luminanceCoefficients:ip,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});var js,gu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{js===void 0&&(js=Co("canvas")),js.width=t.width,js.height=t.height;let n=js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Px=0,Ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lx=0,Be=class i extends ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=cn,o=ii,a=Nn,c=Ri,l=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Zn(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=fm;Be.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,I=(p+1)/2,E=(h+f)/4,T=(u+x)/4,R=(m+g)/4;return _>v&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=T/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xu=class extends ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends xu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ja=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _u=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let I=Math.sqrt(_),E=Math.atan2(I,p*y);g=Math.sin(g*E)/I,a=Math.sin(a*E)/I}let v=a*y;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ap.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ap.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new C,ap=new Ie,Un=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),ma.subVectors(this.max,lo),Qs.subVectors(t.a,lo),tr.subVectors(t.b,lo),er.subVectors(t.c,lo),$i.subVectors(tr,Qs),Zi.subVectors(er,tr),vs.subVectors(Qs,er);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-vs.z,vs.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,vs.z,0,-vs.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-vs.y,vs.x,0];return!th(e,Qs,tr,er,ma)||(e=[1,0,0,0,1,0,0,0,1],!th(e,Qs,tr,er,ma))?!1:(ga.crossVectors($i,Zi),e=[ga.x,ga.y,ga.z],th(e,Qs,tr,er,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},xi=[new C,new C,new C,new C,new C,new C,new C,new C],Wn=new C,pa=new Un,Qs=new C,tr=new C,er=new C,$i=new C,Zi=new C,vs=new C,lo=new C,ma=new C,ga=new C,Ms=new C;function th(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=t.dot(Ms),l=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Dx=new Un,ho=new C,eh=new C,Sn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(eh)),this.expandByPoint(ho.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new C,nh=new C,xa=new C,Ki=new C,ih=new C,_a=new C,sh=new C,Ir=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nh.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xa),a=Ki.dot(this.direction),c=-Ki.dot(xa),l=Ki.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(xa,f),d}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){ih.subVectors(e,t),_a.subVectors(n,t),sh.crossVectors(ih,_a);let o=this.direction.dot(sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let c=a*this.direction.dot(_a.crossVectors(Ki,_a));if(c<0)return null;let l=a*this.direction.dot(ih.cross(Ki));if(l<0||c+l>o)return null;let h=-a*Ki.dot(sh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nx,t,Ux)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ji.crossVectors(n,Mn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ji.crossVectors(n,Mn)),Ji.normalize(),ya.crossVectors(Mn,Ji),s[0]=Ji.x,s[4]=ya.x,s[8]=Mn.x,s[1]=Ji.y,s[5]=ya.y,s[9]=Mn.y,s[2]=Ji.z,s[6]=ya.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],I=n[15],E=s[0],T=s[4],R=s[8],b=s[12],M=s[1],L=s[5],D=s[9],N=s[13],V=s[2],$=s[6],X=s[10],tt=s[14],q=s[3],ot=s[7],pt=s[11],st=s[15];return r[0]=o*E+a*M+c*V+l*q,r[4]=o*T+a*L+c*$+l*ot,r[8]=o*R+a*D+c*X+l*pt,r[12]=o*b+a*N+c*tt+l*st,r[1]=h*E+u*M+f*V+d*q,r[5]=h*T+u*L+f*$+d*ot,r[9]=h*R+u*D+f*X+d*pt,r[13]=h*b+u*N+f*tt+d*st,r[2]=m*E+x*M+g*V+p*q,r[6]=m*T+x*L+g*$+p*ot,r[10]=m*R+x*D+g*X+p*pt,r[14]=m*b+x*N+g*tt+p*st,r[3]=y*E+_*M+v*V+I*q,r[7]=y*T+_*L+v*$+I*ot,r[11]=y*R+_*D+v*X+I*pt,r[15]=y*b+_*N+v*tt+I*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,I=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,E=e*y+n*_+s*v+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,t[4]=_*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=v*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=I*T,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,_=c*h,v=c*u,I=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+v)*I,s[2]=(m-_)*I,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+_)*T,s[9]=(g-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let l=1/r,h=1/o,u=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ei){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===Ei)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ka)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,m,x;if(a===Ei)m=(o+r)*u,x=-2*u;else if(a===Ka)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new C,Xn=new At,Nx=new C(0,0,0),Ux=new C(1,1,1),Ji=new C,ya=new C,Mn=new C,cp=new At,lp=new Ie,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lp.setFromEuler(this),this.setFromQuaternion(lp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ox=0,hp=new C,ir=new Ie,yi=new At,va=new C,uo=new C,Fx=new C,Bx=new Ie,up=new C(1,0,0),fp=new C(0,1,0),dp=new C(0,0,1),pp={type:"added"},kx={type:"removed"},sr={type:"childadded",child:null},rh={type:"childremoved",child:null},Se=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new je,n=new Ie,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new Vt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(up,t)}rotateY(t){return this.rotateOnAxis(fp,t)}rotateZ(t){return this.rotateOnAxis(dp,t)}translateOnAxis(t,e){return hp.copy(t).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(up,t)}translateY(t){return this.translateOnAxis(fp,t)}translateZ(t){return this.translateOnAxis(dp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(uo,va,this.up):yi.lookAt(va,uo,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(yi),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pp),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kx),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pp),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,Fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Bx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new C(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new C,vi=new C,oh=new C,Mi=new C,rr=new C,or=new C,mp=new C,ah=new C,ch=new C,lh=new C,hh=new ie,uh=new ie,fh=new ie,es=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),vi.subVectors(n,e),oh.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(vi),c=qn.dot(oh),l=vi.dot(vi),h=vi.dot(oh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,n),fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),vi.subVectors(t,e),qn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),qn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),ah.subVectors(t,n);let c=rr.dot(ah),l=or.dot(ah);if(c<=0&&l<=0)return e.copy(n);ch.subVectors(t,s);let h=rr.dot(ch),u=or.dot(ch);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(rr,o);lh.subVectors(t,r);let d=rr.dot(lh),m=or.dot(lh);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(or,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return mp.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(mp,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=nf(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=Am[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Kt.fromWorkingColorSpace(an.copy(this),t),Math.round(Xe(an.r*255,0,255))*65536+Math.round(Xe(an.g*255,0,255))*256+Math.round(Xe(an.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Te){Kt.fromWorkingColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(Ma);let n=To(ji.h,Ma.h,e),s=To(ji.s,Ma.s,e),r=To(ji.l,Ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new yt;yt.NAMES=Am;var zx=0,pn=class extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Zn(),this.name="",this.blending=_r,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lh&&(n.blendSrc=this.blendSrc),this.blendDst!==Dh&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},we=class extends pn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new C,ba=new It,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}};var tc=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ec=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hx=0,Dn=new At,ph=new Se,ar=new C,bn=new Un,fo=new Un,We=new C,Ae=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?ec:tc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(bn.min,fo.min),bn.expandByPoint(We),We.addVectors(bn.max,fo.max),bn.expandByPoint(We)):(bn.expandByPoint(fo.min),bn.expandByPoint(fo.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(t,l),We.add(ar)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new C,c[R]=new C;let l=new C,h=new C,u=new C,f=new It,d=new It,m=new It,x=new C,g=new C;function p(R,b,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[R].add(x),a[b].add(x),a[M].add(x),c[R].add(g),c[b].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){let M=y[R],L=M.start,D=M.count;for(let N=L,V=L+D;N<V;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new C,v=new C,I=new C,E=new C;function T(R){I.fromBufferAttribute(s,R),E.copy(I);let b=a[R];_.copy(b),_.sub(I.multiplyScalar(I.dot(b))).normalize(),v.crossVectors(E,b);let L=v.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,b=y.length;R<b;++R){let M=y[R],L=M.start,D=M.count;for(let N=L,V=L+D;N<V;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gp=new At,bs=new Ir,Sa=new Sn,xp=new C,wa=new C,Ta=new C,Ea=new C,mh=new C,Aa=new C,_p=new C,Ra=new C,Qt=class extends Se{constructor(t=new Ae,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(mh.fromBufferAttribute(u,t),o?Aa.addScaledVector(mh,h):Aa.addScaledVector(mh.sub(e),h))}e.add(Aa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Sa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Sa,xp)===null||bs.origin.distanceToSquared(xp)>(t.far-t.near)**2))&&(gp.copy(r).invert(),bs.copy(t.ray).applyMatrix4(gp),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,I=_;v<I;v+=3){let E=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);s=Ca(this,p,t,n,l,h,u,E,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Ca(this,o,t,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,I=_;v<I;v+=3){let E=v,T=v+1,R=v+2;s=Ca(this,p,t,n,l,h,u,E,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=Ca(this,o,t,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vx(i,t,e,n,s,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ri,a),c===null)return null;Ra.copy(a),Ra.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ra);return l<e.near||l>e.far?null:{distance:l,point:Ra.clone(),object:i}}function Ca(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wa),i.getVertexPosition(c,Ta),i.getVertexPosition(l,Ea);let h=Vx(i,t,e,n,wa,Ta,Ea,_p);if(h){let u=new C;es.getBarycoord(_p,wa,Ta,Ea,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,c,l,u,new It)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,c,l,u,new It)),o&&(h.normal=es.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new C,materialIndex:0};es.getNormal(wa,Ta,Ea,f.normal),h.face=f,h.barycoord=u}return h}var wn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function m(x,g,p,y,_,v,I,E,T,R,b){let M=v/T,L=I/R,D=v/2,N=I/2,V=E/2,$=T+1,X=R+1,tt=0,q=0,ot=new C;for(let pt=0;pt<X;pt++){let st=pt*L-N;for(let Gt=0;Gt<$;Gt++){let ne=Gt*M-D;ot[x]=ne*y,ot[g]=st*_,ot[p]=V,l.push(ot.x,ot.y,ot.z),ot[x]=0,ot[g]=0,ot[p]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Gt/T),u.push(1-pt/R),tt+=1}}for(let pt=0;pt<R;pt++)for(let st=0;st<T;st++){let Gt=f+st+$*pt,ne=f+st+$*(pt+1),Z=f+(st+1)+$*(pt+1),nt=f+(st+1)+$*pt;c.push(Gt,ne,nt),c.push(ne,Z,nt),q+=6}a.addGroup(d,q,b),d+=q,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Pr(i[e]);for(let s in n)t[s]=n[s]}return t}function Gx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Wx={clone:Pr,merge:fn},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends pn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=Gx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Lr=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new C,yp=new It,vp=new It,Fe=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,yp,vp),e.subVectors(vp,yp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cr=-90,lr=1,yu=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(cr,lr,t,e);s.layers=this.layers,this.add(s);let r=new Fe(cr,lr,t,e);r.layers=this.layers,this.add(r);let o=new Fe(cr,lr,t,e);o.layers=this.layers,this.add(o);let a=new Fe(cr,lr,t,e);a.layers=this.layers,this.add(a);let c=new Fe(cr,lr,t,e);c.layers=this.layers,this.add(c);let l=new Fe(cr,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nc=class extends Be{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Sr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vu=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:is});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=cn),new yu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gh=new C,Yx=new C,$x=new Vt,wi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gh.subVectors(n,e).cross(Yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$x.getNormalMatrix(t),s=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Sn,Ia=new C,Io=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,g-d,v-p).normalize(),n[1].setComponents(c+r,f+l,g+d,v+p).normalize(),n[2].setComponents(c+o,f+h,g+m,v+y).normalize(),n[3].setComponents(c-o,f-h,g-m,v-y).normalize(),n[4].setComponents(c-a,f-u,g-x,v-_).normalize(),e===Ei)n[5].setComponents(c+a,f+u,g+x,v+_).normalize();else if(e===Ka)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zx(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Tn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<l;_++){let v=_*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,v=y+l*(p+1),I=y+1+l*(p+1),E=y+1+l*p;d.push(_,v,E),d.push(v,I,E)}this.setIndex(d),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n_=`#ifdef USE_AOMAP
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
#endif`,i_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s_=`#ifdef USE_BATCHING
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
#endif`,r_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l_=`#ifdef USE_IRIDESCENCE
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
#endif`,h_=`#ifdef USE_BUMPMAP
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y_=`#define PI 3.141592653589793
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
} // validated`,v_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M_=`vec3 transformedNormal = objectNormal;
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
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",A_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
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
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H_=`uniform bool receiveShadow;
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
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,G_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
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
#endif`,$_=`struct PhysicalMaterial {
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
}`,Z_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,Uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,cv=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,xv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Kx,alphahash_pars_fragment:Jx,alphamap_fragment:jx,alphamap_pars_fragment:Qx,alphatest_fragment:t_,alphatest_pars_fragment:e_,aomap_fragment:n_,aomap_pars_fragment:i_,batching_pars_vertex:s_,batching_vertex:r_,begin_vertex:o_,beginnormal_vertex:a_,bsdfs:c_,iridescence_fragment:l_,bumpmap_pars_fragment:h_,clipping_planes_fragment:u_,clipping_planes_pars_fragment:f_,clipping_planes_pars_vertex:d_,clipping_planes_vertex:p_,color_fragment:m_,color_pars_fragment:g_,color_pars_vertex:x_,color_vertex:__,common:y_,cube_uv_reflection_fragment:v_,defaultnormal_vertex:M_,displacementmap_pars_vertex:b_,displacementmap_vertex:S_,emissivemap_fragment:w_,emissivemap_pars_fragment:T_,colorspace_fragment:E_,colorspace_pars_fragment:A_,envmap_fragment:R_,envmap_common_pars_fragment:C_,envmap_pars_fragment:I_,envmap_pars_vertex:P_,envmap_physical_pars_fragment:V_,envmap_vertex:L_,fog_vertex:D_,fog_pars_vertex:N_,fog_fragment:U_,fog_pars_fragment:O_,gradientmap_pars_fragment:F_,lightmap_pars_fragment:B_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:z_,lights_pars_begin:H_,lights_toon_fragment:G_,lights_toon_pars_fragment:W_,lights_phong_fragment:X_,lights_phong_pars_fragment:q_,lights_physical_fragment:Y_,lights_physical_pars_fragment:$_,lights_fragment_begin:Z_,lights_fragment_maps:K_,lights_fragment_end:J_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:Q_,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ey,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:ry,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ay,morphinstance_vertex:cy,morphcolor_vertex:ly,morphnormal_vertex:hy,morphtarget_pars_vertex:uy,morphtarget_vertex:fy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:xy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Sy,packing:wy,premultiplied_alpha_fragment:Ty,project_vertex:Ey,dithering_fragment:Ay,dithering_pars_fragment:Ry,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Ly,shadowmap_vertex:Dy,shadowmask_pars_fragment:Ny,skinbase_vertex:Uy,skinning_pars_vertex:Oy,skinning_vertex:Fy,skinnormal_vertex:By,specularmap_fragment:ky,specularmap_pars_fragment:zy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Vy,transmission_fragment:Gy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:qy,uv_vertex:Yy,worldpos_vertex:$y,background_vert:Zy,background_frag:Ky,backgroundCube_vert:Jy,backgroundCube_frag:jy,cube_vert:Qy,cube_frag:tv,depth_vert:ev,depth_frag:nv,distanceRGBA_vert:iv,distanceRGBA_frag:sv,equirect_vert:rv,equirect_frag:ov,linedashed_vert:av,linedashed_frag:cv,meshbasic_vert:lv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:fv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:xv,meshphong_frag:_v,meshphysical_vert:yv,meshphysical_frag:vv,meshtoon_vert:Mv,meshtoon_frag:bv,points_vert:Sv,points_frag:wv,shadow_vert:Tv,shadow_frag:Ev,sprite_vert:Av,sprite_frag:Rv},at={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ni={basic:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new yt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:fn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:fn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new yt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:fn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:fn([at.points,at.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:fn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:fn([at.common,at.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:fn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:fn([at.sprite,at.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:fn([at.common,at.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:fn([at.lights,at.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ni.physical={uniforms:fn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Pa={r:0,b:0,g:0},ws=new je,Cv=new At;function Iv(i,t,e,n,s,r,o){let a=new yt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=m(y);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===Ac)?(h===void 0&&(h=new Qt(new wn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Pr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(_.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(ws)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==he,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Qt(new Tn(2,2),new On({name:"BackgroundMaterial",uniforms:Pr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Pa,Rm(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Pv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,D,N,V){let $=!1,X=u(N,D,L);r!==X&&(r=X,l(r.object)),$=d(M,N,D,V),$&&m(M,N,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(M,L,D,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,D){let N=D.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let $=V[L.id];$===void 0&&($={},V[L.id]=$);let X=$[N];return X===void 0&&(X=f(c()),$[N]=X),X}function f(M){let L=[],D=[],N=[];for(let V=0;V<e;V++)L[V]=0,D[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,L,D,N){let V=r.attributes,$=L.attributes,X=0,tt=D.getAttributes();for(let q in tt)if(tt[q].location>=0){let pt=V[q],st=$[q];if(st===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),pt===void 0||pt.attribute!==st||st&&pt.data!==st.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function m(M,L,D,N){let V={},$=L.attributes,X=0,tt=D.getAttributes();for(let q in tt)if(tt[q].location>=0){let pt=$[q];pt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));let st={};st.attribute=pt,pt&&pt.data&&(st.data=pt.data),V[q]=st,X++}r.attributes=V,r.attributesNum=X,r.index=N}function x(){let M=r.newAttributes;for(let L=0,D=M.length;L<D;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let D=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;D[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),V[M]!==L&&(i.vertexAttribDivisor(M,L),V[M]=L)}function y(){let M=r.newAttributes,L=r.enabledAttributes;for(let D=0,N=L.length;D<N;D++)L[D]!==M[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function _(M,L,D,N,V,$,X){X===!0?i.vertexAttribIPointer(M,L,D,V,$):i.vertexAttribPointer(M,L,D,N,V,$)}function v(M,L,D,N){x();let V=N.attributes,$=D.getAttributes(),X=L.defaultAttributeValues;for(let tt in $){let q=$[tt];if(q.location>=0){let ot=V[tt];if(ot===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let pt=ot.normalized,st=ot.itemSize,Gt=t.get(ot);if(Gt===void 0)continue;let ne=Gt.buffer,Z=Gt.type,nt=Gt.bytesPerElement,vt=Z===i.INT||Z===i.UNSIGNED_INT||ot.gpuType===$u;if(ot.isInterleavedBufferAttribute){let ct=ot.data,rt=ct.stride,Et=ot.offset;if(ct.isInstancedInterleavedBuffer){for(let Ct=0;Ct<q.locationSize;Ct++)p(q.location+Ct,ct.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ct=0;Ct<q.locationSize;Ct++)g(q.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ct=0;Ct<q.locationSize;Ct++)_(q.location+Ct,st/q.locationSize,Z,pt,rt*nt,(Et+st/q.locationSize*Ct)*nt,vt)}else{if(ot.isInstancedBufferAttribute){for(let ct=0;ct<q.locationSize;ct++)p(q.location+ct,ot.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ct=0;ct<q.locationSize;ct++)g(q.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ct=0;ct<q.locationSize;ct++)_(q.location+ct,st/q.locationSize,Z,pt,st*nt,st/q.locationSize*ct*nt,vt)}}else if(X!==void 0){let pt=X[tt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(q.location,pt);break;case 3:i.vertexAttrib3fv(q.location,pt);break;case 4:i.vertexAttrib4fv(q.location,pt);break;default:i.vertexAttrib1fv(q.location,pt)}}}}y()}function I(){R();for(let M in n){let L=n[M];for(let D in L){let N=L[D];for(let V in N)h(N[V].object),delete N[V];delete L[D]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let D in L){let N=L[D];for(let V in N)h(N[V].object),delete N[V];delete L[D]}delete n[M.id]}function T(M){for(let L in n){let D=n[L];if(D[M.id]===void 0)continue;let N=D[M.id];for(let V in N)h(N[V].object),delete N[V];delete D[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Lv(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==$n&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:I,maxSamples:E}}function Nv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let I=0;I!==_;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Uv(i){let t=new WeakMap;function e(o,a){return a===Hh?o.mapping=Sr:a===Vh&&(o.mapping=wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hh||a===Vh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new vu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xr=4,Mp=[.125,.215,.35,.446,.526,.582],Rs=20,xh=new Dr,bp=new yt,_h=null,yh=0,vh=0,Mh=!1,Es=(1+Math.sqrt(5))/2,hr=1/Es,Sp=[new C(-Es,hr,0),new C(Es,hr,0),new C(-hr,0,Es),new C(hr,0,Es),new C(0,Es,-hr),new C(0,Es,hr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ic=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_h,yh,vh),this._renderer.xr.enabled=Mh,t.scissorTest=!1,La(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Fo,format:Nn,colorSpace:hn,depthBuffer:!1},s=wp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=Fv(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,xh)}_sceneToCubeUV(t,e,n,s){let a=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(bp),h.toneMapping=si,h.autoClear=!1;let d=new we({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new Qt(new wn,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(bp),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;La(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Sr||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;La(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,xh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sp[(s-r-1)%Sp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Rs;g>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Rs}`);let p=[],y=0;for(let T=0;T<Rs;++T){let R=T/x,b=Math.exp(-R*R/2);p.push(b),T===0?y+=b:T<g&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[s],I=3*v*(s>_-xr?s-_+xr:0),E=4*(this._cubeSize-v);La(e,I,E,3*v,2*v),c.setRenderTarget(e),c.render(u,xh)}};function Ov(i){let t=[],e=[],n=[],s=i,r=i-xr+1+Mp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xr?c=Mp[o-i+xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,R=E>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(b,x*m*E),_.set(f,g*m*E);let M=[E,E,E,E,E,E];v.set(M,p*m*E)}let I=new Ae;I.setAttribute("position",new Ee(y,x)),I.setAttribute("uv",new Ee(_,g)),I.setAttribute("faceIndex",new Ee(v,p)),t.push(I),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wp(i,t,e){let n=new Ci(i,t,e);return n.texture.mapping=Ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fv(i,t,e){let n=new Float32Array(Rs),s=new C(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sf(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Tp(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Ep(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function sf(){return`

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
	`}function Bv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hh||c===Vh,h=c===Sr||c===wr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ic(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ic(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let I=y[_+0],E=y[_+1],T=y[_+2];f.push(I,E,E,T,T,I)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let I=_+0,E=_+1,T=_+2;f.push(I,E,E,T,T,I)}}else return;let g=new(Em(f)?ec:tc)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gv(i,t,e){let n=new WeakMap,s=new ie;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*I*4*u),T=new ja(E,v,I,u);T.type=$n,T.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let L=g[M],D=p[M],N=y[M],V=v*I*4*M;for(let $=0;$<L.count;$++){let X=$*R;d===!0&&(s.fromBufferAttribute(L,$),E[V+X+0]=s.x,E[V+X+1]=s.y,E[V+X+2]=s.z,E[V+X+3]=0),m===!0&&(s.fromBufferAttribute(D,$),E[V+X+4]=s.x,E[V+X+5]=s.y,E[V+X+6]=s.z,E[V+X+7]=0),x===!0&&(s.fromBufferAttribute(N,$),E[V+X+8]=s.x,E[V+X+9]=s.y,E[V+X+10]=s.z,E[V+X+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new It(v,I)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Wv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var sc=class extends Be{constructor(t,e,n,s,r,o,a,c,l,h=yr){if(h!==yr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===yr&&(n=Is),n===void 0&&h===Er&&(n=Tr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Im=new Be,Ap=new sc(1,1),Pm=new ja,Lm=new _u,Dm=new nc,Rp=[],Cp=[],Ip=new Float32Array(16),Pp=new Float32Array(9),Lp=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ic(i,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),ze(e,n)}}function Kv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),ze(e,n)}}function Jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Ip.set(n),i.uniformMatrix4fv(this.addr,!1,Ip),ze(e,n)}}function jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function tM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function eM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function nM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function iM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function sM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function rM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function oM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ap.compareFunction=Tm,r=Ap):r=Im,e.setTexture2D(t||r,s)}function aM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lm,s)}function cM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dm,s)}function lM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pm,s)}function hM(i){switch(i){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return $v;case 35674:return Zv;case 35675:return Kv;case 35676:return Jv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return tM;case 35669:case 35673:return eM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return lM}}function uM(i,t){i.uniform1fv(this.addr,t)}function fM(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function dM(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function pM(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function mM(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gM(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xM(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _M(i,t){i.uniform1iv(this.addr,t)}function yM(i,t){i.uniform2iv(this.addr,t)}function vM(i,t){i.uniform3iv(this.addr,t)}function MM(i,t){i.uniform4iv(this.addr,t)}function bM(i,t){i.uniform1uiv(this.addr,t)}function SM(i,t){i.uniform2uiv(this.addr,t)}function wM(i,t){i.uniform3uiv(this.addr,t)}function TM(i,t){i.uniform4uiv(this.addr,t)}function EM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Im,r[o])}function AM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lm,r[o])}function RM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Dm,r[o])}function CM(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pm,r[o])}function IM(i){switch(i){case 5126:return uM;case 35664:return fM;case 35665:return dM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return xM;case 5124:case 35670:return _M;case 35667:case 35671:return yM;case 35668:case 35672:return vM;case 35669:case 35673:return MM;case 5125:return bM;case 36294:return SM;case 36295:return wM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}var Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hM(e.type)}},bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=IM(e.type)}},Su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Dp(i,t){i.seq.push(t),i.map[t.id]=t}function PM(i,t,e){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dp(e,l===void 0?new Mu(a,i,t):new bu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Su(a),Dp(e,u)),e=u}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);PM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Np(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var LM=37297,DM=0;function NM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Up=new Vt;function UM(i){Kt._getMatrix(Up,Kt.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Cc:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Op(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+NM(i.getShaderSource(t),o)}else return s}function OM(i,t){let e=UM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function FM(i,t){let e;switch(t){case qg:e="Linear";break;case Yg:e="Reinhard";break;case $g:e="Cineon";break;case Zg:e="ACESFilmic";break;case Jg:e="AgX";break;case jg:e="Neutral";break;case Kg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Da=new C;function BM(){Kt.getLuminanceCoefficients(Da);let i=Da.x.toFixed(4),t=Da.y.toFixed(4),e=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function zM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function HM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bo(i){return i!==""}function Fp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var VM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(VM,WM)}var GM=new Map;function WM(i,t){let e=Xt[t];if(e===void 0){let n=GM.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wu(e)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(XM,qM)}function qM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function YM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function $M(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case wr:t="ENVMAP_TYPE_CUBE";break;case Ac:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ZM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wr&&(t="ENVMAP_MODE_REFRACTION"),t}function KM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qu:t="ENVMAP_BLENDING_MULTIPLY";break;case Wg:t="ENVMAP_BLENDING_MIX";break;case Xg:t="ENVMAP_BLENDING_ADD";break}return t}function JM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=YM(e),l=$M(e),h=ZM(e),u=KM(e),f=JM(e),d=kM(e),m=zM(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(g=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Xt.tonemapping_pars_fragment:"",e.toneMapping!==si?FM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,OM("linearToOutputTexel",e.outputColorSpace),BM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=wu(o),o=Fp(o,e),o=Bp(o,e),a=wu(a),a=Fp(a,e),a=Bp(a,e),o=kp(o),a=kp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,I=Np(s,s.VERTEX_SHADER,_),E=Np(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(I).trim(),V=s.getShaderInfoLog(E).trim(),$=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,E);else{let tt=Op(s,I,"vertex"),q=Op(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+tt+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||V==="")&&(X=!1);X&&(L.diagnostics={runnable:$,programLog:D,vertexShader:{log:N,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(I),s.deleteShader(E),R=new Mr(s,x),b=HM(s,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,LM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=DM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}var QM=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eu(t),e.set(t,n)),n}},Eu=class{constructor(t){this.id=QM++,this.code=t,this.usedTimes=0}};function tb(i,t,e,n,s,r,o){let a=new Qa,c=new Tu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,L,D,N){let V=D.fog,$=N.geometry,X=b.isMeshStandardMaterial?D.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),q=tt&&tt.mapping===Ac?tt.image.height:null,ot=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let pt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,st=pt!==void 0?pt.length:0,Gt=0;$.morphAttributes.position!==void 0&&(Gt=1),$.morphAttributes.normal!==void 0&&(Gt=2),$.morphAttributes.color!==void 0&&(Gt=3);let ne,Z,nt,vt;if(ot){let ce=ni[ot];ne=ce.vertexShader,Z=ce.fragmentShader}else ne=b.vertexShader,Z=b.fragmentShader,c.update(b),nt=c.getVertexShaderID(b),vt=c.getFragmentShaderID(b);let ct=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,Ct=N.isBatchedMesh===!0,qt=!!b.map,Ut=!!b.matcap,de=!!tt,F=!!b.aoMap,Je=!!b.lightMap,$t=!!b.bumpMap,Yt=!!b.normalMap,Lt=!!b.displacementMap,ve=!!b.emissiveMap,Pt=!!b.metalnessMap,A=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,J=b.dispersion>0,Q=b.iridescence>0,K=b.sheen>0,wt=b.transmission>0,ht=S&&!!b.anisotropyMap,mt=z&&!!b.clearcoatMap,jt=z&&!!b.clearcoatNormalMap,et=z&&!!b.clearcoatRoughnessMap,xt=Q&&!!b.iridescenceMap,Dt=Q&&!!b.iridescenceThicknessMap,Bt=K&&!!b.sheenColorMap,_t=K&&!!b.sheenRoughnessMap,Jt=!!b.specularMap,Wt=!!b.specularColorMap,ge=!!b.specularIntensityMap,U=wt&&!!b.transmissionMap,lt=wt&&!!b.thicknessMap,Y=!!b.gradientMap,j=!!b.alphaMap,dt=b.alphaTest>0,ut=!!b.alphaHash,zt=!!b.extensions,Ce=si;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let rn={shaderID:ot,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:Z,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:vt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:hn,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:Ut,envMap:de,envMapMode:de&&tt.mapping,envMapCubeUVHeight:q,aoMap:F,lightMap:Je,bumpMap:$t,normalMap:Yt,displacementMap:f&&Lt,emissiveMap:ve,normalMapObjectSpace:Yt&&b.normalMapType===ix,normalMapTangentSpace:Yt&&b.normalMapType===ef,metalnessMap:Pt,roughnessMap:A,anisotropy:S,anisotropyMap:ht,clearcoat:z,clearcoatMap:mt,clearcoatNormalMap:jt,clearcoatRoughnessMap:et,dispersion:J,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:K,sheenColorMap:Bt,sheenRoughnessMap:_t,specularMap:Jt,specularColorMap:Wt,specularIntensityMap:ge,transmission:wt,transmissionMap:U,thicknessMap:lt,gradientMap:Y,opaque:b.transparent===!1&&b.blending===_r&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:dt,alphaHash:ut,combine:b.combine,mapUv:qt&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:Je&&x(b.lightMap.channel),bumpMapUv:$t&&x(b.bumpMap.channel),normalMapUv:Yt&&x(b.normalMap.channel),displacementMapUv:Lt&&x(b.displacementMap.channel),emissiveMapUv:ve&&x(b.emissiveMap.channel),metalnessMapUv:Pt&&x(b.metalnessMap.channel),roughnessMapUv:A&&x(b.roughnessMap.channel),anisotropyMapUv:ht&&x(b.anisotropyMap.channel),clearcoatMapUv:mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(b.sheenRoughnessMap.channel),specularMapUv:Jt&&x(b.specularMap.channel),specularColorMapUv:Wt&&x(b.specularColorMap.channel),specularIntensityMapUv:ge&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:lt&&x(b.thicknessMap.channel),alphaMapUv:j&&x(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Yt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(qt||j),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&Kt.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:ve&&b.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===dn,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return rn.vertexUv1s=l.has(1),rn.vertexUv2s=l.has(2),rn.vertexUv3s=l.has(3),l.clear(),rn}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=m[b.type],L;if(M){let D=ni[M];L=Wx.clone(D.uniforms)}else L=b.uniforms;return L}function I(b,M){let L;for(let D=0,N=h.length;D<N;D++){let V=h[D];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new jM(i,M,b,r),h.push(L)),L}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function eb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||nb),n.length>1&&n.sort(f||Hp),s.length>1&&s.sort(f||Hp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ib(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vp,i.set(n,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new yt};break;case"SpotLight":e={position:new C,direction:new C,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function rb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ob=0;function ab(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cb(i){let t=new sb,e=rb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new At,o=new At;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,I=0,E=0,T=0;l.sort(ab);for(let b=0,M=l.length;b<M;b++){let L=l[b],D=L.color,N=L.intensity,V=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],N);T++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,q=e.get(L);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=X,d++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(D).multiplyScalar(N),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[x]=X;let tt=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,tt.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=tt.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=$,v++}x++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(D).multiplyScalar(N),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=X,g++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let tt=L.shadow,q=e.get(L);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,q.shadowCameraNear=tt.camera.near,q.shadowCameraFar=tt.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(N),X.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==I||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=I,R.numLightProbes=T,n.version=ob++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Gp(i){let t=new cb(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gp(i),t.set(s,[a])):r>=o.length?(a=new Gp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Au=class extends pn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ex,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ru=class extends pn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`;function fb(i,t,e){let n=new Io,s=new It,r=new It,o=new ie,a=new Au({depthPacking:nx}),c=new Ru,l={},h=e.maxTextureSize,u={[ri]:ln,[ln]:ri,[dn]:dn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let p=this.type;this.render=function(E,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(is),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==Si&&this.type===Si,V=p===Si&&this.type!==Si;for(let $=0,X=E.length;$<X;$++){let tt=E[$],q=tt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ot=q.getFrameExtents();if(s.multiply(ot),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,q.mapSize.y=r.y)),q.map===null||N===!0||V===!0){let st=this.type!==Si?{minFilter:qe,magFilter:qe}:{};q.map!==null&&q.map.dispose(),q.map=new Ci(s.x,s.y,st),q.map.texture.name=tt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let pt=q.getViewportCount();for(let st=0;st<pt;st++){let Gt=q.getViewport(st);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),D.viewport(o),q.updateMatrices(tt,st),n=q.getFrustum(),v(T,R,q.camera,tt,this.type)}q.isPointLightShadow!==!0&&this.type===Si&&y(q,R),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,L)};function y(E,T){let R=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,R,d,x,null)}function _(E,T,R,b){let M=null,L=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=M.uuid,N=T.uuid,V=l[D];V===void 0&&(V={},l[D]=V);let $=V[N];$===void 0&&($=M.clone(),V[N]=$,T.addEventListener("dispose",I)),M=$}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Si?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=R}return M}function v(E,T,R,b,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let N=t.update(E),V=E.material;if(Array.isArray(V)){let $=N.groups;for(let X=0,tt=$.length;X<tt;X++){let q=$[X],ot=V[q.materialIndex];if(ot&&ot.visible){let pt=_(E,ot,b,M);E.onBeforeShadow(i,E,T,R,N,pt,q),i.renderBufferDirect(R,null,N,pt,E,q),E.onAfterShadow(i,E,T,R,N,pt,q)}}}else if(V.visible){let $=_(E,V,b,M);E.onBeforeShadow(i,E,T,R,N,$,null),i.renderBufferDirect(R,null,N,$,E,null),E.onAfterShadow(i,E,T,R,N,$,null)}}let D=E.children;for(let N=0,V=D.length;N<V;N++)v(D[N],T,R,b,M)}function I(E){E.target.removeEventListener("dispose",I);for(let R in l){let b=l[R],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var db={[Nh]:Uh,[Oh]:kh,[Fh]:zh,[br]:Bh,[Uh]:Nh,[kh]:Oh,[zh]:Fh,[Bh]:br};function pb(i,t){function e(){let U=!1,lt=new ie,Y=null,j=new ie(0,0,0,0);return{setMask:function(dt){Y!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){U=dt},setClear:function(dt,ut,zt,Ce,rn){rn===!0&&(dt*=Ce,ut*=Ce,zt*=Ce),lt.set(dt,ut,zt,Ce),j.equals(lt)===!1&&(i.clearColor(dt,ut,zt,Ce),j.copy(lt))},reset:function(){U=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,Y=null,j=null,dt=null;return{setReversed:function(ut){if(lt!==ut){let zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=dt;dt=null,this.setClear(Ce)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?ct(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!U&&(i.depthMask(ut),Y=ut)},setFunc:function(ut){if(lt&&(ut=db[ut]),j!==ut){switch(ut){case Nh:i.depthFunc(i.NEVER);break;case Uh:i.depthFunc(i.ALWAYS);break;case Oh:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Fh:i.depthFunc(i.EQUAL);break;case Bh:i.depthFunc(i.GEQUAL);break;case kh:i.depthFunc(i.GREATER);break;case zh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ut}},setLocked:function(ut){U=ut},setClear:function(ut){dt!==ut&&(lt&&(ut=1-ut),i.clearDepth(ut),dt=ut)},reset:function(){U=!1,Y=null,j=null,dt=null,lt=!1}}}function s(){let U=!1,lt=null,Y=null,j=null,dt=null,ut=null,zt=null,Ce=null,rn=null;return{setTest:function(ce){U||(ce?ct(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(ce){lt!==ce&&!U&&(i.stencilMask(ce),lt=ce)},setFunc:function(ce,Vn,mi){(Y!==ce||j!==Vn||dt!==mi)&&(i.stencilFunc(ce,Vn,mi),Y=ce,j=Vn,dt=mi)},setOp:function(ce,Vn,mi){(ut!==ce||zt!==Vn||Ce!==mi)&&(i.stencilOp(ce,Vn,mi),ut=ce,zt=Vn,Ce=mi)},setLocked:function(ce){U=ce},setClear:function(ce){rn!==ce&&(i.clearStencil(ce),rn=ce)},reset:function(){U=!1,lt=null,Y=null,j=null,dt=null,ut=null,zt=null,Ce=null,rn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,I=null,E=null,T=new yt(0,0,0),R=0,b=!1,M=null,L=null,D=null,N=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,tt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=tt>=2);let ot=null,pt={},st=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ne=new ie().fromArray(st),Z=new ie().fromArray(Gt);function nt(U,lt,Y,j){let dt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(U,ut),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<Y;zt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(lt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ut}let vt={};vt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(br),$t(!1),Yt(Wd),ct(i.CULL_FACE),F(is);function ct(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function rt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Et(U,lt){return u[U]!==lt?(i.bindFramebuffer(U,lt),u[U]=lt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ct(U,lt){let Y=d,j=!1;if(U){Y=f.get(lt),Y===void 0&&(Y=[],f.set(lt,Y));let dt=U.textures;if(Y.length!==dt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,zt=dt.length;ut<zt;ut++)Y[ut]=i.COLOR_ATTACHMENT0+ut;Y.length=dt.length,j=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,j=!0);j&&i.drawBuffers(Y)}function qt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let Ut={[As]:i.FUNC_ADD,[Ag]:i.FUNC_SUBTRACT,[Rg]:i.FUNC_REVERSE_SUBTRACT};Ut[Cg]=i.MIN,Ut[Ig]=i.MAX;let de={[Pg]:i.ZERO,[Lg]:i.ONE,[Dg]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[kg]:i.SRC_ALPHA_SATURATE,[Fg]:i.DST_COLOR,[Ug]:i.DST_ALPHA,[Ng]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Bg]:i.ONE_MINUS_DST_COLOR,[Og]:i.ONE_MINUS_DST_ALPHA,[zg]:i.CONSTANT_COLOR,[Hg]:i.ONE_MINUS_CONSTANT_COLOR,[Vg]:i.CONSTANT_ALPHA,[Gg]:i.ONE_MINUS_CONSTANT_ALPHA};function F(U,lt,Y,j,dt,ut,zt,Ce,rn,ce){if(U===is){x===!0&&(rt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),U!==Eg){if(U!==g||ce!==b){if((p!==As||v!==As)&&(i.blendEquation(i.FUNC_ADD),p=As,v=As),ce)switch(U){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,I=null,E=null,T.set(0,0,0),R=0,g=U,b=ce}return}dt=dt||lt,ut=ut||Y,zt=zt||j,(lt!==p||dt!==v)&&(i.blendEquationSeparate(Ut[lt],Ut[dt]),p=lt,v=dt),(Y!==y||j!==_||ut!==I||zt!==E)&&(i.blendFuncSeparate(de[Y],de[j],de[ut],de[zt]),y=Y,_=j,I=ut,E=zt),(Ce.equals(T)===!1||rn!==R)&&(i.blendColor(Ce.r,Ce.g,Ce.b,rn),T.copy(Ce),R=rn),g=U,b=!1}function Je(U,lt){U.side===dn?rt(i.CULL_FACE):ct(i.CULL_FACE);let Y=U.side===ln;lt&&(Y=!Y),$t(Y),U.blending===_r&&U.transparent===!1?F(is):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let j=U.stencilWrite;a.setTest(j),j&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Yt(U){U!==Sg?(ct(i.CULL_FACE),U!==L&&(U===Wd?i.cullFace(i.BACK):U===wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),L=U}function Lt(U){U!==D&&(X&&i.lineWidth(U),D=U)}function ve(U,lt,Y){U?(ct(i.POLYGON_OFFSET_FILL),(N!==lt||V!==Y)&&(i.polygonOffset(lt,Y),N=lt,V=Y)):rt(i.POLYGON_OFFSET_FILL)}function Pt(U){U?ct(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+$-1),ot!==U&&(i.activeTexture(U),ot=U)}function S(U,lt,Y){Y===void 0&&(ot===null?Y=i.TEXTURE0+$-1:Y=ot);let j=pt[Y];j===void 0&&(j={type:void 0,texture:void 0},pt[Y]=j),(j.type!==U||j.texture!==lt)&&(ot!==Y&&(i.activeTexture(Y),ot=Y),i.bindTexture(U,lt||vt[U]),j.type=U,j.texture=lt)}function z(){let U=pt[ot];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(U){ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function _t(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Jt(U,lt){let Y=l.get(lt);Y===void 0&&(Y=new WeakMap,l.set(lt,Y));let j=Y.get(U);j===void 0&&(j=i.getUniformBlockIndex(lt,U.name),Y.set(U,j))}function Wt(U,lt){let j=l.get(lt).get(U);c.get(lt)!==j&&(i.uniformBlockBinding(lt,j,U.__bindingPointIndex),c.set(lt,j))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,pt={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,I=null,E=null,T=new yt(0,0,0),R=0,b=!1,M=null,L=null,D=null,N=null,V=null,ne.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:rt,bindFramebuffer:Et,drawBuffers:Ct,useProgram:qt,setBlending:F,setMaterial:Je,setFlipSided:$t,setCullFace:Yt,setLineWidth:Lt,setPolygonOffset:ve,setScissorTest:Pt,activeTexture:A,bindTexture:S,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:xt,texImage3D:Dt,updateUBOMapping:Jt,uniformBlockBinding:Wt,texStorage2D:jt,texStorage3D:et,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Bt,viewport:_t,reset:ge}}function Wp(i,t,e,n){let s=mb(n);switch(e){case gm:return i*t;case _m:return i*t;case ym:return i*t*2;case Ju:return i*t/s.components*s.byteLength;case ju:return i*t/s.components*s.byteLength;case vm:return i*t*2/s.components*s.byteLength;case Qu:return i*t*2/s.components*s.byteLength;case xm:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case tf:return i*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wh:case qh:return Math.max(i,16)*Math.max(t,8)/4;case Gh:case Xh:return Math.max(i,8)*Math.max(t,8)/2;case Yh:case $h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case iu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ru:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Za:case hu:case uu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mm:case fu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case du:case pu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mb(i){switch(i){case Ri:case dm:return{byteLength:1,components:1};case Ro:case pm:case Fo:return{byteLength:2,components:1};case Zu:case Ku:return{byteLength:2,components:4};case Is:case $u:case $n:return{byteLength:4,components:1};case mm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return d?new OffscreenCanvas(A,S):Co("canvas")}function x(A,S,z){let J=1,Q=Pt(A);if((Q.width>z||Q.height>z)&&(J=z/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(J*Q.width),wt=Math.floor(J*Q.height);u===void 0&&(u=m(K,wt));let ht=S?m(K,wt):u;return ht.width=K,ht.height=wt,ht.getContext("2d").drawImage(A,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+wt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,S,z,J,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=S;if(S===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),S===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){let wt=Q?Cc:Kt.getTransfer(J);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=wt===he?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(A,S){let z;return A?S===null||S===Is||S===Tr?z=i.DEPTH24_STENCIL8:S===$n?z=i.DEPTH32F_STENCIL8:S===Ro&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Is||S===Tr?z=i.DEPTH_COMPONENT24:S===$n?z=i.DEPTH_COMPONENT32F:S===Ro&&(z=i.DEPTH_COMPONENT16),z}function I(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){let S=A.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function T(A){let S=A.target;S.removeEventListener("dispose",T),M(S)}function R(A){let S=n.get(A);if(S.__webglInit===void 0)return;let z=A.source,J=f.get(z);if(J){let Q=J[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(A),Object.keys(J).length===0&&f.delete(z)}n.remove(A)}function b(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let z=A.source,J=f.get(z);delete J[S.__cacheKey],o.memory.textures--}function M(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Q=0;Q<S.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=A.textures;for(let J=0,Q=z.length;J<Q;J++){let K=n.get(z[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(A)}let L=0;function D(){L=0}function N(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function V(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function $(A,S){let z=n.get(A);if(A.isVideoTexture&&Lt(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,A,S);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function X(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function tt(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function q(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){nt(z,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let ot={[Cs]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},pt={[qe]:i.NEAREST,[Yu]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},st={[sx]:i.NEVER,[hx]:i.ALWAYS,[rx]:i.LESS,[Tm]:i.LEQUAL,[ox]:i.EQUAL,[lx]:i.GEQUAL,[ax]:i.GREATER,[cx]:i.NOTEQUAL};function Gt(A,S){if(S.type===$n&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===cn||S.magFilter===So||S.magFilter===gr||S.magFilter===ii||S.minFilter===cn||S.minFilter===So||S.minFilter===gr||S.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ot[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qe||S.minFilter!==gr&&S.minFilter!==ii||S.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ne(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));let J=S.source,Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));let K=V(S);if(K!==A.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[K].usedTimes++;let wt=Q[A.__cacheKey];wt!==void 0&&(Q[A.__cacheKey].usedTimes--,wt.usedTimes===0&&b(S)),A.__cacheKey=K,A.__webglTexture=Q[K].texture}return z}function Z(A,S,z){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let Q=ne(A,S),K=S.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+z);let wt=n.get(K);if(K.version!==wt.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);let ht=Kt.getPrimaries(Kt.workingColorSpace),mt=S.colorSpace===ts?null:Kt.getPrimaries(S.colorSpace),jt=S.colorSpace===ts||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let et=x(S.image,!1,s.maxTextureSize);et=ve(S,et);let xt=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),Bt=_(S.internalFormat,xt,Dt,S.colorSpace,S.isVideoTexture);Gt(J,S);let _t,Jt=S.mipmaps,Wt=S.isVideoTexture!==!0,ge=wt.__version===void 0||Q===!0,U=K.dataReady,lt=I(S,et);if(S.isDepthTexture)Bt=v(S.format===Er,S.type),ge&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Bt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Bt,et.width,et.height,0,xt,Dt,null));else if(S.isDataTexture)if(Jt.length>0){Wt&&ge&&e.texStorage2D(i.TEXTURE_2D,lt,Bt,Jt[0].width,Jt[0].height);for(let Y=0,j=Jt.length;Y<j;Y++)_t=Jt[Y],Wt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,Dt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Bt,_t.width,_t.height,0,xt,Dt,_t.data);S.generateMipmaps=!1}else Wt?(ge&&e.texStorage2D(i.TEXTURE_2D,lt,Bt,et.width,et.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,xt,Dt,et.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,et.width,et.height,0,xt,Dt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Wt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Bt,Jt[0].width,Jt[0].height,et.depth);for(let Y=0,j=Jt.length;Y<j;Y++)if(_t=Jt[Y],S.format!==Nn)if(xt!==null)if(Wt){if(U)if(S.layerUpdates.size>0){let dt=Wp(_t.width,_t.height,S.format,S.type);for(let ut of S.layerUpdates){let zt=_t.data.subarray(ut*dt/_t.data.BYTES_PER_ELEMENT,(ut+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ut,_t.width,_t.height,1,xt,zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,et.depth,xt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Bt,_t.width,_t.height,et.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,et.depth,xt,Dt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Bt,_t.width,_t.height,et.depth,0,xt,Dt,_t.data)}else{Wt&&ge&&e.texStorage2D(i.TEXTURE_2D,lt,Bt,Jt[0].width,Jt[0].height);for(let Y=0,j=Jt.length;Y<j;Y++)_t=Jt[Y],S.format!==Nn?xt!==null?Wt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Bt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,xt,Dt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Bt,_t.width,_t.height,0,xt,Dt,_t.data)}else if(S.isDataArrayTexture)if(Wt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Bt,et.width,et.height,et.depth),U)if(S.layerUpdates.size>0){let Y=Wp(et.width,et.height,S.format,S.type);for(let j of S.layerUpdates){let dt=et.data.subarray(j*Y/et.data.BYTES_PER_ELEMENT,(j+1)*Y/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,xt,Dt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,Dt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,et.width,et.height,et.depth,0,xt,Dt,et.data);else if(S.isData3DTexture)Wt?(ge&&e.texStorage3D(i.TEXTURE_3D,lt,Bt,et.width,et.height,et.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,Dt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,et.width,et.height,et.depth,0,xt,Dt,et.data);else if(S.isFramebufferTexture){if(ge)if(Wt)e.texStorage2D(i.TEXTURE_2D,lt,Bt,et.width,et.height);else{let Y=et.width,j=et.height;for(let dt=0;dt<lt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Bt,Y,j,0,xt,Dt,null),Y>>=1,j>>=1}}else if(Jt.length>0){if(Wt&&ge){let Y=Pt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Bt,Y.width,Y.height)}for(let Y=0,j=Jt.length;Y<j;Y++)_t=Jt[Y],Wt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,xt,Dt,_t):e.texImage2D(i.TEXTURE_2D,Y,Bt,xt,Dt,_t);S.generateMipmaps=!1}else if(Wt){if(ge){let Y=Pt(et);e.texStorage2D(i.TEXTURE_2D,lt,Bt,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,et)}else e.texImage2D(i.TEXTURE_2D,0,Bt,xt,Dt,et);g(S)&&p(J),wt.__version=K.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function nt(A,S,z){if(S.image.length!==6)return;let J=ne(A,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let K=n.get(Q);if(Q.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+z);let wt=Kt.getPrimaries(Kt.workingColorSpace),ht=S.colorSpace===ts?null:Kt.getPrimaries(S.colorSpace),mt=S.colorSpace===ts||wt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let jt=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let j=0;j<6;j++)!jt&&!et?xt[j]=x(S.image[j],!0,s.maxCubemapSize):xt[j]=et?S.image[j].image:S.image[j],xt[j]=ve(S,xt[j]);let Dt=xt[0],Bt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),Jt=_(S.internalFormat,Bt,_t,S.colorSpace),Wt=S.isVideoTexture!==!0,ge=K.__version===void 0||J===!0,U=Q.dataReady,lt=I(S,Dt);Gt(i.TEXTURE_CUBE_MAP,S);let Y;if(jt){Wt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Jt,Dt.width,Dt.height);for(let j=0;j<6;j++){Y=xt[j].mipmaps;for(let dt=0;dt<Y.length;dt++){let ut=Y[dt];S.format!==Nn?Bt!==null?Wt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Bt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Jt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Bt,_t,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Jt,ut.width,ut.height,0,Bt,_t,ut.data)}}}else{if(Y=S.mipmaps,Wt&&ge){Y.length>0&&lt++;let j=Pt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Jt,j.width,j.height)}for(let j=0;j<6;j++)if(et){Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xt[j].width,xt[j].height,Bt,_t,xt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,xt[j].width,xt[j].height,0,Bt,_t,xt[j].data);for(let dt=0;dt<Y.length;dt++){let zt=Y[dt].image[j].image;Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,zt.width,zt.height,Bt,_t,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Jt,zt.width,zt.height,0,Bt,_t,zt.data)}}else{Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Bt,_t,xt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Bt,_t,xt[j]);for(let dt=0;dt<Y.length;dt++){let ut=Y[dt];Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Bt,_t,ut.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Jt,Bt,_t,ut.image[j])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function vt(A,S,z,J,Q,K){let wt=r.convert(z.format,z.colorSpace),ht=r.convert(z.type),mt=_(z.internalFormat,wt,ht,z.colorSpace),jt=n.get(S),et=n.get(z);if(et.__renderTarget=S,!jt.__hasExternalTextures){let xt=Math.max(1,S.width>>K),Dt=Math.max(1,S.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,mt,xt,Dt,S.depth,0,wt,ht,null):e.texImage2D(Q,K,mt,xt,Dt,0,wt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,et.__webglTexture,0,$t(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,et.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(A,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let J=S.depthTexture,Q=J&&J.isDepthTexture?J.type:null,K=v(S.stencilBuffer,Q),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=$t(S);Yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,A)}else{let J=S.textures;for(let Q=0;Q<J.length;Q++){let K=J[Q],wt=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),mt=_(K.internalFormat,wt,ht,K.colorSpace),jt=$t(S);z&&Yt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,mt,S.width,S.height):Yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let Q=J.__webglTexture,K=$t(S);if(S.depthTexture.format===yr)Yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Er)Yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Et(A){let S=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=J}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");rt(S.__webglFramebuffer,A)}else if(z){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(S.__webglDepthbuffer[J],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ct(S.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(A,S,z){let J=n.get(A);S!==void 0&&vt(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Et(A)}function qt(A){let S=A.texture,z=n.get(A),J=n.get(S);A.addEventListener("dispose",T);let Q=A.textures,K=A.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ht]=[];for(let mt=0;mt<S.mipmaps.length;mt++)z.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else z.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)z.__webglFramebuffer[ht]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ht=0,mt=Q.length;ht<mt;ht++){let jt=n.get(Q[ht]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Yt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let mt=Q[ht];z.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ht]);let jt=r.convert(mt.format,mt.colorSpace),et=r.convert(mt.type),xt=_(mt.internalFormat,jt,et,mt.colorSpace,A.isXRRenderTarget===!0),Dt=$t(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,z.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)vt(z.__webglFramebuffer[ht][mt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else vt(z.__webglFramebuffer[ht],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,mt=Q.length;ht<mt;ht++){let jt=Q[ht],et=n.get(jt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),Gt(i.TEXTURE_2D,jt),vt(z.__webglFramebuffer,A,jt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),g(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Gt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)vt(z.__webglFramebuffer[mt],A,S,i.COLOR_ATTACHMENT0,ht,mt);else vt(z.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ht,0);g(S)&&p(ht),e.unbindTexture()}A.depthBuffer&&Et(A)}function Ut(A){let S=A.textures;for(let z=0,J=S.length;z<J;z++){let Q=S[z];if(g(Q)){let K=y(A),wt=n.get(Q).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}let de=[],F=[];function Je(A){if(A.samples>0){if(Yt(A)===!1){let S=A.textures,z=A.width,J=A.height,Q=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),ht=S.length>1;if(ht)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);let jt=n.get(S[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,Q,i.NEAREST),c===!0&&(de.length=0,F.length=0,de.push(i.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(de.push(K),F.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);let jt=n.get(S[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function $t(A){return Math.min(s.maxSamples,A.samples)}function Yt(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Lt(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ve(A,S){let z=A.colorSpace,J=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==hn&&z!==ts&&(Kt.getTransfer(z)===he?(J!==Nn||Q!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=q,this.rebindTextures=Ct,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Yt}function xb(i,t){function e(n,s=ts){let r,o=Kt.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===Zu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ku)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dm)return i.BYTE;if(n===pm)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===$u)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Fo)return i.HALF_FLOAT;if(n===gm)return i.ALPHA;if(n===xm)return i.RGB;if(n===Nn)return i.RGBA;if(n===_m)return i.LUMINANCE;if(n===ym)return i.LUMINANCE_ALPHA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===Ju)return i.RED;if(n===ju)return i.RED_INTEGER;if(n===vm)return i.RG;if(n===Qu)return i.RG_INTEGER;if(n===tf)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===$a)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gh||n===Wh||n===Xh||n===qh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yh||n===$h||n===Zh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yh||n===$h)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kh||n===Jh||n===jh||n===Qh||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===cu||n===lu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===iu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===su)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ru)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===hu||n===uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mm||n===fu||n===du||n===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cu=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},_b={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_b)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:yb,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends ss{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new Iu,g=e.getContextAttributes(),p=null,y=null,_=[],v=[],I=new It,E=null,T=new Fe;T.viewport=new ie;let R=new Fe;R.viewport=new ie;let b=[T,R],M=new Cu,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=_[Z];return nt===void 0&&(nt=new Eo,_[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=_[Z];return nt===void 0&&(nt=new Eo,_[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=_[Z];return nt===void 0&&(nt=new Eo,_[Z]=nt),nt.getHandSpace()};function N(Z){let nt=v.indexOf(Z.inputSource);if(nt===-1)return;let vt=_[nt];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,l||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<_.length;Z++){let nt=v[Z];nt!==null&&(v[Z]=null,_[Z].disconnect(nt))}L=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ci(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,vt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Er:yr,vt=g.stencil?Tr:Is);let rt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ci(f.textureWidth,f.textureHeight,{format:Nn,type:Ri,depthTexture:new sc(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Z){for(let nt=0;nt<Z.removed.length;nt++){let vt=Z.removed[nt],ct=v.indexOf(vt);ct>=0&&(v[ct]=null,_[ct].disconnect(vt))}for(let nt=0;nt<Z.added.length;nt++){let vt=Z.added[nt],ct=v.indexOf(vt);if(ct===-1){for(let Et=0;Et<_.length;Et++)if(Et>=v.length){v.push(vt),ct=Et;break}else if(v[Et]===null){v[Et]=vt,ct=Et;break}if(ct===-1)break}let rt=_[ct];rt&&rt.connect(vt)}}let X=new C,tt=new C;function q(Z,nt,vt){X.setFromMatrixPosition(nt.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);let ct=X.distanceTo(tt),rt=nt.projectionMatrix.elements,Et=vt.projectionMatrix.elements,Ct=rt[14]/(rt[10]-1),qt=rt[14]/(rt[10]+1),Ut=(rt[9]+1)/rt[5],de=(rt[9]-1)/rt[5],F=(rt[8]-1)/rt[0],Je=(Et[8]+1)/Et[0],$t=Ct*F,Yt=Ct*Je,Lt=ct/(-F+Je),ve=Lt*-F;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ve),Z.translateZ(Lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),rt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Pt=Ct+Lt,A=qt+Lt,S=$t-ve,z=Yt+(ct-ve),J=Ut*qt/A*Pt,Q=de*qt/A*Pt;Z.projectionMatrix.makePerspective(S,z,J,Q,Pt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ot(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,vt=Z.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),M.near=R.near=T.near=nt,M.far=R.far=T.far=vt,(L!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,D=M.far),T.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=T.layers.mask|R.layers.mask;let ct=Z.parent,rt=M.cameras;ot(M,ct);for(let Et=0;Et<rt.length;Et++)ot(rt[Et],ct);rt.length===2?q(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),pt(Z,M,ct)};function pt(Z,nt,vt){vt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let st=null;function Gt(Z,nt){if(h=nt.getViewerPose(l||o),m=nt,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ct=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Et=0;Et<vt.length;Et++){let Ct=vt[Et],qt=null;if(d!==null)qt=d.getViewport(Ct);else{let de=u.getViewSubImage(f,Ct);qt=de.viewport,Et===0&&(t.setRenderTargetTextures(y,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(y))}let Ut=b[Et];Ut===void 0&&(Ut=new Fe,Ut.layers.enable(Et),Ut.viewport=new ie,b[Et]=Ut),Ut.matrix.fromArray(Ct.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Ct.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(qt.x,qt.y,qt.width,qt.height),Et===0&&(M.matrix.copy(Ut.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(Ut)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){let Et=u.getDepthInformation(vt[0]);Et&&Et.isValid&&Et.texture&&x.init(t,Et,s.renderState)}}for(let vt=0;vt<_.length;vt++){let ct=v[vt],rt=_[vt];ct!==null&&rt!==void 0&&rt.update(ct,nt,l||o)}st&&st(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let ne=new Cm;ne.setAnimationLoop(Gt),this.setAnimationLoop=function(Z){st=Z},this.dispose=function(){}}},Ts=new je,Mb=new At;function bb(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Rm(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Ts.copy(v),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(Ts)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sb(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let I=_.program;n.updateUBOMapping(y,I);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),I=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let R=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,M=R.length;b<M;b++){let L=R[b];if(d(L,E,b,I)===!0){let D=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],V=0;for(let $=0;$<N.length;$++){let X=N[$],tt=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,D+V,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,V),V+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,I){let E=y.value,T=_+"_"+v;if(I[T]===void 0)return typeof E=="number"||typeof E=="boolean"?I[T]=E:I[T]=E.clone(),!0;{let R=I[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return I[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(y){let _=y.uniforms,v=0,I=16;for(let T=0,R=_.length;T<R;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,L=b.length;M<L;M++){let D=b[M],N=Array.isArray(D.value)?D.value:[D.value];for(let V=0,$=N.length;V<$;V++){let X=N[V],tt=x(X),q=v%I,ot=q%tt.boundary,pt=q+ot;v+=ot,pt!==0&&I-pt<tt.storage&&(v+=I-pt),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=tt.storage}}}let E=v%I;return E>0&&(v+=I-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var rc=class{constructor(t={}){let{canvas:e=Ax(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=si,this.toneMappingExposure=1;let v=this,I=!1,E=0,T=0,R=null,b=-1,M=null,L=new ie,D=new ie,N=null,V=new yt(0),$=0,X=e.width,tt=e.height,q=1,ot=null,pt=null,st=new ie(0,0,X,tt),Gt=new ie(0,0,X,tt),ne=!1,Z=new Io,nt=!1,vt=!1,ct=new At,rt=new At,Et=new C,Ct=new ie,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function de(){return R===null?q:1}let F=n;function Je(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){let B="webgl2";if(F=Je(B,w),F===null)throw Je(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $t,Yt,Lt,ve,Pt,A,S,z,J,Q,K,wt,ht,mt,jt,et,xt,Dt,Bt,_t,Jt,Wt,ge,U;function lt(){$t=new kv(F),$t.init(),Wt=new xb(F,$t),Yt=new Dv(F,$t,t,Wt),Lt=new pb(F,$t),Yt.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),ve=new Vv(F),Pt=new eb,A=new gb(F,$t,Lt,Pt,Yt,Wt,ve),S=new Uv(v),z=new Bv(v),J=new Zx(F),ge=new Pv(F,J),Q=new zv(F,J,ve,ge),K=new Wv(F,Q,J,ve),Bt=new Gv(F,Yt,A),et=new Nv(Pt),wt=new tb(v,S,z,$t,Yt,ge,et),ht=new bb(v,Pt),mt=new ib,jt=new lb($t),Dt=new Iv(v,S,z,Lt,K,d,c),xt=new fb(v,K,Yt),U=new Sb(F,ve,Yt,Lt),_t=new Lv(F,$t,ve),Jt=new Hv(F,$t,ve),ve.programs=wt.programs,v.capabilities=Yt,v.extensions=$t,v.properties=Pt,v.renderLists=mt,v.shadowMap=xt,v.state=Lt,v.info=ve}lt();let Y=new Pu(v,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=$t.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$t.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(X,tt,!1))},this.getSize=function(w){return w.set(X,tt)},this.setSize=function(w,B,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,tt=B,e.width=Math.floor(w*q),e.height=Math.floor(B*q),G===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(X*q,tt*q).floor()},this.setDrawingBufferSize=function(w,B,G){X=w,tt=B,q=G,e.width=Math.floor(w*G),e.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(st)},this.setViewport=function(w,B,G,W){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,B,G,W),Lt.viewport(L.copy(st).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,B,G,W){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,B,G,W),Lt.scissor(D.copy(Gt).multiplyScalar(q).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(w){Lt.setScissorTest(ne=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(w=!0,B=!0,G=!0){let W=0;if(w){let k=!1;if(R!==null){let it=R.texture.format;k=it===tf||it===Qu||it===ju}if(k){let it=R.texture.type,ft=it===Ri||it===Is||it===Ro||it===Tr||it===Zu||it===Ku,Mt=Dt.getClearColor(),bt=Dt.getClearAlpha(),kt=Mt.r,Ht=Mt.g,St=Mt.b;ft?(m[0]=kt,m[1]=Ht,m[2]=St,m[3]=bt,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=kt,x[1]=Ht,x[2]=St,x[3]=bt,F.clearBufferiv(F.COLOR,0,x))}else W|=F.COLOR_BUFFER_BIT}B&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),jt.dispose(),Pt.dispose(),S.dispose(),z.dispose(),K.dispose(),ge.dispose(),U.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Od),Y.removeEventListener("sessionend",Fd),ys.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=ve.autoReset,B=xt.enabled,G=xt.autoUpdate,W=xt.needsUpdate,k=xt.type;lt(),ve.autoReset=w,xt.enabled=B,xt.autoUpdate=G,xt.needsUpdate=W,xt.type=k}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function zt(w){let B=w.target;B.removeEventListener("dispose",zt),Ce(B)}function Ce(w){rn(w),Pt.remove(w)}function rn(w){let B=Pt.get(w).programs;B!==void 0&&(B.forEach(function(G){wt.releaseProgram(G)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,W,k,it){B===null&&(B=qt);let ft=k.isMesh&&k.matrixWorld.determinant()<0,Mt=vg(w,B,G,W,k);Lt.setMaterial(W,ft);let bt=G.index,kt=1;if(W.wireframe===!0){if(bt=Q.getWireframeAttribute(G),bt===void 0)return;kt=2}let Ht=G.drawRange,St=G.attributes.position,te=Ht.start*kt,xe=(Ht.start+Ht.count)*kt;it!==null&&(te=Math.max(te,it.start*kt),xe=Math.min(xe,(it.start+it.count)*kt)),bt!==null?(te=Math.max(te,0),xe=Math.min(xe,bt.count)):St!=null&&(te=Math.max(te,0),xe=Math.min(xe,St.count));let Me=xe-te;if(Me<0||Me===1/0)return;ge.setup(k,W,Mt,G,bt);let gn,oe=_t;if(bt!==null&&(gn=J.get(bt),oe=Jt,oe.setIndex(gn)),k.isMesh)W.wireframe===!0?(Lt.setLineWidth(W.wireframeLinewidth*de()),oe.setMode(F.LINES)):oe.setMode(F.TRIANGLES);else if(k.isLine){let Tt=W.linewidth;Tt===void 0&&(Tt=1),Lt.setLineWidth(Tt*de()),k.isLineSegments?oe.setMode(F.LINES):k.isLineLoop?oe.setMode(F.LINE_LOOP):oe.setMode(F.LINE_STRIP)}else k.isPoints?oe.setMode(F.POINTS):k.isSprite&&oe.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)oe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Tt=k._multiDrawStarts,gi=k._multiDrawCounts,ae=k._multiDrawCount,Gn=bt?J.get(bt).bytesPerElement:1,Ks=Pt.get(W).currentProgram.getUniforms();for(let vn=0;vn<ae;vn++)Ks.setValue(F,"_gl_DrawID",vn),oe.render(Tt[vn]/Gn,gi[vn])}else if(k.isInstancedMesh)oe.renderInstances(te,Me,k.count);else if(G.isInstancedBufferGeometry){let Tt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,gi=Math.min(G.instanceCount,Tt);oe.renderInstances(te,Me,gi)}else oe.render(te,Me)};function ce(w,B,G){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,da(w,B,G),w.side=ri,w.needsUpdate=!0,da(w,B,G),w.side=dn):da(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),p=jt.get(G),p.init(B),_.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==G&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let it=k.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let Mt=it[ft];ce(Mt,G,k),W.add(Mt)}else ce(it,G,k),W.add(it)}),_.pop(),p=null,W},this.compileAsync=function(w,B,G=null){let W=this.compile(w,B,G);return new Promise(k=>{function it(){if(W.forEach(function(ft){Pt.get(ft).currentProgram.isReady()&&W.delete(ft)}),W.size===0){k(w);return}setTimeout(it,10)}$t.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Vn=null;function mi(w){Vn&&Vn(w)}function Od(){ys.stop()}function Fd(){ys.start()}let ys=new Cm;ys.setAnimationLoop(mi),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(w){Vn=w,Y.setAnimationLoop(w),w===null?ys.stop():ys.start()},Y.addEventListener("sessionstart",Od),Y.addEventListener("sessionend",Fd),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,R),p=jt.get(w,_.length),p.init(B),_.push(p),rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(rt),vt=this.localClippingEnabled,nt=et.init(this.clippingPlanes,vt),g=mt.get(w,y.length),g.init(),y.push(g),Y.enabled===!0&&Y.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&Zl(it,B,-1/0,v.sortObjects)}Zl(w,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ot,pt),Ut=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ut&&Dt.addToRenderList(g,w),this.info.render.frame++,nt===!0&&et.beginShadows();let G=p.state.shadowsArray;xt.render(G,w,B),nt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){let it=B.cameras;if(k.length>0)for(let ft=0,Mt=it.length;ft<Mt;ft++){let bt=it[ft];kd(W,k,w,bt)}Ut&&Dt.render(w);for(let ft=0,Mt=it.length;ft<Mt;ft++){let bt=it[ft];Bd(g,w,bt,bt.viewport)}}else k.length>0&&kd(W,k,w,B),Ut&&Dt.render(w),Bd(g,w,B);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,B),ge.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],nt===!0&&et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Zl(w,B,G,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){W&&Ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(rt);let ft=K.update(w),Mt=w.material;Mt.visible&&g.push(w,ft,Mt,G,Ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let ft=K.update(w),Mt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ct.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ct.copy(ft.boundingSphere.center)),Ct.applyMatrix4(w.matrixWorld).applyMatrix4(rt)),Array.isArray(Mt)){let bt=ft.groups;for(let kt=0,Ht=bt.length;kt<Ht;kt++){let St=bt[kt],te=Mt[St.materialIndex];te&&te.visible&&g.push(w,ft,te,G,Ct.z,St)}}else Mt.visible&&g.push(w,ft,Mt,G,Ct.z,null)}}let it=w.children;for(let ft=0,Mt=it.length;ft<Mt;ft++)Zl(it[ft],B,G,W)}function Bd(w,B,G,W){let k=w.opaque,it=w.transmissive,ft=w.transparent;p.setupLightsView(G),nt===!0&&et.setGlobalState(v.clippingPlanes,G),W&&Lt.viewport(L.copy(W)),k.length>0&&fa(k,B,G),it.length>0&&fa(it,B,G),ft.length>0&&fa(ft,B,G),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function kd(w,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ci(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?Fo:Ri,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let it=p.state.transmissionRenderTarget[W.id],ft=W.viewport||L;it.setSize(ft.z,ft.w);let Mt=v.getRenderTarget();v.setRenderTarget(it),v.getClearColor(V),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Ut&&Dt.render(G);let bt=v.toneMapping;v.toneMapping=si;let kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),nt===!0&&et.setGlobalState(v.clippingPlanes,W),fa(w,G,W),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let St=0,te=B.length;St<te;St++){let xe=B[St],Me=xe.object,gn=xe.geometry,oe=xe.material,Tt=xe.group;if(oe.side===dn&&Me.layers.test(W.layers)){let gi=oe.side;oe.side=ln,oe.needsUpdate=!0,zd(Me,G,W,gn,oe,Tt),oe.side=gi,oe.needsUpdate=!0,Ht=!0}}Ht===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}v.setRenderTarget(Mt),v.setClearColor(V,$),kt!==void 0&&(W.viewport=kt),v.toneMapping=bt}function fa(w,B,G){let W=B.isScene===!0?B.overrideMaterial:null;for(let k=0,it=w.length;k<it;k++){let ft=w[k],Mt=ft.object,bt=ft.geometry,kt=W===null?ft.material:W,Ht=ft.group;Mt.layers.test(G.layers)&&zd(Mt,B,G,bt,kt,Ht)}}function zd(w,B,G,W,k,it){w.onBeforeRender(v,B,G,W,k,it),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,B,G,W,w,it),k.transparent===!0&&k.side===dn&&k.forceSinglePass===!1?(k.side=ln,k.needsUpdate=!0,v.renderBufferDirect(G,B,W,k,w,it),k.side=ri,k.needsUpdate=!0,v.renderBufferDirect(G,B,W,k,w,it),k.side=dn):v.renderBufferDirect(G,B,W,k,w,it),w.onAfterRender(v,B,G,W,k,it)}function da(w,B,G){B.isScene!==!0&&(B=qt);let W=Pt.get(w),k=p.state.lights,it=p.state.shadowsArray,ft=k.state.version,Mt=wt.getParameters(w,k.state,it,B,G),bt=wt.getProgramCacheKey(Mt),kt=W.programs;W.environment=w.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",zt),kt=new Map,W.programs=kt);let Ht=kt.get(bt);if(Ht!==void 0){if(W.currentProgram===Ht&&W.lightsStateVersion===ft)return Vd(w,Mt),Ht}else Mt.uniforms=wt.getUniforms(w),w.onBeforeCompile(Mt,v),Ht=wt.acquireProgram(Mt,bt),kt.set(bt,Ht),W.uniforms=Mt.uniforms;let St=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=et.uniform),Vd(w,Mt),W.needsLights=bg(w),W.lightsStateVersion=ft,W.needsLights&&(St.ambientLightColor.value=k.state.ambient,St.lightProbe.value=k.state.probe,St.directionalLights.value=k.state.directional,St.directionalLightShadows.value=k.state.directionalShadow,St.spotLights.value=k.state.spot,St.spotLightShadows.value=k.state.spotShadow,St.rectAreaLights.value=k.state.rectArea,St.ltc_1.value=k.state.rectAreaLTC1,St.ltc_2.value=k.state.rectAreaLTC2,St.pointLights.value=k.state.point,St.pointLightShadows.value=k.state.pointShadow,St.hemisphereLights.value=k.state.hemi,St.directionalShadowMap.value=k.state.directionalShadowMap,St.directionalShadowMatrix.value=k.state.directionalShadowMatrix,St.spotShadowMap.value=k.state.spotShadowMap,St.spotLightMatrix.value=k.state.spotLightMatrix,St.spotLightMap.value=k.state.spotLightMap,St.pointShadowMap.value=k.state.pointShadowMap,St.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ht,W.uniformsList=null,Ht}function Hd(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Vd(w,B){let G=Pt.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function vg(w,B,G,W,k){B.isScene!==!0&&(B=qt),A.resetTextureUnits();let it=B.fog,ft=W.isMeshStandardMaterial?B.environment:null,Mt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hn,bt=(W.isMeshStandardMaterial?z:S).get(W.envMap||ft),kt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ht=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!G.morphAttributes.position,te=!!G.morphAttributes.normal,xe=!!G.morphAttributes.color,Me=si;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Me=v.toneMapping);let gn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=gn!==void 0?gn.length:0,Tt=Pt.get(W),gi=p.state.lights;if(nt===!0&&(vt===!0||w!==M)){let Ln=w===M&&W.id===b;et.setState(W,w,Ln)}let ae=!1;W.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==gi.state.version||Tt.outputColorSpace!==Mt||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==bt||W.fog===!0&&Tt.fog!==it||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==et.numPlanes||Tt.numIntersection!==et.numIntersection)||Tt.vertexAlphas!==kt||Tt.vertexTangents!==Ht||Tt.morphTargets!==St||Tt.morphNormals!==te||Tt.morphColors!==xe||Tt.toneMapping!==Me||Tt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Tt.__version=W.version);let Gn=Tt.currentProgram;ae===!0&&(Gn=da(W,B,k));let Ks=!1,vn=!1,ao=!1,be=Gn.getUniforms(),ei=Tt.uniforms;if(Lt.useProgram(Gn.program)&&(Ks=!0,vn=!0,ao=!0),W.id!==b&&(b=W.id,vn=!0),Ks||M!==w){Lt.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),Cx(ct),Ix(ct),be.setValue(F,"projectionMatrix",ct)):be.setValue(F,"projectionMatrix",w.projectionMatrix),be.setValue(F,"viewMatrix",w.matrixWorldInverse);let qi=be.map.cameraPosition;qi!==void 0&&qi.setValue(F,Et.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&be.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&be.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,vn=!0,ao=!0)}if(k.isSkinnedMesh){be.setOptional(F,k,"bindMatrix"),be.setOptional(F,k,"bindMatrixInverse");let Ln=k.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),be.setValue(F,"boneTexture",Ln.boneTexture,A))}k.isBatchedMesh&&(be.setOptional(F,k,"batchingTexture"),be.setValue(F,"batchingTexture",k._matricesTexture,A),be.setOptional(F,k,"batchingIdTexture"),be.setValue(F,"batchingIdTexture",k._indirectTexture,A),be.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&be.setValue(F,"batchingColorTexture",k._colorsTexture,A));let co=G.morphAttributes;if((co.position!==void 0||co.normal!==void 0||co.color!==void 0)&&Bt.update(k,G,Gn),(vn||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,be.setValue(F,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ei.envMap.value=bt,ei.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(ei.envMapIntensity.value=B.environmentIntensity),vn&&(be.setValue(F,"toneMappingExposure",v.toneMappingExposure),Tt.needsLights&&Mg(ei,ao),it&&W.fog===!0&&ht.refreshFogUniforms(ei,it),ht.refreshMaterialUniforms(ei,W,q,tt,p.state.transmissionRenderTarget[w.id]),Mr.upload(F,Hd(Tt),ei,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Mr.upload(F,Hd(Tt),ei,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&be.setValue(F,"center",k.center),be.setValue(F,"modelViewMatrix",k.modelViewMatrix),be.setValue(F,"normalMatrix",k.normalMatrix),be.setValue(F,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Ln=W.uniformsGroups;for(let qi=0,Yi=Ln.length;qi<Yi;qi++){let Gd=Ln[qi];U.update(Gd,Gn),U.bind(Gd,Gn)}}return Gn}function Mg(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function bg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,G){Pt.get(w.texture).__webglTexture=B,Pt.get(w.depthTexture).__webglTexture=G;let W=Pt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let G=Pt.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,G=0){R=w,E=B,T=G;let W=!0,k=null,it=!1,ft=!1;if(w){let bt=Pt.get(w);if(bt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(bt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(bt.__hasExternalTextures)A.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let St=w.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&Pt.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ft=!0);let Ht=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?k=Ht[B][G]:k=Ht[B],it=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?k=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?k=Ht[G]:k=Ht,L.copy(w.viewport),D.copy(w.scissor),N=w.scissorTest}else L.copy(st).multiplyScalar(q).floor(),D.copy(Gt).multiplyScalar(q).floor(),N=ne;if(Lt.bindFramebuffer(F.FRAMEBUFFER,k)&&W&&Lt.drawBuffers(w,k),Lt.viewport(L),Lt.scissor(D),Lt.setScissorTest(N),it){let bt=Pt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,G)}else if(ft){let bt=Pt.get(w.texture),kt=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,G||0,kt)}b=-1},this.readRenderTargetPixels=function(w,B,G,W,k,it,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){Lt.bindFramebuffer(F.FRAMEBUFFER,Mt);try{let bt=w.texture,kt=bt.format,Ht=bt.type;if(!Yt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&G>=0&&G<=w.height-k&&F.readPixels(B,G,W,k,Wt.convert(kt),Wt.convert(Ht),it)}finally{let bt=R!==null?Pt.get(R).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,W,k,it,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){let bt=w.texture,kt=bt.format,Ht=bt.type;if(!Yt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-W&&G>=0&&G<=w.height-k){Lt.bindFramebuffer(F.FRAMEBUFFER,Mt);let St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,it.byteLength,F.STREAM_READ),F.readPixels(B,G,W,k,Wt.convert(kt),Wt.convert(Ht),0);let te=R!==null?Pt.get(R).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,te);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rx(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,it),F.deleteBuffer(St),F.deleteSync(xe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,G=0){w.isTexture!==!0&&(Mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-G),k=Math.floor(w.image.width*W),it=Math.floor(w.image.height*W),ft=B!==null?B.x:0,Mt=B!==null?B.y:0;A.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,ft,Mt,k,it),Lt.unbindTexture()},this.copyTextureToTexture=function(w,B,G=null,W=null,k=0){w.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],B=arguments[2],k=arguments[3]||0,G=null);let it,ft,Mt,bt,kt,Ht,St,te,xe,Me=w.isCompressedTexture?w.mipmaps[k]:w.image;G!==null?(it=G.max.x-G.min.x,ft=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,bt=G.min.x,kt=G.min.y,Ht=G.isBox3?G.min.z:0):(it=Me.width,ft=Me.height,Mt=Me.depth||1,bt=0,kt=0,Ht=0),W!==null?(St=W.x,te=W.y,xe=W.z):(St=0,te=0,xe=0);let gn=Wt.convert(B.format),oe=Wt.convert(B.type),Tt;B.isData3DTexture?(A.setTexture3D(B,0),Tt=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Tt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Tt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let gi=F.getParameter(F.UNPACK_ROW_LENGTH),ae=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Gn=F.getParameter(F.UNPACK_SKIP_PIXELS),Ks=F.getParameter(F.UNPACK_SKIP_ROWS),vn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,bt),F.pixelStorei(F.UNPACK_SKIP_ROWS,kt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ht);let ao=w.isDataArrayTexture||w.isData3DTexture,be=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ei=Pt.get(w),co=Pt.get(B),Ln=Pt.get(ei.__renderTarget),qi=Pt.get(co.__renderTarget);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<Mt;Yi++)ao&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,k,Ht+Yi),w.isDepthTexture?(be&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,k,xe+Yi),F.blitFramebuffer(bt,kt,it,ft,St,te,it,ft,F.DEPTH_BUFFER_BIT,F.NEAREST)):be?F.copyTexSubImage3D(Tt,k,St,te,xe+Yi,bt,kt,it,ft):F.copyTexSubImage2D(Tt,k,St,te,xe+Yi,bt,kt,it,ft);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else be?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Tt,k,St,te,xe,it,ft,Mt,gn,oe,Me.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,k,St,te,xe,it,ft,Mt,gn,Me.data):F.texSubImage3D(Tt,k,St,te,xe,it,ft,Mt,gn,oe,Me):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,St,te,it,ft,gn,oe,Me.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,St,te,Me.width,Me.height,gn,Me.data):F.texSubImage2D(F.TEXTURE_2D,k,St,te,it,ft,gn,oe,Me);F.pixelStorei(F.UNPACK_ROW_LENGTH,gi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Gn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ks),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vn),k===0&&B.generateMipmaps&&F.generateMipmap(Tt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,G=null,W=null,k=0){return w.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,w=arguments[2],B=arguments[3],k=arguments[4]||0),Mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,G,W,k)},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Lt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var oc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ur=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new C,Ps=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Po=class extends pn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ur,po=new C,fr=new C,dr=new C,pr=new It,mo=new It,Nm=new At,Na=new C,go=new C,Ua=new C,Xp=new It,Sh=new It,qp=new It,ac=class extends Se{constructor(t=new Po){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ur(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Ps(n,3,0,!1)),ur.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=ur,this.material=t,this.center=new It(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oa(Na.set(-.5,-.5,0),dr,o,fr,s,r),Oa(go.set(.5,-.5,0),dr,o,fr,s,r),Oa(Ua.set(.5,.5,0),dr,o,fr,s,r),Xp.set(0,0),Sh.set(1,0),qp.set(1,1);let a=t.ray.intersectTriangle(Na,go,Ua,!1,po);if(a===null&&(Oa(go.set(-.5,.5,0),dr,o,fr,s,r),Sh.set(0,1),a=t.ray.intersectTriangle(Na,Ua,go,!1,po),a===null))return;let c=t.ray.origin.distanceTo(po);c<t.near||c>t.far||e.push({distance:c,point:po.clone(),uv:es.getInterpolation(po,Na,go,Ua,Xp,Sh,qp,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Oa(i,t,e,n,s,r){pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(mo.x=r*pr.x-s*pr.y,mo.y=s*pr.x+r*pr.y):mo.copy(pr),i.copy(t),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4(Nm)}var Yp=new C,$p=new ie,Zp=new ie,wb=new C,Kp=new At,Fa=new C,wh=new Sn,Jp=new At,Th=new Ir,cc=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$d,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(s),t.ray.intersectsSphere(wh)!==!1&&(Jp.copy(s).invert(),Th.copy(t.ray).applyMatrix4(Jp),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Th)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$p.fromBufferAttribute(s.attributes.skinIndex,t),Zp.fromBufferAttribute(s.attributes.skinWeight,t),Yp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Zp.getComponent(r);if(o!==0){let a=$p.getComponent(r);Kp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(wb.copy(Yp).applyMatrix4(Kp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Lo=class extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}},lc=class extends Be{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qe,h=qe,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jp=new At,Tb=new At,hc=class i{constructor(t=[],e=[]){this.uuid=Zn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Tb;jp.multiplyMatrices(a,e[r]),jp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new lc(e,t,t,Nn,$n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lo),this.bones.push(o),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ii=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new At,Qp=new At,Ba=[],tm=new Un,Eb=new At,xo=new Qt,_o=new Sn,xn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),tm.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(tm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),_o.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Qp.multiplyMatrices(n,mr),xo.matrixWorld=Qp,xo.raycast(t,Ba);for(let o=0,a=Ba.length;o<a;o++){let c=Ba[o];c.instanceId=r,c.object=this,e.push(c)}Ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lc(new Float32Array(s*this.count),s,this.count,Ju,$n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Do=class extends pn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},uc=new C,fc=new C,em=new At,yo=new Ir,ka=new Sn,Eh=new C,nm=new C,Or=class extends Se{constructor(t=new Ae,e=new Do){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)uc.fromBufferAttribute(e,s-1),fc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=uc.distanceTo(fc);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;em.copy(s).invert(),yo.copy(t.ray).applyMatrix4(em);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),_=za(this,t,yo,c,p,y);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=za(this,t,yo,c,x,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=za(this,t,yo,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=za(this,t,yo,c,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function za(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(uc.fromBufferAttribute(o,s),fc.fromBufferAttribute(o,r),e.distanceSqToSegment(uc,fc,Eh,nm)>n)return;Eh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eh);if(!(c<t.near||c>t.far))return{distance:c,point:nm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var im=new C,sm=new C,dc=class extends Or{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)im.fromBufferAttribute(e,s),sm.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+im.distanceTo(sm);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pc=class extends Or{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ls=class extends pn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rm=new At,Lu=new Ir,Ha=new Sn,Va=new C,Fr=class extends Se{constructor(t=new Ae,e=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;rm.copy(s).invert(),Lu.copy(t.ray).applyMatrix4(rm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Va.fromBufferAttribute(u,g),om(Va,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Va.fromBufferAttribute(u,m),om(Va,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function om(i,t,e,n,s,r,o){let a=Lu.distanceSqToPoint(i);if(a<e){let c=new C;Lu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mc=class extends Be{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=qe,this.minFilter=qe,this.generateMipmaps=!1,this.needsUpdate=!0}};var Pi=class extends Be{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Du=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new At;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function rf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ga=new C,Ah=new rf,Rh=new rf,Ch=new rf,gc=class extends Du{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ga.subVectors(s[0],s[1]).add(s[0]),l=Ga);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ah.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Rh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Ch.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Rh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ch.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ah.calc(c),Rh.calc(c),Ch.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Br=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(d,2));function y(){let v=new C,I=new C,E=0,T=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,L=M*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,V=N*c+a,$=Math.sin(V),X=Math.cos(V);I.x=L*$,I.y=-M*n+g,I.z=L*X,u.push(I.x,I.y,I.z),v.set($,T,X).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-M),b.push(m++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],L=x[b+1][R],D=x[b+1][R+1],N=x[b][R+1];(t>0||b!==0)&&(h.push(M,L,N),E+=3),(e>0||b!==r-1)&&(h.push(L,D,N),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){let I=m,E=new It,T=new C,R=0,b=v===!0?t:e,M=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let V=D/s*c+a,$=Math.cos(V),X=Math.sin(V);T.x=b*X,T.y=g*M,T.z=b*$,u.push(T.x,T.y,T.z),f.push(0,M,0),E.x=$*.5+.5,E.y=X*.5*M+.5,d.push(E.x,E.y),m++}for(let D=0;D<s;D++){let N=I+D,V=L+D;v===!0?h.push(V,V+1,N):h.push(V+1,V,N),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xc=class i extends Br{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nu=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new C,v=new C,I=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],I),c(_,v,I,y)}function c(y,_,v,I){let E=I+1,T=[];for(let R=0;R<=E;R++){T[R]=[];let b=y.clone().lerp(v,R/E),M=_.clone().lerp(v,R/E),L=E-R;for(let D=0;D<=L;D++)D===0&&R===E?T[R][D]=b:T[R][D]=b.clone().lerp(M,D/L)}for(let R=0;R<E;R++)for(let b=0;b<2*(E-R)-1;b++){let M=Math.floor(b/2);b%2===0?(f(T[R][M+1]),f(T[R+1][M]),f(T[R][M])):(f(T[R][M+1]),f(T[R+1][M+1]),f(T[R+1][M]))}}function l(y){let _=new C;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new C;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;o.push(v,1-I)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],I=o[y+4],E=Math.max(_,v,I),T=Math.min(_,v,I);E>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let y=new C,_=new C,v=new C,I=new C,E=new It,T=new It,R=new It;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),I.copy(y).add(_).add(v).divideScalar(3);let L=g(I);x(E,M+0,y,L),x(T,M+2,_,L),x(R,M+4,v,L)}}function x(y,_,v,I){I<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=I/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var No=class i extends Nu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var kr=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,f=new C,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let E=I/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],I=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,E),(p!==n-1||c<Math.PI)&&d.push(v,I,E)}this.setIndex(d),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class extends pn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},An=class extends En{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var oi=class extends pn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ab(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rb(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function am(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function Um(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uu=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zd,endingEnd:Zd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kd:r=t,a=2*e-n;break;case Jd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kd:o=t,c=2*n-e;break;case Jd:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+y*o[l+I]+_*o[c+I]+v*o[u+I];return r}},Ou=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Fu=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case Kl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ab(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Rr;var os=class extends Fn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ar;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Fn{};_c.prototype.ValueTypeName="color";var Li=class extends Fn{};Li.prototype.ValueTypeName="number";var Bu=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Di=class extends Fn{InterpolantFactoryMethodLinear(t){return new Bu(this.times,this.values,this.getValueSize(),t)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Fn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ar;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Fn{};Ni.prototype.ValueTypeName="vector";var yc=class{constructor(t="",e=-1,n=[],s=tx){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Ib(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Rb(c);c=am(c,1,h),l=am(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Li(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Um(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Li(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Ni,d+".position",f,"pos",s),n(Di,d+".quaternion",f,"rot",s),n(Ni,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Cb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return _c;case"quaternion":return Di;case"bool":case"boolean":return os;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ib(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Cb(i.type);if(i.times===void 0){let e=[],n=[];Um(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var ns={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ku=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},of=new ku,Ui=class{constructor(t){this.manager=t!==void 0?t:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},zu=class extends Error{constructor(t,e){super(t),this.response=e}},Uo=class extends Ui{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ns.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(bi[t]!==void 0){bi[t].push({onLoad:e,onProgress:n,onError:s});return}bi[t]=[],bi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=bi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let I=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,T=h.length;E<T;E++){let R=h[E];R.onProgress&&R.onProgress(I)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new zu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ns.add(t,l);let h=bi[t];delete bi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=bi[t];if(h===void 0)throw this.manager.itemError(t),l;delete bi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Hu=class extends Ui{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ns.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Co("img");function c(){h(),ns.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var vc=class extends Ui{constructor(t){super(t)}load(t,e,n,s){let r=new Be,o=new Hu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},zr=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Mc=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ih=new At,cm=new C,lm=new C,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cm.setFromMatrixPosition(t.matrixWorld),e.position.copy(cm),lm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lm),e.updateMatrixWorld(),Ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vu=class extends Oo{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Cr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},bc=class extends zr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hm=new At,vo=new C,Ph=new C,Gu=class extends Oo{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vo.setFromMatrixPosition(t.matrixWorld),n.position.copy(vo),Ph.copy(n.position),Ph.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ph),n.updateMatrixWorld(),s.makeTranslation(-vo.x,-vo.y,-vo.z),hm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hm)}},Sc=class extends zr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wu=class extends Oo{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Wu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cs=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var wc=class extends Ui{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ns.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ns.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),ns.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});ns.add(t,c),r.manager.itemStart(t)}};var Tc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=um(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=um();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function um(){return performance.now()}var af="\\[\\]\\.:\\/",Pb=new RegExp("["+af+"]","g"),cf="[^"+af+"]",Lb="[^"+af.replace("\\.","")+"]",Db=/((?:WC+[\/:])*)/.source.replace("WC",cf),Nb=/(WCOD+)?/.source.replace("WCOD",Lb),Ub=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),Ob=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),Fb=new RegExp("^"+Db+Nb+Ub+Ob+"$"),Bb=["material","materials","bones","map"],Xu=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pb,"")}static parseTrackName(t){let e=Fb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Xu;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ye=8,Rn=1.6,gt=15;function lf(i){Ye=i.half,gt=i.wall}var Kn={day:{name:"\u0413\u043E\u0440\u043D\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430",about:"1,8 \u043A\u043C \xB7 \u0433\u043E\u0440\u043E\u0434, \u0433\u043E\u0440\u044B, \u043F\u043E\u0434\u0437\u0435\u043C\u043A\u0430",control:[[-200,0,-150],[0,2,-175],[200,6,-150],[285,10,-60],[265,13,60],[180,9,125],[100,4,95],[35,2,150],[60,6,240],[-40,11,285],[-185,8,235],[-265,4,120],[-235,1,10],[-285,0,-85]],tunnels:[{a:735,in:782,out:888,b:935,depth:7}],ramps:[{i:192,off:-3.7,w:5.4,len:11,h:1.7},{i:218,off:3.7,w:5.4,len:11,h:1.7},{i:966,off:0,w:6,len:10,h:1.3}]},canyon:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043A\u0430\u043D\u044C\u043E\u043D",about:"2,2 \u043A\u043C \xB7 \u0441\u043A\u0430\u043B\u044B, \u0430\u0440\u043A\u0438, \u043F\u043E\u0434\u0437\u0435\u043C\u043A\u0430",control:[[-230,0,-150],[-40,0,-175],[150,4,-170],[290,12,-110],[300,20,10],[190,22,60],[130,16,140],[215,12,230],[170,14,330],[30,18,350],[-60,14,260],[-50,8,140],[-150,5,70],[-260,6,130],[-370,4,90],[-390,1,-30],[-330,0,-120]],tunnels:[{a:1268,in:1304,out:1392,b:1428,depth:6}],ramps:[{i:205,off:3.7,w:5.4,len:11,h:1.8},{i:236,off:-3.7,w:5.4,len:11,h:1.8},{i:798,off:0,w:6,len:10,h:1.3}]},snow:{name:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B",about:"3 \u043A\u043C \xB7 \u0441\u043D\u0435\u0433, \u0441\u043A\u043E\u043B\u044C\u0437\u043A\u043E, \u0447\u0451\u0440\u043D\u044B\u0439 \u0445\u043E\u0434",half:11,wall:18.5,grip:.74,laps:2,control:[[-290,0,-215],[-80,4,-240],[120,10,-200],[300,16,-240],[430,22,-120],[390,30,30],[240,34,70],[205,30,200],[340,24,310],[260,18,430],[60,16,400],[-60,22,260],[-180,26,330],[-340,16,300],[-450,8,150],[-370,4,20],[-420,0,-110]],tunnels:[{a:1424,in:1460,out:1592,b:1628,depth:7,dark:!0,split:!0}],ramps:[{i:190,off:-5,w:6.4,len:11,h:1.7},{i:224,off:5,w:6.4,len:11,h:1.7},{i:1096,off:0,w:6.4,len:11,h:1.3}],pads:[{i:90,off:0,w:4.6,len:36},{i:1500,off:-5.8,w:4.6,len:36},{i:330,off:5,w:4.6,len:36}]},drift:{name:"\u041E\u0441\u0435\u043D\u043D\u0438\u0439 \u0441\u0435\u0440\u043F\u0430\u043D\u0442\u0438\u043D",about:"2,8 \u043A\u043C \xB7 \u0434\u0440\u0438\u0444\u0442, \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B, \u0447\u0451\u0440\u043D\u044B\u0439 \u0445\u043E\u0434",half:11,wall:18.5,grip:.92,laps:2,control:[[-260,0,-200],[0,2,-220],[240,6,-200],[310,10,-130],[230,14,-60],[0,18,-70],[-130,22,-50],[-160,26,20],[-90,30,85],[80,34,70],[240,38,70],[320,40,140],[250,38,215],[60,32,205],[-100,26,225],[-250,18,190],[-340,10,60],[-350,4,-90]],tunnels:[{a:1304,in:1340,out:1500,b:1536,depth:7,dark:!0,split:!0}],ramps:[{i:150,off:5,w:6.4,len:11,h:1.7},{i:560,off:0,w:6.4,len:11,h:1.3},{i:930,off:-5,w:6.4,len:11,h:1.5},{i:1660,off:5,w:6.4,len:11,h:1.7}],pads:[{i:60,off:0,w:4.6,len:36},{i:1390,off:5.8,w:4.6,len:36},{i:1010,off:0,w:4.6,len:36},{i:1760,off:-4,w:4.6,len:36}]},peak:{name:"\u0413\u043E\u0440\u043D\u0430\u044F \u0432\u0435\u0440\u0448\u0438\u043D\u0430",about:"3,4 \u043A\u043C \xB7 \u043F\u043E\u0434\u044A\u0451\u043C, \u043E\u0431\u0440\u044B\u0432\u044B, 2 \u0447\u0451\u0440\u043D\u044B\u0445 \u0445\u043E\u0434\u0430",half:10.5,wall:18,laps:2,control:[[-320,0,-260],[-60,8,-300],[200,22,-280],[400,38,-180],[430,52,20],[290,62,110],[110,68,50],[-20,70,150],[60,66,300],[240,58,350],[270,46,490],[70,36,540],[-140,28,450],[-250,22,300],[-420,14,260],[-490,8,60],[-450,2,-140]],tunnels:[{a:1400,in:1436,out:1560,b:1596,depth:7,dark:!0,split:!0},{a:1960,in:1994,out:2090,b:2124,depth:6,dark:!0}],ramps:[{i:190,off:-5,w:6.4,len:11,h:1.7},{i:226,off:5,w:6.4,len:11,h:1.7},{i:1664,off:0,w:6.4,len:11,h:1.7},{i:2180,off:-4,w:6.4,len:11,h:1.7}],pads:[{i:420,off:0,w:4.6,len:36},{i:1480,off:-5.8,w:4.6,len:36},{i:2030,off:0,w:4.6,len:36}]},coast:{name:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0431\u0435\u0440\u0435\u0433",about:"4,9 \u043A\u043C \xB7 \u043C\u043E\u0440\u0435, \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, 2 \u0447\u0451\u0440\u043D\u044B\u0445 \u0445\u043E\u0434\u0430",half:11.5,wall:19,laps:2,control:[[-600,0,-300],[-300,2,-380],[0,4,-330],[260,8,-400],[560,10,-340],[700,8,-120],[620,6,80],[420,10,130],[380,14,300],[560,12,460],[420,8,620],[120,6,580],[-60,10,420],[-260,12,470],[-460,8,600],[-680,4,480],[-640,2,240],[-460,4,100],[-560,2,-60],[-720,0,-160]],tunnels:[{a:1640,in:1676,out:1830,b:1866,depth:7,dark:!0,split:!0},{a:2130,in:2164,out:2270,b:2304,depth:6,dark:!0}],ramps:[{i:260,off:-5.5,w:6.4,len:11,h:1.7},{i:296,off:5.5,w:6.4,len:11,h:1.7},{i:800,off:0,w:6.4,len:11,h:2},{i:1946,off:0,w:6.4,len:11,h:1.7},{i:2430,off:4,w:6.4,len:11,h:1.7}],pads:[{i:120,off:0,w:4.6,len:36},{i:620,off:-5,w:4.6,len:36},{i:1740,off:5.8,w:4.6,len:36},{i:2210,off:0,w:4.6,len:36},{i:2920,off:0,w:4.6,len:36}]}},hf=Object.keys(Kn);function He(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}var Ns=class{constructor(t="day"){this.id=Kn[t]?t:"day",this.map=Kn[this.id],this.tunnels=this.map.tunnels,this.ramps=this.map.ramps,this.pads=this.map.pads||[],this.half=this.map.half||8,this.wall=this.map.wall||15,this.grip=this.map.grip||1,this.laps=this.map.laps||3;let e=this.map.control.map(([h,u,f])=>new C(h,u,f));this.curve=new gc(e,!0,"centripetal"),this.length=this.curve.getLength();let n=this.N=Math.round(this.length/1.5);this.seg=this.length/n,this.pts=this.curve.getSpacedPoints(n).slice(0,n);for(let h of this.tunnels)for(let u=h.a;u<=h.b;u++)this.pts[u].y-=h.depth*He(h.a,h.in+8,u)*(1-He(h.out-8,h.b,u));this.tan=[],this.side=[];for(let h=0;h<n;h++){let u=this.pts[(h-1+n)%n],f=this.pts[(h+1)%n],d=new C(f.x-u.x,0,f.z-u.z).normalize();this.tan.push(d),this.side.push(new C(d.z,0,-d.x))}let s=h=>Math.atan2(h.x,h.z);this.curv=[];for(let h=0;h<n;h++){let u=s(this.tan[(h+3)%n])-s(this.tan[(h-3+n)%n]);this.curv.push(Math.atan2(Math.sin(u),Math.cos(u))/(6*this.seg))}this.corner=this.curv.map((h,u)=>{let f=0;for(let d=-14;d<=14;d++)f=Math.max(f,Math.abs(this.curv[(u+d+n)%n]));return He(1/110,1/55,f)});let r=1/0,o=-1/0,a=1/0,c=-1/0,l=1/0;for(let h of this.pts)r=Math.min(r,h.x),o=Math.max(o,h.x),a=Math.min(a,h.z),c=Math.max(c,h.z),l=Math.min(l,h.y);this.bounds={minX:r,maxX:o,minZ:a,maxZ:c},this.cx=(r+o)/2,this.cz=(a+c)/2,this.groundY=l-.6}at(t,e,n=0){let s=this.pts[t],r=this.side[t];return new C(s.x+r.x*e,s.y+n,s.z+r.z*e)}rampAt(t,e,n){for(let s of this.ramps){let r=(t-s.i)*this.seg+e;if(r<=0||r>=s.len)continue;let o=s.w/2-Math.abs(n-s.off);if(!(o<=0))return s.h*(r/s.len)**1.25*Math.min(1,o/.5)}return 0}under(t){return this.tunnels.find(e=>t>=e.in&&t<=e.out)}splitAt(t){let e=this.under(t);return e&&e.split?1*Math.max(0,Math.min(1,(t-e.in-10)/9,(e.out-10-t)/9)):0}splitAhead(t){return this.tunnels.some(e=>e.split&&t>e.in-45&&t<e.out-6)}padAt(t,e,n){return this.pads.some(s=>{let r=(t-s.i)*this.seg+e;return r>0&&r<s.len&&Math.abs(n-s.off)<s.w/2})}isCurb(t){return this.corner[t]>.3}project(t,e,n=-1){let s=this.N,r=0,o=1/0;if(n>=0)for(let p=-30;p<=30;p++){let y=(n+p+s)%s,_=this.pts[y],v=(_.x-t)**2+(_.z-e)**2;v<o&&(o=v,r=y)}(n<0||o>900)&&({best:r,bd:o}=this.nearestGlobal(t,e));let a=this.pts[r],c=this.tan[r],l=this.side[r],h=t-a.x,u=e-a.z,f=h*c.x+u*c.z,d=h*l.x+u*l.z,m=this.pts[(r+1)%s],x=this.pts[(r-1+s)%s],g=(m.y-x.y)/(2*this.seg);return{i:r,off:d,along:f,y:a.y+g*f,slope:g,t:c,s:l}}nearestGlobal(t,e){let n=this.N,s=0,r=1/0;for(let a=0;a<n;a+=4){let c=this.pts[a],l=(c.x-t)**2+(c.z-e)**2;l<r&&(r=l,s=a)}let o=s;for(let a=-4;a<=4;a++){let c=(o+a+n)%n,l=this.pts[c],h=(l.x-t)**2+(l.z-e)**2;h<r&&(r=h,s=c)}return{best:s,bd:r}}gridPose(t){let e=Math.floor(t/2),n=t%2,s=8+e*9,r=(-Math.round(s/this.seg)%this.N+this.N)%this.N,o=this.tan[r];return{pos:this.at(r,n?3.4:-3.4,0),yaw:Math.atan2(o.x,o.z),i:r}}ranges(t){let e=this.N,n=[],s=-1;for(let r=0;r<=e;r++){let o=r<e&&t(r);o&&s<0&&(s=r),!o&&s>=0&&(n.push([s,r-s]),s=-1)}return n}};var Bm={skyTop:684e3,skyMid:3120372,skyLow:11132152,cloud:16777215,road:6053734,roadDark:5461597,shoulder:8092798,apron:8685452,pave:13882059,paveDark:12763837,line:16777215,center:16762394,ink:1843760,red:14689838,white:16250092,rail:13226198,railDark:9279392,grass:7320124,grassDark:5215794,grassDry:10730828,verge:8700743,sand:15126419,rock:9667183,rockDark:7562840,snow:16514559,mid:8231498,high:9410477,pineTop:3443280,water:1688518,waterDeep:826804,poplar:4165423,poplarLight:6073141,trunk:8016435,pine:2914885,bush:5742902,wallA:15979914,wallB:15774860,wallC:16181968,wallD:15044460,roof:11883066,window:2785175,frame:4481164,door:9065008,dome:1484725,tile:1929144,green:3116878},Lc={day:{fog:11132152,fogNear:260,fogFar:1500,sky:14478591,bounce:11578260,hemi:1.8,sun:16773330,sunPower:2.8},snow:{fog:14674676,fogNear:160,fogFar:1250,sky:15397887,bounce:12175064,hemi:1.95,sun:16774112,sunPower:2.3,air:{color:16777215,size:.2,fall:5,drift:2},dust:16777215,pal:{skyTop:7316440,skyMid:11127272,skyLow:15134711,cloud:16054524,road:9872047,roadDark:9148325,shoulder:12109008,apron:12832473,pave:15134195,paveDark:14016488,grass:15857403,grassDark:14543090,grassDry:15200246,verge:16054524,sand:14477296,rock:9279398,rockDark:7437453,snow:16777215,mid:11846354,high:14674161,water:10474730,waterDeep:8241116,poplar:4157276,poplarLight:15331831,pine:3105616,pineTop:15988988,bush:15003124,trunk:6112824,roof:15988988,wallA:13209694,wallB:11561541,wallC:14201994,wallD:10246718}},drift:{fog:16176038,fogNear:200,fogFar:1300,sky:16772301,bounce:11045474,hemi:1.8,sun:16768942,sunPower:2.8,air:{color:15764012,size:.24,fall:1.6,drift:3},pal:{skyTop:4886486,skyMid:10274020,skyLow:16507837,cloud:16774370,road:5592670,roadDark:4934741,grass:12034622,grassDark:9734458,grassDry:13806408,verge:13085510,rock:9402984,rockDark:7495504,mid:11567162,high:10193536,poplar:14711330,poplarLight:15771950,pine:6126133,pineTop:8032060,bush:13190943,trunk:6111280}},peak:{fog:12901615,fogNear:240,fogFar:1700,sky:14741247,bounce:10134432,hemi:1.8,sun:16773850,sunPower:2.8,pal:{skyTop:2060240,skyMid:6269931,skyLow:13625078,grass:8365651,grassDark:6260549,grassDry:10725491,verge:9219676,rock:9146264,rockDark:7172733,mid:8161912,high:10989499,poplar:3832387,poplarLight:5214544,pine:2911045,pineTop:4163159,bush:6131525}},coast:{fog:12577014,fogNear:320,fogFar:2600,sky:14874111,bounce:12760206,hemi:1.85,sun:16774100,sunPower:2.9,pal:{skyTop:1015776,skyMid:4633844,skyLow:13168378,grass:9289804,grassDark:6923582,grassDry:14208892,verge:14930326,sand:15982502,rock:11573886,rockDark:9468770,water:1623503,waterDeep:758717,mid:9087066,high:10727092,wallA:16777215,wallB:16767416,wallC:16248800,wallD:15903116,roof:14709578}},canyon:{fog:16762255,fogNear:200,fogFar:1300,sky:16769992,bounce:12089678,hemi:1.75,sun:16767392,sunPower:2.9,pal:{skyTop:4157380,skyMid:16095835,skyLow:16767392,cloud:16770767,road:6445402,roadDark:5853009,shoulder:9075312,apron:10521208,pave:14468002,paveDark:13414540,grass:14457430,grassDark:13008706,grassDry:15250026,verge:14260826,sand:15780234,rock:12869690,rockDark:10307372,snow:14846550,mid:14252616,high:10307372,poplar:5212741,poplarLight:6987084,pine:4685898,bush:9280074}}},H={...Bm};function kb(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ve(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Cn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Ve(e,n)*(1-o)+Ve(e+1,n)*o)*(1-a)+(Ve(e,n+1)*(1-o)+Ve(e+1,n+1)*o)*a}var Om=new Map;function Pc(i){let t=Om.get(i);return t||Om.set(i,t=new yt(i)),t}var hs=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,s,r=1){let o=Pc(s);this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let a=0;a<3;a++)this.c.push(o.r*r,o.g*r,o.b*r)}quad(t,e,n,s,r,o=1){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}box(t,e,n,s,r,o,a,c,l=c){let h=t(e,s,o),u=t(n,s,o),f=t(n,s,a),d=t(e,s,a),m=t(e,r,o),x=t(n,r,o),g=t(n,r,a),p=t(e,r,a);this.quad(d,f,g,p,c),this.quad(u,h,m,x,c),this.quad(f,u,x,g,c),this.quad(h,d,p,m,c),this.quad(p,g,x,m,l)}lathe(t,e,n,s,r=0){let o=(a,c)=>{let[l,h]=n[a],u=(c+a%2*r)/e*Math.PI*2;return t(Math.cos(u)*l,h,Math.sin(u)*l)};for(let a=0;a<n.length-1;a++)for(let c=0;c<e;c++){let l=o(a,c),h=o(a,c+1),u=o(a+1,c+1),f=o(a+1,c),d=typeof s=="function"?s(a,c):s;n[a][0]>.001&&this.tri(l,f,h,d),n[a+1][0]>.001&&this.tri(h,f,u,d)}}mesh(t){let e=new Ae;e.setAttribute("position",new pe(this.p,3)),e.setAttribute("color",new pe(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere();let n=new Qt(e,t);return n.matrixAutoUpdate=!1,n}},Fm=14,Gr=2,ko=class{constructor(t,e,n){this.track=t,this.sunDir=n,this.canyon=t.id==="canyon",this.home=t.id==="day";let s=t.bounds,r=Math.max(s.maxX-s.minX,s.maxZ-s.minZ)/2;this.big=Math.max(1,(r+87)/372),this.half=r,this.group=new Le,Object.assign(H,Bm,Lc[t.id].pal),this.rnd=kb(20261218),this.mat=new oi({vertexColors:!0}),this.chunks=Array.from({length:Fm},()=>new hs),this.shade=new hs,this.groundY=Math.min(...t.pts.map(c=>c.y))-.6,this.lake=this.home?{x:-72,z:2,r:92,y:this.groundY-1.2}:t.id==="coast"?{x:0,z:-1130,r:690,y:this.groundY-1.2}:{x:1e5,z:1e5,r:1,y:this.groundY-1.2},this.taken=[],this.road(),this.rails(),this.signs(),this.ramps(),this.pads();for(let c of t.tunnels)this.tunnel(c);this.start(),this.lamps(),this.skidArt(),this.canyon?(this.cliffs(),this.arches(),this.desert()):this.home?(this.bazaar(),this.village(),this.madrasa(),this.rocks(),this.trees()):(this.hamlets(),this.boulders(),this.forest());let o=[...this.chunks.map(c=>c.mesh(this.mat)),this.ground()];for(let c of o)c.receiveShadow=!0;this.group.add(...o,this.mountains(),this.sky(),this.clouds()),this.lake.r>1&&this.group.add(this.water());let a=this.shade.mesh(new we({color:1318972,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,stencilWrite:!0,stencilFunc:wm,stencilRef:0,stencilZPass:Sm}));a.renderOrder=1,this.group.add(a),e.add(this.group),this.chunks=this.shade=null}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}cliffs(){let{N:t,pts:e}=this.track,n=[12145455,14252616,12869690,15243874,11028779,13659200],s=4;for(let r of[-1,1]){let o=[];for(let h=0;h<t;h+=s){let u=this.v(h,r*58),f=1e9;for(let y=0;y<t;y+=4)Math.min(Math.abs(h-y),t-Math.abs(h-y))>45&&(f=Math.min(f,(e[y].x-u[0])**2+(e[y].z-u[2])**2));let d=He(.34,.5,Cn(h*.021+r*9,3.3)),m=He(26,44,Math.sqrt(f)),x=h<40||h>t-40?0:1,g=He(1/40,1/70,Math.max(0,this.track.curv[h]*r)),p=this.track.under(h+14)||this.track.under(h-14)?0:1;o.push((14+Cn(h*.05,r*5)*26)*d*m*x*g*p)}let a=o.length,c=o.map((h,u)=>(o[(u-1+a)%a]+o[u]*2+o[(u+1)%a])/4),l=[[0,0],[.3,1.6],[.34,4.2],[.66,5.6],[.7,8.6],[1,10],[1.02,20],[.4,34],[-.1,40]];for(let h=0;h<a;h++){let u=h*s,f=u+s>t?t:u+s,d=c[h],m=c[(h+1)%a],x=this.chunk(u);if(d<2.5&&m<2.5)continue;let g=(y,_,v)=>this.v(y,r*(gt+4.5+l[_][1]+(Ve(y%t,_*3+r)-.5)*2.2),-1.5+l[_][0]*v);for(let y=0;y<l.length-1;y++){let _=g(u,y,d),v=g(f,y,m),I=g(f,y+1,m),E=g(u,y+1,d),R=y===1||y===3||y>4?H.grass:n[(y+Math.floor(d/7))%n.length],b=.92+Ve(h,y)*.16;r>0?x.quad(_,v,I,E,R,b):x.quad(_,E,I,v,R,b)}let p=g(u,2,d);this.taken.push([p[0],p[2],13])}}}arches(){for(let t of[120,640,1090]){let e=this.frame(t,1e-4),n=this.chunk(t),s=12,r=gt+5,o=(a,c,l)=>{let h=a/s*Math.PI,u=.9+Ve(a,t)*.25;return e(l*u,Math.sin(h)*(c-4)*.92-1,Math.cos(h)*c)};for(let a=0;a<s;a++){let c=a%2?H.rock:14252616,l=r+5+Ve(a,t)*1.5,h=r+5+Ve(a+1,t)*1.5,u=3.4;n.quad(o(a,r,-u),o(a+1,r,-u),o(a+1,h,-u),o(a,l,-u),c),n.quad(o(a,l,u),o(a+1,h,u),o(a+1,r,u),o(a,r,u),c),n.quad(o(a,l,-u),o(a+1,h,-u),o(a+1,h,u),o(a,l,u),H.grass),n.quad(o(a,r,u),o(a+1,r,u),o(a+1,r,-u),o(a,r,-u),H.rockDark)}for(let a of[-1,1]){let c=e(0,0,a*(r+2));this.taken.push([c[0],c[2],7])}}}desert(){let t=this.rnd,{N:e,cx:n,cz:s}=this.track;for(let a=0;a<e;a+=4)for(let c of[-1,1]){if(t()>.6)continue;let l=c*(gt+3+t()*t()*60),[h,,u]=this.v(a,l),f=t();if(!this.free(h,u,1,gt+1))continue;this.taken.push([h,u,1.2]);let d=this.height(h,u),m=this.chunk(a),x=t()*6.28,g=Math.cos(x),p=Math.sin(x),y=(_,v,I)=>[h+_*g-I*p,d+v,u+_*p+I*g];if(f<.45){let _=2.6+t()*3,v=4164172,I=3438145,E=(T,R)=>R%2?v:I;m.lathe(y,6,[[.42,-.5],[.46,_*.8],[.3,_*.96],[0,_]],E);for(let T of[-1,1]){if(t()>.75)continue;let R=_*(.35+t()*.2),b=_*(.25+t()*.15);m.box((M,L,D)=>y(M,L,D),Math.min(0,T*1.15),Math.max(0,T*1.15),R-.22,R+.22,-.22,.22,v),m.lathe((M,L,D)=>y(M+T*1.05,L,D),6,[[.27,R-.2],[.29,R+b],[0,R+b+.3]],E)}this.shadowTree(h,u,.5,_)}else if(f<.75){let _=.5+t()*.8;m.lathe(y,6,[[_*.7,-.3],[_*1.1,_*.5],[0,_]],(v,I)=>I%2?H.bush:11045448,.5)}else{let _=.8+t()*2.4;m.lathe(y,6,[[_,-.6],[_*.9,_*.5],[_*.4,_*1.05],[0,_*1.1]],(v,I)=>(v+I)%2?H.rock:H.rockDark,.5)}}let r=this.chunk(0),o=[H.rockDark,13659200,H.rock,15243874,12145455];for(let a=0;a<16;a++){let c=a/16*6.283+t()*.3,l=420+t()*260,h=n+Math.cos(c)*l,u=s+Math.sin(c)*l,f=34+t()*46,d=60+t()*80,m=this.groundY+8,x=(g,p,y)=>{let _=.85+Cn(g*.06+a,y*.06)*.35;return[h+g*_,m+p,u+y*_]};r.lathe(x,9,[[f*1.7,-30],[f*1.25,d*.3],[f,d*.36],[f*.96,d*.6],[f*.9,d*.64],[f*.86,d],[0,d*1.01]],(g,p)=>g>4?H.grass:o[(g+p%2)%5])}}chunk(t){let e=this.track.N;return this.chunks[Math.floor((t%e+e)%e/e*Fm)]}v(t,e,n=0){let s=this.track.N,r=(t%s+s)%s,o=this.track.pts[r],a=this.track.side[r];return[o.x+a.x*e,o.y+n,o.z+a.z*e]}frame(t,e,n=0,s=0){let r=this.track.N,o=(t%r+r)%r,a=this.v(o,e,n),c=this.track.side[o],l=-Math.sign(e)||1,h=Math.cos(s),u=Math.sin(s),f=c.x*l,d=c.z*l,m=f*h+d*u,x=d*h-f*u;return(g,p,y)=>[a[0]+x*g+m*y,a[1]+p,a[2]-m*g+x*y]}free(t,e,n,s=gt+3){let r=this.track.nearestGlobal(t,e);if(Math.sqrt(r.bd)<s+n)return!1;for(let o of this.track.tunnels)if(r.best>o.in-10&&r.best<o.out+10&&r.bd<(gt+47)**2)return!1;return this.taken.every(([o,a,c])=>(o-t)**2+(a-e)**2>(c+n)**2)}paved(t){let e=this.track,n=e.N,s=(t%n+n)%n;if(s>n-34||s<(this.home?196:40))return!0;for(let r=-24;r<=24;r+=8)if(e.corner[(s+r+n)%n]>.3)return!0;return!1}curb(t){let e=this.track.N;return this.track.isCurb((t%e+e)%e)}road(){let{N:t}=this.track,e=Ye,n=Ye+Rn,s=gt+4.5,r=gt+12,o=n+2.6,a=e/2,c=[-r,-s,-gt-.6,-o,-n,-e,-e+.35,-e+.7,-a-.25,-a,-.42,-.16,.16,.42,a,a+.25,e-.7,e-.35,e,n,o,gt+.6,s,r],l=(f,d)=>{let m=Math.abs(f);return m===n&&this.curb(d)?.1:m>r-1?-5.5:m>s-.5?-.5:m>gt?-.3:m>n-.01?-.02:0},h=(f,d,m)=>{let x=Math.abs(f);return x>n&&this.track.under(m)?[x<o?H.apron:d%2?H.pave:H.paveDark,1]:x>gt?[x>s?H.grassDark:H.grass,.94+Ve(d,Math.sign(f)*3)*.12]:x>n&&this.paved(m)?x<o?[H.apron,1]:[d%2?H.pave:H.paveDark,1]:x>n?[H.verge,.95+Ve(d,Math.sign(f))*.1]:x>e?this.curb(m)?[d%2?H.red:H.white,1]:[H.shoulder,1]:x>e-.7&&x<e-.35?[H.line,1]:x>a&&x<a+.25?[d%4<2?H.line:H.road,1]:x>.16&&x<.42?[H.center,1]:[x>1&&x<a-.1?H.road:H.roadDark,1]},u=Math.floor(t/Gr);for(let f=0;f<u;f++){let d=f*Gr,m=f===u-1?t:d+Gr,x=this.chunk(d),g=this.track.under(d);for(let p=0;p<c.length-1;p++){let y=c[p],_=c[p+1],[v,I]=h((y+_)/2,f,d);if(g&&Math.abs(y+_)/2>gt+.6)continue;let E=g?I*(g.dark?.24:.5):I;x.quad(this.v(d,y,l(y,d)),this.v(m,y,l(y,m)),this.v(m,_,l(_,m)),this.v(d,_,l(_,d)),v,E)}}}rails(){let{N:t}=this.track,e=[[.14,.42],[-.04,.6],[.06,.72],[-.04,.84],[.14,1.02]];for(let n of[-1,1])for(let s=0;s<t;s+=Gr*2){let r=Math.min(t,s+Gr*2),o=this.chunk(s),a=n*gt,c=this.curb(s)?s/(Gr*2)%2?H.red:H.white:H.rail,l=(h,u,f,d,m,x,g)=>{let p=this.v(s,a+n*h,u),y=this.v(r,a+n*h,u),_=this.v(r,a+n*f,d),v=this.v(s,a+n*f,d);n>0===m?o.quad(p,y,_,v,x,g):o.quad(p,v,_,y,x,g)};for(let h=0;h<e.length-1;h++)l(...e[h],...e[h+1],!0,c,h%2?.8:1);l(.15,.4,.15,1.03,!1,H.railDark,1),o.box(this.frame(s,a+n*.25),-.08,.08,-.6,.95,-.08,.08,H.railDark)}}ramps(){for(let t of this.track.ramps){let e=this.track,n=this.chunk(t.i),s=8,r=(l,h,u)=>{let f=t.i+l/e.seg,d=Math.floor(f),m=f-d,x=this.v(d,t.off+h,u),g=this.v(d+1,t.off+h,u);return x.map((p,y)=>p+(g[y]-p)*m)},o=l=>.03+t.h*(l/t.len)**1.25,a=t.w/2;for(let l=0;l<s;l++){let h=l/s*t.len,u=(l+1)/s*t.len,f=l%2?H.center:H.ink;n.quad(r(h,-a,o(h)),r(u,-a,o(u)),r(u,a,o(u)),r(h,a,o(h)),l===s-1?H.red:f),n.quad(r(h,a,-.1),r(h,a,o(h)),r(u,a,o(u)),r(u,a,-.1),H.red,.9),n.quad(r(h,-a,o(h)),r(h,-a,-.1),r(u,-a,-.1),r(u,-a,o(u)),H.red,.9)}let c=t.len;n.quad(r(c,a,-.1),r(c,a,o(c)),r(c,-a,o(c)),r(c,-a,-.1),H.railDark);for(let l of[-20,-13,-6])for(let h of[-1,1]){let u=r(l,0,.04),f=r(l+1.6,0,.04),d=r(l-1.8,h*a*.6,.04),m=r(l-.2,h*a*.6,.04);h>0?n.quad(u,f,m,d,H.white):n.quad(d,m,f,u,H.white)}}}tunnel(t){let{in:e,out:n}=t,s=t.dark?.34:1,r=gt+.75,o=3,a=[[r,-.6],[r,4.2],[r*.86,6.4],[r*.55,7.8],[0,8.4],[-r*.55,7.8],[-r*.86,6.4],[-r,4.2],[-r,-.6]],c=[[gt+43,-9],[gt+25,.5],[gt+12,6.5],[gt,10.6],[0,11.8],[-gt,10.6],[-gt-12,6.5],[-gt-25,.5],[-gt-43,-9]],l=(h,u,f,d,m,x,g,p)=>{let[y,_]=d[m],[v,I]=d[m+1],E=this.v(u,y,_),T=this.v(f,y,_),R=this.v(f,v,I),b=this.v(u,v,I);p?h.quad(E,T,R,b,x,g):h.quad(E,b,R,T,x,g)};for(let h=e;h<n;h+=o){let u=Math.min(n,h+o),f=this.chunk(h),d=(h-e)/o;for(let m=0;m<a.length-1;m++)l(f,h,u,a,m,d%4===0?9278623:6121077,(m>1&&m<6?.75:.9)*s,!0);for(let m of[-1,1]){let x=m>0?16762394:2610175,g=[[m*(r-.08),1.5],[m*(r-.08),1.8]];if(m<0&&g.reverse(),l(f,h,u,g,0,x,2.2,!0),!t.dark&&d%2===0){let p=[[m*4.2+.5,7.85],[m*4.2-.5,7.85]];l(f,h,u,p,0,H.white,2.4,!0)}}for(let m=0;m<c.length-1;m++)l(f,h,u,c,m,H.grass,.93+Ve(d,m)*.09,!1)}t.split&&this.divider(t);for(let[h,u]of[[e,!1],[n,!0]]){let f=this.chunk(h===e?e:n-1),d=x=>{for(let g=0;g<c.length-1;g++)if(x<=c[g][0]&&x>=c[g+1][0])return c[g+1][1]+(c[g][1]-c[g+1][1])*(x-c[g+1][0])/(c[g][0]-c[g+1][0]);return-9},m=(x,g,p,y,_)=>{let v=[this.v(h,x,g),this.v(h,x,d(x)+.5),this.v(h,p,d(p)+.5),this.v(h,p,y)];u||v.reverse(),f.quad(...v,_)};for(let x=0;x<a.length-1;x++)a[x][0]!==a[x+1][0]&&m(a[x][0],a[x][1],a[x+1][0],a[x+1][1],12167829);for(let x of[-1,1]){let g=[r,gt+6,gt+12,gt+25,gt+43].map(p=>p*x);for(let p=0;p<g.length-1;p++){let[y,_]=x>0?[g[p+1],g[p]]:[g[p],g[p+1]];m(y,-14,_,-14,p?H.rock:12167829)}for(let p=0;p<6;p++){let y=-.4+p*.8,_=[this.v(h,x*(r-.02),y),this.v(h,x*(r-.02),y+.8),this.v(h,x*(r+.7),y+.8),this.v(h,x*(r+.7),y)],v=this.track.tan[h],I=u?.06:-.06;for(let E of _)E[0]+=v.x*I,E[2]+=v.z*I;x>0===u&&_.reverse(),f.quad(..._,p%2?H.white:H.red)}}}}divider(t){for(let s=t.in+10;s<t.out-10;s+=2){let r=Math.min(t.out-10,s+2),o=this.chunk(s),a=Math.max(.05,this.track.splitAt(s)),c=Math.max(.05,this.track.splitAt(r)),l=(s-t.in-10)/2;for(let h of[-1,1]){let u=(d,m,x,g,p=0)=>{let y=[this.v(s,h*(a+p),d),this.v(r,h*(c+p),d),this.v(r,h*(c+p),m),this.v(s,h*(a+p),m)];h>0&&y.reverse(),o.quad(...y,x,g)},f=l<5||r>t.out-20;u(-.2,7.9,f?l%2?H.center:H.ink:6121077,f?1.6:.3),u(1.3,1.6,h>0?16732064:5632138,2.2,.04)}}}pads(){for(let t of this.track.pads){let e=this.track,n=t.w/2,s=(r,o)=>{let a=t.i+r/e.seg,c=Math.floor(a),l=a-c,h=this.v(c,t.off+o,.04),u=this.v(c+1,t.off+o,.04);return h.map((f,d)=>f+(u[d]-f)*l)};for(let r=0;r+3<=t.len;r+=3){let o=this.chunk(t.i+Math.floor(r/e.seg));o.quad(s(r,0),s(r+1.5,0),s(r,n),s(r-1.5,n),2610175,1.7),o.quad(s(r-1.5,-n),s(r,-n),s(r+1.5,0),s(r,0),2610175,1.7)}}}hamlets(){let t=this.rnd,{N:e,corner:n}=this.track,s=[H.wallA,H.wallB,H.wallC,H.wallD];for(let r=50,o=0;r<e-60;r+=13+Math.floor(t()*5)){if(Cn(r*.008,7)<.55||n[r]>.4)continue;let a=o++%2?1:-1;this.house(r,a*(gt+13+t()*9),8+t()*4,7+t()*2,t()>.5?2:1,s[o%4],{gable:t()>.2,turn:(t()-.5)*.4})}}boulders(){let t=this.rnd,e=this.track.id==="peak"?.75:.35;for(let n=0;n<this.track.N;n+=7)for(let s of[-1,1]){if(t()>e)continue;let r=(this.track.id==="peak"?2.5:1.4)+t()*t()*7,o=this.v(n,s*(gt+5+r+t()*16)),a=o[0],c=o[2];if(!this.free(a,c,r*1.15,gt+1.5)||Math.hypot(a-this.lake.x,c-this.lake.z)<this.lake.r+6)continue;this.taken.push([a,c,r*.8]);let l=this.height(a,c)-r*.2,h=t()*9,u=r*(.9+t()*1.1),f=(d,m,x)=>{let g=.82+Cn(d*.9+h,x*.9+m)*.4;return[a+d*g,l+m,c+x*g]};this.chunk(n).lathe(f,7,[[r,-3],[r*.95,u*.35],[r*.7,u*.75],[r*.3,u],[0,u*1.02]],(d,m)=>d>1?H.grass:(d+m)%2?H.rock:H.rockDark,.5)}}forest(){let t=this.rnd,e=this.track.id,n=this.track.N,s={snow:()=>t()<.86?"pine":"bush",drift:()=>t()<.45?"round":t()<.6?"poplar":t()<.5?"pine":"bush",peak:()=>t()<.8?"pine":"bush",coast:()=>t()<.62?"palm":t()<.4?"round":"bush"}[e];for(let r=0;r<n;r+=4)for(let o of[-1,1])t()>(e==="coast"?.45:.62)||this.tree(r,o*(gt+3.6+t()*t()*62),s(),5.5+t()*6)}signs(){let t=this.track;for(let[e,n]of t.ranges(s=>t.corner[s]>.3)){let s=0;for(let a=e;a<e+n;a++)Math.abs(t.curv[a])>Math.abs(s)&&(s=t.curv[a]);let r=s>0,o=r?-1:1;for(let a=0;a<5;a++)this.arrow(e-2+a*8,o*(gt+2.6),r);for(let a of[-1,1])this.arrow(e-34,a*(gt+2.2),r);for(let a=0;a<4;a++){let c=this.frame(e-14+a*2,o*(gt+1.1),-.3);this.chunk(e).lathe(c,8,[[.55,0],[.6,.45],[.6,.85],[.55,1.3],[0,1.32]],l=>l===1?H.white:H.center)}}}arrow(t,e,n){let s=this.track.N,r=(t%s+s)%s,o=this.track.tan[r],a=this.track.side[r],c=this.v(r,e,-.3),l=this.chunk(t),h=-o.x-a.x*Math.sign(e)*.35,u=-o.z-a.z*Math.sign(e)*.35,f=Math.hypot(h,u);h/=f,u/=f;let d=(N,V,$)=>[c[0]+u*N+h*$,c[1]+V,c[2]-h*N+u*$],m=2.1,x=1.7,g=5;this.taken.push([c[0],c[2],2.2]);for(let N of[-m*.72,m*.72])l.box(d,N-.11,N+.11,-.8,g-.2,-.32,-.12,H.railDark);l.box(d,-m,m,x,g,-.1,.06,10134701),l.quad(d(-m+.1,x+.1,.09),d(m-.1,x+.1,.09),d(m-.1,g-.1,.09),d(-m+.1,g-.1,.09),H.white,2);let p=n?-1:1,y=x+.45,_=(N,V)=>d(N*p,y+V,.14),v=(N,V,$,X)=>p>0?l.quad(N,V,$,X,H.red,1.4):l.quad(X,$,V,N,H.red,1.4);v(_(-1.4,0),_(-.75,0),_(-.75,.7),_(-1.4,.7));let I=.05,E=.7,T=1.45,R=.8;for(let N=0;N<4;N++){let V=Math.PI-N*Math.PI/8,$=Math.PI-(N+1)*Math.PI/8,X=Math.cos(V),tt=Math.sin(V),q=Math.cos($),ot=Math.sin($);v(_(I+T*X,E+T*tt),_(I+R*X,E+R*tt),_(I+R*q,E+R*ot),_(I+T*q,E+T*ot))}v(_(I,E+R),_(I+.45,E+R),_(I+.45,E+T),_(I,E+T));let b=_(I+.45,E+R-.4),M=_(I+1.4,E+(R+T)/2),L=_(I+.45,E+T+.4);p>0?l.tri(b,M,L,H.red,1.4):l.tri(L,M,b,H.red,1.4);let D=(N,V)=>this.drop(c[0]+u*N,c[2]-h*N,V);this.shadowPoly([D(-m,x),D(m,x),D(m,g),D(-m,g)])}lamps(){for(let e=8,n=0;e<this.track.N-6;e+=22,n++){if(this.track.under(e))continue;let s=n%2?1:-1,r=this.chunk(e),o=this.frame(e,s*(gt+.9),-.3),a=o(0,0,0);this.taken.push([a[0],a[2],.5]),r.lathe(o,5,[[.16,-.6],[.09,8.4]],H.railDark),r.box(o,-.07,.07,8.4-.12,8.4,0,2.6,H.railDark),r.box(o,-.16,.16,8.4-.3,8.4-.1,2,3.1,H.white)}}skidArt(){let t=this.track,e=this.rnd,n=t.N,s=(r,o,a)=>{for(let c of[-.82,.82])for(let l=0;l<o;l+=2){let h=r+l,u=r+l+2,f=g=>.14*Math.min(1,g/8,(o-g)/8)+.02,d=(g,p)=>this.v(g,p,.05),m=a(l/o)+c,x=a((l+2)/o)+c;this.shadowPoly([d(h,m-f(l)),d(u,x-f(l+2)),d(u,x+f(l+2)),d(h,m+f(l))])}};for(let[r,o]of t.ranges(a=>t.corner[a]>.3)){let a=0;for(let l=r;l<r+o;l++)Math.abs(t.curv[l])>Math.abs(a)&&(a=t.curv[l]);let c=Math.sign(a);for(let l=0;l<3;l++){let h=-c*(2+e()*4.5),u=c*(1+e()*5),f=-c*(1+e()*5),d=Math.floor(e()*26);s(r-22+d,44+Math.floor(e()*26),m=>m<.5?h+(u-h)*He(0,.5,m):u+(f-u)*He(.5,1,m))}}for(let r=0;r<6;r++)s(n-34+r*6,14+Math.floor(e()*10),()=>r%2?3.4:-3.4)}start(){let t=this.chunk(0),e=14,n=(Ye*2-1.4)/e,s=this.track.tan[0],r=(l,h)=>{let u=this.v(0,h,.03);return[u[0]+s.x*l*n,u[1],u[2]+s.z*l*n]};for(let l=0;l<3;l++)for(let h=0;h<e;h++){let u=-Ye+.7+h*n;t.quad(r(l,u),r(l+1,u),r(l+1,u+n),r(l,u+n),(l+h)%2?H.ink:H.white)}let o=this.frame(1,1e-4),a=7.4,c=gt+1.4;for(let l of[-1,1])t.box(o,-.9,.9,-.5,a+2,l*c-.7,l*c+.7,H.red),t.box(o,-1.2,1.2,-.5,1.2,l*c-1,l*c+1,H.white);t.box(o,-.7,.7,a,a+2,-c,c,H.red);for(let l of[-.75,.75])for(let h=0;h<20;h++)for(let u=0;u<2;u++){let f=-7+h*.7,d=a+.3+u*.7,m=(h+u)%2?H.ink:H.white,x=[o(l,d,f),o(l,d,f+.7),o(l,d+.7,f+.7),o(l,d+.7,f)];l>0&&x.reverse(),t.quad(...x,m)}for(let l of[-1,1])this.flag(t,o,0,a+2,l*(c-.2),l>0?H.center:H.dome);for(let l of[-9,-5,5,9])this.flag(t,o,0,a+2,l,H.white);this.startPos=new C(...this.v(0,0))}flag(t,e,n,s,r,o){t.box(e,n-.06,n+.06,s,s+2.6,r-.06,r+.06,H.railDark);let a=e(n,s+2.6,r),c=e(n,s+1.5,r),l=e(n-.4,s+2.1,r+1.9);t.tri(a,c,l,o),t.tri(l,c,a,o)}house(t,e,n,s,r,o,a={}){let c=this.chunk(t),l=this.frame(t,e,-.5,a.turn||0),h=l(0,0,0),u=3.1,f=r*u+.5,d=n/2,m=s/2;if(!this.free(h[0],h[2],Math.max(d,m)*.9,gt+1))return;if(this.taken.push([h[0],h[2],Math.hypot(d,m)*.8]),c.box(l,-d,d,-4,f,-m,m,o),c.box(l,-d-.08,d+.08,-4,.9,-m-.08,m+.08,12167829),a.gable){let y=f+s*.28,_=f-.05,v=l(-d-.5,_,m+.5),I=l(d+.5,_,m+.5),E=l(d+.5,_,-m-.5),T=l(-d-.5,_,-m-.5),R=l(-d-.5,y,0),b=l(d+.5,y,0);c.quad(v,I,b,R,a.roof||H.roof),c.quad(E,T,R,b,a.roof||H.roof),c.tri(I,E,b,o),c.tri(T,v,R,o),c.quad(I,v,T,E,9071184)}else c.box(l,-d-.35,d+.35,f,f+.45,-m-.35,m+.35,a.roof||H.frame,13616820);let x=(p,y,_,v,I,E)=>{let T=(R,b,M)=>c.quad(p(y-v/2-R,_-R,b),p(y+v/2+R,_-R,b),p(y+v/2+R,_+I+R,b),p(y-v/2-R,_+I+R,b),M);T(.16,.06,H.frame),T(0,.12,E)};[[(p,y,_)=>l(p,y,m+_),n],[(p,y,_)=>l(d+_,y,-p),s],[(p,y,_)=>l(-d-_,y,p),s]].forEach(([p,y],_)=>{let v=Math.max(1,Math.floor(y/3));for(let I=0;I<v;I++)for(let E=0;E<r;E++){let T=(I-(v-1)/2)*(y/v);_===0&&E===0&&I===v>>1?x(p,T,.95,1.4,1.9,H.door):x(p,T,1.35+E*u,1.2,1.4,Ve(I+t,E)>.8?9426656:H.window)}}),this.shadowBox(l,d,m,f)}stall(t,e,n){let s=this.chunk(t),r=this.frame(t,e,-.4),o=r(0,0,0);if(!this.free(o[0],o[2],1.2,gt+.6))return;this.taken.push([o[0],o[2],2.6]);let a=2.6,c=1.6;for(let f of[-a,a])for(let d of[-c,c])s.box(r,f-.07,f+.07,-1,d>0?2.5:3.2,d-.07,d+.07,H.trunk);let l=8,h=(a*2+.6)/l;for(let f=0;f<l;f++){let d=-a-.3+f*h,m=f%2?H.white:n,x=r(d,2.45,c+.6),g=r(d+h,2.45,c+.6),p=r(d+h,3.3,-c-.2),y=r(d,3.3,-c-.2);s.quad(x,g,p,y,m),s.quad(y,p,g,x,m,.6),s.quad(r(d,2.1,c+.62),r(d+h,2.1,c+.62),g,x,m)}s.box(r,-a,a,-1,1,.3,c,12157512,9067568);let u=[15763996,H.red,16043807,7058734,8138618];for(let f=0;f<5;f++){let d=-a+.55+f*1.02;s.lathe((m,x,g)=>r(d+m,1+x,.95+g),6,[[.46,0],[.34,.25],[0,.42]],u[(f+t)%5])}this.shadowBox(r,a,c,2.9)}bazaar(){let t=[H.wallA,H.wallB,H.wallC,H.wallD],e=[H.red,H.dome,H.center,H.green],n=this.rnd;this.taken.push([...this.madrasaAt(),27]);for(let r of[-1,1]){let o=r>0?1:0;for(let a=14,c=0;a<190;a+=9,c++)this.house(a,r*(gt+12),11+n()*2,9,1+Math.floor(n()*3),t[(c+o*2)%4],{gable:n()>.6,roof:n()>.5?H.roof:H.frame});for(let a=20,c=0;a<180;a+=6,c++)c%4!==3&&this.stall(a,r*(gt+3.2),e[(c+o)%4])}let s=[H.red,H.center,H.white,H.dome,H.green];for(let r of[34,62,90,118,146]){let o=this.chunk(r),a=22,c=gt+1,l=this.frame(r,1e-4);for(let u of[-1,1])o.box(l,-.12,.12,-.8,8,u*c-.12,u*c+.12,H.trunk);let h=u=>{let f=u/a*2-1;return[f*c,6.3+f*f*1.6]};for(let u=0;u<a;u++){let[f,d]=h(u),[m,x]=h(u+1),g=l(0,d,f),p=l(0,x,m),y=l(0,(d+x)/2-1,(f+m)/2);o.tri(g,y,p,s[u%5]),o.tri(p,y,g,s[u%5])}}}village(){let t=[H.wallC,H.wallA,H.wallD,H.wallB],e=this.rnd;for(let[n,s,r]of[[405,490,15],[520,600,16],[700,800,19],[980,1060,18]])for(let o=n,a=0;o<s;o+=r,a++)for(let c of[-1,1])e()>.78||this.house(o+Math.floor(e()*5),c*(gt+11+e()*7),8+e()*4,7+e()*2,e()>.45?2:1,t[(a+(c>0?1:0))%4],{gable:e()>.3,turn:(e()-.5)*.3})}madrasaAt(){let t=this.v(150,-(gt+34));return[t[0],t[2]]}madrasa(){let t=this.chunk(150),e=this.frame(150,-(gt+34),-1.2),n=15784358,s=14270604,r=1200254;t.box(e,-21,21,-5,9,-9,7,n,s),t.box(e,-21.3,21.3,8.6,9.8,-9.3,7.3,H.tile,s),t.box(e,-8,8,-5,18,-5,8.5,n,s),t.box(e,-8.3,8.3,17,18.6,-5.3,8.8,H.tile,s);let o=(c,l,h,u,f)=>{let d=[[-l,0],[l,0],[l,h*.55],[l*.8,h*.76],[l*.4,h*.92],[0,h],[-l*.4,h*.92],[-l*.8,h*.76],[-l,h*.55]].map(([m,x])=>e(c+m,x,u));for(let m=1;m<d.length-1;m++)t.tri(d[0],d[m],d[m+1],f)};t.quad(e(-6.8,0,8.6),e(6.8,0,8.6),e(6.8,16,8.6),e(-6.8,16,8.6),H.tile),o(0,5.6,14.6,8.72,H.center),o(0,5.1,14,8.84,r),o(0,2,5,8.96,H.door);for(let c of[-17,-12.5,12.5,17])o(c,1.75,6.8,7.12,H.tile),o(c,1.4,6.2,7.24,r);let a=(c,l,h,u)=>{let f=(d,m,x)=>e(c+d,h+m,l+x);t.lathe(f,12,[[u*.92,-2],[u*.92,1.4]],(d,m)=>m%2?H.tile:n),t.lathe(f,12,[[u,1.4],[u*1.08,3],[u*.98,u*.75+1],[u*.66,u*1.1+1],[u*.25,u*1.36+1],[0,u*1.5+1]],(d,m)=>m%2?H.dome:2079172),t.lathe(f,4,[[.16,u*1.45+1],[.05,u*1.5+4]],H.center)};a(0,-3,19.5,6.4),a(-15,-1,10.5,3.6),a(15,-1,10.5,3.6);for(let c of[-24,24]){let l=(h,u,f)=>e(c+h,u,4+f);t.lathe(l,8,[[2.1,-5],[1.7,10],[1.5,23]],(h,u)=>(h+u)%2?n:14926984),t.lathe(l,8,[[1.5,23],[2.2,24],[2.2,25],[1.4,25.2],[1.4,27.4]],h=>h<3?H.tile:n),t.lathe(l,8,[[1.7,27.4],[1.3,29.2],[0,31]],H.dome)}}rocks(){let t=this.track,e=this.rnd,n=(s,r,o)=>{let a=this.v(s,r),c=a[0],l=a[2];if(!this.free(c,l,o*1.15,gt+1.5))return;this.taken.push([c,l,o*.8]);let h=a[1]-1.5-o*.15,u=e()*9,f=o*(.9+e()*.9),d=(m,x,g)=>{let p=.82+Cn(m*.9+u,g*.9+x)*.4;return[c+m*p,h+x,l+g*p]};this.chunk(s).lathe(d,7,[[o,-3],[o*.95,f*.35],[o*.7,f*.75],[o*.3,f],[0,f*1.02]],(m,x)=>m>1?H.grass:(m+x)%2?H.rock:H.rockDark,.5)};for(let[s,r]of[[215,390],[600,700],[820,960],[1070,1150]])for(let o=s;o<r;o+=5)e()>.25&&n(o,gt+8+e()*5,4+e()*5);for(let s=0;s<t.N;s+=23)n(s,(e()>.5?1:-1)*(gt+8+e()*14),1.6+e()*2)}trees(){let t=this.rnd;for(let[e,n,s]of[[195,400,[-1]],[400,490,[1,-1]],[560,660,[1]],[700,960,[-1,1]],[1070,1185,[1,-1]]])for(let r=e;r<n;r+=7)for(let o of s)t()>.12&&this.tree(r,o*(gt+3.6+t()*1.2),"poplar",9+t()*5);for(let e=0;e<this.track.N;e+=5)for(let n of[-1,1]){if(t()>.55)continue;let s=t();this.tree(e,n*(gt+5+t()*t()*70),s<.35?"pine":s<.6?"poplar":s<.8?"round":"bush",5+t()*5)}}tree(t,e,n,s){let[r,,o]=this.v(t,e),a=this.rnd,c=this.lake;if(!this.free(r,o,n==="bush"?.8:1.1,gt+1.2)||Math.hypot(r-c.x,o-c.z)<c.r+14)return;this.taken.push([r,o,1]);let l=this.height(r,o),h=this.chunk(t),u=a()*6.28,f=Math.cos(u),d=Math.sin(u),m=(g,p,y)=>[r+g*f-y*d,l+p,o+g*d+y*f];if(n==="bush"){let g=.9+a()*.9;h.lathe(m,6,[[g,-.3],[g*1.15,g*.55],[g*.6,g*1.25],[0,g*1.4]],(p,y)=>y%2?H.bush:H.grassDark,.5);return}h.lathe(m,5,[[.34,-1],[.26,s*.3]],H.trunk);let x;if(n==="poplar"){let g=a()>.5?H.poplar:H.poplarLight;x=s*.1,h.lathe(m,6,[[x*.45,s*.12],[x,s*.3],[x*1.02,s*.52],[x*.7,s*.78],[0,s]],(p,y)=>(p+y)%3?g:H.poplar,.5)}else if(n==="pine"){x=s*.24;for(let g=0;g<3;g++)h.lathe(m,6,[[.1,s*(.24+g*.23)],[x*(1-g*.26),s*(.2+g*.23)],[0,s*(.56+g*.22)]],g%2?H.pineTop:H.pine)}else if(n==="palm"){x=2.2;let g=.5+a(),p=s*.85;h.lathe((y,_,v)=>m(y+g*(_/s)**2*2,_,v),5,[[.3,-1],[.22,p*.5],[.16,p]],10517068);for(let y=0;y<7;y++){let _=y/7*6.283,v=Math.cos(_),I=Math.sin(_),E=g*2*.72,T=(V,$,X)=>m(E+v*V-I*X,p+$,I*V+v*X),R=T(0,.1,0),b=T(1.5,.55,0),M=T(3.1,-.7,0),L=T(1.4,.2,.55),D=T(1.4,.2,-.55),N=y%2?4168508:5748037;for(let[V,$,X]of[[R,b,L],[R,D,b],[L,b,M],[b,D,M]])h.tri(V,$,X,N),h.tri(X,$,V,N,.7)}}else x=s*.34,h.lathe(m,7,[[x*.55,s*.28],[x,s*.5],[x*.85,s*.78],[x*.4,s*.97],[0,s]],(g,p)=>(g+p)%2?H.bush:H.poplarLight,.5);this.shadowTree(r,o,x,s)}drop(t,e,n){let s=this.sunDir,r=n/s.y,o=t-s.x*r,a=e-s.z*r,c=this.track.project(o,a),l=Math.abs(c.off);if(l>gt+4)return null;let h=l>Ye+Rn?Math.min(.3,(l-Ye-Rn)/6*.28):0;return[o,c.y-h+.07,a]}shadowPoly(t){if(t.some(n=>!n))return;let e=[0,0,0];for(let n of t)n.forEach((s,r)=>e[r]+=s/t.length);for(let n=0;n<t.length;n++){let s=t[n],r=t[(n+1)%t.length];(s[2]-e[2])*(r[0]-e[0])-(s[0]-e[0])*(r[2]-e[2])>0?this.shade.tri(e,s,r,16777215):this.shade.tri(e,r,s,16777215)}}shadowTree(t,e,n,s){let r=this.sunDir,o=Math.hypot(r.x,r.z),a=-r.z/o*n,c=r.x/o*n,l=[[.12,.45],[.3,1],[.52,1.02],[.78,.7],[1,.05]],h=([u,f],d)=>this.drop(t+a*f*d,e+c*f*d,s*u);for(let u=0;u<l.length-1;u++)this.shadowPoly([h(l[u],1),h(l[u+1],1),h(l[u+1],-1),h(l[u],-1)])}shadowBox(t,e,n,s){for(let[r,o]of[[[-e,n],[e,n]],[[e,n],[e,-n]],[[-e,-n],[-e,n]]])for(let a=0;a<5;a++)for(let c=0;c<3;c++){let l=(m,x)=>{let g=t(r[0]+(o[0]-r[0])*m,0,r[1]+(o[1]-r[1])*m);return this.drop(g[0],g[2],x)},h=c/3,u=(c+1)/3,f=s*a/5,d=s*(a+1)/5;this.shadowPoly([l(h,f),l(u,f),l(u,d),l(h,d)])}}inside(t,e){let n=this.track.pts,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r],c=n[o];a.z>e!=c.z>e&&t<(c.x-a.x)*(e-a.z)/(c.z-a.z)+a.x&&(s=!s)}return s}terrain(t,e){let{best:n,bd:s}=this.track.nearestGlobal(t,e),r=Math.sqrt(s),o=this.lake,a=this.groundY+Cn(t*.02,e*.02)*5;this.inside(t,e)||(a+=He(50,330,r)*(46+Cn(t*.011+5,e*.011)*60));let c=Math.hypot(t-o.x,e-o.z)-(o.r+(Cn(t*.03,e*.03)-.5)*34),l=He(-6,45,c);a=a*l+(o.y+1.6)*(1-l)-(1-He(-14,8,c))*6;let h=He(gt+14,gt+(this.home||this.canyon?62:48),r);return(this.track.pts[n].y-3.2)*(1-h)+a*h}height(t,e){let n=this.track.project(t,e),s=Math.abs(n.off),r=s>gt+12?-99:n.y-(s<gt+4.5?.45:.5+(s-gt-4.5)/7.5*5);return Math.max(r,this.terrain(t,e)-.5)}ground(){let t=new hs,e=this.big>1.05?64:48,n=Math.max(18,(this.half+200)*2/e),s=this.track.cx-e*n/2,r=this.track.cz-e*n/2,o=[],a=this.lake;for(let l=0;l<=e;l++)for(let h=0;h<=e;h++){let u=s+h*n+(Ve(h,l)-.5)*n*.5,f=r+l*n+(Ve(l,h+7)-.5)*n*.5;o.push([u,this.terrain(u,f),f])}let c=(l,h,u)=>{let f=(l[1]+h[1]+u[1])/3,d=(l[0]+h[0]+u[0])/3,m=(l[2]+h[2]+u[2])/3,x=Math.max(l[1],h[1],u[1])-Math.min(l[1],h[1],u[1]),g=Cn(d*.025+3,m*.025),p=g>.66?H.grassDry:g>.42?H.grass:H.grassDark;Math.hypot(d-a.x,m-a.z)<a.r+40&&f<a.y+2?p=H.sand:x>n*13/18&&(p=Cn(d*.012,m*.012+9)>.5?H.rock:H.rockDark),t.tri(l,h,u,p)};for(let l=0;l<e;l++)for(let h=0;h<e;h++){let u=l*(e+1)+h,f=o[u],d=o[u+1],m=o[u+e+2],x=o[u+e+1];(h+l)%2?(c(f,x,d),c(d,x,m)):(c(f,x,m),c(f,m,d))}return t.mesh(this.mat)}water(){let t=new hs,e=this.lake,n=26,s=[0,.35,.62,.84,1],r=(o,a)=>{let c=a%n/n*6.2832+o%2*.12,l=s[o]*(e.r+26);return[e.x+Math.cos(c)*l,e.y+(o&&o<4?(Ve(a%n,o)-.5)*.5:0),e.z+Math.sin(c)*l]};for(let o=0;o<s.length-1;o++)for(let a=0;a<n;a++){let c=l=>Ve(a+l*31,o)>.5?H.water:o<2?H.waterDeep:2872015;t.tri(r(o,a),r(o+1,a+1),r(o+1,a),c(0)),o&&t.tri(r(o,a),r(o,a+1),r(o+1,a+1),c(1))}return t.mesh(this.mat)}mountains(){let t=new hs,e=84,{cx:n,cz:s}=this.track,r=[372,450,550,670,820,1e3].map(u=>u*this.big),o=[-60,66,132,176,96,-20],a=[0,.22,.62,1,.3,0],c=[[-.1,.24,290],[.9,.12,120],[1.75,.16,190],[2.6,.13,130],[3.6,.17,210],[4.5,.12,120],[5.4,.14,160]],l=(u,f)=>{let d=f%e,m=(d+u%2*.5)/e*6.2832,x=r[u]*(.96+Ve(d,u)*.08),g=o[u]*(.45+Cn(d*.55,u*.9+2)*1.05);for(let[p,y,_]of c)g+=_*a[u]*Math.max(0,1-Math.abs(Math.atan2(Math.sin(m-p),Math.cos(m-p)))/y);return[n+Math.cos(m)*x,this.groundY+g,s+Math.sin(m)*x]},h=(u,f,d)=>{let m=(u[1]+f[1]+d[1])/3+(Ve(u[0],f[2])-.5)*44;t.tri(u,f,d,m>205?H.snow:m>150?H.high:m>92?H.rock:m>62?H.mid:H.grassDark)};for(let u=0;u<r.length-1;u++)for(let f=0;f<e;f++){let d=l(u,f),m=l(u,f+1),x=l(u+1,f+1),g=l(u+1,f);u%2?(h(d,m,x),h(d,x,g)):(h(d,m,g),h(m,x,g))}return t.mesh(this.mat)}sky(){let t=new kr(2700,24,14),e=t.attributes.position,n=[],s=new yt,r=Pc(H.skyTop),o=Pc(H.skyMid),a=Pc(H.skyLow);for(let l=0;l<e.count;l++){let h=e.getY(l)/2700;h<.25?s.copy(a).lerp(o,He(0,.25,h)):s.copy(o).lerp(r,He(.25,.75,h)),n.push(s.r,s.g,s.b)}t.setAttribute("color",new pe(n,3));let c=new Qt(t,new we({vertexColors:!0,side:ln,fog:!1,depthWrite:!1}));return c.position.set(this.track.cx,0,this.track.cz),c.renderOrder=-10,c.frustumCulled=!1,c}clouds(){let t=new hs,e=this.rnd,{cx:n,cz:s}=this.track;for(let r=0;r<15;r++){let o=r/15*6.2832+e()*.3,a=(900+e()*500)*Math.min(1.7,this.big),c=n+Math.cos(o)*a,l=s+Math.sin(o)*a,h=330+e()*260,u=50+e()*60;for(let f=-1;f<=1;f++){let d=u*(f?.62:1),m=-Math.sin(o)*f*u*1.05,x=Math.cos(o)*f*u*1.05,g=e()*9,p=(y,_,v)=>{let I=.8+Cn(y*.05+g,v*.05)*.5;return[c+m+y*I,h+_,l+x+v*I]};t.lathe(p,7,[[0,-d*.16],[d*.85,-d*.12],[d,d*.12],[d*.6,d*.46],[0,d*.58]],H.cloud,.5)}}return t.mesh(new oi({vertexColors:!0,fog:!1,emissive:12570848,emissiveIntensity:.75}))}};var us={launch:15,power:420,air:.00134,nitro:27,nitroTop:105,brake:36,shift:.13},Us=[0,13,24,36,48,59,90],Wr=1.2,zb=1.02;function Nc(i,t){let e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>21)return null;let s=Math.sin(i.yaw),r=Math.cos(i.yaw),o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=f=>Math.min(Wr,Math.max(-Wr,f)),l=null,h=(f,d)=>{let m=e+s*f-o*d,x=n+r*f-a*d,g=Math.hypot(m,x);(!l||g<l.d)&&(l={d:g,x:m,z:x})};for(let f of[Wr,-Wr])h(f,c((e+s*f)*o+(n+r*f)*a));for(let f of[Wr,-Wr])h(c((o*f-e)*s+(a*f-n)*r),f);let u=zb*2-l.d;if(u<=0)return null;if(l.d<.05){let f=Math.hypot(e,n)||1;return{depth:u,nx:e/f||1,nz:n/f}}return{depth:u,nx:l.x/l.d,nz:l.z/l.d}}var Dc={side:33,downforce:.27},km={sport:{v:1.05,a:1.02,g:.99,n:.95},coupe:{v:1.02,a:1,g:.99,n:1},hatch:{v:.97,a:1.04,g:1.05,n:.96},sedan:{v:1.01,a:.97,g:1,n:1.04},jeep:{v:.96,a:1.05,g:1,n:1},bus:{v:.95,a:.98,g:1.03,n:1.06},police:{v:1.03,a:1.03,g:.98,n:.97}},Uc={v:1,a:1,g:1,n:1},Oc=i=>Math.min(us.launch,us.power/Math.max(1,i)),Fc=i=>us.air*i*i,uf=i=>us.nitro*Math.min(1,Math.max(0,(us.nitroTop-i)/25)),zm=i=>Dc.side+Dc.downforce*i,Bc=(i,t=1)=>{let e=Math.max(1e-4,Math.abs(i))/t,n=Dc.downforce;return(n+Math.sqrt(n*n+4*e*Dc.side))/(2*e)};function ff(i,t){if(t===bm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Bo||t===Rc){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===Bo)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var kc=class extends Ui{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new yf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new Df(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=cs.extractUrlBase(t);o=cs.resolveURL(l,this.path)}else o=cs.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Uo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Xm){try{o[Zt.KHR_BINARY_GLTF]=new Nf(t)}catch(u){s&&s(u);return}r=JSON.parse(o[Zt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Hf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Zt.KHR_MATERIALS_UNLIT:o[u]=new xf;break;case Zt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Uf(r,this.dracoLoader);break;case Zt.KHR_TEXTURE_TRANSFORM:o[u]=new Of;break;case Zt.KHR_MESH_QUANTIZATION:o[u]=new Ff;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function Hb(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var Zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gf=class{constructor(t){this.parser=t,this.name=Zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new yt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],hn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Sc(h),l.distance=u;break;case"spot":l=new bc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},xf=class{constructor(){this.name=Zt.KHR_MATERIALS_UNLIT}getMaterialType(){return we}extendParams(t,e,n){let s=[];t.color=new yt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],hn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Te))}return Promise.all(s)}},_f=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},yf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new It(a,a)}return Promise.all(r)}},vf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Mf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},bf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new yt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Te)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Sf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},wf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new yt().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},Tf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ef=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new yt().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Te)),Promise.all(r)}},Af=class{constructor(t){this.parser=t,this.name=Zt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Rf=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Cf=class{constructor(t){this.parser=t,this.name=Zt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},If=class{constructor(t){this.parser=t,this.name=Zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Pf=class{constructor(t){this.parser=t,this.name=Zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Lf=class{constructor(t){this.name=Zt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Df=class{constructor(t){this.name=Zt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Bn.TRIANGLES&&l.mode!==Bn.TRIANGLE_STRIP&&l.mode!==Bn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new At,g=new C,p=new Ie,y=new C(1,1,1),_=new xn(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(g,p,y));for(let v in c)if(v==="_COLOR_0"){let I=c[v];_.instanceColor=new Ii(I.array,I.itemSize,I.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Se.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Xm="glTF",zo=12,Hm={JSON:1313821514,BIN:5130562},Nf=class{constructor(t){this.name=Zt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-zo,r=new DataView(t,zo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Hm.JSON){let l=new Uint8Array(t,zo+o,a);this.content=n.decode(l)}else if(c===Hm.BIN){let l=zo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Zt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=kf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Xr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,hn,f)})})}},Of=class{constructor(){this.name=Zt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Ff=class{constructor(){this.name=Zt.KHR_MESH_QUANTIZATION}},zc=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,_=p-f+u;for(let v=0;v!==a;v++){let I=o[x+v+a],E=o[x+v+c]*h,T=o[m+v+a],R=o[m+v]*h;r[v]=y*I+_*E+g*T+p*R}return r}},Vb=new Ie,Bf=class extends zc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Vb.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vm={9728:qe,9729:cn,9984:Yu,9985:So,9986:gr,9987:ii},Gm={33071:Ti,33648:Ao,10497:Cs},df={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gb={CUBICSPLINE:void 0,LINEAR:Rr,STEP:Ar},pf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new En({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function Os(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Oi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Xb(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function qb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yb(i){let t,e=i.extensions&&i.extensions[Zt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+mf(e.attributes):t=i.indices+":"+mf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+mf(i.targets[n]);return t}function mf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function zf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $b(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Zb=new At,Hf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Hb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new vc(this.options.manager):this.textureLoader=new wc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Os(r,a,s),Oi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Zt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(cs.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=df[s.type],a=Xr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ee(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=df[s.type],l=Xr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=e.cache.get(y);_||(x=new l(a,p*d,s.count*d/h),_=new Ur(x,d/h),e.cache.add(y,_)),g=new Ps(_,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new Ee(x,c,m);if(s.sparse!==void 0){let p=df.SCALAR,y=Xr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,I=new y(o[1],_,s.sparse.count*p),E=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Ee(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,R=I.length;T<R;T++){let b=I[T];if(g.setX(b,E[T*c]),c>=2&&g.setY(b,E[T*c+1]),c>=3&&g.setZ(b,E[T*c+2]),c>=4&&g.setW(b,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Vm[f.magFilter]||cn,h.minFilter=Vm[f.minFilter]||ii,h.wrapS=Gm[f.wrapS]||Cs,h.wrapT=Gm[f.wrapT]||Cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qe&&h.minFilter!==cn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(x){let g=new Be(x);g.needsUpdate=!0,f(g)}),e.load(cs.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Oi(u,o),u.userData.mimeType=o.mimeType||$b(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Zt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Zt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Zt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ls,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Do,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return En}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[Zt.KHR_MATERIALS_UNLIT]){let u=s[Zt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new yt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Te)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=dn);let h=r.alphaMode||pf.OPAQUE;if(h===pf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===pf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==we&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new It(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==we&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==we){let u=r.emissiveFactor;a.emissive=new yt().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==we&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Te)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Oi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Os(s,u,r),u})}createUniqueName(t){let e=_e.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Wm(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=Yb(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Zt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Wm(new Ae,l,e),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Wb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,y=l[d];if(g.mode===Bn.TRIANGLES||g.mode===Bn.TRIANGLE_STRIP||g.mode===Bn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new cc(x,y):new Qt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Bn.TRIANGLE_STRIP?p.geometry=ff(p.geometry,Rc):g.mode===Bn.TRIANGLE_FAN&&(p.geometry=ff(p.geometry,Bo));else if(g.mode===Bn.LINES)p=new dc(x,y);else if(g.mode===Bn.LINE_STRIP)p=new Or(x,y);else if(g.mode===Bn.LINE_LOOP)p=new pc(x,y);else if(g.mode===Bn.POINTS)p=new Fr(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&qb(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Oi(p,r),g.extensions&&Os(s,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Os(s,u[0],r),u[0];let f=new Le;r.extensions&&Os(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Fe(Qe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Dr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Oi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new At;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new hc(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let v=f[y],I=d[y],E=m[y],T=x[y],R=g[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let b=n._createAnimationTracks(v,I,E,T,R);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new yc(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Zb)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Lo:l.length>1?h=new Le:l.length===1?h=l[0]:h=new Se,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Oi(h,r),r.extensions&&Os(n,h,r),r.matrix!==void 0){let u=new At;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Le;n.name&&(r.name=s.createUniqueName(n.name)),Oi(r,n),n.extensions&&Os(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof pn||f instanceof Be)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];fs[r.path]===fs.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(fs[r.path]){case fs.weights:l=Li;break;case fs.rotation:l=Di;break;case fs.position:case fs.scale:l=Ni;break;default:n.itemSize===1?l=Li:l=Ni;break}let h=s.interpolation!==void 0?Gb[s.interpolation]:Rr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+fs[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=zf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Di?Bf:zc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Kb(i,t,e){let n=t.attributes,s=new Un;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=zf(Xr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=zf(Xr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Wm(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=kf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Kt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Kt.workingColorSpace}" not supported.`),Oi(i,t),Kb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Xb(i,t.targets,e):i})}var Ym=.52,$m=.112,Vc=.5,qm=.25,Gc=.5,Xc=["01","02","03","04","05","06","07","08","09"],Jb="#f8c300",Hc='"Bahnschrift", "DIN Alternate", "Arial Narrow", Arial, sans-serif',jb=/[^A-Z]/g;function Ho(i){if(i=i&&typeof i=="object"?i:{},i.style==="custom")return{style:"custom",text:String(i.text??"").toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").replace(/\s+/g," ").trim().slice(0,9)||"NITRO"};let t=String(i.num??"").replace(/\D/g,"").slice(0,4).padStart(4,"0"),e=String(i.ser??"").toUpperCase().replace(jb,"").slice(0,2).padEnd(2,"A"),n=Xc.includes(i.reg)?i.reg:"01";return{style:"tj",num:t,ser:e,reg:n}}function Vo(){let i="ABCEHKMOPTXY",t=e=>Math.floor(Math.random()*e);return{style:"tj",num:String(1e3+t(9e3)),ser:i[t(i.length)]+i[t(i.length)],reg:Xc[t(5)]}}function qc(i){return["wave","emblem","none"].includes(i)?i:"wave"}function Qb(i,t,e,n){i.beginPath();for(let s=0;s<10;s++){let r=-Math.PI/2+s*Math.PI/5,o=s%2?n*.42:n;i.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}i.closePath(),i.fill()}function Zm(i,t,e,n,s){let r=s*2/7,o=s*3/7;i.fillStyle="#cc0000",i.fillRect(t,e,n,r),i.fillStyle="#ffffff",i.fillRect(t,e+r,n,o),i.fillStyle="#006600",i.fillRect(t,e+r+o,n,s-r-o);let a=t+n/2,c=o,l=c*.36,h=e+r+c*.78;i.fillStyle=Jb,i.fillRect(a-l/2,h-c*.07,l,c*.07);for(let[d,m]of[[0,.11],[-.12,.075],[.12,.075]])i.beginPath(),i.arc(a+d*c,h-c*.08,m*c,Math.PI,0),i.fill(),i.beginPath(),i.arc(a+d*c,h-c*.08-m*c-c*.025,c*.022,0,Math.PI*2),i.fill();let u=h+c*.02,f=c*.5;for(let d=0;d<7;d++){let m=-Math.PI/2+(d-3)*.33;Qb(i,a+Math.cos(m)*f,u+Math.sin(m)*f,c*.062)}}function Yc(i,t){let e=Ho(t),n=i.getContext("2d"),s=i.width,r=i.height;return n.clearRect(0,0,s,r),n.fillStyle="#f7f7f4",n.beginPath(),n.roundRect(3,3,s-6,r-6,12),n.fill(),n.lineWidth=5,n.strokeStyle="#111",n.stroke(),n.fillStyle="#111",n.textBaseline="middle",n.textAlign="center",e.style==="custom"?(n.font=`700 74px ${Hc}`,n.fillText(e.text,s/2,r/2+3,s-40),e):(Zm(n,14,14,70,40),n.strokeStyle="#333",n.lineWidth=1.5,n.strokeRect(14,14,70,40),n.fillStyle="#0a2a7a",n.font=`700 32px ${Hc}`,n.fillText("TJ",49,80),n.fillStyle="#111",n.font=`700 80px ${Hc}`,n.fillText(`${e.num} ${e.ser}`,252,r/2+4,300),n.fillRect(410,12,3,r-24),n.font=`700 64px ${Hc}`,n.fillText(e.reg,462,r/2+4),e)}var Km=new Tn(Ym,$m),Jm=new wn(Ym+.02,$m+.02,.012),jm=new En({color:723723,roughness:.6,metalness:0});function t1(i){let t=document.createElement("canvas");t.width=512,t.height=112;let e=new Pi(t);e.colorSpace=Te,e.anisotropy=4;let n=new En({map:e,roughness:.38,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=()=>{let o=new Le,a=new Qt(Jm,jm);a.position.z=-.008;let c=new Qt(Km,n);return o.add(a,c),o},r={front:s(),rear:s(),set(o){r.value=Yc(t,o),e.needsUpdate=!0}};return r.set(i),r}var Fs=null;function Qm(){if(Fs)return Fs;let i=document.createElement("canvas");return i.width=512,i.height=256,Zm(i.getContext("2d"),0,0,512,256),Fs=new Pi(i),Fs.colorSpace=Te,Fs.anisotropy=4,Fs.userData.shared=!0,Fs}var t0=new Tn(Vc,qm,20,6).translate(Vc/2,-qm/2,0),e0=new Br(.011,.013,Gc,8).translate(0,Gc/2,0),n0=new kr(.022,10,8),i0=new Br(.035,.045,.04,12),Wc=new En({color:13225686,metalness:0,roughness:.5}),s0=new En({color:16302848,metalness:0,roughness:.5}),r0=new Tn(.3,.15),o0=new wn(.32,.17,.014),a0=[Km,Jm,jm,t0,e0,n0,i0,Wc,s0,r0,o0];function e1(i){let t={uTime:{value:0},uAmp:{value:.02},uStretch:{value:0},uFreq:{value:4}},e=new En({map:Qm(),side:dn,roughness:.62,metalness:0});e.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uAmp, uStretch, uFreq;`).replace("#include <beginnormal_vertex>",`float fk = position.x / ${Vc.toFixed(3)};
         float ph = position.x * 13.0 - uTime * uFreq + position.y * 3.0;
         float dz = cos(ph) * 13.0 * uAmp * fk + sin(ph) * uAmp / ${Vc.toFixed(3)};
         vec3 objectNormal = normalize(vec3(-dz, 0.0, 1.0));
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`).replace("#include <begin_vertex>",`vec3 transformed = position;
         transformed.z += sin(ph) * uAmp * fk;
         // \u0431\u0435\u0437 \u0432\u0435\u0442\u0440\u0430 \u043F\u043E\u043B\u043E\u0442\u043D\u043E \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442 \u0432\u043D\u0438\u0437, \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0430\u0434
         float hang = 1.0 - uStretch;
         transformed.y -= position.x * hang * 0.85;
         transformed.x *= mix(0.55, 1.0, uStretch);`)};let n=new Le,s=new Qt(e0,Wc),r=new Qt(n0,s0);r.position.y=Gc+.015;let o=new Qt(i0,Wc),a=new Qt(t0,e);a.position.set(.012,Gc-.01,0),a.rotation.y=Math.PI/2,a.castShadow=!i,s.castShadow=!0,n.add(o,s,r,a);let c=0;return{object:n,update(l,h){let u=Math.abs(h);c+=(Math.min(1,u/18)-c)*Math.min(1,l*2.5),t.uStretch.value=c,t.uAmp.value=.012+c*.045,t.uFreq.value=3+u*.32,t.uTime.value+=l},dispose(){e.dispose()}}}function n1(){let i=new Le,t=new Qt(o0,Wc);t.position.z=-.004;let e=new Qt(r0,new En({map:Qm(),roughness:.25,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.position.z=.0045,i.add(t,e),{object:i,update(){},dispose(){e.material.dispose()}}}function c0(i,t,e){let n=t1(t.plate),s=(a,c,l)=>{a.position.copy(c.pos),a.rotation.set(c.rotX||0,l?Math.PI:0,0),i.body.add(a)};e.plateF&&s(n.front,e.plateF,!1),e.plateR&&s(n.rear,e.plateR,!0),i.plates=n,i.setPlate=a=>n.set(a);let r=qc(t.flag),o=null;if(r==="wave"&&e.flagWave)o=e1(t.lowQuality),o.object.position.copy(e.flagWave);else if(r==="emblem"&&e.emblem){o=n1();let{pos:a,normal:c}=e.emblem;o.object.position.copy(a),o.object.lookAt(a.clone().add(c))}return o&&i.body.add(o.object),i.flag=o,i}function l0(i){let t=i.getCenter(new C),e=i.max.y-i.min.y;return{plateF:{pos:new C(t.x,i.min.y+e*.28,i.max.z+.02)},plateR:{pos:new C(t.x,i.min.y+e*.32,i.min.z-.02)},flagWave:new C(i.min.x+.3,i.max.y-.02,i.min.z+.45),emblem:{pos:new C(t.x,i.min.y+e*.55,i.min.z-.02),normal:new C(0,0,-1)}}}var Kc=68,Fi={sport:"\u041A\u043E\u043C\u0435\u0442\u0430",coupe:"\u0421\u0442\u0440\u0435\u043B\u0430",hatch:"\u0418\u0441\u043A\u0440\u0430",sedan:"\u0411\u0430\u0440\u0441",jeep:"\u041F\u0430\u043C\u0438\u0440",bus:"\u041A\u0430\u0440\u0430\u0432\u0430\u043D",police:"\u041F\u0430\u0442\u0440\u0443\u043B\u044C"},f0={sport:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430",coupe:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u043E\u0435 \u043A\u0443\u043F\u0435",hatch:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",sedan:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",jeep:"\u0413\u043E\u0440\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",bus:"\u0412\u0435\u0441\u0451\u043B\u044B\u0439 \u0444\u0443\u0440\u0433\u043E\u043D",police:"\u041F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0434\u0430\u043D \u0441 \u043C\u0438\u0433\u0430\u043B\u043A\u043E\u0439"},d0=["police"],Jc="coupe",ai={red:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439",hex:14886446},orange:{name:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439",hex:16747038},yellow:{name:"\u0416\u0451\u043B\u0442\u044B\u0439",hex:16763167},green:{name:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",hex:3123279},teal:{name:"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439",hex:1226173},blue:{name:"\u0421\u0438\u043D\u0438\u0439",hex:2385120},white:{name:"\u0411\u0435\u043B\u044B\u0439",hex:16053488},black:{name:"\u0427\u0451\u0440\u043D\u044B\u0439",hex:2961981}},qo="red",jc=i=>"#"+(ai[i]||ai[qo]).hex.toString(16).padStart(6,"0"),ds=new oi({vertexColors:!0});ds.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
    float gloss = vColor.a;
    vec3 eyeD = normalize(vViewPosition), refl = reflect(-eyeD, normal);
    float upR = dot(refl, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
    float edge = pow(1.0 - max(dot(normal, eyeD), 0.0), 3.0);
    vec3 sky = mix(vec3(0.16, 0.17, 0.18), mix(vec3(0.72, 0.84, 0.95), vec3(0.22, 0.55, 0.95), smoothstep(0.1, 0.85, upR)), smoothstep(-0.04, 0.08, upR));
    outgoingLight = mix(outgoingLight, sky, gloss * (0.05 + 0.5 * edge));
    #if NUM_DIR_LIGHTS > 0
      outgoingLight += gloss * pow(max(dot(refl, directionalLights[0].direction), 0.0), 70.0) * vec3(1.0, 0.95, 0.85);
    #endif
    #include <opaque_fragment>`)};var p0=new oi({vertexColors:!0,color:3814706,flatShading:!0}),m0=new we({color:16722460}),g0=new we({color:16758062}),Vf=new wn(1,1,1),x0=new xc(.15,.95,5).rotateX(-Math.PI/2).translate(0,0,-.45),Wo=new Set([ds,p0,m0,g0,Vf,x0,...a0]),Bs={},i1=0;async function _0(i){let t=new kc,e=Object.keys(Fi);await Promise.all(e.map(async n=>{let s=await t.loadAsync(`/models/${n}.glb`),r={};for(let o of["body","wheel","far"]){let a=s.scene.getObjectByName(o);r[o]=a.geometry,o==="body"&&Object.assign(r,a.userData),a.geometry.computeBoundingBox(),Wo.add(a.geometry)}Bs[n]=r,i&&i(++i1/e.length)}))}var y0=()=>Object.keys(Bs).length>0,Zc=new Map;function qr(i,t,e){let n=i+t+e,s=Zc.get(n);if(s)return s;let r=Bs[i][t],o=r.attributes.color.clone(),a=r.attributes._paint,c=new yt((ai[e]||ai[qo]).hex);for(let l=0;l<a.count;l++){let h=a.getX(l);h>0&&o.setXYZ(l,c.r*h,c.g*h,c.b*h)}return s=new Ae,s.setIndex(r.index),s.setAttribute("position",r.attributes.position),s.setAttribute("normal",r.attributes.normal),s.setAttribute("color",o),s.boundingBox=r.boundingBox,s.computeBoundingSphere(),Zc.set(n,s),Wo.add(s),s}var v0=["front","rear","mirrorL","mirrorR","top"],Xo=32,ps=512;function s1(i,t,e){let n=Bs[i].parts||{},s=v0.filter((r,o)=>e&1<<o&&n[r]);return s.length?M0(i,t,"no"+s.join(),r=>!s.some(o=>r>=n[o][0]&&r<n[o][0]+n[o][1])):qr(i,"body",t)}function M0(i,t,e,n){let s=`${i}body${t}${e}`,r=Zc.get(s);if(r)return r;let o=qr(i,"body",t);r=new Ae,r.setIndex(new Ee(o.index.array.filter((a,c)=>n(c)),1));for(let a in o.attributes)r.setAttribute(a,o.attributes[a]);return r.boundingBox=o.boundingBox,r.boundingSphere=o.boundingSphere,Zc.set(s,r),Wo.add(r),r}function b0(i,t){let e=Bs[i.model],n=t>=Xo?Math.log2(t/Xo):-1;if(n>=0)return{geo:e.wheel,mat:ds,at:e.wheels[n],c:[0,0,0],r:e.R};let s=v0[Math.log2(t)],r=e.parts&&e.parts[s];return r&&{geo:M0(i.model,i.paint(),"only"+s,o=>o>=r[0]&&o<r[0]+r[1]),mat:ds,at:r.slice(2),c:r.slice(2),r:.12}}function ks(i,t){t&&t.flag&&t.flag.dispose(),i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!Wo.has(e.geometry)&&e.geometry.dispose();for(let n of[].concat(e.material||[]))Wo.has(n)||(n.map&&!n.map.userData.shared&&n.map.dispose(),n.dispose())})}var $c=i=>new C(...i);function r1(i,t){let e=l0(t);return i.plateF&&(e.plateF.pos=$c(i.plateF)),i.plateR&&(e.plateR.pos=$c(i.plateR),e.emblem.pos=$c([i.plateR[0],i.plateR[1]+.21,i.plateR[2]])),i.flag&&(e.flagWave=$c(i.flag)),e}function zs(i,t,e={}){let n=t==="police",s=Bs[t]?t:Jc,r=Bs[s],o=new Le,a=new Le,c=new Le;o.add(a);let l=n?"white":ai[e.paint]?e.paint:qo,h=(T,R,b)=>{let M=new Qt(T,R);return M.castShadow=b,M},u=h(qr(s,"body",l),ds,!0),f=h(qr(s,"far",l),ds,!1);f.visible=!1,a.add(u,c),o.add(f);let d=new xn(r.wheel,ds,4);d.castShadow=!0,d.frustumCulled=!1,o.add(d);let m=r.body.boundingBox,x=m.max.x-m.min.x,g=m.max.y-m.min.y,p=r.brake||[x*.29,m.min.y+g*.5,m.min.z-.01,x*.17,.08],y=r.exhaust||[.4,m.min.y+.18,m.min.z],_=new Le;for(let T of[-1,1]){let R=h(Vf,m0,!1);R.scale.set(p[3]+.02,p[4]+.02,.05),R.position.set(T*p[0],p[1],p[2]),_.add(R)}_.visible=!1;let v=[-1,1].map(T=>{let R=h(x0,g0,!1);return R.position.set(T*y[0],y[1],y[2]),R.visible=!1,R});a.add(_,...v);let I={group:o,body:a,shell:u,far:f,detail:c,wheels:d,brake:_,flames:v,wheelR:r.R,hubs:r.wheels,spin:0,steerA:0,model:s,lost:0,paint:()=>l};I.setLost=T=>{T!==I.lost&&(I.lost=T,u.geometry=s1(s,l,T),c.scale.setScalar(T&3?1e-4:1),u.material=T&ps?p0:ds,Gf(I))};let E=c0({body:c},e,r1(r,m));if(I.flag=E.flag,I.setPlate=E.setPlate,I.setPaint=T=>{n||!ai[T]||(l=T,u.geometry=qr(s,"body",T),f.geometry=qr(s,"far",T))},n){let T=r.body.attributes.position,R=0,b=0;for(let M=0;M<T.count;M++)T.getY(M)>m.max.y-.04&&(R+=T.getZ(M),b++);R/=b||1,I.siren=[16722474,2780159].map((M,L)=>{let D=h(Vf,new we({color:M}),!1);return D.scale.set(.46,.15,.34),D.position.set(L?.25:-.25,m.max.y-.03,R),D.userData={on:new yt(M),off:new yt(M).multiplyScalar(.25)},a.add(D),D})}return Gf(I),I}function S0(i,t){let e=t>55;i.far.visible=e,i.body.visible=i.wheels.visible=!e,i.detail.visible=t<13,i.shell.castShadow=i.wheels.castShadow=t<35}var o1=new At,a1=new Ie,h0=new je(0,0,0,"YXZ"),c1=new C,u0=new C(1,1,1);function Gf(i){for(let t=0;t<4;t++){u0.setScalar(i.lost&Xo<<t?0:1);let e=i.hubs[t],n=t%2===1;h0.set(n?-i.spin:i.spin,(t<2?i.steerA:0)+(n?Math.PI:0),0),i.wheels.setMatrixAt(t,o1.compose(c1.set(e[0],e[1],e[2]),a1.setFromEuler(h0),u0))}i.wheels.instanceMatrix.needsUpdate=!0}function $r(i,t,e,n,s,r){if(i.body.visible){i.spin=(i.spin+e/i.wheelR*t)%(Math.PI*2);let o=Math.max(-.56,Math.min(.56,n));i.steerA+=(o-i.steerA)*Math.min(1,t*14),Gf(i),i.flag&&i.detail.visible&&i.flag.update(t,e);for(let a of i.flames)a.visible=s,s&&a.scale.set(1,1,.7+Math.random()*.7);i.brake.visible=!!r&&!(i.lost&ps)}if(h1(i,t,e),i.siren){let o=performance.now()/1e3%.5<.25?0:1;i.siren.forEach((a,c)=>a.material.color.copy(c===o?a.userData.on:a.userData.off))}}var l1={stiffness:95,damping:13,pitchPerAcc:.003,rollPerAcc:.0021,maxPitch:.055,maxRoll:.09};function h1(i,t,e){let n=l1,s=i._susp??(i._susp={spd:e,yaw:i.group.rotation.y,acc:0,lat:0,p:0,pv:0,r:0,rv:0});if(t<=0)return;let r=i.group.rotation.y-s.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));let o=(e-s.spd)/t,a=e*(r/t);s.spd=e,s.yaw=i.group.rotation.y;let c=Math.min(1,t*8);s.acc+=(Qe.clamp(o,-60,60)-s.acc)*c,s.lat+=(Qe.clamp(a,-55,55)-s.lat)*c;let l=Qe.clamp(-s.acc*n.pitchPerAcc,-n.maxPitch*.7,n.maxPitch),h=Qe.clamp(s.lat*n.rollPerAcc,-n.maxRoll,n.maxRoll),u=Math.min(t,.1);for(;u>0;){let f=Math.min(u,.008333333333333333);s.pv+=(n.stiffness*(l-s.p)-n.damping*s.pv)*f,s.rv+=(n.stiffness*(h-s.r)-n.damping*s.rv)*f,s.p+=s.pv*f,s.r+=s.rv*f,u-=f}i.body.rotation.x=s.p,i.body.rotation.z=s.r,i.body.position.y=-Math.abs(s.p)*.6}function Qc(i,t){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.font='bold 56px "Segoe UI", Arial, sans-serif';let s=Math.min(500,n.measureText(i).width+70),r=(512-s)/2;n.fillStyle="rgba(8,10,16,0.72)",n.beginPath(),n.roundRect(r,20,s,88,22),n.fill(),n.fillStyle=t,n.fillRect(r+16,44,12,40),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(i,r+42,66,s-56);let o=new Pi(e);o.colorSpace=Te;let a=new ac(new Po({map:o,transparent:!0,fog:!1,depthWrite:!1}));return a.scale.set(4.4,1.1,1),a.position.y=2.9,a}var Go={boostAfter:.55,minSpeed:9,powerSpeed:18,tapMax:.45,grip:7,gripOff:6,gripHandbrake:.9,gripDrift:1.9,gripDriftLift:4.2,counterGrip:1.4,maxSlip:.95,exitSlip:.1,handbrakeYaw:1.5,angle:.36,angleSteer:.24,angleGas:.08,angleHold:3.2,keepYaw:.75,carry:.32,regain:3.2},u1={steerIn:9,steerInFast:5.5,steerBack:10,yawMax:2.2,inertia:13,scrub:.16,returnAngle:.26,returnPull:2.6,align:.9},f1=24;function Wf(i,t,e,n){if(i.y===void 0||Math.abs(i.y-t)>14)return Object.assign(i,{y:t,vy:0,air:0,ramp:0}),0;let s=0;if(i.air>0||i.ramp>.25&&t<i.y-.12)i.air+=n,i.vy-=f1*n,i.y+=i.vy*n,i.y<=t&&(s=Math.max(0,-i.vy),Object.assign(i,{y:t,vy:0,air:0}));else{let r=(t-i.y)/Math.max(n,.001);i.vy=e>0?i.vy+(Math.min(14,Math.max(0,r))-i.vy)*Math.min(1,n*40):0,i.y=t}return i.ramp=e,s}var Yr=class{constructor(){this.pos=new C,this.yaw=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.nitro=1,this.nitroLock=!1,this.hint=-1,this.pitch=0,this.onRoad=!0,this.boosting=!1,this.braking=!1,this.drifting=!1,this.wallHit=0,this.proj=null,this.driftMode=!1,this.driftT=0,this.charge=0,this.miniT=0,this.grip=Go.grip,this.yawV=0,this.ride={},this.land=0,this.pull=0,this.sens=1,this.spec=Uc,this.gear=1,this.shiftT=0,this.brakeT=0,this.kick=0}reset(t,e){this.pos.copy(t),this.yaw=e,this.vx=this.vz=this.fwd=this.lat=this.steer=0,this.hint=-1,this.ride={},this.driftMode=!1,this.charge=this.miniT=0,this.yawV=this.shiftT=this.brakeT=this.kick=this.feint=this.driftT=0,this.gear=1,this.grip=Go.grip}update(t,e,n){let s=this.ride.air>0;s&&(e={steer:.25*(e.steer??(e.left?1:0)-(e.right?1:0)),nitro:e.nitro});let r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=Math.cos(this.yaw),c=-Math.sin(this.yaw),l=this.vx*r+this.vz*o,h=this.vx*a+this.vz*c,u=n.project(this.pos.x,this.pos.z,this.hint);this.hint=u.i,this.onRoad=Math.abs(u.off)<Ye+Rn,this.nitro<=.001?this.nitroLock=!0:this.nitro>=.15&&(this.nitroLock=!1);let f=!!(e.nitro&&!e.down&&!this.nitroLock&&l>1);this.miniT=e.down?0:Math.max(0,this.miniT-t),this.boosting=f||this.miniT>0;let d=e.draft||0;f?this.nitro=Math.max(0,this.nitro-.3*t):this.nitro=Math.min(1,this.nitro+((this.drifting?.14:.05)+d*.08)*t),f&&!this.wasNitro&&(this.kick=.35),this.wasNitro=f,this.kick=Math.max(0,this.kick-t),n.padAt(u.i,u.along,u.off)&&(this.nitro=Math.min(1,this.nitro+1.6*t));let m=Math.abs(u.off);this.onCurb=m>Ye&&m<Ye+Rn&&n.isCurb(u.i);let x=Math.max(0,l);this.gear<6&&x>Us[this.gear]?(this.gear++,e.up&&(this.shiftT=us.shift)):this.gear>1&&x<Us[this.gear-1]-2.5&&this.gear--,this.shiftT=Math.max(0,this.shiftT-t);let g=this.spec,p=-Math.sign(l)*Fc(l)*(g.a/g.v**3)*(1-d*.35);(e.up||f)&&(p+=Oc(x)*g.a*(this.shiftT>0&&!f?.2:1)+d*2,l<0&&(p+=20)),f&&(p+=uf(x)*g.n*(this.kick>0?1.5:1)),this.miniT>0&&(p+=uf(x+8)*.9),e.down&&(p-=l>1?us.brake:l>-14?15:0),this.braking=!!(e.down&&l>1),l+=p*t;let y=(this.onRoad?0:.13)+(this.onCurb?.1:0)+(e.up||e.down||f||s?0:.16)+(e.handbrake?.75:0);l-=l*y*t;let _=u1,v=e.steer!==void 0?e.steer:(e.left?1:0)-(e.right?1:0),I=Math.min(1,Math.abs(l)/Kc),T=Math.abs(v)>Math.abs(this.steer)&&v*this.steer>=0?_.steerIn+(_.steerInFast-_.steerIn)*I:_.steerBack;this.steer+=(v-this.steer)*Math.min(1,t*T*this.sens*(this.driftMode?1.5:1));let R=Math.max(this.onRoad||Math.abs(l)<.8?0:.45,Math.min(1,Math.abs(l)/8)),b=zm(Math.abs(l))*g.g*n.grip*(this.onRoad?1:.9),M=this.sens<1?.5+.5*this.sens:1+(this.sens-1)*.18,L=this.steer*M*Math.min(_.yawMax*R,b/Math.max(1,Math.abs(l)))*(l<0?-1:1),D=Go,N=Math.abs(l),V=Math.atan2(Math.abs(h),Math.max(1,N));this.feint=Math.max(0,(this.feint||0)-t),e.down?this.brakeT+=t:(this.brakeT>0&&this.brakeT<D.tapMax&&Math.abs(this.steer)>.45&&N>D.powerSpeed&&(this.feint=.3),this.brakeT=0);let $=Math.atan2(-h,Math.max(1,N));!this.driftMode&&N>D.minSpeed&&(e.handbrake||this.feint>0&&e.up&&!e.down)&&(this.driftMode=!0,this.driftDir=Math.sign(Math.abs(this.steer)>.2?this.steer:$)||1),this.driftMode&&e.handbrake&&Math.abs($)>.05&&(this.driftDir=Math.sign($)),this.driftMode&&(N<D.minSpeed-2||$*this.driftDir<D.exitSlip&&!e.handbrake&&this.driftT>.3)&&(this.driftMode=!1),this.driftT=this.driftMode?this.driftT+t:0;let X=Math.sign(h)||1,tt=this.driftMode&&this.steer*X>.15;if(e.handbrake)L*=D.handbrakeYaw;else if(this.driftMode){let rt=this.driftDir,Et=Math.atan2(-h,Math.max(1,Math.abs(l))),Ct=Math.min(1,Math.max(0,this.steer*rt*2.5)),qt=rt*Math.max(0,(D.angle+(e.up?D.angleGas:-D.angleGas))*Ct+D.angleSteer*this.steer*rt);L=L*D.keepYaw+(qt-Et)*D.angleHold}let q=(this.onRoad?D.grip:D.gripOff)*n.grip;e.handbrake?q=D.gripHandbrake:this.driftMode&&(q=e.up?D.gripDrift:D.gripDriftLift),tt&&(q+=D.counterGrip),V>D.maxSlip&&(q+=(V-D.maxSlip)*14),this.grip+=(q-this.grip)*Math.min(1,t*(q>this.grip?D.regain:12));let ot=Math.abs(h),pt=Math.min(ot*(1-Math.exp(-this.grip*t)),b*(this.driftMode?1.5:1.15)*t);if(h-=Math.sign(h)*pt,!this.driftMode&&N>12&&(l-=l*_.scrub*Math.min(1,(pt/t/b)**2)*t),this.driftMode&&e.up&&l>0&&!e.handbrake&&(l+=(ot-Math.abs(h))*D.carry),this.vx=r*l+a*h,this.vz=o*l+c*h,!this.driftMode&&v===0&&!s&&this.onRoad&&l>10){let rt=Math.atan2(u.t.x,u.t.z)-this.yaw;rt=Math.atan2(Math.sin(rt),Math.cos(rt)),Math.abs(rt)<.35&&(L+=rt*_.align*Math.min(1,l/30))}if(!this.onRoad&&!this.driftMode&&!s&&l>1){let rt=Math.atan2(u.t.x,u.t.z)-Math.sign(u.off)*_.returnAngle-this.yaw;rt=Math.atan2(Math.sin(rt),Math.cos(rt)),Math.abs(rt)<1.7&&(L+=Math.max(-.6,Math.min(.6,rt))*_.returnPull*(v*rt<0?.35:1))}this.pull&&!s&&(L+=this.pull*Math.min(1,l/20)),this.yawV+=(L-this.yawV)*Math.min(1,t*_.inertia),this.yaw+=this.yawV*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.fwd=l,this.lat=h,this.drifting=this.driftMode&&Math.abs(h)>3&&Math.abs(l)>9,this.drifting&&this.onRoad&&(this.charge=Math.min(2,this.charge+t)),this.charge>0&&!e.handbrake&&(this.heldBrake&&this.charge>=Go.boostAfter||!this.driftMode)&&(this.charge>=Go.boostAfter&&e.up&&(this.miniT=.6+this.charge*.4),this.charge=0),this.heldBrake=!!e.handbrake;let st=n.project(this.pos.x,this.pos.z,this.hint);this.hint=st.i;let Gt=gt-1.1;if(this.wallHit=0,this.scrape=null,Math.abs(st.off)>Gt){this.scrape={x:this.pos.x+st.s.x*Math.sign(st.off)*1,z:this.pos.z+st.s.z*Math.sign(st.off)*1,y:st.y};let rt=Math.sign(st.off),Et=Math.abs(st.off)-Gt,Ct=st.s.x*rt,qt=st.s.z*rt;this.pos.x-=Ct*Et,this.pos.z-=qt*Et;let Ut=this.vx*Ct+this.vz*qt;if(Ut>0){this.vx-=Ct*Ut*1.25,this.vz-=qt*Ut*1.25;let de=1-Math.min(.35,Math.max(0,Ut-4)*.014);this.vx*=de,this.vz*=de,this.wallHit=Ut}}let ne=n.splitAt(st.i);if(ne>0&&Math.abs(st.off)<ne+1.15){let rt=Math.sign(st.off)||1,Et=-st.s.x*rt,Ct=-st.s.z*rt,qt=ne+1.15-Math.abs(st.off);this.pos.x-=Et*qt,this.pos.z-=Ct*qt;let Ut=this.vx*Et+this.vz*Ct;this.scrape={x:this.pos.x+Et,z:this.pos.z+Ct,y:st.y},Ut>0&&(this.vx-=Et*Ut*1.25,this.vz-=Ct*Ut*1.25,this.wallHit=Math.max(this.wallHit,Ut))}for(let rt of[1.6,-1.6]){let Et=this.pos.x+Math.sin(this.yaw)*rt,Ct=this.pos.z+Math.cos(this.yaw)*rt,qt=n.project(Et,Ct,this.hint),Ut=gt-.55;if(Math.abs(qt.off)<=Ut)continue;let de=Math.sign(qt.off),F=qt.s.x*de,Je=qt.s.z*de,$t=Math.abs(qt.off)-Ut;this.pos.x-=F*$t,this.pos.z-=Je*$t;let Yt=this.vx*F+this.vz*Je;Yt>0&&(this.vx-=F*Yt*1.2,this.vz-=Je*Yt*1.2,this.wallHit=Math.max(this.wallHit,Yt)),this.scrape||(this.scrape={x:Et+F*.4,z:Ct+Je*.4,y:qt.y})}if(this.wallHit>3&&(this.charge=this.miniT=0),this.scrape&&this.fwd>.5){this.vx-=this.vx*.25*t,this.vz-=this.vz*.25*t;let rt=Math.atan2(st.t.x,st.t.z)-this.yaw;rt=Math.atan2(Math.sin(rt),Math.cos(rt)),Math.abs(rt)<1.55&&(this.yaw+=rt*Math.min(1,t*4))}let Z=n.rampAt(st.i,st.along,st.off);this.ground=st.y-.3*He(Ye+Rn,Ye+Rn+1.5,Math.abs(st.off)),this.land=Wf(this.ride,this.ground+Z,Z,t),this.pos.y=this.ride.y;let nt=Math.sin(this.yaw)*st.t.x+Math.cos(this.yaw)*st.t.z,vt=-Math.atan(st.slope*nt),ct=Z>0||s?-Math.atan2(this.ride.vy,Math.max(10,Math.abs(this.fwd))):vt;this.pitch+=(ct-this.pitch)*Math.min(1,t*(Z>0?18:s?5:14)),this.proj=st}};var qf=6,d1=["\u0420\u0443\u0441\u0442\u0430\u043C","\u04B6\u0430\u043C\u0448\u0435\u0434","\u0492\u0430\u0439\u0440\u0430\u0442","\u049A\u043E\u0441\u0438\u043C","\u0414\u0430\u043B\u0435\u0440","\u0424\u0438\u0440\u0443\u0437","\u0428\u0443\u0445\u0440\u0430\u0442","\u0421\u043E\u043C\u043E\u043D","\u041F\u0430\u0440\u0432\u0438\u0437","\u0411\u0430\u04B3\u0440\u043E\u043C"],p1=["coupe","hatch","sport","sedan","jeep"],m1=[["blue","#2464e0"],["yellow","#ffc91f"],["green","#2fa84f"],["orange","#ff8a1e"],["teal","#12b5bd"],["white","#f4f4f0"],["black","#2d323d"],["red","#e3262e"]],ms=(i,t,e)=>Math.min(e,Math.max(t,i)),Xf=i=>i.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]);function w0(i,t){let e=Xf(d1),n=Xf(m1),s=Xf(p1);return Array.from({length:i},(r,o)=>({id:t(),bot:!0,name:"\u0411\u043E\u0442 "+e[o%e.length],color:n[o%n.length][1],model:s[o%s.length],look:{paint:n[o%n.length][0],flag:"wave",plate:{style:"tj",num:String(1e3+Math.floor(Math.random()*9e3)),ser:"BT",reg:"0"+(1+Math.floor(Math.random()*9))}},role:"race",ready:!0,racing:!0,finished:!1,place:0,time:null}))}function g1(i){if(i.botLine)return i.botLine;let t=i.N,e=i.curv.map(s=>Math.min(68,Bc(s,i.grip)*1.06));for(let s=2*t;s>0;s--){let r=s%t,o=(r+1)%t;e[r]=Math.min(e[r],Math.sqrt(e[o]*e[o]+40*i.seg))}let n=i.curv.map((s,r)=>{let o=0;for(let a=-16;a<=16;a+=2)o+=i.curv[(r+a+t)%t];return ms(o/17*260,-4.2,4.2)});return i.botLine={v:e,off:n}}var tl=class{constructor(t,e){this.track=t,this.line=g1(t),this.t=0,this.cars=e.map((n,s)=>{let r=t.gridPose(n.slot);return{b:n,q:(r.i>t.N/2?r.i-t.N:r.i)*t.seg,off:n.slot%2?3.4:-3.4,vo:0,v:0,yaw:r.yaw,skill:.68+s/Math.max(1,e.length-1)*.15,hold:s*16-24,lane:(Math.random()-.5)*3.6,phase:Math.random()*6.28,wait:.1+Math.random()*.35,brake:0}})}add(t,e){let n=this.track.N,s=this.track.project(e.p[0],e.p[2]),o=((e.prog>=n?Math.floor(e.prog/n)-1:s.i>n/2?-1:0)*n+s.i)*this.track.seg+s.along,a=ms(s.off,-8,8);this.cars.push({b:t,q:o,q0:o,off:a,vo:0,v:Math.max(0,e.s),yaw:e.r,skill:.78,hold:40,lane:ms(a,-2,2),phase:0,wait:0,brake:0})}remove(t){this.cars=this.cars.filter(e=>e.b.id!==t)}step(t,e){let{track:n,line:s}=this,r=n.N,o=r*n.seg;this.t+=t;let a=this.cars.map(l=>({c:l,q:(l.q%o+o)%o,off:l.off,v:l.v})),c=-1/0;for(let l of e){let h=n.project(l.p[0],l.p[2],l.hint??-1);l.hint=h.i,Math.abs(h.off)<n.wall&&a.push({q:h.i*n.seg+h.along,off:h.off,v:l.s,human:!0}),l.finished||(c=Math.max(c,(l.prog>=r?l.prog-r:l.prog)*n.seg))}for(let l of this.cars){if(this.t<l.wait)continue;let h=(Math.floor(l.q/n.seg)%r+r)%r,u=c===-1/0?0:l.q-c+Math.max(0,l.q/o-1)*22,f=u>l.hold?1-Math.min(.32,(u-l.hold)/160):u<-30?1+Math.min(.08,-u/1500):1,d=s.v[(h+2)%r]*l.skill*f*(l.b.finished?.6:1),m=ms(s.off[(h+14)%r]+l.lane+Math.sin(this.t*.25+l.phase)*.8,-5.8,5.8);for(let p of a){if(p.c===l)continue;let y=p.q-(l.q%o+o)%o;y-=Math.round(y/o)*o;let _=l.off-p.off;if(p.human&&Math.abs(y)<4.6&&Math.abs(_)<2.2&&(l.vo=(Math.sign(_)||1)*3.5,l.v=y<0?l.v+Math.max(0,p.v-l.v)*.3:l.v*.96),y>0&&y<7+Math.max(0,l.v-p.v)*1.4&&Math.abs(_)<2.9){let v=Math.abs(_)>.8?Math.sign(_):p.off>0?-1:1;m=p.off+v*3.3,Math.abs(m)>6.6&&(m=p.off-v*3.3),y<7&&Math.abs(_)<2.2&&(d=Math.min(d,Math.max(3,p.v*.96)))}else Math.abs(y)<5.2&&Math.abs(_)<3.1&&(m=p.off+(Math.sign(_)||1)*3.4)}n.splitAhead(h)&&(m=(Math.sign(l.off)||1)*Math.max(3.6,Math.abs(m))),m=ms(m,-6.6,6.6);let x=l.v<d?Math.max(1,Oc(l.v)*.95-Fc(l.v)):-Math.min(30,(l.v-d)*6);l.brake=x<-6?1:0,l.v=Math.max(0,l.v+x*t);let g=ms((m-l.off)*1.6,-1,1)*Math.min(5,Math.max(this.t>6?1.5:0,l.v*.2));l.vo+=(g-l.vo)*Math.min(1,t*5),l.off+=l.vo*t,l.q+=l.v*t/Math.max(.6,1-n.curv[h]*l.off)}}done(t){return this.cars.filter(e=>!e.b.finished&&e.q>=t*this.track.N*this.track.seg).map(e=>e.b)}rest(t){let e=t*this.track.N*this.track.seg;return this.cars.filter(n=>!n.b.finished).sort((n,s)=>s.q-n.q).map(n=>({b:n.b,prog:this.prog(n),left:(e-n.q)/ms(n.q/Math.max(1,this.t),25,60)}))}prog(t){let e=Math.floor(t.q/this.track.seg);return e<0?e:this.track.N+e}states(){let{track:t}=this,e=t.N,n=s=>Math.round(s*100)/100;return this.cars.map(s=>{let r=s.q/t.seg,o=Math.floor(r),a=r-o,c=(o%e+e)%e,l=(c+1)%e,h=t.pts[c],u=t.pts[l],f=t.side[c],d=t.side[l],m=(y,_)=>y+(_-y)*a,x=m(t.tan[c].x,t.tan[l].x),g=m(t.tan[c].z,t.tan[l].z),p=Math.atan2(x,g)+Math.atan2(s.vo,Math.max(6,s.v))+ms(t.curv[c]*s.v*.16,-.22,.22);return{id:s.b.id,p:[n(m(h.x,u.x)+m(f.x,d.x)*s.off),n(m(h.y,u.y)),n(m(h.z,u.z)+m(f.z,d.z)*s.off)],r:Math.round(p*1e3)/1e3,s:n(s.v),prog:this.prog(s),n:0,b:s.brake}})}};var T0=window.__ASSETS||{};of.setURLModifier(i=>{let t=i.match(/([a-z-]+\.glb|colormap\.png|[a-z0-9_]+\.jpg)$/i);return t&&T0[t[1]]?T0[t[1]]:i});var E0=4e3,x1=1e4,el=class{constructor(){this.handlers={},this.offline=!0,this.me=null,this.phase="lobby",this.startAt=0,this.seq=0,this.botId=0,this.canOnline=!1}use(){}get open(){return!0}botStep(){let t=Date.now(),e=this.me,n=Math.min(.25,(t-(this.botT||t))/1e3);if(this.botT=t,t>=this.startAt&&this.field.step(n,e.state?[Object.assign(e.state,{finished:e.finished})]:[]),this.phase==="race")for(let s of this.field.done(this.laps))Object.assign(s,{finished:!0,place:++this.order,time:t-this.startAt}),this.emit("finished",{id:s.id,time:s.time,place:s.place});this.emit("snap",{t,players:this.field.states()})}connect(){return Promise.resolve()}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}out(t){setTimeout(()=>this.emit(t.type,t),0)}lobby(){let t=this.me;this.out({type:"lobby",phase:this.phase,startAt:this.startAt,laps:this.laps,map:this.map,players:[...this.bots||[],{id:t.id,name:t.name,color:t.color,model:t.model,look:t.look,ready:t.ready,racing:t.racing,finished:t.finished,place:t.place,time:t.time}]})}send(t){var n;let e=this.me;switch(t.type){case"join":this.map=t.map||"day",this.laps=((n=Kn[this.map])==null?void 0:n.laps)||3,this.me={id:"me",name:t.name,color:t.color,model:t.model,look:t.look,ready:!1,racing:!1,finished:!1,place:0,time:null},this.out({type:"welcome",id:"me",map:this.map,serverTime:Date.now(),laps:this.laps}),this.lobby();break;case"state":e&&(e.state=t);break;case"ping":this.out({type:"pong",c:t.c,s:Date.now()});break;case"ready":{if(!e||this.phase!=="lobby")return;if(e.ready=!!t.value,!e.ready)return this.lobby();let s=++this.seq;this.phase="countdown",this.startAt=Date.now()+E0,Object.assign(e,{racing:!0,finished:!1,place:0,time:null}),this.bots=w0(qf-1,()=>"b"+ ++this.botId),this.bots.forEach((r,o)=>r.slot=o),this.field=new tl(new Ns(this.map),this.bots),this.order=0,this.out({type:"countdown",startAt:this.startAt,slots:{me:qf-1}}),clearInterval(this.botTimer),this.botTimer=setInterval(()=>this.botStep(),50),this.lobby(),setTimeout(()=>{s!==this.seq||this.phase!=="countdown"||(this.phase="race",this.lobby())},E0);break}case"finish":{if(!e||this.phase!=="race"||e.finished)return;e.finished=!0,e.place=++this.order,e.time=Date.now()-this.startAt,this.out({type:"finished",id:"me",time:e.time,place:e.place}),this.phase="results";for(let r of this.field.rest(this.laps))Object.assign(r.b,{finished:!0,place:++this.order,time:e.time+Math.max(0,r.left)*1e3});this.out({type:"results",list:[e,...this.bots].sort((r,o)=>r.place-o.place).map(({id:r,name:o,color:a,place:c,time:l})=>({id:r,name:o,color:a,place:c,time:l}))}),this.lobby();let s=this.seq;setTimeout(()=>{s===this.seq&&(this.phase="lobby",clearInterval(this.botTimer),this.bots=[],Object.assign(e,{ready:!1,racing:!1,finished:!1,place:0,time:null}),this.lobby())},x1);break}}}};var Yf=class{constructor(){this.ws=null,this.open=!1,this.handlers={},this.heard=0}connect(t=15e3){if(this.pending)return this.pending;let e=this.dial(t).finally(()=>this.pending=null);return this.pending=e}dial(t){return new Promise((e,n)=>{let s=location.protocol==="https:"?"wss":"ws",r=this.ws=new WebSocket(`${s}://${location.host}`),o=setTimeout(()=>{if(!this.open){n(new Error("timeout"));try{r.close()}catch{}}},t);r.onopen=()=>{if(clearTimeout(o),r!==this.ws)return r.close();this.open=!0,this.heard=Date.now(),e()},r.onerror=a=>{this.open||n(a)},r.onclose=a=>{if(r!==this.ws)return n(new Error("replaced"));let c=this.open;this.open=!1,c?this.emit("close",{reason:a.reason}):n(new Error(a.reason||"closed"))},r.onmessage=a=>{if(r!==this.ws)return;this.heard=Date.now();let c;try{c=JSON.parse(a.data)}catch{return}c&&typeof c.type=="string"&&this.emit(c.type,c)}})}quiet(){let t=this.ws;this.ws=null,this.open=!1,t&&t.close()}drop(){let t=this.ws;if(this.open){this.ws=null,this.open=!1;try{t.close()}catch{}this.emit("close",{})}}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}send(t){this.open&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},nl=class{constructor(){this.online=new Yf,this.local=new el,this.cur=this.online,this.canOnline=!0}use(t){this.cur=t==="offline"?this.local:this.online}get offline(){return this.cur.offline===!0}get open(){return this.cur.open}get heard(){return this.cur.heard}on(t,e){this.online.on(t,e),this.local.on(t,e)}emit(t,e){this.cur.emit(t,e)}connect(t){return this.cur.connect(t)}send(t){this.cur.send(t)}drop(){this.cur.drop&&this.cur.drop()}quiet(){this.cur.quiet&&this.cur.quiet()}};var tn=i=>document.getElementById(i);function gs(i){if(!Number.isFinite(i)||i<0)return"\u2014";let t=Math.floor(i/6e4),e=Math.floor(i%6e4/1e3),n=Math.floor(i%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}var A0="#ffc61a",il="#101b34",R0='"NR", "Arial Black", sans-serif',sl=class{constructor(){this.el={hud:tn("hud"),posNum:tn("posNum"),posOf:tn("posOf"),lapNum:tn("lapNum"),lapTotal:tn("lapTotal"),timer:tn("timer"),speed:tn("speed"),nitroFill:tn("nitroFill"),nitroBar:tn("nitroBar"),center:tn("center"),msg:tn("msg"),raceInfo:tn("raceInfo"),help:tn("help"),nitroBtn:document.querySelector("#touch .n")},this.map=tn("minimap"),this.mctx=this.map.getContext("2d"),this.centerTimer=0,this.msgTimer=0,this.lastGauge=0,this.lastMap=0,this.last={}}show(t){this.el.hud.classList.toggle("hidden",!t),t&&this.resize()}resize(){let t=Math.min(devicePixelRatio||1,2),e=!1;for(let n of[this.map]){let s=n.getBoundingClientRect();if(!s.width)continue;n===this.map&&(this.mapCss=s.width);let r=Math.round(s.width*t),o=Math.round(s.height*t);(n.width!==r||n.height!==o)&&(n.width=r,n.height=o,e=!0)}e&&this.track&&this.initMap(this.track),this.lastGauge=this.lastMap=0}initMap(t){this.track=t;let{minX:e,maxX:n,minZ:s,maxZ:r}=t.bounds,o=this.map.width,a=o*.09,c=(o-a*2)/Math.max(n-e,r-s),l=(o-(n-e)*c)/2,h=(o-(r-s)*c)/2;this.mscale=o/220,this.tx=_=>l+(_-e)*c,this.tz=_=>h+(_-s)*c;let u=document.createElement("canvas");u.width=u.height=o;let f=u.getContext("2d");f.lineJoin="round";let d=()=>{f.beginPath(),t.pts.forEach((_,v)=>v?f.lineTo(this.tx(_.x),this.tz(_.z)):f.moveTo(this.tx(_.x),this.tz(_.z))),f.closePath()},m=this.mscale;f.strokeStyle=il,f.lineWidth=15*m,d(),f.stroke(),f.strokeStyle="#ffffff",f.lineWidth=7*m,d(),f.stroke();let x=t.pts[0],g=this.tx(x.x),p=this.tz(x.z),y=3*m;for(let _=0;_<2;_++)for(let v=0;v<2;v++)f.fillStyle=(_+v)%2?"#111":"#fff",f.fillRect(g-y+_*y,p-y+v*y,y,y);this.mapBg=u,this.lastMap=0}label(t,e,n){let s=`${t}|${e}|${n?1:0}`,r=(this.labels??(this.labels=new Map)).get(s);if(r)return r;this.labels.size>80&&this.labels.clear();let o=document.createElement("canvas"),a=o.getContext("2d"),c=`800 ${e}px ${R0}`;a.font=c;let l=a.measureText(t).width+e*.4;return o.width=Math.ceil(l+4),o.height=Math.ceil(e*1.6),a.font=c,a.textAlign="center",a.textBaseline="bottom",a.lineJoin="round",a.lineWidth=e*.32,a.strokeStyle=il,a.strokeText(t,o.width/2,o.height-e*.25),a.fillStyle=n?A0:"#ffffff",a.fillText(t,o.width/2,o.height-e*.25),this.labels.set(s,r={c:o,w:l}),r}drawMap(t){let e=performance.now();if(e-this.lastMap<66)return;this.lastMap=e;let n=this.mctx,s=this.mscale;n.clearRect(0,0,this.map.width,this.map.height),n.drawImage(this.mapBg,0,0);for(let a of t){let c=this.tx(a.x),l=this.tz(a.z);a.me?(n.save(),n.translate(c,l),n.rotate(Math.PI-a.yaw),n.beginPath(),n.moveTo(0,-14*s),n.lineTo(10*s,10*s),n.lineTo(0,5*s),n.lineTo(-10*s,10*s),n.closePath(),n.fillStyle=A0,n.fill(),n.lineWidth=3*s,n.lineJoin="round",n.strokeStyle=il,n.stroke(),n.restore()):(n.beginPath(),n.arc(c,l,7*s,0,Math.PI*2),n.fillStyle=a.color,n.fill(),n.lineWidth=2.5*s,n.strokeStyle=il,n.stroke())}let r=Math.round(12*this.map.width/(this.mapCss||220));n.font=`800 ${r}px ${R0}`,n.textAlign="center",n.textBaseline="bottom",n.lineJoin="round";let o=[];for(let a of[...t].sort((c,l)=>(l.me?1:0)-(c.me?1:0))){if(!a.name)continue;let c=a.name.length>11?a.name.slice(0,10)+"\u2026":a.name,l=this.map.width,h=this.map.height,u=this.label(c,r,a.me),f=u.w/2,d=this.tz(a.z)-(a.me?14:9)*s,m=Math.sqrt(Math.max(0,(h*.46)**2-f*f));d=Math.max(h/2-m+r,Math.min(h/2+m,d));let x=Math.max(Math.abs(d-h/2),Math.abs(d-r-h/2)),g=Math.sqrt(Math.max(0,(h/2)**2-x*x))*.92,p=Math.max(l/2-g+f,Math.min(l/2+g-f,this.tx(a.x))),y=_=>o.some(v=>Math.abs(v.x-p)<v.half+f&&Math.abs(v.z-_)<r*1.05);y(d)&&(d=Math.min(h/2+m,this.tz(a.z)+9*s+r),y(d))||(o.push({x:p,z:d,half:f}),n.drawImage(u.c,Math.round(p-u.c.width/2),Math.round(d-u.c.height+r*.25)))}}setStartLights(t,e){let n=this.lights??(this.lights=tn("lights"));n.classList.toggle("hidden",t<0),n.classList.toggle("go",!!e),[...n.children].forEach((s,r)=>s.classList.toggle("on",!e&&r<t))}setDrift(t,e){let n=this.driftEl??(this.driftEl=tn("drift"));n.classList.toggle("hidden",t<1),n.classList.toggle("ready",!!e),t>=1&&((this.driftPts??(this.driftPts=tn("driftPts"))).textContent=`+${Math.round(t)}`)}setSpeed(t,e,n,s){let r=this.last,o=this.el,a=Math.round(t);r.sp!==a&&(o.speed.textContent=r.sp=a);let c=Math.round(e*100);r.n!==c&&(o.nitroFill.style.width=`${c}%`,o.nitroBtn&&o.nitroBtn.style.setProperty("--n",String(c/100)),r.n=c),r.boost!==n&&(o.nitroBar.classList.toggle("on",n),r.boost=n),r.lock!==!!s&&(o.nitroBar.classList.toggle("lock",!!s),o.nitroBtn&&o.nitroBtn.classList.toggle("lock",!!s),r.lock=!!s)}setRace(t,e,n,s,r,o){if(this.el.raceInfo.classList.toggle("hidden",!t),!t)return;let a=`${e}/${n}/${s}/${r}`;this.last.race!==a&&(this.last.race=a,this.el.posNum.textContent=e,this.el.posOf.textContent=`/${n}`,this.el.lapNum.textContent=s,this.el.lapTotal.textContent=r),this.el.timer.textContent=gs(o)}center(t,e=0,n=""){let s=this.el.center,r=s.textContent;s.textContent=t,s.className=n,s.classList.toggle("hidden",!t),t&&t!==r&&(s.style.animation="none",s.offsetWidth,s.style.animation=""),clearTimeout(this.centerTimer),t&&e&&(this.centerTimer=setTimeout(()=>s.classList.add("hidden"),e))}message(t,e=3500){let n=this.el.msg;n.textContent=t,n.classList.add("show"),clearTimeout(this.msgTimer),this.msgTimer=setTimeout(()=>n.classList.remove("show"),e)}helpHint(){let t=!localStorage.getItem("nr_hint");document.body.classList.toggle("hints",t),this.el.help.classList.toggle("hidden",!t),clearTimeout(this.helpTimer),this.helpTimer=setTimeout(()=>this.el.help.classList.add("hidden"),15e3)}hintsDone(){localStorage.setItem("nr_hint","1"),this.helpHint()}};var rl=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("nr_mute")==="1",this.lastGear=1,this.lastThrottle=0,this.popCd=0,this.lastT=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=4,n.attack.value=.005,n.release.value=.2,this.slowLp=e.createBiquadFilter(),this.slowLp.type="lowpass",this.slowLp.frequency.value=2e4,this.master.connect(this.slowLp).connect(n).connect(e.destination),this.bus=e.createGain(),this.bus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.4,2.6),this.verbSend=e.createGain(),this.verbSend.gain.value=.18,this.verbSend.connect(this.verb).connect(this.master);let s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let N=0;N<s;N++)o[N]=Math.random()*2-1;this.noiseBuf=r;let a=e.createBuffer(1,s,e.sampleRate),c=a.getChannelData(0),l=0;for(let N=0;N<s;N++)l=(l+.02*(Math.random()*2-1))/1.02,c[N]=l*3.5;this.brownBuf=a;let h=this.eng={};h.out=e.createGain(),h.out.gain.value=0,h.out.connect(this.bus),h.out.connect(this.verbSend),h.lp=e.createBiquadFilter(),h.lp.type="lowpass",h.lp.Q.value=.9,h.lp.frequency.value=600,h.drive=e.createWaveShaper(),h.drive.curve=this.satCurve(2.2),h.drive.oversample="2x",h.am=e.createGain(),h.am.gain.value=.75,h.mix=e.createGain(),h.mix.gain.value=.5,h.mix.connect(h.drive).connect(h.am).connect(h.lp).connect(h.out),h.o1=e.createOscillator(),h.o1.type="sawtooth",h.o2=e.createOscillator(),h.o2.type="sawtooth",h.o2.detune.value=9,h.sub=e.createOscillator(),h.sub.type="triangle";let u=e.createGain(),f=e.createGain(),d=e.createGain();u.gain.value=.55,f.gain.value=.25,d.gain.value=.7,h.o1.connect(u).connect(h.mix),h.o2.connect(f).connect(h.mix),h.sub.connect(d).connect(h.mix),h.lfo=e.createOscillator(),h.lfo.type="sine",h.lfoDepth=e.createGain(),h.lfoDepth.gain.value=.25,h.lfo.connect(h.lfoDepth).connect(h.am.gain),h.exh=this.noise(this.brownBuf),h.exhBp=e.createBiquadFilter(),h.exhBp.type="bandpass",h.exhBp.Q.value=1.2,h.exhG=e.createGain(),h.exhG.gain.value=0,h.exh.connect(h.exhBp).connect(h.exhG).connect(h.lp);for(let N of[h.o1,h.o2,h.sub,h.lfo])N.start();this.turbo=e.createOscillator(),this.turbo.type="sine",this.turboG=e.createGain(),this.turboG.gain.value=0,this.turbo.connect(this.turboG).connect(this.bus),this.turbo.start(),this.sq=e.createGain(),this.sq.gain.value=0,this.sq.connect(this.bus),this.sq.connect(this.verbSend);let m=this.noise(this.noiseBuf),x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=1150,x.Q.value=10;let g=e.createGain();g.gain.value=1.6,m.connect(x).connect(g).connect(this.sq),this.sqTone=e.createOscillator(),this.sqTone.type="triangle",this.sqTone.frequency.value=950;let p=e.createOscillator();p.frequency.value=9;let y=e.createGain();y.gain.value=35,p.connect(y).connect(this.sqTone.frequency);let _=e.createGain();_.gain.value=.06,this.sqTone.connect(_).connect(this.sq),this.sqTone.start(),p.start();let v=this.noise(this.noiseBuf);this.windLp=e.createBiquadFilter(),this.windLp.type="lowpass",this.windLp.frequency.value=300,this.windG=e.createGain(),this.windG.gain.value=0,v.connect(this.windLp).connect(this.windG).connect(this.bus);let I=this.noise(this.brownBuf);this.roadLp=e.createBiquadFilter(),this.roadLp.type="lowpass",this.roadLp.frequency.value=160,this.roadG=e.createGain(),this.roadG.gain.value=0,I.connect(this.roadLp).connect(this.roadG).connect(this.bus);let E=this.noise(this.noiseBuf),T=e.createBiquadFilter();T.type="bandpass",T.frequency.value=700,T.Q.value=.8,this.gravG=e.createGain(),this.gravG.gain.value=0,E.connect(T).connect(this.gravG).connect(this.bus);let R=this.noise(this.brownBuf),b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=220,this.curbGate=e.createGain(),this.curbGate.gain.value=.5,this.curbLfo=e.createOscillator(),this.curbLfo.type="square",this.curbLfo.frequency.value=10;let M=e.createGain();M.gain.value=.5,this.curbLfo.connect(M).connect(this.curbGate.gain),this.curbG=e.createGain(),this.curbG.gain.value=0,R.connect(b).connect(this.curbGate).connect(this.curbG).connect(this.bus),this.curbLfo.start();let L=this.noise(this.noiseBuf),D=e.createBiquadFilter();D.type="highpass",D.frequency.value=2600,this.nitG=e.createGain(),this.nitG.gain.value=0,L.connect(D).connect(this.nitG).connect(this.bus)}siren(t){if(!this.ctx)return;let e=this.ctx,n=e.currentTime;if(!this.sir){if(t<=0)return;let s=e.createOscillator();s.type="sawtooth",s.frequency.value=900;let r=e.createOscillator();r.type="triangle",r.frequency.value=.32;let o=e.createGain();o.gain.value=330,r.connect(o).connect(s.frequency);let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1100,a.Q.value=.8;let c=e.createGain();c.gain.value=0,s.connect(a).connect(c),c.connect(this.bus),c.connect(this.verbSend),s.start(),r.start(),this.sir={o:s,lfo:r,g:c}}this.sir.g.gain.setTargetAtTime(Math.max(0,t)*.07,n,.2)}slowmo(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.slowLp.frequency.cancelScheduledValues(e),this.slowLp.frequency.setTargetAtTime(t?520:2e4,e,t?.12:.3),t&&this.burst(.8)}noise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*1.5),e}satCurve(t){let n=new Float32Array(1024);for(let s=0;s<1024;s++){let r=s/1023*2-1;n[s]=Math.tanh(t*r)/Math.tanh(t)}return n}impulse(t,e){let n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return r}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=Math.min(.1,Math.max(0,e-this.lastT));this.lastT=e;let s=t.speed>.6,r=s?(t.rpm-.25)/.75:0,o=s?1200+r*6300:850+t.throttle*1800,a=o/30,c=t.throttle,l=.035,h=this.eng;h.o1.frequency.setTargetAtTime(a,e,l),h.o2.frequency.setTargetAtTime(a*2,e,l),h.sub.frequency.setTargetAtTime(a*.5,e,l),h.lfo.frequency.setTargetAtTime(a*.5,e,l),h.lfoDepth.gain.setTargetAtTime(.32-r*.18,e,.1),h.exhBp.frequency.setTargetAtTime(a*3,e,l),h.exhG.gain.setTargetAtTime(.25+c*.55,e,.06),h.lp.frequency.setTargetAtTime(180+o*.16+c*(600+r*1600),e,.06),h.mix.gain.setTargetAtTime(.35+c*.45,e,.05);let u=.13+c*.1+r*.05;t.gear>this.lastGear&&c>.5&&t.speed>8&&(h.out.gain.cancelScheduledValues(e),h.out.gain.setValueAtTime(h.out.gain.value,e),h.out.gain.linearRampToValueAtTime(u*.3,e+.05),h.out.gain.linearRampToValueAtTime(u,e+.16),this.hiss(.22,.35),this.shiftUntil=e+.16),this.lastGear=t.gear,this.shiftUntil>e||h.out.gain.setTargetAtTime(u,e,.05),this.popCd-=n,c<.5&&r>.45&&this.popCd<=0&&Math.random()<n*9&&(this.pop(.25+Math.random()*.35),this.popCd=.06+Math.random()*.12),this.lastThrottle>.5&&c<.5&&r>.6&&(this.popCd=.05),this.lastThrottle=c,this.turbo.frequency.setTargetAtTime(1800+r*2600,e,.15),this.turboG.gain.setTargetAtTime(c*r*r*.012,e,.25);let f=t.skid||0;this.sq.gain.setTargetAtTime(f*.22,e,f>.05?.04:.09),this.sqTone.frequency.setTargetAtTime(820+f*260+(t.speed||0)*2,e,.1);let d=Math.min(1,t.speed/80);this.windLp.frequency.setTargetAtTime(300+d*1300,e,.2),this.windG.gain.setTargetAtTime(d*d*.12,e,.2),this.roadLp.frequency.setTargetAtTime(110+d*220,e,.2),this.roadG.gain.setTargetAtTime(Math.min(1,t.speed/25)*(t.offroad?.45:.16),e,.12),this.gravG.gain.setTargetAtTime(t.offroad?Math.min(1,t.speed/20)*.1:0,e,.08),this.curbLfo.frequency.setTargetAtTime(Math.max(2,t.speed/2),e,.05),this.curbG.gain.setTargetAtTime(t.curb?.55:0,e,.03),this.nitG.gain.setTargetAtTime(t.boost?.05:0,e,t.boost?.05:.15)}pop(t){let e=this.ctx,n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=180+Math.random()*260,r.Q.value=1.5;let o=e.createGain();o.gain.setValueAtTime(t*1.4,n),o.gain.exponentialRampToValueAtTime(.001,n+.07),s.connect(r).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n,Math.random()*1.5),s.stop(n+.08)}hiss(t,e){let n=this.ctx,s=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuf;let o=n.createBiquadFilter();o.type="bandpass",o.Q.value=2,o.frequency.setValueAtTime(4200,s),o.frequency.exponentialRampToValueAtTime(1600,s+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(t*.25,s+.02),a.gain.exponentialRampToValueAtTime(.001,s+e),r.connect(o).connect(a).connect(this.bus),r.start(s,Math.random()*1.5),r.stop(s+e)}beep(t=440,e=.18){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.value=t,r.type="sine",r.frequency.value=t*2;let a=this.ctx.createGain();a.gain.value=.25,o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.22,n+.01),o.gain.setValueAtTime(.22,n+e*.7),o.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(o),r.connect(a).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n),r.start(n),s.stop(n+e),r.stop(n+e)}burst(t,e="crash"){if(!this.ctx)return;let n=this.ctx,s=n.currentTime,r=Math.min(1,Math.max(.05,t));if(e!=="crash"){this.hiss(.9,.5);return}let o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(110+r*40,s),o.frequency.exponentialRampToValueAtTime(38,s+.25);let a=n.createGain();a.gain.setValueAtTime(.9*r,s),a.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(a).connect(this.bus),o.start(s),o.stop(s+.32);let c=n.createBufferSource();c.buffer=this.noiseBuf;let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900+r*1500;let h=n.createGain();h.gain.setValueAtTime(.7*r,s),h.gain.exponentialRampToValueAtTime(.001,s+.18),c.connect(l).connect(h).connect(this.bus),c.start(s,Math.random()*1.5),c.stop(s+.2);let u=n.createBufferSource();u.buffer=this.noiseBuf;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=2200+Math.random()*1400,f.Q.value=14;let d=n.createGain();d.gain.setValueAtTime(1.4*r,s),d.gain.exponentialRampToValueAtTime(.001,s+.45),u.connect(f).connect(d),d.connect(this.bus),d.connect(this.verbSend),u.start(s,Math.random()*1.5),u.stop(s+.5)}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[this.eng.out.gain,this.sq.gain,this.windG.gain,this.roadG.gain,this.gravG.gain,this.curbG.gain,this.nitG.gain,this.turboG.gain])e.setTargetAtTime(0,t,.1);this.siren(0)}toggleMute(){return this.muted=!this.muted,localStorage.setItem("nr_mute",this.muted?"1":"0"),this.master&&(this.master.gain.value=this.muted?0:.55),this.muted}};var Yo=new At().makeScale(0,0,0),ol=class{constructor(t,e=1200){let n=new Tn(.3,.72).rotateX(-Math.PI/2),s=new we({color:2369068,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.mesh=new xn(n,s,e),this.mesh.instanceMatrix.setUsage(Ds),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0,this.max=e,this.next=0,this.m=new At,this.q=new Ie,this.p=new C,this.s=new C(1,1,1),this.up=new C(0,1,0),t.add(this.mesh)}add(t,e,n,s){this.m.compose(this.p.set(t,e+.03,n),this.q.setFromAxisAngle(this.up,s),this.s),this.mesh.setMatrixAt(this.next,this.m),this.next=(this.next+1)%this.max,this.mesh.count=Math.max(this.mesh.count,this.next),this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.mesh.count=this.next=0}},al=class{constructor(t,e=60){this.mesh=new xn(new wn(.06,.06,.34),new we({color:16763194}),e),this.mesh.instanceMatrix.setUsage(Ds),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},()=>({p:new C,v:new C,life:1,max:1})),this.next=0,this.m=new At,this.q=new Ie,this.s=new C,this.fwd=new C(0,0,1),this.dir=new C,t.add(this.mesh)}emit(t,e,n,s,r,o=6){for(let a=0;a<o;a++){let c=this.parts[this.next++%this.parts.length];c.p.set(t,e+.5,n),c.v.set(s*.4+(Math.random()-.5)*8,2+Math.random()*5,r*.4+(Math.random()-.5)*8),c.life=0,c.max=.3+Math.random()*.4}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1;for(let n=0;n<this.parts.length;n++){let s=this.parts[n];if(s.life+=t,s.life<s.max){e=!0,s.v.y-=18*t,s.p.addScaledVector(s.v,t),this.q.setFromUnitVectors(this.fwd,this.dir.copy(s.v).normalize());let r=1-s.life/s.max;this.mesh.setMatrixAt(n,this.m.compose(s.p,this.q,this.s.set(r,r,r)))}else this.mesh.setMatrixAt(n,Yo)}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0}},cl=class{constructor(t,e=40){let n=new No(1,1);this.fade=new Ii(new Float32Array(e),1),this.fade.setUsage(Ds),n.setAttribute("aFade",this.fade);let s=new oi({flatShading:!0,transparent:!0,opacity:.62,depthWrite:!1,emissive:16777215,emissiveIntensity:.34});s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},this.mesh=new xn(n,s,e),this.mesh.instanceMatrix.setUsage(Ds),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new C,v:new C,life:9,max:1,size:1,q:new Ie().setFromEuler(new je(o*1.7,o*2.3,o))})),this.col=new yt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.col.set(16777215)),this.mesh.setMatrixAt(r,Yo);this.next=0,this.skip=0,this.every=2,this.m=new At,this.s=new C,t.add(this.mesh)}emit(t,e,n,s,r,o=16777215){if(this.skip++%this.every)return;let a=this.next++%this.parts.length,c=this.parts[a];c.p.set(t+(Math.random()-.5)*.5,e+.35,n+(Math.random()-.5)*.5),c.v.set(s*.12+(Math.random()-.5)*2,.9+Math.random()*1.1,r*.12+(Math.random()-.5)*2),c.life=0,c.max=.9+Math.random()*.5,c.size=.75+Math.random()*.55,this.mesh.setColorAt(a,this.col.set(o)),this.mesh.instanceColor.needsUpdate=!0,this.mesh.visible=!0}clear(){for(let t of this.parts)t.life=9;this.mesh.visible=!1}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*1.8);for(let s=0;s<this.parts.length;s++){let r=this.parts[s];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(s,Yo);continue}e=!0,r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n);let o=r.life/r.max,a=r.size*(.4+o*1.5);this.fade.array[s]=Math.min(1,o*8)*(1-o),this.mesh.setMatrixAt(s,this.m.compose(r.p,r.q,this.s.set(a,a*.85,a)))}this.mesh.visible=e,this.fade.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0}},ll=class{constructor(t,e=22){let n=new wn(.02,.02,1);this.mat=new we({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.mesh=new xn(n,this.mat,e),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.parts=Array.from({length:e},(s,r)=>({a:r/e*6.283+Math.random()*.2,r:3.6+Math.random()*3,z:-Math.random()*34,len:1.5+Math.random()*3})),this.m=new At,t.add(this.mesh)}update(t,e,n){let s=Math.min(1,Math.max(0,(e-34)/26))*.4+(n?.3:0);if(this.mat.opacity+=(s-this.mat.opacity)*Math.min(1,t*4),this.mesh.visible=this.mat.opacity>.02,!!this.mesh.visible){for(let r=0;r<this.parts.length;r++){let o=this.parts[r];o.z+=(e*.9+12)*t,o.z>-2&&(o.z-=34),this.m.makeScale(1,1,o.len).setPosition(Math.cos(o.a)*o.r,Math.sin(o.a)*o.r*.62,o.z),this.mesh.setMatrixAt(r,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}}},hl=class{constructor(){this.k=0,this.size=new It,this.tex=null,this.mat=new On({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null},k:{value:0},c:{value:new It(.5,.5)}},vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`});let t=new Qt(new Tn(2,2),this.mat);t.frustumCulled=!1,this.scene=new Nr,this.scene.add(t),this.cam=new Lr}render(t,e,n){if(this.k+=(n-this.k)*Math.min(1,e*5),this.k<.03)return;t.getDrawingBufferSize(this.size),(!this.tex||this.tex.image.width!==this.size.x||this.tex.image.height!==this.size.y)&&(this.tex&&this.tex.dispose(),this.tex=new mc(this.size.x,this.size.y),this.tex.minFilter=this.tex.magFilter=cn,this.mat.uniforms.map.value=this.tex),t.copyFramebufferToTexture(this.tex),this.mat.uniforms.k.value=this.k;let s=t.autoClear;t.autoClear=!1,t.render(this.scene,this.cam),t.autoClear=s}},ul=class{constructor(t,e=16){let n=document.createElement("canvas");n.width=64,n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(0,0,0,.7)"),r.addColorStop(.55,"rgba(0,0,0,.35)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.setTransform(1,0,0,2,0,0),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new Tn(2.9,5.6).rotateX(-Math.PI/2);this.mesh=new xn(o,new we({map:new Pi(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1712448}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.count=0,this.m=new At,this.q=new Ie,this.up=new C(0,1,0),this.p=new C,this.s=new C(1,1,1),t.add(this.mesh)}update(t){let e=0;for(let n of t){if(e>=this.mesh.instanceMatrix.count)break;this.mesh.setMatrixAt(e++,this.m.compose(this.p.set(n.x,n.y+.04,n.z),this.q.setFromAxisAngle(this.up,n.yaw),this.s))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},fl=class{constructor(t,e=70){this.mesh=new xn(new Tn(.07,.11),new we({side:dn,fog:!1,depthTest:!1}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.visible=!1;let n=[16762394,16777215,14886446,2385120,3123279,1226173],s=new yt;this.parts=Array.from({length:e},(r,o)=>(this.mesh.setColorAt(o,s.set(n[o%n.length])),{p:new C,v:new C,a:0,w:0})),this.t=9,this.m=new At,this.q=new Ie,this.e=new je,this.s=new C(1,1,1),t.add(this.mesh)}burst(){this.t=0,this.mesh.visible=!0;for(let t of this.parts)t.p.set((Math.random()-.5)*3.2,1.2+Math.random()*1.4,-2.2-Math.random()*1.5),t.v.set((Math.random()-.5)*1.2,-.4-Math.random()*.8,0),t.a=Math.random()*6,t.w=4+Math.random()*8}update(t){if(this.mesh.visible){if(this.t+=t,this.t>3.5)return this.mesh.visible=!1;this.parts.forEach((e,n)=>{e.p.addScaledVector(e.v,t),e.p.x+=Math.sin(this.t*3+n)*t*.3,e.a+=e.w*t,this.mesh.setMatrixAt(n,this.m.compose(e.p,this.q.setFromEuler(this.e.set(e.a,e.a*.7,0)),this.s))}),this.mesh.instanceMatrix.needsUpdate=!0}}},dl=class{constructor(t,e=20){this.scene=t,this.max=e,this.list=[],this.m=new At,this.q=new Ie,this.one=new C(1,1,1)}add(t,e,n,s){this.list.length>=this.max&&this.drop(0);let r=new Qt(t.geo,t.mat);r.matrixAutoUpdate=!1,r.frustumCulled=!1,this.scene.add(r);let o=new C(...t.at).applyMatrix4(e),a=new Ie().setFromRotationMatrix(e),c=t.r>.2?14:8;this.list.push({mesh:r,p:o,rot:a,v:n,c:t.c,r:t.r,w:new C((Math.random()-.5)*c,(Math.random()-.5)*c,(Math.random()-.5)*c),life:0,ground:s})}drop(t){this.scene.remove(this.list[t].mesh),this.list.splice(t,1)}clear(){for(;this.list.length;)this.drop(0)}update(t){for(let e=this.list.length-1;e>=0;e--){let n=this.list[e];if((n.life+=t)>5){this.drop(e);continue}n.v.y-=20*t,n.p.addScaledVector(n.v,t);let s=n.ground(n.p.x,n.p.z)+n.r;if(n.p.y<s){n.p.y=s,n.v.y=n.v.y<-1.5?-n.v.y*.45:0;let a=Math.exp(-t*(n.r>.2?.9:5));n.v.x*=a,n.v.z*=a,n.w.multiplyScalar(n.r>.2?.97:.85)}let r=n.w.length()*t;r>1e-5&&n.rot.premultiply(this.q.setFromAxisAngle(this.m0?this.m0.copy(n.w).normalize():this.m0=n.w.clone().normalize(),r));let o=n.life>4.4?Math.max(.01,(5-n.life)/.6):1;n.mesh.matrix.compose(n.p,n.rot,this.one.setScalar(o)).multiply(this.m.makeTranslation(-n.c[0],-n.c[1],-n.c[2])),n.mesh.matrixWorldNeedsUpdate=!0}}},pl=class{constructor(t,e=64){let n=new No(1,0),s=[];for(let r=0;r<20;r++){let o=.72+r*7%10*.036;for(let a=0;a<3;a++)s.push(o,o*(.9+o*.1),o)}n.setAttribute("color",new pe(s,3)),this.mesh=new xn(n,new we({vertexColors:!0}),e),this.mesh.instanceMatrix.setUsage(Ds),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new C,v:new C,life:9,max:1,size:1,q:new Ie().setFromEuler(new je(o,o*2,o*3))})),this.c=new yt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.c),this.mesh.setMatrixAt(r,Yo);this.next=0,this.m=new At,this.s=new C,this.ramp=[16774856,16762170,16742940,12070938,3814454].map(r=>new yt(r)),t.add(this.mesh)}emit(t,e,n,s,r,o,a=1){for(let c=0;c<o;c++){let l=this.parts[this.next++%this.parts.length],h=Math.random()*6.283,u=(2+Math.random()*9)*a;l.p.set(t,e+.5,n),l.v.set(s+Math.cos(h)*u,(1+Math.random()*9)*a,r+Math.sin(h)*u),l.life=-Math.random()*.08,l.max=(.5+Math.random()*.9)*(.5+a*.5),l.size=(.25+Math.random()*.5)*a}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*3);for(let s=0;s<this.parts.length;s++){let r=this.parts[s];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(s,Yo);continue}e=!0;let o=Math.max(0,r.life/r.max),a=o*3.99,c=Math.floor(a),l=r.size*Math.sin(Math.min(1,o*1.15+.15)*Math.PI)*1.5;r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n),this.mesh.setColorAt(s,this.c.copy(this.ramp[c]).lerp(this.ramp[c+1],a-c)),this.mesh.setMatrixAt(s,this.m.compose(r.p,r.q,this.s.setScalar(Math.max(.01,l))))}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},ml=class{constructor(t,e=520,n=46){this.box=n;let s=new Float32Array(e*3);for(let r=0;r<s.length;r++)s[r]=Math.random()*n;this.seed=s.slice(),this.geo=new Ae,this.geo.setAttribute("position",new Ee(s,3).setUsage(Ds)),this.mat=new Ls({color:16777215,size:.3,transparent:!0,opacity:.9,depthWrite:!1}),this.pts=new Fr(this.geo,this.mat),this.pts.frustumCulled=!1,this.pts.visible=!1,this.t=0,t.add(this.pts)}set(t){this.cfg=t,this.pts.visible=!!t,t&&(this.mat.color.set(t.color),this.mat.size=t.size)}update(t,e,n){if(!this.cfg)return;this.t+=t;let{seed:s,box:r,t:o}=this,a=this.geo.attributes.position,c=r/2,l=this.cfg,h=n?200:s.length/3,u=(f,d)=>d+((f-d+c)%r+r)%r-c;this.geo.setDrawRange(0,h);for(let f=0;f<h;f++){let d=f*3,m=Math.sin(o*.9+f)*l.drift*.4;a.array[d]=u(s[d]+o*l.drift+m,e.x),a.array[d+1]=u(s[d+1]-o*l.fall*(.7+f%7*.1),e.y),a.array[d+2]=u(s[d+2]+m,e.z)}a.needsUpdate=!0}};var $f=1/120,Zf=150,C0=180,Hs=(i,t,e)=>Math.max(t,Math.min(e,i)),I0=i=>Math.atan2(Math.sin(i),Math.cos(i)),Zr=i=>document.getElementById(i),gl=class{constructor({scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}){Object.assign(this,{scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el={box:Zr("chaseHud"),role:Zr("chRole"),time:Zr("chTime"),dist:Zr("chDist"),meter:Zr("chMeter"),meterBox:Zr("chMeterBox")}}start(t,e,n){this.stop();let{track:s}=this;Object.assign(this,{role:t,active:!0,state:"go",t:0,meter:0,result:null,stuck:0,rev:0,side:0,blockT:0,slowT:0,endT:0,timeScale:1,cine:null,lockPlayer:!1,acc:0,smokeAcc:0,skidAcc:0,weave:Math.random()*10,mistakeT:void 0,impact:0,hitCd:0,lastInp:{},lowT:0,shown:!1,hinted:!1});let r=s.N,o=e.proj?e.proj.i:s.project(e.pos.x,e.pos.z).i,a=t==="runner"?-Math.round(75/s.seg):Math.round(45/s.seg),c=((o+a)%r+r)%r,l=s.tan[c];this.phys=new Yr,this.phys.reset(s.at(c,t==="runner"?3.5:-3.5,0),Math.atan2(l.x,l.z)),this.phys.proj=s.project(this.phys.pos.x,this.phys.pos.z);let h=["black","white","red","blue","green","orange"];this.car=zs(t==="runner"?"#2a5bff":"#ff2a4d",n,{plate:Vo(),flag:"wave",paint:h[Math.floor(Math.random()*h.length)]}),this.car.group.add(Qc(t==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446",t==="runner"?"#2a5bff":"#ff2a4d")),this.scene.add(this.car.group),this.place();let u=this.el;u.box.classList.remove("hidden"),u.box.classList.toggle("cop",t==="cop"),u.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",u.meterBox.classList.toggle("hidden",t!=="cop"),this.hud.center(t==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435! \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(Zf/60*10)/10} \u043C\u0438\u043D \u2014 \u043D\u0435 \u0434\u0430\u0439 \u0441\u0435\u0431\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",5e3)}startOnline(t,e,n){this.stop(),Object.assign(this,{role:t,online:!0,active:!0,state:"go",t:0,meter:0,result:null,timeScale:1,cine:null,lockPlayer:!1,shown:!1,hinted:!1,endT:0,slowT:0,startAt:e,limit:n/1e3,oppPos:new C,caughtCd:0});let s=this.el;s.box.classList.remove("hidden"),s.box.classList.toggle("cop",t==="cop"),s.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",s.meterBox.classList.remove("hidden"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u0442\u0430\u0440\u0442\u0443\u0435\u0442 \u043F\u043E\u0437\u0430\u0434\u0438 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(this.limit/60*10)/10} \u043C\u0438\u043D \u0438 \u043D\u0435 \u0434\u0430\u0439 \u043F\u0440\u0438\u0436\u0430\u0442\u044C \u0441\u0435\u0431\u044F!`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",6e3)}updateOnline(t,e){let n=t*this.timeScale,s=this.now();this.state==="go"&&s>=this.startAt&&(this.state="run",this.hud.center(this.role==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small")),this.state!=="done"&&(this.t=Math.max(0,(s-this.startAt)/1e3));let r=this.getOpp?this.getOpp():null,o=1/0;if(r&&(this.oppPos.set(r.x,r.y,r.z),o=Math.hypot(e.pos.x-r.x,e.pos.z-r.z)),this.state==="run")if(this.role==="runner"){let a=Math.hypot(e.vx,e.vz);o<10?this.meter=Math.min(1,this.meter+n/(a<10?1.4:3)):this.meter=Math.max(0,this.meter-n/4),this.caughtCd-=n,this.meter>=1&&this.caughtCd<=0&&(this.caughtCd=1,this.onCaught())}else this.meter=r&&r.m||0;this.engine.siren(this.role==="cop"?.45:r&&this.state!=="done"?Hs(1.1-o/260,.12,1):0),this.state==="done"&&this.finishLogic(t,n,e,o),this.updateHud(o)}endOnline(t){!this.online||this.state==="done"||(this.state="done",this.result=t,this.lockPlayer=!0,this.endT=0,this.shown=!1,t==="caught"||t==="arrested"?(this.slowT=0,this.cine={a:Math.random()*Math.PI*2,pos:new C},this.engine.slowmo(!0)):(this.slowT=99,this.hud.center(t==="escaped"?"\u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small")))}stop(){this.online=!1,this.car&&(this.scene.remove(this.car.group),ks(this.car.group,this.car),this.car=null),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el.box.classList.add("hidden"),this.engine.siren(0),this.engine.slowmo(!1)}gapAlong(t,e){let n=this.track.length,s=(t.proj.i-e.proj.i)*this.track.seg;return s-=Math.round(s/n)*n,s}aim(t,e,n){let s=this.phys,r=this.track,o=r.N,a=s.proj,c=Math.max(0,s.fwd),l=Math.round((7+c*.42)/r.seg);r.splitAhead(a.i)&&(t=(Math.sign(a.off)||1)*Math.max(3.8,Math.abs(t)));let h=r.at((a.i+l)%o,Hs(t,-6.2,6.2)),u=I0(Math.atan2(h.x-s.pos.x,h.z-s.pos.z)-s.yaw),f=0,d=Math.round((18+c*1.7)/r.seg);for(let g=0;g<d;g+=3)f=Math.max(f,Math.abs(r.curv[(a.i+g)%o]));let m=Math.min(85,Bc(f,r.grip)*.93*e),x={steer:Hs(u*2.6,-1,1)};return Math.abs(u)>1.6&&c>8?x.down=!0:c<m?x.up=!0:c>m+2.5&&(x.down=!0),x.nitro=n&&x.up&&Math.abs(u)<.25,this.ang=u,x}update(t,e){if(!this.active)return;if(this.online)return this.updateOnline(t,e);let n=t*this.timeScale,s=this.phys;if(this.t+=n,this.hitCd-=n,!e.proj)return;let r=Math.hypot(e.pos.x-s.pos.x,e.pos.z-s.pos.z),o=Math.hypot(e.vx,e.vz),a;this.role==="runner"?a=this.copBrain(n,e,r,o):a=this.runnerBrain(n,e,r);let c=["pursue","overtake","flee"].includes(this.state);c&&Math.abs(s.fwd)<2&&a.up?this.stuck+=n:this.rev<=0&&(this.stuck=0),this.stuck>1.2&&this.rev<=0&&(this.rev=1.1),this.rev>0&&(this.rev-=n,a={down:!0,steer:-Math.sign(this.ang||1)},this.rev<=0&&(this.stuck=0)),this.lowT=c&&Math.abs(s.fwd)<3?this.lowT+n:0,this.lowT>6&&r>90&&!this.inView(e)&&(this.respawnBot(),this.lowT=0),this.acc+=n;let l=0;for(;this.acc>=$f&&l<30;)s.update($f,a,this.track),this.acc-=$f,l++;l===30&&(this.acc=0),this.lastInp=a,this.collide(e),this.place(n,a),this.effects(n,a);let h=this.role==="runner"?this.state!=="done"||this.result==="caught":!0;this.engine.siren(this.role==="cop"?.45:h?Hs(1.1-r/260,.12,1):0),this.finishLogic(t,n,e,r),this.updateHud(r)}copBrain(t,e,n,s){let r=this.phys,o=this.gapAlong(e,r);switch(this.state){case"go":return this.t>2.5&&(this.state="pursue",this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0435\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435!",2e3)),{handbrake:!0};case"pursue":{let a=this.aim(e.proj.off*.8,1.04,o>30);return o>30&&(r.nitro=1),o<22&&o>-6&&(this.state="overtake",this.side=e.proj.off>0?-1:1),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"overtake":{r.nitro=Math.max(r.nitro,.5);let a=this.aim(e.proj.off+this.side*4.6,1.12,!0);return o<-9&&r.fwd>12&&(this.state="block",this.blockT=0,this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0434\u043E\u0440\u043E\u0433\u0443!",1600)),o>50&&(this.state="pursue"),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"block":{this.blockT+=t;let a=r.proj.t,c=Math.abs(I0(r.yaw-Math.atan2(a.x,a.z))),l;return this.blockT<1.1&&c<1.25?l={handbrake:!0,steer:this.side,up:this.blockT<.2}:l={down:!0,handbrake:!0,steer:0},n<8&&s<9&&this.arrest(),this.blockT>2&&n<22&&s<2.5&&this.arrest(),(o>14&&this.blockT>1.2||this.blockT>8)&&(this.state="pursue",this.hud.message("\u0423\u0448\u043B\u0438 \u043E\u0442 \u043A\u043E\u0440\u0434\u043E\u043D\u0430! \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F",1600)),l}default:return{down:!0,handbrake:!0}}}nearArrest(t,e,n){e<7&&n<6?this.meter+=t/1.2:this.meter=Math.max(0,this.meter-t),this.meter>=1&&this.arrest()}runnerBrain(t,e,n){let s=this.phys,r=this.gapAlong(s,e);if(this.state==="go"&&(this.state="flee"),this.state!=="flee")return{down:!0,handbrake:Math.abs(s.fwd)>3};let o=r>150?.68:r>90?.8:r>30?.9:.86;this.mistakeT=(this.mistakeT??12+Math.random()*10)-t,this.mistakeT<0&&(o*=.45,this.mistakeT<-1.3&&(this.mistakeT=12+Math.random()*12));let a=Math.sin(this.t*.33+this.weave)*4.2,c=this.aim(a,o,r<45);return n<11?this.meter+=t/2.6:this.meter=Math.max(0,this.meter-t/6),this.meter>=1&&this.arrest(),c}inView(t){let e=this.phys,n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,r=Math.hypot(n,s)||1;return(n*Math.sin(t.yaw)+s*Math.cos(t.yaw))/r>.34&&r<220}respawnBot(){let t=this.phys,e=this.track,n=t.proj.i,s=e.tan[n];t.reset(e.at(n,0,0),Math.atan2(s.x,s.z)),t.proj=e.project(t.pos.x,t.pos.z),this.stuck=0,this.rev=0}collide(t){let e=this.phys,n=0,s=Nc({x:t.pos.x,z:t.pos.z,yaw:t.yaw},{x:e.pos.x,z:e.pos.z,yaw:e.yaw});if(s){let{nx:r,nz:o}=s,a=s.depth/2;t.pos.x+=r*a,t.pos.z+=o*a,e.pos.x-=r*a,e.pos.z-=o*a;let c=(t.vx-e.vx)*r+(t.vz-e.vz)*o;if(c<0){let l=-1.3*c/2;t.vx+=r*l,t.vz+=o*l,e.vx-=r*l,e.vz-=o*l,n=-c}}n>3&&this.hitCd<=0&&(this.hitCd=.35,this.onHit(n),this.state==="block"&&n>3&&this.arrest(),this.role==="cop"&&this.state==="flee"&&(this.meter+=Math.min(.35,n/25)))}place(t=0,e={}){let n=this.phys,s=this.car;s.group.position.copy(n.pos),s.group.rotation.set(n.pitch,n.yaw,0,"YXZ");let r=Hs(n.lat*.012+n.steer*Math.abs(n.fwd)*.0018,-.09,.09);s.body.rotation.z+=(r-s.body.rotation.z)*Math.min(1,t*6),$r(s,t,n.fwd,n.steer*.45,n.boosting,n.braking||e.handbrake&&Math.abs(n.fwd)<2)}effects(t,e){let n=this.phys;if(!(n.drifting||e.handbrake&&Math.abs(n.fwd)>6)){this.smokeAcc=0,this.skidAcc=0;return}let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);for(this.smokeAcc+=t*30;this.smokeAcc>=1;){this.smokeAcc-=1;for(let h of[-1,1])this.smoke.emit(n.pos.x-r*1.4+a*h*.9,n.pos.y,n.pos.z-o*1.4+c*h*.9,n.vx,n.vz)}this.skidAcc+=Math.hypot(n.vx,n.vz)*t;let l=Math.atan2(n.vx,n.vz);for(;this.skidAcc>=.5;){this.skidAcc-=.5;for(let h of[-1,1])this.skids.add(n.pos.x-r*1.45+a*h*.8,n.pos.y,n.pos.z-o*1.45+c*h*.8,l)}}arrest(){this.state!=="done"&&(this.state="done",this.result=this.role==="runner"?"caught":"arrested",this.slowT=0,this.endT=0,this.lockPlayer=!0,this.cine={a:Math.random()*Math.PI*2,pos:new C},this.engine.slowmo(!0))}finishLogic(t,e,n,s){if(this.state!=="done"){let r=this.role==="runner"?Zf:C0;this.t>=r&&(this.state="done",this.result=this.role==="runner"?"escaped":"lost",this.lockPlayer=!0,this.endT=0,this.slowT=99,this.hud.center(this.role==="runner"?"\u041F\u041E\u0411\u0415\u0413 \u0423\u0414\u0410\u041B\u0421\u042F: \u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small"));return}if(this.cine){this.slowT+=t;let r=this.online?this.oppPos:this.phys.pos,o=this.cine.pos.copy(n.pos).add(r).multiplyScalar(.5);o.y=Math.max(n.pos.y,r.y),this.cine.a+=t*.55,this.cine.r=Hs(Number.isFinite(s)?s*.6+7:18,8,18);let a=this.slowT<2.4?.18:1;this.timeScale+=(a-this.timeScale)*Math.min(1,t*6),this.slowT>=2.4&&!this.shown&&(this.shown=!0,this.engine.slowmo(!1),this.hud.center(this.result==="caught"?"\u0422\u0415\u0411\u042F \u041F\u041E\u0419\u041C\u0410\u041B\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0417\u0410\u0414\u0415\u0420\u0416\u0410\u041D!",0,this.result==="caught"?"warn big":"small")),this.slowT>4.5&&(this.cine=null)}this.endT+=t,this.endT>2.5&&!this.hinted&&(this.hinted=!0,this.hud.message(this.online?"\u0421\u043A\u043E\u0440\u043E \u0441\u043D\u043E\u0432\u0430 \u043B\u043E\u0431\u0431\u0438 \u2014 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u043F\u043E\u0433\u043E\u043D\u0438":"Enter \u2014 \u0435\u0449\u0451 \u0440\u0430\u0437, Esc \u2014 \u0432 \u043C\u0435\u043D\u044E",6e3)),this.endT>8&&!this.online&&this.restart()}restart(){this.shown=!1,this.hinted=!1,this.hud.center(""),this.onRestart()}updateHud(t){let e=this.el,n=this.online?this.limit:this.role==="runner"?Zf:C0,s=Math.max(0,n-this.t),r=Math.floor(s/60),o=Math.floor(s%60);e.time.textContent=`${r}:${String(o).padStart(2,"0")}`;let a=this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446";e.dist.textContent=Number.isFinite(t)?`${a}: ${Math.round(t)} \u043C`:`${a}: \u2014`,e.dist.classList.toggle("near",t<40),(this.role==="cop"||this.online)&&(e.meter.style.width=`${Math.round(Hs(this.meter,0,1)*100)}%`)}mapDot(){return!this.active||this.online?null:{x:this.phys.pos.x,z:this.phys.pos.z,color:this.role==="runner"?"#2a5bff":"#ff2a4d",name:this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446"}}};var O=i=>document.getElementById(i),$s=O("game"),di=new rc({canvas:$s,antialias:!0,stencil:!0,powerPreference:"high-performance"});di.setPixelRatio(Math.min(devicePixelRatio,1.5));di.setSize(innerWidth,innerHeight);di.debug.checkShaderErrors=!1;di.toneMapping=si;di.shadowMap.enabled=!0;di.shadowMap.type=Ec;var fe=new Nr;fe.fog=new oc(11132152,260,1500);var ee=new Fe(70,innerWidth/innerHeight,.3,3800),Hl=new C().setFromSphericalCoords(1,Qe.degToRad(48),Qe.degToRad(215)),Tl=new Mc(14478591,11578260,1.8);fe.add(Tl);var Hn=new Hr(16773330,2.8);Hn.castShadow=!0;var Jo=34,ad=1024;Hn.shadow.mapSize.set(ad,ad);Object.assign(Hn.shadow.camera,{left:-Jo,right:Jo,top:Jo,bottom:-Jo,near:1,far:260});Hn.shadow.bias=-6e-4;Hn.shadow.normalBias=.04;fe.add(Hn,Hn.target);var Hi=["low","high"].includes(localStorage.getItem("nr_gfx"))?localStorage.getItem("nr_gfx"):"auto",Qo=!1,Jr=Hi!=="low",Jn=1;function ta(){Jr=Hi!=="low"&&!(Hi==="auto"&&Qo),kn&&(kn.every=Jr?2:5),Hn.castShadow=Jr;let i=(Hi==="low"?1:Math.min(devicePixelRatio,1.5))*Jn;di.setPixelRatio(i),bd()}function bd(){di.setSize(innerWidth,innerHeight),ee.aspect=innerWidth/innerHeight,ee.updateProjectionMatrix(),Ot&&Ot.resize()}addEventListener("resize",bd);var jr=Kn[localStorage.getItem("nr_map")]?localStorage.getItem("nr_map"):"day",Ft=new Ns(jr);lf(Ft);var Cl=new ko(Ft,fe,Hl);function V0(){let i=Lc[Ft.id];fe.fog.color.set(i.fog),fe.fog.near=i.fogNear,fe.fog.far=i.fogFar,Tl.color.set(i.sky),Tl.groundColor.set(i.bounce),Tl.intensity=i.hemi,Hn.color.set(i.sun),Hn.intensity=i.sunPower,El.set(i.air)}var El=new ml(fe);V0();function Sd(i){if(!Kn[i]||i===Ft.id)return;Cl.dispose(),Ft=new Ns(i),lf(Ft),Cl=new ko(Ft,fe,Hl),V0(),Ot.initMap(Ft),Nt.track=Ft,io.clear(),kn.clear(),Vl.clear(),Kr=null,xs=[],eo=1/0;let t=Ft.gridPose(0);P.reset(t.pos,t.yaw),P.proj=Ft.project(t.pos.x,t.pos.z),_s=t.i,hi=t.yaw;for(let e of Ne.values())e.buf.length=0,e.hint=-1,e.shown=!1;me||oo()}var Ot=new sl;Ot.initMap(Ft);var kn=new cl(fe),io=new ol(fe),qs=new al(fe),Vl=new dl(fe),Il=new pl(fe);fe.add(ee);var _1=new ll(ee),y1=new hl,v1=new ul(fe),G0=new fl(ee),wd=(localStorage.getItem("nr_blur")||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on"))==="on",P0=!1,ci=0,Kf=0,ea=0,L0=!1,$o=0,xl=0,_l=0,xs=[],Kr=null,mn=null,Jf=0;function M1(){mn&&fe.remove(mn.group),mn=zs("#ffffff",De,{plate:ye.plate,flag:"none"}),mn.group.traverse(i=>{i.isMesh&&(i.castShadow=!1,i.material=i.material.clone(),i.material.transparent=!0,i.material.opacity=.3,i.material.depthWrite=!1)}),mn.group.visible=!1,fe.add(mn.group)}function b1(i,t){let e=Pe&&!Oe&&nn>=1&&t>=In;if(e&&(Jf+=i,Jf>=.05&&(Jf=0,xs.push([t-Dl,P.pos.x,P.pos.y,P.pos.z,P.yaw,P.pitch]))),!mn||(mn.group.visible=!!(e&&Kr),!mn.group.visible))return;let n=t-Dl,s=Kr.findIndex(l=>l[0]>n);if(s<0){mn.group.visible=!1;return}let r=Kr[s],o=Kr[Math.max(0,s-1)],a=r[0]>o[0]?(n-o[0])/(r[0]-o[0]):0,c=r[4]-o[4];c=Math.atan2(Math.sin(c),Math.cos(c)),mn.group.position.set(o[1]+(r[1]-o[1])*a,o[2]+(r[2]-o[2])*a,o[3]+(r[3]-o[3])*a),mn.group.rotation.set(o[5]+(r[5]-o[5])*a,o[4]+c*a,0,"YXZ")}function S1(i){i>0&&i<=eo&&xs.length>20&&(Kr=xs,mn||M1(),Ot.message(`\u041B\u0443\u0447\u0448\u0438\u0439 \u043A\u0440\u0443\u0433 ${gs(i)} \u2014 \u0442\u0435\u043F\u0435\u0440\u044C \u0441 \u0442\u043E\u0431\u043E\u0439 \u0435\u0434\u0435\u0442 \u043F\u0440\u0438\u0437\u0440\u0430\u043A`,2500)),xs=[]}var sn=new rl,Rt=new nl,yn="race",Nt=new gl({scene:fe,track:Ft,hud:Ot,engine:sn,smoke:kn,skids:io,onHit:i=>{$e=Math.max($e,Math.min(.9,i/20)),sn.burst(i/30)},onRestart:()=>W0()});Nt.onCaught=()=>Rt.send({type:"caught"});Nt.now=()=>so();Nt.getOpp=()=>{let i=null,t=1/0;for(let[e,n]of Ne){let s=li[e];if(!n.shown||!s||s===Nt.role||Zs.has(e))continue;let r=Math.hypot(n.x-P.pos.x,n.z-P.pos.z);r<t&&(t=r,i={x:n.x,y:n.car.group.position.y,z:n.z,m:n.m||0})}return i};var _n="race",yl="race",li={},Zs=new Set;function w1(){if(!me||yn==="race"||Pe||Ke!=="lobby")return;!(Pn.length<=1)&&Nt.active&&!Nt.online&&(Nt.stop(),Ot.center(""),Ot.message("\u0414\u0440\u0443\u0433 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435!",3e3))}function W0(){let i=Ft.gridPose(0);P.reset(i.pos,i.yaw),P.nitro=1,P.proj=Ft.project(i.pos.x,i.pos.z),_s=i.i,hi=i.yaw,io.clear(),kn.clear(),Ot.center("");let t=["sport","coupe","hatch","sedan","jeep"].filter(e=>e!==De);Nt.start(yn,P,yn==="runner"?"police":t[Math.floor(Math.random()*t.length)])}var Qn="MAIN",pi="",to=null,Pl=!1,Ll=i=>i.slice(0,3)+" "+i.slice(3);location.search&&history.replaceState(null,"",location.pathname);ta();var me=!1,Re=null,ra=0,ki=3,Ke="lobby",Vi="",ti="#e3262e",Pe=!1,In=0,nn=0,_s=0,Xs=!1,Oe=!1,Gl=0,Dl=0,eo=1/0,Nl=0,cd=0,na=!1,Pn=[],D0="",N0=0,vl=0,Ul=0,hi=0,$e=0,Zo=0,jf=0,Qf=0,Bi="",Ne=new Map,P=new Yr,Ze=null,so=()=>Date.now()+ra,Ge={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(Ge[i.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!(i.repeat||!me)&&(i.code==="Enter"&&Nt.active&&!Nt.online&&Nt.state==="done"&&Nt.restart(),i.code==="Escape"&&ha(O("settings").classList.contains("hidden")),i.code==="KeyR"&&Wl(),i.code==="KeyC"&&(Ul^=1),i.code==="KeyF"&&Ad(),i.code==="KeyM"&&Ot.message(sn.toggleMute()?"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D":"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D",1500),i.code==="KeyQ"&&(Y0(Hi==="low"?"high":"low"),Ot.message(Hi!=="low"?"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u0432\u044B\u0441\u043E\u043A\u0430\u044F":"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u043D\u0438\u0437\u043A\u0430\u044F (\u0431\u044B\u0441\u0442\u0440\u0435\u0435)",1500))))});addEventListener("keyup",i=>Ge[i.code]=!1);var la=()=>{for(let i in Ge)Ge[i]=!1;for(let i of Ol)i();for(let i of document.querySelectorAll("#touch b.on"))i.classList.remove("on")};addEventListener("blur",la);document.addEventListener("visibilitychange",()=>{la(),_g.getDelta()});var ld=!1,T1=()=>{let i={up:Ge.KeyW||Ge.ArrowUp,down:Ge.KeyS||Ge.ArrowDown,left:Ge.KeyA||Ge.ArrowLeft,right:Ge.KeyD||Ge.ArrowRight,handbrake:Ge.Space,nitro:Ge.KeyT||Ge.ShiftLeft||Ge.ShiftRight};return(i.left||i.right||i.handbrake||Al)&&(ld=!0),ue.ctl!=="keys"&&ue.gas==="auto"&&!i.down&&!Oe&&(ld||Pe||Nt.active)&&(i.up=!0),!i.left&&!i.right&&Al!==0&&(i.steer=Al),i},Ol=[],E1="ontouchstart"in window||navigator.maxTouchPoints>0,Ys=E1&&matchMedia("(pointer: coarse)").matches;{for(let t of document.querySelectorAll("#touch b")){let e=t.dataset.k,n=new Set,s=o=>{o.preventDefault(),n.add(o.pointerId),Ge[e]=!0,t.classList.add("on"),e==="KeyR"&&me&&Wl(),e==="KeyC"&&me&&(Ul^=1)},r=o=>{o.preventDefault(),n.delete(o.pointerId),!n.size&&(Ge[e]=!1,t.classList.remove("on"))};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),Ol.push(()=>{n.clear(),Ge[e]=!1,t.classList.remove("on")})}let i=t=>{if(!t.touches||t.touches.length===0)for(let e of Ol)e()};document.addEventListener("touchend",i,{passive:!0}),document.addEventListener("touchcancel",i,{passive:!0}),O("touch").addEventListener("contextmenu",t=>t.preventDefault())}document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var ue={ctl:localStorage.getItem("nr_ctl"),side:localStorage.getItem("nr_side")==="right"?"right":"left",sens:Number(localStorage.getItem("nr_sens"))||1,gas:localStorage.getItem("nr_gas")==="manual"?"manual":"auto"};Ys?["buttons","wheel"].includes(ue.ctl)||(ue.ctl="buttons"):ue.ctl="keys";ue.sens=Math.min(2,Math.max(.5,ue.sens));var hd=2.4,fi=O("wheel"),Al=0,Ws=0,ui=null,X0=i=>{let t=fi.getBoundingClientRect();return Math.atan2(i.clientY-(t.top+t.height/2),i.clientX-(t.left+t.width/2))};fi.addEventListener("pointerdown",i=>{i.preventDefault();try{fi.setPointerCapture(i.pointerId)}catch{}ui={id:i.pointerId,last:X0(i)},fi.classList.add("on")});fi.addEventListener("pointermove",i=>{if(!ui||i.pointerId!==ui.id)return;i.preventDefault();let t=X0(i),e=t-ui.last;e=Math.atan2(Math.sin(e),Math.cos(e)),ui.last=t,Ws=Math.max(-hd,Math.min(hd,Ws+e))});var A1=i=>{!ui||i.pointerId!==ui.id||(ui=null,fi.classList.remove("on"))};for(let i of["pointerup","pointercancel","lostpointercapture"])fi.addEventListener(i,A1);Ol.push(()=>{ui=null,fi.classList.remove("on")});function R1(i){ui||(Ws*=Math.exp(-i*9)),Math.abs(Ws)<.002&&(Ws=0);let t=-Ws/hd*ue.sens;Al=ue.ctl==="wheel"&&Math.abs(t)>.03?Math.max(-1,Math.min(1,t)):0,fi.firstElementChild.style.transform=`rotate(${Ws}rad)`}var ia=document.documentElement,Td=!!(ia.requestFullscreen||ia.webkitRequestFullscreen),Ed=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0,C1=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||Ed;async function Ad(i){var t,e;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):Td?(ia.requestFullscreen?await ia.requestFullscreen({navigationUI:"hide"}):ia.webkitRequestFullscreen(),Ys&&await((e=(t=screen.orientation)==null?void 0:t.lock)==null?void 0:e.call(t,"landscape").catch(()=>{}))):!i&&!Ed&&ha(!0)}catch{}}O("fsHint").textContent=Ed?"\u0418\u0433\u0440\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D.":Td?Ys?"":"\u041A\u043B\u0430\u0432\u0438\u0448\u0430 F \u2014 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.":"\u041D\u0430 iPhone: \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB \u2192 \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0414\u043E\u043C\u043E\u0439\xBB. \u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439 \u0438\u0433\u0440\u0443 \u0441 \u044D\u0442\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438 \u2014 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D, \u043A\u0430\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.";O("fsBtn2").classList.toggle("hidden",!Td);function Xi(){let i=ue.ctl!=="keys";document.body.classList.toggle("touch",i),document.body.classList.toggle("autogas",i&&ue.gas==="auto"),O("gasRow").classList.toggle("hidden",!Ys);for(let t of O("gasSeg").children)t.classList.toggle("on",t.dataset.v===ue.gas);document.body.classList.toggle("wheelmode",ue.ctl==="wheel"),document.body.classList.toggle("swapped",i&&ue.side==="right"),O("ctlRow").classList.toggle("hidden",!Ys),O("sideRow").classList.toggle("hidden",!Ys);for(let t of O("sideSeg").children)t.classList.toggle("on",t.dataset.v===ue.side);O("touch").classList.toggle("hidden",!i),fi.classList.toggle("hidden",ue.ctl!=="wheel");for(let t of O("ctlSeg").children)t.classList.toggle("on",t.dataset.v===ue.ctl);P.sens=ue.ctl==="wheel"?1:ue.sens,O("sens").value=ue.sens,O("sensVal").textContent="\xD7"+ue.sens.toFixed(1);for(let t of O("blurSeg").children)t.classList.toggle("on",t.dataset.v==="on"===wd);for(let t of O("gfxSeg").children)t.classList.toggle("on",t.dataset.v===Hi);for(let t of O("sndSeg").children)t.classList.toggle("on",t.dataset.v==="off"==!!sn.muted)}function ha(i){O("settings").classList.toggle("hidden",!i),O("exitBtn").classList.toggle("hidden",!me),i&&Xi()}O("setBtn").onclick=i=>{i.currentTarget.blur(),ha(O("settings").classList.contains("hidden"))};O("fsBtn2").onclick=i=>{i.currentTarget.blur(),Ad()};O("homeSet").onclick=()=>ha(!0);var q0=!1,Rd=()=>{q0=!0,sessionStorage.removeItem("nr_back"),location.reload()};O("exitBtn").onclick=Rd;O("setClose").onclick=i=>{i.currentTarget.blur(),ha(!1)};O("ctlSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;!t||i.target.disabled||(i.target.blur(),ue.ctl=t,localStorage.setItem("nr_ctl",t),la(),Xi(),bd())};O("sideSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),ue.side=t,localStorage.setItem("nr_side",t),la(),Xi())};O("gasSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),ue.gas=t,localStorage.setItem("nr_gas",t),la(),Xi())};O("sens").oninput=i=>{ue.sens=Number(i.target.value),localStorage.setItem("nr_sens",String(ue.sens)),P.sens=ue.ctl==="wheel"?1:ue.sens,Xi()};function Y0(i){Hi=i,Qo=!1,localStorage.setItem("nr_gfx",i),ta(),Xi()}O("blurSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),wd=t==="on",localStorage.setItem("nr_blur",t),Xi())};O("gfxSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),Y0(t))};O("sndSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),t==="off"!=!!sn.muted&&sn.toggleMute(),Xi())};Xi();var zi={from:8,perHit:1.7,heal:3,healAfter:4,wheelToBoom:1.1,boomTime:1.9},se={hp:100,mask:0,cd:0,calm:99,wheelT:0,boomT:0},I1=(i,t)=>{let e=Ft.project(i,t);return e.y-(Math.abs(e.off)>Ye+Rn?.3:0)};function P1(i,t,e,n,s,r,o=4){let a=b0(i,t);if(!a)return;i.group.updateMatrixWorld();let c=()=>(Math.random()-.5)*4;Vl.add(a,i.group.matrixWorld,new C(e*.65+s*5+c(),o+Math.random()*3,n*.65+r*5+c()),I1)}function L1(i,t,e,n,s){Il.emit(i,t,e,n*.25,s*.25,52,1.25),qs.emit(i,t+.4,e,n*.5,s*.5,30);let r=Math.hypot(i-ee.position.x,e-ee.position.z);r<120&&(sn.burst(1.2-r/120),sn.burst(1-r/130)),r<60&&($e=Math.max($e,1.1-r/70))}function $0(i,t,e,n,s,r,o,a=0,c=0){let l=t&~i.lost;if(l){for(let h=1;h<ps;h<<=1)l&h&&P1(i,h,r,o,a,c,l&ps?7:3.5);l&ps&&L1(e,n,s,r,o)}i.setLost(t)}var D1=ps-1;function ud(){Object.assign(se,{hp:100,mask:0,cd:0,calm:99,wheelT:0,boomT:0}),P.pull=0,Ze&&Ze.setLost(0)}function fd(i,t,e,n){let s=Math.sin(i)*t+Math.cos(i)*e,r=Math.cos(i)*t-Math.sin(i)*e;return(s>.55?1:s<-.55?2:r>0?4:8)|(n>20?16:0)}function Z0(i,t,e){if(se.boomT>0||se.cd>0||i<zi.from||Oe||Nt.cine)return;se.cd=.3,se.calm=0,se.hp=Math.max(0,se.hp-(i-zi.from+3)*zi.perHit);let n=se.mask;if(i>11&&(n|=fd(P.yaw,t,e,i)),se.hp<45&&(n|=fd(P.yaw,-t,-e,0)),se.hp<=0&&!se.wheelT){let s=Math.sin(P.yaw)*t+Math.cos(P.yaw)*e,r=Math.cos(P.yaw)*t-Math.sin(P.yaw)*e;n|=Xo<<(s<0?2:0)+(r<0?1:0),se.wheelT=zi.wheelToBoom,P.pull=(r<0?-1:1)*.5,Ot.message("\u041A\u043E\u043B\u0435\u0441\u043E \u043E\u0442\u043B\u0435\u0442\u0435\u043B\u043E!",1200)}K0(n,t,e)}function K0(i,t=0,e=0){se.mask=i,$0(Ze,i,P.pos.x,P.pos.y,P.pos.z,P.vx,P.vz,t,e)}function N1(i){se.cd-=i,se.calm+=i,se.wheelT>0?(qs.emit(P.pos.x,P.pos.y-.4,P.pos.z,P.vx*.3,P.vz*.3,1),Math.random()<i*22&&Il.emit(P.pos.x,P.pos.y+.3,P.pos.z,P.vx*.8,P.vz*.8,1,.6),(se.wheelT-=i)<=0&&(se.wheelT=0,se.boomT=zi.boomTime,K0(D1|ps),P.vx=P.vz=P.yawV=0,Ot.center("\u0412\u0417\u0420\u042B\u0412!",1200,"small"))):se.boomT>0?(P.vx=P.vz=0,Math.random()<i*14&&Il.emit(P.pos.x,P.pos.y+.4,P.pos.z,0,0,1,.7),(se.boomT-=i)<=0&&(ud(),Wl())):se.calm>zi.healAfter&&se.hp<100&&(se.hp=Math.min(100,se.hp+zi.heal*i),se.hp>=100&&ud());let t=O("hpBar"),e=Math.round(se.hp);t.dataset.w!==String(e)&&(t.dataset.w=e,t.classList.toggle("hidden",e>=100),t.classList.toggle("low",e<40),t.firstElementChild.style.width=`${e}%`)}function Wl(){if(Pe&&so()<In||se.boomT>0)return;let i=P.proj||Ft.project(P.pos.x,P.pos.z),t=Ft.N,e=i.i;for(let r=0;r<20;r++){let o=Ft.pts[e],a=!1;for(let c of Ne.values())c.shown&&Math.hypot(c.x-o.x,c.z-o.z)<7&&(a=!0);if(!a)break;e=(e-4+t)%t}let n=Ft.tan[e],s=P.nitro;P.reset(Ft.at(e,0,0),Math.atan2(n.x,n.z)),P.nitro=s,hi=P.yaw,ci=0}var zn=O("nameInput");zn.value=localStorage.getItem("nr_name")||"";var Xl=i=>String(i??"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,16),ye=(()=>{try{return JSON.parse(localStorage.getItem("nr_look"))||{}}catch{return{}}})();ye={paint:ai[ye.paint]?ye.paint:qo,plate:ye.plate?Ho(ye.plate):Vo(),flag:qc(ye.flag)};ti=jc(ye.paint);var ql=()=>localStorage.setItem("nr_look",JSON.stringify(ye)),Cd="home";function ro(i){Cd=i;for(let t of document.querySelectorAll("#menu .screen"))t.hidden=t.dataset.screen!==i;i==="friends"&&Yl("list"),i==="garage"&&Dd(),re&&oo()}for(let i of document.querySelectorAll("#menu .back"))i.onclick=()=>ro("home");O("friendsBtn").onclick=()=>ro("friends");O("offlineBtn").onclick=()=>Id()||ro("maps");O("soloGo").onclick=()=>{Rt.use("offline"),$l("SOLO","race",!0)};var J0=(i,t)=>{let e=document.createElement("button"),n=document.createElement("b");if(e.type="button",e.dataset.v=i,n.textContent=Kn[i].name,t)e.append(n);else{let s=new Image(320,160),r=document.createElement("small");s.alt="",s.src=(window.__ASSETS||{})[i+".webp"]||`/maps/${i}.webp`,r.textContent=Kn[i].about,e.append(s,n,r)}return e};O("mapCards").append(...hf.map(i=>J0(i)));var j0=()=>{for(let i of O("mapCards").children)i.classList.toggle("sel",i.dataset.v===jr)};j0();O("mapCards").onclick=i=>{let t=i.target.closest("button");t&&(jr=t.dataset.v,localStorage.setItem("nr_map",jr),j0(),Sd(jr))};var oa=0;for(let i of hf){let t=J0(i),e=document.createElement("span"),n=document.createElement("i");e.className="who",n.className="n",t.append(n,e),O("voteCards").append(t)}O("voteCards").onclick=i=>{let t=i.target.closest("button");t&&Rt.send({type:"vote",value:t.dataset.v})};function Q0(i){var s;let t=!!i&&me;if(O("vote").classList.toggle("hidden",!t),!t)return oa=0;oa=i.picked?0:i.at;let e=Pn.filter(r=>!r.bot),n=(s=e.find(r=>r.id===Re))==null?void 0:s.vote;for(let r of O("voteCards").children){let o=r.dataset.v,a=e.filter(c=>c.vote===o);r.classList.toggle("sel",i.picked?o===i.picked:o===n),r.classList.toggle("off",!!i.picked&&o!==i.picked),r.disabled=!!i.picked,r.querySelector(".n").textContent=a.length||"",r.querySelector(".who").textContent=a.map(c=>c.name).join(", ")}O("voteTitle").textContent=i.picked?`\u0415\u0434\u0435\u043C: ${Kn[i.picked].name}`:"\u0413\u043E\u043B\u043E\u0441\u0443\u0435\u043C \u0437\u0430 \u043A\u0430\u0440\u0442\u0443",tg()}function tg(){let i=Pn.filter(e=>!e.bot),t=Math.max(0,Math.ceil((oa-so())/1e3));O("voteTime").textContent=oa?`${i.filter(e=>e.vote).length} \u0438\u0437 ${i.length} \xB7 ${t} \u0441`:""}setInterval(()=>oa&&tg(),250);if(!Rt.canOnline)for(let i of["offlineBtn","friendsBtn"])O(i).classList.add("hidden");O("garageBtn").onclick=()=>ro("garage");zn.addEventListener("input",()=>localStorage.setItem("nr_name",Xl(zn.value)));zn.addEventListener("keydown",i=>i.key==="Enter"&&(zn.blur(),O("playBtn").click()));zn.addEventListener("input",()=>zn.classList.remove("need"));function Id(){return Xl(zn.value)?!1:(ro("home"),zn.classList.add("need"),O("menuErr").textContent="\u041D\u0430\u043F\u0438\u0448\u0438 \u0441\u0432\u043E\u0439 \u043D\u0438\u043A \u2014 \u0435\u0433\u043E \u0443\u0432\u0438\u0434\u044F\u0442 \u0434\u0440\u0443\u0437\u044C\u044F",zn.focus(),!0)}var dd=!1,Pd="list";function Yl(i){Pd=i;let t=dd=i==="join";for(let e of O("roomSeg").children)e.classList.toggle("on",e.dataset.v===i);O("roomsBox").hidden=i!=="list",O("roomForm").hidden=O("friendsGo").hidden=i==="list",i==="list"&&eg(),O("idRow").hidden=!t,O("passInput").placeholder=t?"\u0415\u0441\u043B\u0438 \u0435\u0441\u0442\u044C":"\u041C\u043E\u0436\u043D\u043E \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F",O("friendsGo").textContent=t?"\u0412\u043E\u0439\u0442\u0438":"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",O("roomErr").textContent=""}O("roomSeg").onclick=i=>i.target.dataset.v&&Yl(i.target.dataset.v);var td=!1;async function eg(){if(!(me||td||Cd!=="friends"||Pd!=="list")){if(Rt.use("online"),!Rt.open){td=!0,O("roomsList").children.length||(O("roomsHint").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026");try{await Rt.connect()}catch{O("roomsHint").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437\u2026";return}finally{td=!1}}Rt.send({type:"rooms"})}}setInterval(eg,3e3);Rt.on("rooms",i=>{O("roomsHint").textContent=i.list.length?"":"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 \u043A\u043E\u043C\u043D\u0430\u0442 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E \u0438 \u0441\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0437\u044C\u044F\u043C ID.",O("roomsList").replaceChildren(...i.list.map(t=>{let e=document.createElement("li"),n=document.createElement("button"),s=document.createElement("b"),r=document.createElement("span"),o=document.createElement("i");return n.type="button",s.textContent=Ll(t.id),r.textContent=t.host+(t.race?" \xB7 \u0435\u0434\u0443\u0442":"")+(t.lock?" \xB7 \u043F\u0430\u0440\u043E\u043B\u044C":""),o.textContent=`${t.n}/${i.max}`,n.append(s,o,r),n.disabled=t.n>=i.max,n.onclick=()=>{t.lock?(Yl("join"),O("codeInput").value=Ll(t.id),O("passInput").focus()):(pi="",$l(t.id,"race",!1))},e.append(n),e}))});O("codeInput").addEventListener("input",()=>{let i=O("codeInput").value.replace(/\D/g,"").slice(0,6);O("codeInput").value=i.length>3?Ll(i):i,O("roomErr").textContent=""});for(let i of["codeInput","passInput"])O(i).addEventListener("keydown",t=>t.key==="Enter"&&(O(i).blur(),O("friendsGo").click()));function ua(i,t){if(Gi(!1),O("menuErr").textContent="",Cd!=="friends")return void(O("menuErr").textContent=i);Pd==="list"&&Yl("join"),O("roomErr").textContent=i,t&&O(t).focus()}var pd=O("paints");for(let[i,t]of Object.entries(ai)){let e=document.createElement("button");e.type="button",e.className="swatch"+(i===ye.paint?" sel":""),e.dataset.id=i,e.style.background=jc(i),e.title=t.name,e.setAttribute("aria-label",t.name),e.onclick=()=>{ye.paint=i,ti=jc(i),ql();for(let n of pd.children)n.classList.toggle("sel",n===e);re&&re.setPaint&&re.setPaint(i),ng()},pd.append(e)}function ng(){let i=d0.includes(De);for(let t of pd.children)t.disabled=i;O("paintName").textContent=i?"\u2014 \u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0430\u044F \u0440\u0430\u0441\u043A\u0440\u0430\u0441\u043A\u0430":ai[ye.paint].name}for(let i of Xc)O("plReg").append(new Option(i,i));var ig=O("platePreview");function sg(){let i=ye.plate;for(let t of O("plateStyle").children)t.classList.toggle("on",t.dataset.v===i.style);O("plateTj").hidden=i.style!=="tj",O("plateCustom").hidden=i.style!=="custom",i.style==="tj"?(O("plNum").value=i.num,O("plSer").value=i.ser,O("plReg").value=i.reg):O("plText").value=i.text,Yc(ig,i)}function Ld(){var t;let i=((t=O("plateStyle").querySelector(".on"))==null?void 0:t.dataset.v)||"tj";O("plNum").value=O("plNum").value.replace(/\D/g,"").slice(0,4),O("plSer").value=O("plSer").value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,2),O("plText").value=O("plText").value.toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9),ye.plate=Ho(i==="tj"?{style:i,num:O("plNum").value,ser:O("plSer").value,reg:O("plReg").value}:{style:i,text:O("plText").value}),ql(),Yc(ig,ye.plate),re&&re.setPlate&&re.setPlate(ye.plate)}for(let i of["plNum","plSer","plText"])O(i).addEventListener("input",Ld);O("plReg").onchange=Ld;O("plateStyle").onclick=i=>{let t=i.target.closest("button");t&&t.dataset.v!==ye.plate.style&&(ye.plate=t.dataset.v==="tj"?Vo():{style:"custom",text:Xl(zn.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9)||"NITRO"},ye.plate=Ho(ye.plate),sg(),Ld())};sg();function rg(){for(let i of O("flagSel").children)i.classList.toggle("on",i.dataset.v===ye.flag)}O("flagSel").onclick=i=>{let t=i.target.closest("button");t&&(ye.flag=qc(t.dataset.v),ql(),rg(),oo())};rg();var jo=Object.keys(Fi),De=Fi[localStorage.getItem("nr_model")]?localStorage.getItem("nr_model"):Jc,re=null;function oo(){if(!y0())return;re&&(fe.remove(re.group),ks(re.group,re)),re=zs(ti,De,ye);let i=Ft.gridPose(0);re.group.position.copy(i.pos),re.group.rotation.y=i.yaw,fe.add(re.group),O("carName").textContent=Fi[De],O("carSpec").textContent=f0[De]||"",O("garageCar").textContent=Fi[De],Dd(),ng(),F1()}var md=5,U1=.012,Qr=Math.max(0,Math.floor(Number(localStorage.getItem("nr_coins")??500))||0),sa={};try{sa=JSON.parse(localStorage.getItem("nr_ups"))||{}}catch{}var gd=(i,t)=>{var e;return Math.min(md,Math.max(0,Math.floor(Number((e=sa[i])==null?void 0:e[t])||0)))},O1=i=>150+i*100;function og(i){Qr+=i,localStorage.setItem("nr_coins",Qr)}var ag=i=>Object.fromEntries(Object.entries(km[i]||Uc).map(([t,e])=>[t,e+gd(i,t)*U1]));function Dd(){O("coins").textContent=`${Qr} \u043C\u043E\u043D\u0435\u0442`,O("stats").replaceChildren(...[["v","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C"],["a","\u0420\u0430\u0437\u0433\u043E\u043D"],["g","\u0420\u0443\u043B\u044C"],["n","\u041D\u0438\u0442\u0440\u043E"]].flatMap(([i,t])=>{let e=document.createElement("dt"),n=document.createElement("dd"),s=document.createElement("i"),r=document.createElement("button"),o=gd(De,i),a=O1(o);return e.textContent=t,s.style.width=`${Math.round((ag(De)[i]-.92)/.2*100)}%`,n.append(s),r.type="button",r.textContent=o>=md?"\u043C\u0430\u043A\u0441":`+ ${a}`,r.disabled=o>=md||Qr<a,r.setAttribute("aria-label",`\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C: ${t}, ${a} \u043C\u043E\u043D\u0435\u0442`),r.onclick=()=>{Qr<a||gd(De,i)!==o||(og(-a),sa[De]={...sa[De],[i]:o+1},localStorage.setItem("nr_ups",JSON.stringify(sa)),Dd())},[e,n,r]}))}var cg=i=>lg(jo[(jo.indexOf(De)+i+jo.length)%jo.length]),lg=i=>{De=i,localStorage.setItem("nr_model",i),oo()};for(let i of jo){let t=document.createElement("button"),e=new Image(208,112);t.type="button",t.dataset.id=i,t.setAttribute("aria-label",Fi[i]),e.alt="",e.loading="lazy",e.src=(window.__ASSETS||{})[i+".webp"]||`/cars/${i}.webp`,t.append(e),t.onclick=()=>lg(i),O("cars").append(t)}function F1(){for(let i of O("cars").children){let t=i.dataset.id===De;i.classList.toggle("sel",t),i.setAttribute("aria-pressed",t),t&&i.offsetWidth&&(O("cars").scrollLeft=i.offsetLeft-O("cars").offsetLeft-(O("cars").clientWidth-i.offsetWidth)/2)}}O("carPrev").onclick=()=>cg(-1);O("carNext").onclick=()=>cg(1);var Gi=i=>{for(let t of["playBtn","friendsGo"])O(t).disabled=i};Gi(!1);O("menuErr").textContent="";var hg=!1,ug=0,fg=_0(i=>ug=Math.round(i*100)).then(()=>{hg=!0,O("menuErr").textContent.startsWith("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430")&&(O("menuErr").textContent=""),oo(),k1()},()=>{O("menuErr").textContent="\u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."});fg.catch(()=>{});ro("home");var jn={yaw:.7,pitch:.16,dist:6.9,idle:99,drag:null};$s.addEventListener("pointerdown",i=>{me||(jn.drag={x:i.clientX,y:i.clientY,id:i.pointerId},$s.setPointerCapture(i.pointerId))});$s.addEventListener("pointermove",i=>{let t=jn.drag;!t||t.id!==i.pointerId||(jn.yaw-=(i.clientX-t.x)*.008,jn.pitch=Math.max(.04,Math.min(1.1,jn.pitch+(i.clientY-t.y)*.005)),t.x=i.clientX,t.y=i.clientY,jn.idle=0)});var dg=()=>jn.drag=null;$s.addEventListener("pointerup",dg);$s.addEventListener("pointercancel",dg);$s.addEventListener("wheel",i=>{me||(i.preventDefault(),jn.dist=Math.max(4.2,Math.min(13,jn.dist*(1+Math.sign(i.deltaY)*.1))),jn.idle=0)},{passive:!1});var Fl=!1;async function $l(i,t,e){if(Id())return;if(Gi(!0),!hg){let r=setInterval(()=>O("menuErr").textContent=`\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u0430\u0448\u0438\u043D ${ug}%`,150);try{await fg}catch{clearInterval(r),Gi(!1);return}finally{clearInterval(r)}}Qn=i||"MAIN",yn=t,Fl=e,Vi=Xl(zn.value),localStorage.setItem("nr_name",Vi),i!=="SOLO"&&Rt.use("online"),localStorage.setItem("nr_color",ti),ql(),sn.start(),Ys&&!C1()&&await Promise.race([Ad(!0),new Promise(r=>setTimeout(r,800))]);let n=Date.now(),s=setInterval(()=>{let r=Math.round((Date.now()-n)/1e3);O("menuErr").textContent=r<4?"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026":`\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F: ${r} \u0441 (\u0431\u044B\u0432\u0430\u0435\u0442 \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B)`},250);try{Rt.open||await Rt.connect()}catch{O("menuErr").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.",Gi(!1);return}finally{clearInterval(s)}Rt.send({type:"join",name:Vi,color:ti,model:De,look:ye,room:i||void 0,map:jr,create:!i,pass:pi,role:yn})}O("playBtn").onclick=()=>Id()?0:Rt.canOnline?$l("MAIN","race",!0):O("offlineBtn").onclick();O("friendsGo").onclick=()=>{let i=O("codeInput").value.replace(/\D/g,"");if(dd&&i.length!==6)return ua("ID \u2014 \u044D\u0442\u043E 6 \u0446\u0438\u0444\u0440. \u0421\u043F\u0440\u043E\u0441\u0438 \u0443 \u0434\u0440\u0443\u0433\u0430.","codeInput");pi=O("passInput").value.trim(),$l(dd?i:null,"race",!1)};O("leaveBtn").onclick=Rd;O("lostBtn").onclick=O("menuBtn").onclick=Rd;O("againBtn").onclick=()=>{Fl=!0,O("againBtn").disabled=!0,Ke==="lobby"&&pg()};function pg(){!Fl||Ke!=="lobby"||na||!me||(Fl=!1,Rt.send({type:"ready",value:!0}))}O("readyBtn").onclick=i=>{let t=to===Re;t&&Pn.length<2&&yn!=="race"?(W0(),Ud()):t?Rt.send({type:"start"}):Rt.send({type:"ready",value:!na}),i.currentTarget.blur()};var Wi="",Gs=0,aa=!1,Bl=!1,xd=()=>Nt.active&&!Nt.online;Rt.on("welcome",i=>{if(Sd(i.map),Re=i.id,Wi=i.token||"",Nd(),Bl){Bl=!1,i.room&&(Qn=i.room),ra=i.serverTime-Date.now();return}pi=i.pass||"",i.room&&(Qn=i.room),ld=!1,ra=i.serverTime-Date.now(),Rt.send({type:"ping",c:Date.now()}),ki=i.laps,me=!0,re&&(fe.remove(re.group),ks(re.group,re),re=null),mg();let t=Ft.gridPose(Math.floor(Math.random()*8));P.reset(t.pos,t.yaw),_s=t.i,hi=t.yaw,O("menuErr").textContent="",O("menu").classList.add("hidden"),document.body.classList.add("ingame"),Ot.show(!0),Ot.helpHint()});var ed=1/0;setInterval(()=>me&&Rt.send({type:"ping",c:Date.now()}),2e3);setInterval(()=>me&&!Rt.offline&&Rt.open&&Date.now()-Rt.heard>6e3&&Rt.drop(),1e3);Rt.on("pong",i=>{let t=Date.now(),e=t-i.c;if(e<0||e>5e3)return;let n=i.s+e/2-t;e<=ed*1.5&&(ra+=(n-ra)*.3),ed=Math.min(ed*1.05,e)});var kl=0;Rt.on("lobby",i=>{Sd(i.map);let t=Ke;Ke=i.phase,ki=i.laps,In=i.startAt,i.game&&(_n=i.game),Pn=i.players,z1(i.players),Ke==="lobby"&&(O("results").classList.add("hidden"),t!=="lobby"&&(Pe=!1,Oe=!1,Nt.online&&Nt.stop(),Zs.clear(),Ot.center(""))),kl=i.goAt||0,to=i.host??null,Pl=!!i.bots,w1(),Ud(),Q0(i.vote),pg()});Rt.on("countdown",i=>{In=i.startAt,Ke="countdown",Q0(null),_n=i.game||"race",li=i.roles||{},Zs.clear();let t=i.slots[Re];if(t===void 0)return;Pe=!0,yl=li[Re]||"race",Oe=!1,nn=0,Xs=!1,eo=1/0,Gl=0;let e=Ft.gridPose(t);if(_n==="chase"){let n=Object.keys(li).filter(r=>li[r]===yl).map(Number).sort((r,o)=>r-o),s=Math.max(0,n.indexOf(Re));if(e=Ft.gridPose(s),yl==="cop"){let r=Ft.N,o=((e.i-Math.round(52/Ft.seg))%r+r)%r,a=Ft.tan[o];e={pos:Ft.at(o,s%2?3.4:-3.4,0),yaw:Math.atan2(a.x,a.z),i:o}}Nt.startOnline(yl,i.startAt,i.chaseMs||15e4)}else Nt.active&&Nt.stop();aa=!1,ud(),Vl.clear(),P.reset(e.pos,e.yaw),P.nitro=1,_s=e.i,hi=e.yaw,Bi="",io.clear(),kn.clear(),ci=0,$e=0,Ud()});Rt.on("snap",i=>{for(let t of i.players){if(t.id===Re)continue;let e=Ne.get(t.id);if(!e)continue;t.t=t.t||i.t,e.seen=i.t,e.prog=t.prog,e.m=t.m||0;let n=e.buf[e.buf.length-1];n&&t.t<=n.t||(e.buf.push(t),e.buf.length>40&&e.buf.shift(),e.prog=t.prog,e.m=t.m||0)}});Rt.on("caught",i=>{if(Zs.add(i.id),i.id===Re)Nt.endOnline("caught");else{let t=Ne.get(i.id);Ot.message(`${t?t.name:"\u0411\u0435\u0433\u043B\u0435\u0446"} \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D!`,3e3)}});Rt.on("chaseEnd",i=>{let t=Object.keys(li).map(Number),e=i.result==="caught"?t.filter(r=>li[r]==="cop"):t.filter(r=>li[r]==="runner"&&!Zs.has(r)),n=e.map(no).join(", "),s=i.result==="caught"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442: ${n}`:`${n} ${e.length>1?"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u044E\u0442 \u2014 \u0443\u0448\u043B\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!":"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u2014 \u0443\u0448\u0451\u043B \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!"}`;Nt.online&&(Nt.role==="cop"?Nt.endOnline(i.result==="caught"?"arrested":"lost"):Nt.endOnline(i.result==="escaped"?"escaped":"caught")),setTimeout(()=>{Ke==="results"&&(O("resTitle").textContent="\u0418\u0442\u043E\u0433\u0438 \u043F\u043E\u0433\u043E\u043D\u0438",O("resMe").classList.add("hidden"),O("againBtn").disabled=!1,O("resWinner").textContent=n?s:"",O("resTable").replaceChildren(...t.map(r=>{let o=document.createElement("tr");r===Re&&(o.className="me");let a=document.createElement("td");a.textContent=e.includes(r)?"1":"";let c=document.createElement("td");c.textContent=no(r);let l=document.createElement("td");return l.textContent=li[r]==="cop"?"\u043F\u043E\u043B\u0438\u0446\u0438\u044F":Zs.has(r)?"\u043F\u043E\u0439\u043C\u0430\u043D":"\u0443\u0448\u0451\u043B",o.append(a,c,l),o})),O("results").classList.remove("hidden"))},4600)});function no(i){if(i===Re)return Vi;let t=Ne.get(i);if(t)return t.name;let e=Pn.find(n=>n.id===i);return e?e.name:"\u0418\u0433\u0440\u043E\u043A"}Rt.on("noFinish",i=>{!Pe||_n!=="race"||(Oe=!1,nn=i.prog>=Ft.N?Math.min(ki,Math.floor(i.prog/Ft.N)):0,Xs=(i.prog%Ft.N+Ft.N)%Ft.N>Ft.N*.4,aa=!0,Ot.center(`\u041A\u0420\u0423\u0413 ${Math.max(1,nn)} \u0418\u0417 ${ki}`,2e3,"small"))});Rt.on("finished",i=>{if(i.id===Re)Oe||(Nl=i.time),Oe=!0,Gl=i.place,Ot.center(i.place===1?"\u041F\u041E\u0411\u0415\u0414\u0410!":`\u0424\u0418\u041D\u0418\u0428! ${i.place} \u041C\u0415\u0421\u0422\u041E`,5e3,"small"),i.place<=3&&G0.burst();else{let t=Ne.get(i.id);t&&(t.finished=!0,t.place=i.place),i.place===1&&Ot.center(`${no(i.id).toUpperCase()} \u041F\u041E\u0411\u0415\u0416\u0414\u0410\u0415\u0422!`,3500,"small"),Ot.message(`${no(i.id)} \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B ${i.place}-\u043C \u2014 ${gs(i.time)}`)}});Rt.on("results",i=>{O("resTable").replaceChildren(...i.list.map(s=>{let r=document.createElement("tr");s.id===Re&&(r.className="me");let o=document.createElement("td");o.textContent=s.place??"\u2014";let a=document.createElement("td"),c=document.createElement("span");c.className="dot",c.style.background=s.color,a.append(c,document.createTextNode(s.name));let l=document.createElement("td");return l.textContent=s.place?gs(s.time):"\u043D\u0435 \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B",r.append(o,a,l),r}));let e=i.list.find(s=>s.place===1),n=i.list.find(s=>s.id===Re);if(O("resTitle").textContent="\u0424\u0438\u043D\u0438\u0448",O("resMe").classList.toggle("hidden",!n),O("resPos").textContent=n&&n.place||"\u2014",O("resTime").textContent=n&&n.place?gs(n.time):"\u2014",O("resBest").textContent=gs(eo),n&&F0!==In){F0=In;let s=n.place?[300,220,170,130,100,80][n.place-1]??60:30;og(s),O("resCoins").textContent=`+${s} (\u0432\u0441\u0435\u0433\u043E ${Qr})`}O("againBtn").disabled=!1,Ot.hintsDone(),O("resWinner").textContent=e?`${e.name} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442!`:"\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0434\u043E\u0435\u0445\u0430\u043B \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430",O("results").classList.remove("hidden"),Ot.center("")});Rt.on("left",i=>ca(i.id));Rt.on("full",()=>{ua("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 14 \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.")});Rt.on("noRoom",()=>ua("\u041D\u0435\u0442 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0441 \u0442\u0430\u043A\u0438\u043C ID. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0438\u0444\u0440\u044B \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.","codeInput"));Rt.on("needPass",()=>ua("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0441 \u043F\u0430\u0440\u043E\u043B\u0435\u043C. \u0412\u043F\u0438\u0448\u0438 \u043F\u0430\u0440\u043E\u043B\u044C.","passInput"));Rt.on("badPass",()=>ua("\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442.","passInput"));O("inviteBtn").onclick=async i=>{let t=i.currentTarget,e=t.querySelector("span");t.blur();let n=`NITRO RUSH: ID ${Qn}`+(pi?`, \u043F\u0430\u0440\u043E\u043B\u044C ${pi}`:"");try{await navigator.clipboard.writeText(n),e.textContent="\u0413\u043E\u0442\u043E\u0432\u043E!"}catch{prompt("\u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0434\u0440\u0443\u0433\u0443:",n)}setTimeout(()=>e.textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",2e3)};function mg(){Ze&&(fe.remove(Ze.group),ks(Ze.group,Ze));let i=yn==="cop"?"police":De;P.spec=ag(i),Ze=zs(ti,i,ye),fe.add(Ze.group)}O("roleSeg").onclick=i=>{let t=i.target.dataset.v;!t||t===yn||(yn=t,mg(),Rt.send({type:"role",value:t,model:t==="cop"?"police":De}))};O("botsBtn").onclick=()=>Rt.send({type:"bots",value:!Pl});var Rl=15e3,B1=i=>new Promise(t=>setTimeout(t,i)),_d=null;function Nd(){Gs=0,clearInterval(_d),O("rejoin").classList.add("hidden")}Rt.on("close",async()=>{if(!me)return Gi(!1);if(!Wi)return O0();if(!Gs){Gs=Date.now();let t=()=>{O("rejoin").classList.toggle("hidden",xd());let e=Math.max(0,Math.ceil((Gs+Rl-Date.now())/1e3));O("rejoinTxt").textContent=`\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C ${Pe?"\u0432 \u0433\u043E\u043D\u043A\u0443":"\u0432 \u0438\u0433\u0440\u0443"}: ${e} \u0441`};t(),clearInterval(_d),_d=setInterval(t,250)}let i=Gs;for(;Gs===i&&(xd()||Date.now()-i<Rl);){try{return await Rt.connect(4e3),Rt.send({type:"resume",token:Wi})}catch{}await B1(Date.now()-i<Rl?600:3e3)}Gs===i&&O0()});Rt.on("resumed",i=>{me||(Rt.emit("welcome",{...i,token:Wi}),i.racing&&(Rt.emit("countdown",{...i,slots:{[i.id]:0}}),Oe=!0)),Nd();for(let t of Ne.values())t.buf.length=0;for(let t of i.caught||[])Zs.add(t);Pe&&i.racing&&_n==="race"?i.finished?(Oe=!0,Nl=i.time,Gl=i.place):i.state&&U0(i.state):Pe&&i.racing&&i.state&&U0(i.state),Ot.message("\u0421\u0432\u044F\u0437\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C",1500)});setInterval(()=>{q0||!me||(Pe&&!Oe&&Wi?sessionStorage.setItem("nr_back",JSON.stringify({token:Wi,room:Qn,pass:pi,name:Vi,model:De,color:ti,mode:yn,t:Date.now()})):sessionStorage.removeItem("nr_back"))},1e3);async function k1(){let i=null;try{i=JSON.parse(sessionStorage.getItem("nr_back"))}catch{}if(!(!i||!i.token||Date.now()-i.t>Rl)){Gi(!0),O("menuErr").textContent="\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C \u0432 \u0433\u043E\u043D\u043A\u0443\u2026",pi=i.pass||"",{token:Wi,room:Qn,name:Vi,color:ti,mode:yn}=i,Fi[i.model]&&(De=i.model);try{await Rt.connect(8e3),Rt.send({type:"resume",token:Wi})}catch{O("menuErr").textContent="",Gi(!1)}for(let t of["pointerdown","keydown"])addEventListener(t,()=>sn.start(),{once:!0})}}function U0(i){if(!Oe&&Math.hypot(i.p[0]-P.pos.x,i.p[2]-P.pos.z)<60)return;let t=Ft.N,e=P.nitro;P.reset(new C(...i.p),i.r),P.nitro=e,P.vx=Math.sin(i.r)*i.s,P.vz=Math.cos(i.r)*i.s,P.proj=Ft.project(i.p[0],i.p[2]),_s=P.proj.i,hi=i.r,Oe=!1,_n==="race"&&(nn=i.prog>=t?Math.min(ki,Math.floor(i.prog/t)):0,Xs=_s>t*.4,aa=!0,xs=[])}Rt.on("resumeFail",()=>{if(Wi="",!me)return sessionStorage.removeItem("nr_back"),O("menuErr").textContent="",Gi(!1),Rt.quiet();Bl=xd();for(let i of[...Ne.keys()])ca(i);Pe=Oe=!1,Nt.active&&!Bl&&Nt.stop(),Ot.setStartLights(-1),Ot.center(""),Ke="lobby",Rt.send({type:"join",name:Vi,color:ti,model:De,look:ye,room:Qn,create:/^\d{6}$/.test(Qn),pass:pi,role:yn})});Rt.on("away",i=>{i.id!==Re&&Ot.message(i.on?`${no(i.id)}: \u043F\u0440\u043E\u043F\u0430\u043B\u0430 \u0441\u0432\u044F\u0437\u044C, \u0435\u0434\u0435\u0442 \u0431\u043E\u0442`:`${no(i.id)} \u0441\u043D\u043E\u0432\u0430 \u0432 \u0438\u0433\u0440\u0435`,2500)});function O0(){Nd(),me=!1,document.body.classList.remove("ingame"),sn.silence(),Ot.show(!1),O("lobbyPanel").classList.add("hidden"),O("results").classList.add("hidden");for(let i of[...Ne.keys()])ca(i);Ze&&(fe.remove(Ze.group),Ze=null),Pe=!1,Nt.stop(),mn&&(mn.group.visible=!1),Ot.setStartLights(-1),Ot.center(""),io.clear(),kn.clear(),oo(),O("menu").classList.remove("hidden"),O("lost").classList.remove("hidden")}function z1(i){let t=new Set;for(let e of i){if(e.id===Re)continue;t.add(e.id);let n=Ne.get(e.id);if(n&&n.model!==e.model&&(ca(e.id),n=null),!n){let s=zs(e.color,e.model,e.look||{});s.tag=Qc(e.name,e.color),s.group.add(s.tag),s.group.visible=!1,fe.add(s.group),n={car:s,buf:[],hint:-1,name:e.name,color:e.color,model:e.model,bot:!!e.bot,prog:-1e9,x:0,z:0,yaw:0,shown:!1},Ne.set(e.id,n)}n.racing=e.racing,n.finished=e.finished,n.place=e.place}for(let e of[...Ne.keys()])t.has(e)||ca(e)}function ca(i){let t=Ne.get(i);t&&(fe.remove(t.car.group),ks(t.car.group,t.car),Ne.delete(i))}function Ud(){let i=/^\d{6}$/.test(Qn)&&!Rt.offline,t=i&&Ke==="lobby",e=to===Re,n=c=>(window.__ASSETS||{})[c+".webp"]||`/cars/${c}.webp`;O("lobbyList").replaceChildren(...Pn.map(c=>{let l=document.createElement("li");c.id===Re&&(l.className="me");let h;t?(h=new Image(208,112),h.alt="",h.src=n(Fi[c.model]?c.model:Jc)):(h=document.createElement("span"),h.className="dot"),t?h.style.borderBottom=`4px solid ${c.color}`:h.style.background=c.color;let u=document.createElement("span");u.className="lname",u.textContent=c.name+(c.id===Re?" (\u0442\u044B)":"");let f=document.createElement("span");f.className="st";let d={cop:"\u043F\u043E\u043B\u0438\u0446\u0438\u044F",runner:"\u0443\u0431\u0435\u0433\u0430\u0435\u0442"};if(Ke==="lobby"){let m=c.id===to;f.textContent=(m?"\u0445\u043E\u0437\u044F\u0438\u043D":c.ready?"\u0433\u043E\u0442\u043E\u0432":"\u0436\u0434\u0451\u0442")+(_n==="chase"||t&&d[c.role]?` \xB7 ${d[c.role]||"\u043B\u044E\u0431\u0430\u044F \u0440\u043E\u043B\u044C"}`:""),(c.ready||m)&&f.classList.add("ok")}else c.racing?f.textContent=_n==="chase"?d[li[c.id]]||"\u0432 \u043F\u043E\u0433\u043E\u043D\u0435":"\u0432 \u0433\u043E\u043D\u043A\u0435":f.textContent="\u0437\u0440\u0438\u0442\u0435\u043B\u044C";return l.append(h,u,f),l}));let s=Pn.find(c=>c.id===Re);na=!!(s&&s.ready);let r=O("readyBtn");r.textContent=i&&e?"\u0421\u0442\u0430\u0440\u0442":na?"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C":"\u0413\u043E\u0442\u043E\u0432",r.classList.toggle("on",na),r.disabled=Ke!=="lobby",O("lobbyTitle").textContent=Qn==="SOLO"?"\u041E\u0444\u043B\u0430\u0439\u043D":i?"\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0434\u0440\u0443\u0437\u0435\u0439":"\u041E\u0431\u0449\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430",O("lobbyCount").textContent=i?`${Pn.filter(c=>!c.bot).length} \u0438\u0437 14`:"",O("roomId").textContent=i?Ll(Qn):"",O("roomPass").textContent=pi||"\u043D\u0435\u0442";for(let c of O("roleSeg").children)c.classList.toggle("on",c.dataset.v===yn);O("botsBtn").textContent=`\u0411\u043E\u0442\u044B: ${Pl?"\u0434\u0430":"\u043D\u0435\u0442"}`,O("botsBtn").setAttribute("aria-pressed",Pl),O("botsBtn").classList.toggle("hidden",!e||Pn.length<2||_n==="chase"),gg();let o=Nt.active&&!Nt.online,a=me&&!Pe&&Ke!=="results"&&Ke!=="vote"&&!o;O("lobbyPanel").classList.toggle("hidden",!a),O("lobbyPanel").classList.toggle("room",t),document.body.classList.toggle("lobbyOpen",a),document.body.classList.toggle("roomOpen",a&&t)}function gg(){let i=Math.ceil((kl-so())/1e3);O("lobbyHint").textContent=Ke!=="lobby"?"\u0418\u0434\u0451\u0442 \u0437\u0430\u0435\u0437\u0434. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0433\u043E, \u043F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":kl&&i>0?`\u0421\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 ${i} \u0441`:to===null?"\u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u041F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":to!==Re?"\u041D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u0417\u0430\u0435\u0437\u0434 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D \u0438\u043B\u0438 \u0441\u0430\u043C, \u043A\u043E\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432\u044B \u0432\u0441\u0435.":Pn.length>1?`\u0413\u043E\u0442\u043E\u0432\u044B: ${Pn.filter(t=>t.ready&&t.id!==Re).length} \u0438\u0437 ${Pn.length-1}. \u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443.`:yn==="race"?"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0435\u0434\u0435\u0448\u044C \u0441 \u0431\u043E\u0442\u0430\u043C\u0438. \u041A\u0430\u0440\u0442\u0443 \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435\u043C.":"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0433\u043E\u043D\u044F \u0431\u0443\u0434\u0435\u0442 \u0441 \u0431\u043E\u0442\u043E\u043C."}setInterval(()=>kl&&Ke==="lobby"&&gg(),250);var H1={handbrake:!0},nd=1/120,Ml=0,bl=0,F0=0,en=new C;function V1(i,t){let e=Pe&&t<In||Nt.lockPlayer||se.boomT>0||Ke==="vote"||document.body.classList.contains("roomOpen"),n=e?H1:{...T1(),draft:G1()};Ml+=i;let s=0,r=0,o=null,a=0;for(;Ml>=nd&&s<30;)P.update(nd,n,Ft),r=Math.max(r,P.wallHit),a=Math.max(a,P.land),P.ride.air>0&&(bl=P.ride.air),o=P.scrape||o,Ml-=nd,s++;if(s===30&&(Ml=0),P.wallHit=r,P.scrape=o,P.proj||(P.proj=Ft.project(P.pos.x,P.pos.z)),se.boomT<=0&&X1(i,t,!!n.up),P.wallHit>zi.from&&P.scrape){let M=P.scrape.x-P.pos.x,L=P.scrape.z-P.pos.z,D=Math.hypot(M,L)||1;Z0(P.wallHit,M/D,L/D)}if(N1(i),a>3&&bl>.25){let M=Math.round(bl*Math.hypot(P.vx,P.vz));$e=Math.max($e,Math.min(.5,a/32)),sn.burst(a/40);for(let L=0;L<6;L++)kn.emit(P.pos.x,P.pos.y,P.pos.z,P.vx*.5,P.vz*.5);M>12&&(P.nitro=Math.min(1,P.nitro+.12),Ot.message(`\u041F\u0440\u044B\u0436\u043E\u043A ${M} \u043C \u2014 \u043D\u0438\u0442\u0440\u043E!`,1500)),bl=0}let c=Ze.group;c.position.copy(P.pos),c.rotation.set(P.pitch,P.yaw,0,"YXZ"),$r(Ze,i,P.fwd,P.steer*.45,P.boosting,P.braking||e);let l=Math.sin(P.yaw),h=Math.cos(P.yaw),u=Math.cos(P.yaw),f=-Math.sin(P.yaw),d=n.up&&!e&&P.fwd>.5&&P.fwd<9,m=P.drifting||d||n.handbrake&&Math.abs(P.fwd)>8,x=Math.hypot(P.vx,P.vz),g=!P.onRoad&&Math.abs(P.fwd)>8,p=(M,L=0)=>[P.pos.x-l*1.4+u*M*.95-P.vx/(x||1)*L,P.pos.z-h*1.4+f*M*.95-P.vz/(x||1)*L];if(m||g)for(xl+=i*(m?30:14);xl>=1;){xl-=1;for(let M of[-1,1]){let[L,D]=p(M);kn.emit(L,P.pos.y,D,P.vx,P.vz,P.onRoad||Cl.paved(P.proj.i)?16777215:Lc[Ft.id].dust||14731402)}}else xl=0;if(m&&P.onRoad){$o+=x*i;let M=Math.atan2(P.vx,P.vz);for(;$o>=.5;){$o-=.5;for(let L of[-1,1]){let[D,N]=p(L,$o);io.add(D,P.pos.y,N,M)}}}else $o=0;if(ea-=i,P.wallHit>6&&($e=Math.max($e,Math.min(.8,(P.wallHit-5)/22)),ea<=0&&(sn.burst(P.wallHit/30),P.scrape&&qs.emit(P.scrape.x,P.scrape.y,P.scrape.z,P.vx,P.vz,16),ea=.3)),P.boosting&&!L0){sn.burst(1,"nitro"),$e=Math.max($e,.18);for(let M of[-.4,.4]){let L=P.pos.x-l*2.3+u*M,D=P.pos.z-h*2.3+f*M;qs.emit(L,P.pos.y+.35,D,-P.vx*.3,-P.vz*.3,10),kn.emit(L,P.pos.y,D,-P.vx*.2,-P.vz*.2)}}if(P.miniT>0&&!P0&&Ot.message("\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435!",900),P0=P.miniT>0,document.body.classList.toggle("boosting",P.boosting),L0=P.boosting,b1(i,t),P.scrape&&Math.abs(P.fwd)>5){_l+=i*50;let M=Math.floor(_l);_l-=M,M&&qs.emit(P.scrape.x,P.scrape.y,P.scrape.z,P.vx,P.vz,M)}else _l=0;Ze.body.position.y=P.onCurb&&Math.abs(P.fwd)>5?(Math.random()-.5)*.06:0,P.drifting&&P.onRoad?(ci+=Math.abs(P.lat)*Math.abs(P.fwd)*i*.5,Kf=0):ci>0&&(Kf+=i,P.wallHit>3?(ci=0,Ot.message("\u0414\u0440\u0438\u0444\u0442 \u0441\u043E\u0440\u0432\u0430\u043D \u0443\u0434\u0430\u0440\u043E\u043C",1200)):Kf>.7&&(ci>50&&(P.nitro=Math.min(1,P.nitro+Math.min(.35,ci/3e3))),ci=0)),Ot.setDrift(ci>30?ci:0,P.charge>=.55||P.miniT>0);let y=Ft.N,_=P.proj.i;if(Pe&&_n==="race"&&!Oe&&t>=In){let M=_-_s;if(M<-y/2){if(nn===0||Xs){if(nn++,Xs=!1,nn>=2){let L=t-Dl;aa?xs=[]:(L<eo&&(eo=L),S1(L)),aa=!1}else xs=[];Dl=t,nn>ki?(Oe=!0,Nl=t-In,Rt.send({type:"finish"}),Ot.center("\u0424\u0418\u041D\u0418\u0428!",2500,"small")):nn===ki?Ot.center("\u041F\u041E\u0421\u041B\u0415\u0414\u041D\u0418\u0419 \u041A\u0420\u0423\u0413",2e3,"small"):nn>1&&Ot.center(`\u041A\u0420\u0423\u0413 ${nn}`,1500,"small")}}else M>y/2&&nn>0&&(nn--,Xs=!0);Math.abs(_-y/2)<y*.1&&(Xs=!0)}_s=_,cd=nn*y+(nn===0&&_>y/2?_-y:_),Zo=(l*P.proj.t.x+h*P.proj.t.z)*P.fwd<-5?Zo+i:0,vl=Pe&&_n==="race"&&!Oe&&t>In+1500&&n.up&&Math.abs(P.fwd)<2?vl+i:0,Pe&&_n==="race"&&!Oe&&(vl>2||Zo>2.5)&&(vl=Zo=0,Wl(),Ot.message("\u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",1500));let I=Math.abs(P.fwd),E=P.gear,T=.25+.75*Qe.clamp((I-Us[E-1])/(Us[E]-Us[E-1]),0,1);sn.update({rpm:T,gear:E,speed:I,throttle:n.up&&!e&&P.shiftT<=0?1:0,boost:P.boosting,brake:P.braking,skid:m&&P.onRoad?Math.min(1,I/20):0,curb:P.onCurb&&I>5,offroad:g}),Ot.setSpeed(I*3.6,P.nitro,P.boosting,P.nitroLock);let R=Pe&&_n==="race",b=Oe?Nl:Math.max(0,t-In);if(Qf+=i,Qf>.25){Qf=0;let M=W1(),L=M.findIndex(D=>D.me)+1;Ot.setRace(R,L||1,M.length||1,Math.min(Math.max(nn,1),ki),ki,b)}else R&&performance.now()-N0>60&&(N0=performance.now(),O("timer").textContent=gs(b));if(Pe&&t<In+1e3){let M=In-t,L=M>0?Math.min(5,Math.floor((4e3-M)/700)+1):5;Ot.setStartLights(L,M<=0);let D=M>0?`L${L}`:"GO!";D!==Bi&&(Bi=D,sn.beep(M>0?440:880,M>0?.18:.6),M<=0&&Ot.center("GO!",900));let N=M>0&&M<=3e3?String(Math.ceil(M/1e3)):"";N&&N!==D0&&(D0=N,Ot.center(N,950,"count"))}else Bi==="GO!"?(Ot.setStartLights(-1),Bi=""):Zo>1.2&&!Oe?(Bi!=="WRONG"&&Ot.center("\u041D\u0415\u0412\u0415\u0420\u041D\u041E\u0415 \u041D\u0410\u041F\u0420\u0410\u0412\u041B\u0415\u041D\u0418\u0415",0,"warn"),Bi="WRONG"):Bi==="WRONG"&&(Ot.center(""),Bi="");if(jf+=i,jf>=.05){jf=0;let M=L=>Math.round(L*100)/100;Rt.send({type:"state",t:Math.round(so()),p:[M(P.pos.x),M(P.pos.y),M(P.pos.z)],r:Math.round(P.yaw*1e3)/1e3,s:M(P.fwd),prog:cd,n:P.boosting?1:0,b:P.braking?1:0,d:se.mask||void 0,m:Nt.online&&Nt.role==="runner"&&Nt.meter>0?Math.round(Nt.meter*100)/100:void 0})}}function G1(){let i=Math.sin(P.yaw),t=Math.cos(P.yaw),e=0;if(Math.abs(P.fwd)<20)return 0;for(let n of Ne.values()){if(!n.shown)continue;let s=n.x-P.pos.x,r=n.z-P.pos.z,o=Math.hypot(s,r);if(o<3||o>24)continue;let a=(s*i+r*t)/o,c=Math.cos(n.yaw-P.yaw);a>.96&&c>.9&&(e=Math.max(e,1-o/24))}return e}var yd=new Map;function W1(){let i=[];Pe&&i.push({id:Re,name:Vi,color:ti,prog:cd,place:Gl,me:!0});for(let[t,e]of Ne)e.racing&&i.push({id:t,name:e.name,color:e.color,prog:e.prog,place:e.place||0});return i.sort((t,e)=>t.place&&e.place?t.place-e.place:t.place?-1:e.place?1:e.prog-t.prog),yd=_n==="race"&&(Pe||Ke==="race")?new Map(i.map((t,e)=>[t.id,e+1])):new Map,i}function X1(i,t,e){for(let n of Ne.values()){if(!n.shown)continue;let s=t<(n.ghostTill||0)||Math.abs(P.pos.y-n.car.group.position.y)>1.3?null:Nc({x:P.pos.x,z:P.pos.z,yaw:P.yaw},n);if(!s){n.touchT=Math.max(0,(n.touchT||0)-i*2);continue}let{nx:r,nz:o,depth:a}=s,c=Math.min(a,.9)*(1-Math.exp(-i*22));P.pos.x+=r*c,P.pos.z+=o*c;let l=Math.sin(P.yaw),h=Math.cos(P.yaw),u=l*r+h*o,f=Math.abs(u)<.7,d=(P.vx-n.vx)*r+(P.vz-n.vz)*o,m=Math.min(.3,c*.5+Math.max(0,-d)*.012);if(n.bx=Qe.clamp((n.bx||0)-r*m,-.45,.45),n.bz=Qe.clamp((n.bz||0)-o*m,-.45,.45),d<1){let g=d<0?-d*(f?.9:.6):0,p=f?(1-Math.max(0,d))*Math.min(1,i*12):0;P.vx+=r*(g+p),P.vz+=o*(g+p)}let x=Math.sign(h*r-l*o)||1;f&&u<0?P.yaw+=x*Math.min(1,-u*4)*1.3*i:u<=-.7&&e&&(P.vx+=h*x*9*i,P.vz-=l*x*9*i),n.touchT=(n.touchT||0)+i,n.touchT>.8&&e&&Math.hypot(P.vx,P.vz)<10&&(n.ghostTill=t+1500,n.touchT=0),-d>4&&qs.emit(P.pos.x-r*1.05,P.pos.y+.5,P.pos.z-o*1.05,P.vx*.5,P.vz*.5,Math.min(14,Math.round(-d))),-d>zi.from&&(Z0(-d*.8,-r,-o),n.bot&&-d>10&&t>(n.hurtAt||0)&&(n.hurtAt=t+400,n.botLost=(n.botLost||0)|fd(n.yaw,r,o,-d),n.fixAt=t+12e3)),-d>9&&($e=Math.max($e,Math.min(.45,-d/40)),ea<=0&&(sn.burst(-d/35),ea=.35))}}var xg=.5;function q1(i,t){let e=i.buf,n=e[e.length-1],s=n;for(let m=e.length-2;m>=0&&n.t-s.t<90;m--)s=e[m];let r=(n.t-s.t)/1e3,o=Math.min(xg,Math.max(0,(t-n.t)/1e3)),a={x:n.p[0],y:n.p[1],z:n.p[2],r:n.r,s:n.s,n:n.n,b:n.b,vx:0,vz:0};if(r<.02||r>1)return a;let c=(n.p[0]-s.p[0])/r,l=(n.p[2]-s.p[2])/r;if(Math.hypot(c,l)>130)return a;let h=Qe.clamp(Math.atan2(Math.sin(n.r-s.r),Math.cos(n.r-s.r))/r,-2,2),u=h*(r+o)*.5,f=Math.cos(u),d=Math.sin(u);return[c,l]=[c*f+l*d,l*f-c*d],a.x+=c*o,a.z+=l*o,a.r+=h*o,t-n.t<900&&(a.vx=c,a.vz=l),a}function Y1(i,t){for(let e of Ne.values()){let n=e.buf[e.buf.length-1],s=n&&t-(e.seen||n.t)<3e3?q1(e,t):null,r=e.shown;if(e.shown=!!s,e.car.group.visible=e.shown,!s)continue;e.vx=s.vx,e.vz=s.vz;let o=Math.hypot(s.x-(e.x??s.x),s.z-(e.z??s.z));if(!r||e.x===void 0||o>30)e.x=s.x,e.z=s.z,e.yaw=s.r;else{let m=1-Math.exp(-i*9),x=t-n.t<xg*1e3?i:0;e.x+=e.vx*x,e.z+=e.vz*x,e.x+=(s.x-e.x)*m,e.z+=(s.z-e.z)*m;let g=s.r-e.yaw;g=Math.atan2(Math.sin(g),Math.cos(g)),e.yaw+=g*(1-Math.exp(-i*14))}s.x=e.x,s.z=e.z,s.r=e.yaw;let a=Ft.project(s.x,s.z,e.hint);e.hint=a.i;let c=-Math.atan(a.slope*(Math.sin(s.r)*a.t.x+Math.cos(s.r)*a.t.z)),l=e.ride&&(e.ride.air>0||e.ride.ramp>0)?-Math.atan2(e.ride.vy,Math.max(10,Math.abs(s.s))):c,h=e.pitch=(e.pitch??c)+(l-(e.pitch??c))*Math.min(1,i*9);e.bx=(e.bx||0)*Math.exp(-i*4),e.bz=(e.bz||0)*Math.exp(-i*4),s.y=a.y-.3*He(Ye+Rn,Ye+Rn+1.5,Math.abs(a.off));let u=Ft.rampAt(a.i,a.along,a.off);e.ride??(e.ride={}),Wf(e.ride,s.y+u,u,Math.min(i,.05)),e.ground=s.y,s.y=e.ride.y,e.car.group.position.set(s.x+e.bx,s.y,s.z+e.bz),e.car.group.rotation.set(h,s.r,0,"YXZ");let f=Math.hypot(s.x-ee.position.x,s.z-ee.position.z);S0(e.car,f*(Jr?1:2.2)),e.car.tag&&(e.car.tag.visible=f>11&&f<140),$r(e.car,i,s.s,0,!!s.n,!!s.b),e.botLost&&t>e.fixAt&&(e.botLost=0);let d=n.d||e.botLost||0;if(d!==e.car.lost&&$0(e.car,d,s.x,s.y,s.z,e.vx,e.vz),e.prevYaw!==void 0&&i>0){let m=s.r-e.prevYaw;if(m=Math.atan2(Math.sin(m),Math.cos(m)),Math.abs(m/i)>.9&&Math.abs(s.s)>12)for(e.smokeAcc=(e.smokeAcc||0)+i*24;e.smokeAcc>=1;)e.smokeAcc-=1,kn.emit(s.x-Math.sin(s.r)*1.4,s.y,s.z-Math.cos(s.r)*1.4,0,0)}e.prevYaw=s.r}}var B0=0,id=0,sd=0,k0=0;function $1(i){if(Nt.cine){let l=Nt.cine;en.set(l.pos.x+Math.sin(l.a)*l.r,l.pos.y+3.2,l.pos.z+Math.cos(l.a)*l.r);let h=Ft.project(en.x,en.z,P.hint),u=gt+4;if(Math.abs(h.off)>u){let f=Math.sign(h.off)*(Math.abs(h.off)-u);en.x-=h.s.x*f,en.z-=h.s.z*f}ee.position.lerp(en,1-Math.exp(-i*4)),ee.lookAt(l.pos.x,l.pos.y+.8,l.pos.z),ee.fov+=(55-ee.fov)*Math.min(1,i*3),ee.updateProjectionMatrix(),Md(l.pos);return}let t=P.pos,e=Math.abs(P.fwd)>8?Qe.clamp(Math.atan2(P.lat,Math.abs(P.fwd)),-.7,.7):0,n=P.yaw+e*.45-hi;n=Math.atan2(Math.sin(n),Math.cos(n)),hi+=n*(1-Math.exp(-i*5));let s=Math.min(1.3,Math.abs(P.fwd)/Kc),r=Math.sin(P.yaw),o=Math.cos(P.yaw);if(Ul===0){let l=i>0?Qe.clamp((P.fwd-k0)/i,-40,32):0;k0=P.fwd,id+=(l*(l>0?.034:.022)-id)*(1-Math.exp(-i*3.5));let h=5.5+s*.9+id,u=1.9+s*.12;en.set(t.x-Math.sin(hi)*h,t.y+u,t.z-Math.cos(hi)*h);let f=Ft.project(en.x,en.z,P.hint),d=gt-.8;if(Math.abs(f.off)>d){let g=Math.sign(f.off)*(Math.abs(f.off)-d);en.x-=f.s.x*g,en.z-=f.s.z*g}en.y=Math.max(en.y,f.y+1.2),ee.position.lerp(en,1-Math.exp(-i*17));let m=Math.sin(P.yaw+e*.5),x=Math.cos(P.yaw+e*.5);ee.lookAt(t.x+m*5,t.y+1.1,t.z+x*5),sd+=(Qe.clamp(-P.yawV*P.fwd*8e-4,-.035,.035)-sd)*(1-Math.exp(-i*4)),ee.rotateZ(sd)}else ee.position.set(t.x+r*.4,t.y+1.45,t.z+o*.4),ee.lookAt(t.x+r*20,t.y+1,t.z+o*20);if($e>.01){let l=performance.now()/1e3;ee.position.x+=Math.sin(l*47.3)*Math.sin(l*13.1)*$e*.35,ee.position.y+=Math.sin(l*39.7+1.3)*$e*.3,$e*=Math.exp(-i*7)}else $e=0;let a=B0+=((P.boosting?1:0)-B0)*Math.min(1,i*5),c=Ul?Math.min(80,72+s*6+a*4):62+s*s*13+a*9;ee.fov+=(c-ee.fov)*Math.min(1,i*4),ee.updateProjectionMatrix(),Md(t)}var zl=Hl.clone().negate(),vd=new C(0,1,0).cross(zl).normalize(),z0=zl.clone().cross(vd),rd=new C;function Md(i){let t=Jo*2/ad,e=Math.round(i.dot(vd)/t)*t,n=Math.round(i.dot(z0)/t)*t,s=i.dot(zl);rd.copy(vd).multiplyScalar(e).addScaledVector(z0,n).addScaledVector(zl,s),Hn.target.position.copy(rd),Hn.position.copy(rd).addScaledVector(Hl,120)}function Z1(i){let t=jn;t.idle+=i,t.idle>4&&!t.drag&&(t.yaw+=i*.22);let e=innerWidth<innerHeight,n=re?re.group.position:Cl.startPos,s=re?re.group.rotation.y:0,r=innerWidth/innerHeight,o=t.dist*(e?1.35:Math.max(1,1.75/r)),a=s+t.yaw,c=Math.cos(t.pitch)*o;ee.position.set(n.x+Math.sin(a)*c,n.y+.55+Math.sin(t.pitch)*o,n.z+Math.cos(a)*c);let l=document.querySelector("#menu .screen:not([hidden])"),u=(l&&!e?l.getBoundingClientRect().right/innerWidth:0)*Math.tan(ee.fov*Math.PI/360)*r*o;en.set(Math.cos(a),0,-Math.sin(a)).multiplyScalar(-u),ee.lookAt(n.x+en.x,n.y+.6-(e?o*.16:0),n.z+en.z),ee.fov!==45&&(ee.fov=45,ee.updateProjectionMatrix()),re&&$r(re,i,0,0,!1,!1),Md(n)}var Sl=0,wl=0,od=0,H0=0,Ko=0;function K1(i){if(!me||document.hidden||(wl+=i,od++,wl<2))return;let t=wl/od*1e3;if(wl=0,od=0,Sl){t>Sl*.9&&(Qo=!1,Ko=t,ta()),Sl=0;return}let e=Jn;if(Jn===1&&(H0=t),!(Ko&&t<Ko*1.4)){if(Ko=0,Jn<.85&&t>24&&t>H0*.92){if(Hi==="auto"&&!Qo){Qo=!0,Sl=t,Jn=1,ta();return}Ko=t,e=1}else t>24&&Jn>.55?e=Math.max(.55,Jn-.1):t<18&&Jn<1&&(e=Math.min(1,Jn+.05));e!==Jn&&(Jn=e,ta())}}var Vs=[],_g=new Tc;function yg(){requestAnimationFrame(yg);let i=Math.min(_g.getDelta(),1/15);K1(i),R1(i);let t=so(),e=Nt.active?Nt.timeScale:1;if(me&&Ze?(V1(i*e,t),Nt.update(i,P),$1(i)):Z1(i),Y1(i,t),kn.update(i*e),qs.update(i*e),Vl.update(i*e),El.pts.visible=!!El.cfg&&!(me&&P.proj&&Ft.under(P.proj.i)),El.update(i*e,ee.position,!Jr),Il.update(i*e),G0.update(i),me){Vs.length=0,Ze&&Vs.push({x:P.pos.x,y:P.ground??P.pos.y,z:P.pos.z,yaw:P.yaw});for(let r of Ne.values())r.shown&&Vs.push({x:r.x,y:r.ground??r.car.group.position.y,z:r.z,yaw:r.yaw});let s=Nt.car&&Nt.car.group.visible?Nt.car.group.position:null;s&&Vs.push({x:s.x,y:s.y,z:s.z,yaw:Nt.car.group.rotation.y})}else re&&(Vs.length=0,Vs.push({x:re.group.position.x,y:re.group.position.y,z:re.group.position.z,yaw:re.group.rotation.y}));if(v1.update(Vs),_1.update(i,me?Math.abs(P.fwd):0,P.boosting),me){let s=[],r=(a,c)=>yd.has(a)?`${yd.get(a)} ${c}`:c;for(let[a,c]of Ne)c.shown&&s.push({x:c.x,z:c.z,color:c.color,name:r(a,c.name)});let o=Nt.mapDot();o&&s.push(o),Ze&&s.push({x:P.pos.x,z:P.pos.z,color:ti,me:!0,yaw:P.yaw,name:r(Re,Vi)}),Ot.drawMap(s)}di.render(fe,ee);let n=Math.min(1,Math.max(0,(Math.abs(P.fwd)-34)/28));wd&&Jr&&me&&y1.render(di,i,Nt.cine?0:n*.6+(P.boosting?.4:0))}yg();window.__nrReady=!0;})();
