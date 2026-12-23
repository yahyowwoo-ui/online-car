(()=>{var _g=0,Hd=1,yg=2;var Tc=1,vg=2,bi=3,ii=0,an=1,dn=2,ns=0,xr=1,Vd=2,Gd=3,Wd=4,Mg=5,Es=100,bg=101,Sg=102,wg=103,Tg=104,Eg=200,Ag=201,Rg=202,Cg=203,Ch=204,Ih=205,Ig=206,Pg=207,Lg=208,Dg=209,Ng=210,Ug=211,Og=212,Fg=213,Bg=214,Ph=0,Lh=1,Dh=2,Mr=3,Nh=4,Uh=5,Oh=6,Fh=7,Gu=0,kg=1,zg=2,ni=0,Hg=1,Vg=2,Gg=3,Wg=4,Xg=5,qg=6,Yg=7,Xd="attached",$g="detached",lm=300,br=301,Sr=302,Bh=303,kh=304,Ec=306,Rs=1e3,wi=1001,So=1002,qe=1003,Wu=1004;var mr=1005;var on=1006,yo=1007;var ei=1008;var Ai=1009,hm=1010,um=1011,wo=1012,Xu=1013,Cs=1014,qn=1015,No=1016,qu=1017,Yu=1018,wr=1020,fm=35902,dm=1021,pm=1022,Ln=1023,mm=1024,gm=1025,_r=1026,Tr=1027,$u=1028,Zu=1029,xm=1030,Ku=1031;var Ju=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,zh=35840,Hh=35841,Vh=35842,Gh=35843,Wh=36196,Xh=37492,qh=37496,Yh=37808,$h=37809,Zh=37810,Kh=37811,Jh=37812,jh=37813,Qh=37814,tu=37815,eu=37816,nu=37817,iu=37818,su=37819,ru=37820,ou=37821,Ya=36492,au=36494,cu=36495,_m=36283,lu=36284,hu=36285,uu=36286;var Er=2300,Ar=2301,Yl=2302,qd=2400,Yd=2401,$d=2402,Zg=2500;var ym=0,Ac=1,Uo=2,Kg=3200,Jg=3201;var ju=0,jg=1,Qi="",Te="srgb",cn="srgb-linear",Rc="linear",he="srgb";var Ks=7680;var vm=7682;var Mm=514;var Zd=519,Qg=512,tx=513,ex=514,bm=515,nx=516,ix=517,sx=518,rx=519,fu=35044,zr=35048;var Kd="300 es",Ti=2e3,$a=2001,is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=1234567,vo=Math.PI/180,Rr=180/Math.PI;function Yn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Qu(i,t){return(i%t+t)%t}function ox(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ax(i,t,e){return i!==t?(e-i)/(t-i):0}function Mo(i,t,e){return(1-e)*i+e*t}function cx(i,t,e,n){return Mo(i,t,1-Math.exp(-e*n))}function lx(i,t=1){return t-Math.abs(Qu(i,t*2)-t)}function hx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ux(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function dx(i,t){return i+Math.random()*(t-i)}function px(i){return i*(.5-Math.random())}function mx(i){i!==void 0&&(Jd=i);let t=Jd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gx(i){return i*vo}function xx(i){return i*Rr}function _x(i){return(i&i-1)===0&&i!==0}function yx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke={DEG2RAD:vo,RAD2DEG:Rr,generateUUID:Yn,clamp:Xe,euclideanModulo:Qu,mapLinear:ox,inverseLerp:ax,lerp:Mo,damp:cx,pingpong:lx,smoothstep:hx,smootherstep:ux,randInt:fx,randFloat:dx,randFloatSpread:px,seededRandom:mx,degToRad:gx,radToDeg:xx,isPowerOfTwo:_x,ceilPowerOfTwo:yx,floorPowerOfTwo:vx,setQuaternionFromProperEuler:Mx,normalize:le,denormalize:Xn},Rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],P=s[2],E=s[5],T=s[8];return r[0]=o*x+a*y+c*P,r[3]=o*g+a*_+c*E,r[6]=o*p+a*v+c*T,r[1]=l*x+h*y+u*P,r[4]=l*g+h*_+u*E,r[7]=l*p+h*v+u*T,r[2]=f*x+d*y+m*P,r[5]=f*g+d*_+m*E,r[8]=f*p+d*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($l.makeScale(t,e)),this}rotate(t){return this.premultiply($l.makeRotation(-t)),this}translate(t,e){return this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new Ht;function Sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bx(){let i=To("canvas");return i.style.display="block",i}var jd={};function xo(i){i in jd||(jd[i]=!0,console.warn(i))}function Sx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wx(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tx(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var $t={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?Rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qd=[.64,.33,.3,.6,.15,.06],tp=[.2126,.7152,.0722],ep=[.3127,.329],np=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[cn]:{primaries:Qd,whitePoint:ep,transfer:Rc,toXYZ:np,fromXYZ:ip,luminanceCoefficients:tp,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:Qd,whitePoint:ep,transfer:he,toXYZ:np,fromXYZ:ip,luminanceCoefficients:tp,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});var Js,du=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=To("canvas")),Js.width=t.width,Js.height=t.height;let n=Js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ex=0,Za=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?du.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ax=0,ke=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=on,o=ei,a=Ln,c=Ai,l=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Yn(),this.name="",this.source=new Za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=lm;ke.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,P=(p+1)/2,E=(h+f)/4,T=(u+x)/4,C=(m+g)/4;return _>v&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pu=class extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Za(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ka=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mu=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,p*y);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P}let v=a*y;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new R,sp=new Re,Dn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),da.subVectors(this.max,ro),js.subVectors(t.a,ro),Qs.subVectors(t.b,ro),tr.subVectors(t.c,ro),Yi.subVectors(Qs,js),$i.subVectors(tr,Qs),ys.subVectors(js,tr);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-ys.z,ys.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,ys.z,0,-ys.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-ys.y,ys.x,0];return!Jl(e,js,Qs,tr,da)||(e=[1,0,0,0,1,0,0,0,1],!Jl(e,js,Qs,tr,da))?!1:(pa.crossVectors(Yi,$i),e=[pa.x,pa.y,pa.z],Jl(e,js,Qs,tr,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gi=[new R,new R,new R,new R,new R,new R,new R,new R],Vn=new R,fa=new Dn,js=new R,Qs=new R,tr=new R,Yi=new R,$i=new R,ys=new R,ro=new R,da=new R,pa=new R,vs=new R;function Jl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=t.dot(vs),l=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Rx=new Dn,oo=new R,jl=new R,Sn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(jl)),this.expandByPoint(oo.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new R,Ql=new R,ma=new R,Zi=new R,th=new R,ga=new R,eh=new R,Cr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),a=Zi.dot(this.direction),c=-Zi.dot(ma),l=Zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ql).addScaledVector(ma,f),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){th.subVectors(e,t),ga.subVectors(n,t),eh.crossVectors(th,ga);let o=this.direction.dot(eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);let c=a*this.direction.dot(ga.crossVectors(Zi,ga));if(c<0)return null;let l=a*this.direction.dot(th.cross(Zi));if(l<0||c+l>o)return null;let h=-a*Zi.dot(eh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cx,t,Ix)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ki.crossVectors(n,Mn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ki.crossVectors(n,Mn)),Ki.normalize(),xa.crossVectors(Mn,Ki),s[0]=Ki.x,s[4]=xa.x,s[8]=Mn.x,s[1]=Ki.y,s[5]=xa.y,s[9]=Mn.y,s[2]=Ki.z,s[6]=xa.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],P=n[15],E=s[0],T=s[4],C=s[8],S=s[12],M=s[1],L=s[5],D=s[9],N=s[13],W=s[2],$=s[6],q=s[10],et=s[14],X=s[3],rt=s[7],dt=s[11],ot=s[15];return r[0]=o*E+a*M+c*W+l*X,r[4]=o*T+a*L+c*$+l*rt,r[8]=o*C+a*D+c*q+l*dt,r[12]=o*S+a*N+c*et+l*ot,r[1]=h*E+u*M+f*W+d*X,r[5]=h*T+u*L+f*$+d*rt,r[9]=h*C+u*D+f*q+d*dt,r[13]=h*S+u*N+f*et+d*ot,r[2]=m*E+x*M+g*W+p*X,r[6]=m*T+x*L+g*$+p*rt,r[10]=m*C+x*D+g*q+p*dt,r[14]=m*S+x*N+g*et+p*ot,r[3]=y*E+_*M+v*W+P*X,r[7]=y*T+_*L+v*$+P*rt,r[11]=y*C+_*D+v*q+P*dt,r[15]=y*S+_*N+v*et+P*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,P=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,E=e*y+n*_+s*v+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,t[4]=_*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=v*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=P*T,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,_=c*h,v=c*u,P=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*P,s[1]=(d+v)*P,s[2]=(m-_)*P,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+_)*T,s[9]=(g-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===Ti)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===$a)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ti){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,m,x;if(a===Ti)m=(o+r)*u,x=-2*u;else if(a===$a)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new R,Gn=new Tt,Cx=new R(0,0,0),Ix=new R(1,1,1),Ki=new R,xa=new R,Mn=new R,rp=new Tt,op=new Re,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return op.setFromEuler(this),this.setFromQuaternion(op,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Px=0,ap=new R,nr=new Re,_i=new Tt,_a=new R,ao=new R,Lx=new R,Dx=new Re,cp=new R(1,0,0),lp=new R(0,1,0),hp=new R(0,0,1),up={type:"added"},Nx={type:"removed"},ir={type:"childadded",child:null},nh={type:"childremoved",child:null},Se=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Ze,n=new Re,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ht}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(cp,t)}rotateY(t){return this.rotateOnAxis(lp,t)}rotateZ(t){return this.rotateOnAxis(hp,t)}translateOnAxis(t,e){return ap.copy(t).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cp,t)}translateY(t){return this.translateOnAxis(lp,t)}translateZ(t){return this.translateOnAxis(hp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(ao,_a,this.up):_i.lookAt(_a,ao,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(_i),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(up),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nx),nh.child=t,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(up),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,Lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new R(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new R,yi=new R,ih=new R,vi=new R,sr=new R,rr=new R,fp=new R,sh=new R,rh=new R,oh=new R,ah=new ne,ch=new ne,lh=new ne,ts=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),yi.subVectors(n,e),ih.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(yi),c=Wn.dot(ih),l=yi.dot(yi),h=yi.dot(ih),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ah.setScalar(0),ch.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(t,e),ch.fromBufferAttribute(t,n),lh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(ch,r.y),o.addScaledVector(lh,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),yi.subVectors(t,e),Wn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Wn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),sh.subVectors(t,n);let c=sr.dot(sh),l=rr.dot(sh);if(c<=0&&l<=0)return e.copy(n);rh.subVectors(t,s);let h=sr.dot(rh),u=rr.dot(rh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(sr,o);oh.subVectors(t,r);let d=sr.dot(oh),m=rr.dot(oh);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(rr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return fp.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(fp,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ya={h:0,s:0,l:0};function hh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Qu(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hh(o,r,t+1/3),this.g=hh(o,r,t),this.b=hh(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=wm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return $t.fromWorkingColorSpace(rn.copy(this),t),Math.round(Xe(rn.r*255,0,255))*65536+Math.round(Xe(rn.g*255,0,255))*256+Math.round(Xe(rn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Te){$t.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(ya);let n=Mo(Ji.h,ya.h,e),s=Mo(Ji.s,ya.s,e),r=Mo(Ji.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new xt;xt.NAMES=wm;var Ux=0,pn=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Yn(),this.name="",this.blending=xr,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ch&&(n.blendSrc=this.blendSrc),this.blendDst!==Ih&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},we=class extends pn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new R,va=new Rt,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fu&&(t.usage=this.usage),t}};var ja=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ox=0,Pn=new Tt,uh=new Se,or=new R,bn=new Dn,co=new Dn,We=new R,Le=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sm(t)?Qa:ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(bn.min,co.min),bn.expandByPoint(We),We.addVectors(bn.max,co.max),bn.expandByPoint(We)):(bn.expandByPoint(co.min),bn.expandByPoint(co.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(t,l),We.add(or)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new R,c[C]=new R;let l=new R,h=new R,u=new R,f=new Rt,d=new Rt,m=new Rt,x=new R,g=new R;function p(C,S,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[C].add(x),a[S].add(x),a[M].add(x),c[C].add(g),c[S].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,S=y.length;C<S;++C){let M=y[C],L=M.start,D=M.count;for(let N=L,W=L+D;N<W;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new R,v=new R,P=new R,E=new R;function T(C){P.fromBufferAttribute(s,C),E.copy(P);let S=a[C];_.copy(S),_.sub(P.multiplyScalar(P.dot(S))).normalize(),v.crossVectors(E,S);let L=v.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,S=y.length;C<S;++C){let M=y[C],L=M.start,D=M.count;for(let N=L,W=L+D;N<W;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dp=new Tt,Ms=new Cr,Ma=new Sn,pp=new R,ba=new R,Sa=new R,wa=new R,fh=new R,Ta=new R,mp=new R,Ea=new R,jt=class extends Se{constructor(t=new Le,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(fh.fromBufferAttribute(u,t),o?Ta.addScaledVector(fh,h):Ta.addScaledVector(fh.sub(e),h))}e.add(Ta)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(Ma.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Ma,pp)===null||Ms.origin.distanceToSquared(pp)>(t.far-t.near)**2))&&(dp.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(dp),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,P=_;v<P;v+=3){let E=a.getX(v),T=a.getX(v+1),C=a.getX(v+2);s=Aa(this,p,t,n,l,h,u,E,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Aa(this,o,t,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,P=_;v<P;v+=3){let E=v,T=v+1,C=v+2;s=Aa(this,p,t,n,l,h,u,E,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=Aa(this,o,t,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fx(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ii,a),c===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ea);return l<e.near||l>e.far?null:{distance:l,point:Ea.clone(),object:i}}function Aa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ba),i.getVertexPosition(c,Sa),i.getVertexPosition(l,wa);let h=Fx(i,t,e,n,ba,Sa,wa,mp);if(h){let u=new R;ts.getBarycoord(mp,ba,Sa,wa,u),s&&(h.uv=ts.getInterpolatedAttribute(s,a,c,l,u,new Rt)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,c,l,u,new Rt)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new R,materialIndex:0};ts.getNormal(ba,Sa,wa,f.normal),h.face=f,h.barycoord=u}return h}var wn=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function m(x,g,p,y,_,v,P,E,T,C,S){let M=v/T,L=P/C,D=v/2,N=P/2,W=E/2,$=T+1,q=C+1,et=0,X=0,rt=new R;for(let dt=0;dt<q;dt++){let ot=dt*L-N;for(let Vt=0;Vt<$;Vt++){let Qt=Vt*M-D;rt[x]=Qt*y,rt[g]=ot*_,rt[p]=W,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[g]=0,rt[p]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Vt/T),u.push(1-dt/C),et+=1}}for(let dt=0;dt<C;dt++)for(let ot=0;ot<T;ot++){let Vt=f+ot+$*dt,Qt=f+ot+$*(dt+1),Z=f+(ot+1)+$*(dt+1),it=f+(ot+1)+$*dt;c.push(Vt,Qt,it),c.push(Qt,Z,it),X+=6}a.addGroup(d,X,S),d+=X,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Ir(i[e]);for(let s in n)t[s]=n[s]}return t}function Bx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var kx={clone:Ir,merge:fn},zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends pn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=Bx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pr=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new R,gp=new Rt,xp=new Rt,Be=class extends Pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,gp,xp),e.subVectors(xp,gp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,cr=1,gu=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(ar,cr,t,e);s.layers=this.layers,this.add(s);let r=new Be(ar,cr,t,e);r.layers=this.layers,this.add(r);let o=new Be(ar,cr,t,e);o.layers=this.layers,this.add(o);let a=new Be(ar,cr,t,e);a.layers=this.layers,this.add(a);let c=new Be(ar,cr,t,e);c.layers=this.layers,this.add(c);let l=new Be(ar,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},tc=class extends ke{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:br,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xu=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ns});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=on),new gu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dh=new R,Vx=new R,Gx=new Ht,Si=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dh.subVectors(n,e).cross(Vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(dh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gx.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new Sn,Ra=new R,Eo=class{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,g-d,v-p).normalize(),n[1].setComponents(c+r,f+l,g+d,v+p).normalize(),n[2].setComponents(c+o,f+h,g+m,v+y).normalize(),n[3].setComponents(c-o,f-h,g-m,v-y).normalize(),n[4].setComponents(c-a,f-u,g-x,v-_).normalize(),e===Ti)n[5].setComponents(c+a,f+u,g+x,v+_).normalize();else if(e===$a)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Em(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wx(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Tn=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<l;_++){let v=_*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,v=y+l*(p+1),P=y+1+l*(p+1),E=y+1+l*p;d.push(_,v,E),d.push(v,P,E)}this.setIndex(d),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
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
#endif`,jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,t_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p_=`#define PI 3.141592653589793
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
} // validated`,m_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g_=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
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
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,G_=`struct PhysicalMaterial {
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
}`,W_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,by=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Xx,alphahash_pars_fragment:qx,alphamap_fragment:Yx,alphamap_pars_fragment:$x,alphatest_fragment:Zx,alphatest_pars_fragment:Kx,aomap_fragment:Jx,aomap_pars_fragment:jx,batching_pars_vertex:Qx,batching_vertex:t_,begin_vertex:e_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:s_,bumpmap_pars_fragment:r_,clipping_planes_fragment:o_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:l_,color_fragment:h_,color_pars_fragment:u_,color_pars_vertex:f_,color_vertex:d_,common:p_,cube_uv_reflection_fragment:m_,defaultnormal_vertex:g_,displacementmap_pars_vertex:x_,displacementmap_vertex:__,emissivemap_fragment:y_,emissivemap_pars_fragment:v_,colorspace_fragment:M_,colorspace_pars_fragment:b_,envmap_fragment:S_,envmap_common_pars_fragment:w_,envmap_pars_fragment:T_,envmap_pars_vertex:E_,envmap_physical_pars_fragment:F_,envmap_vertex:A_,fog_vertex:R_,fog_pars_vertex:C_,fog_fragment:I_,fog_pars_fragment:P_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:D_,lights_lambert_fragment:N_,lights_lambert_pars_fragment:U_,lights_pars_begin:O_,lights_toon_fragment:B_,lights_toon_pars_fragment:k_,lights_phong_fragment:z_,lights_phong_pars_fragment:H_,lights_physical_fragment:V_,lights_physical_pars_fragment:G_,lights_fragment_begin:W_,lights_fragment_maps:X_,lights_fragment_end:q_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:$_,logdepthbuf_pars_vertex:Z_,logdepthbuf_vertex:K_,map_fragment:J_,map_pars_fragment:j_,map_particle_fragment:Q_,map_particle_pars_fragment:ty,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:oy,morphtarget_vertex:ay,normal_fragment_begin:cy,normal_fragment_maps:ly,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:fy,normalmap_pars_fragment:dy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:xy,opaque_fragment:_y,packing:yy,premultiplied_alpha_fragment:vy,project_vertex:My,dithering_fragment:by,dithering_pars_fragment:Sy,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ay,shadowmap_vertex:Ry,shadowmask_pars_fragment:Cy,skinbase_vertex:Iy,skinning_pars_vertex:Py,skinning_vertex:Ly,skinnormal_vertex:Dy,specularmap_fragment:Ny,specularmap_pars_fragment:Uy,tonemapping_fragment:Oy,tonemapping_pars_fragment:Fy,transmission_fragment:By,transmission_pars_fragment:ky,uv_pars_fragment:zy,uv_pars_vertex:Hy,uv_vertex:Vy,worldpos_vertex:Gy,background_vert:Wy,background_frag:Xy,backgroundCube_vert:qy,backgroundCube_frag:Yy,cube_vert:$y,cube_frag:Zy,depth_vert:Ky,depth_frag:Jy,distanceRGBA_vert:jy,distanceRGBA_frag:Qy,equirect_vert:tv,equirect_frag:ev,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:cv,meshmatcap_frag:lv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:_v,points_frag:yv,shadow_vert:vv,shadow_frag:Mv,sprite_vert:bv,sprite_frag:Sv},at={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ti={basic:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:fn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:fn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:fn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:fn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:fn([at.points,at.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:fn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:fn([at.common,at.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:fn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:fn([at.sprite,at.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:fn([at.common,at.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:fn([at.lights,at.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ti.physical={uniforms:fn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Ca={r:0,b:0,g:0},Ss=new Ze,wv=new Tt;function Tv(i,t,e,n,s,r,o){let a=new xt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=m(y);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===Ec)?(h===void 0&&(h=new jt(new wn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ir(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ss.copy(_.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Ss)),h.material.toneMapped=$t.getTransfer(v.colorSpace)!==he,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new jt(new Tn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ir(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=$t.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Ca,Tm(i)),n.buffers.color.setClear(Ca.r,Ca.g,Ca.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Ev(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,D,N,W){let $=!1,q=u(N,D,L);r!==q&&(r=q,l(r.object)),$=d(M,N,D,W),$&&m(M,N,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(M,L,D,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,D){let N=D.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let $=W[L.id];$===void 0&&($={},W[L.id]=$);let q=$[N];return q===void 0&&(q=f(c()),$[N]=q),q}function f(M){let L=[],D=[],N=[];for(let W=0;W<e;W++)L[W]=0,D[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,L,D,N){let W=r.attributes,$=L.attributes,q=0,et=D.getAttributes();for(let X in et)if(et[X].location>=0){let dt=W[X],ot=$[X];if(ot===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),dt===void 0||dt.attribute!==ot||ot&&dt.data!==ot.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function m(M,L,D,N){let W={},$=L.attributes,q=0,et=D.getAttributes();for(let X in et)if(et[X].location>=0){let dt=$[X];dt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let ot={};ot.attribute=dt,dt&&dt.data&&(ot.data=dt.data),W[X]=ot,q++}r.attributes=W,r.attributesNum=q,r.index=N}function x(){let M=r.newAttributes;for(let L=0,D=M.length;L<D;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let D=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;D[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),W[M]!==L&&(i.vertexAttribDivisor(M,L),W[M]=L)}function y(){let M=r.newAttributes,L=r.enabledAttributes;for(let D=0,N=L.length;D<N;D++)L[D]!==M[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function _(M,L,D,N,W,$,q){q===!0?i.vertexAttribIPointer(M,L,D,W,$):i.vertexAttribPointer(M,L,D,N,W,$)}function v(M,L,D,N){x();let W=N.attributes,$=D.getAttributes(),q=L.defaultAttributeValues;for(let et in $){let X=$[et];if(X.location>=0){let rt=W[et];if(rt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let dt=rt.normalized,ot=rt.itemSize,Vt=t.get(rt);if(Vt===void 0)continue;let Qt=Vt.buffer,Z=Vt.type,it=Vt.bytesPerElement,_t=Z===i.INT||Z===i.UNSIGNED_INT||rt.gpuType===Xu;if(rt.isInterleavedBufferAttribute){let Q=rt.data,wt=Q.stride,At=rt.offset;if(Q.isInstancedInterleavedBuffer){for(let Ct=0;Ct<X.locationSize;Ct++)p(X.location+Ct,Q.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ct=0;Ct<X.locationSize;Ct++)g(X.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Ct=0;Ct<X.locationSize;Ct++)_(X.location+Ct,ot/X.locationSize,Z,dt,wt*it,(At+ot/X.locationSize*Ct)*it,_t)}else{if(rt.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)p(X.location+Q,rt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Q=0;Q<X.locationSize;Q++)g(X.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Q=0;Q<X.locationSize;Q++)_(X.location+Q,ot/X.locationSize,Z,dt,ot*it,ot/X.locationSize*Q*it,_t)}}else if(q!==void 0){let dt=q[et];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(X.location,dt);break;case 3:i.vertexAttrib3fv(X.location,dt);break;case 4:i.vertexAttrib4fv(X.location,dt);break;default:i.vertexAttrib1fv(X.location,dt)}}}}y()}function P(){C();for(let M in n){let L=n[M];for(let D in L){let N=L[D];for(let W in N)h(N[W].object),delete N[W];delete L[D]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let D in L){let N=L[D];for(let W in N)h(N[W].object),delete N[W];delete L[D]}delete n[M.id]}function T(M){for(let L in n){let D=n[L];if(D[M.id]===void 0)continue;let N=D[M.id];for(let W in N)h(N[W].object),delete N[W];delete D[M.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Av(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===No&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ai&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:P,maxSamples:E}}function Cv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Si,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let P=0;P!==_;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Iv(i){let t=new WeakMap;function e(o,a){return a===Bh?o.mapping=br:a===kh&&(o.mapping=Sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bh||a===kh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=class extends Pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gr=4,_p=[.125,.215,.35,.446,.526,.582],As=20,ph=new Lr,yp=new xt,mh=null,gh=0,xh=0,_h=!1,Ts=(1+Math.sqrt(5))/2,lr=1/Ts,vp=[new R(-Ts,lr,0),new R(Ts,lr,0),new R(-lr,0,Ts),new R(lr,0,Ts),new R(0,Ts,-lr),new R(0,Ts,lr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ec=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mh,gh,xh),this._renderer.xr.enabled=_h,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:No,format:Ln,colorSpace:cn,depthBuffer:!1},s=Mp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pv(r)),this._blurMaterial=Lv(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,ph)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(yp),h.toneMapping=ni,h.autoClear=!1;let d=new we({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new jt(new wn,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(yp),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Ia(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===br||t.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ia(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ph)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vp[(s-r-1)%vp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):As;g>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${As}`);let p=[],y=0;for(let T=0;T<As;++T){let C=T/x,S=Math.exp(-C*C/2);p.push(S),T===0?y+=S:T<g&&(y+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[s],P=3*v*(s>_-gr?s-_+gr:0),E=4*(this._cubeSize-v);Ia(e,P,E,3*v,2*v),c.setRenderTarget(e),c.render(u,ph)}};function Pv(i){let t=[],e=[],n=[],s=i,r=i-gr+1+_p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gr?c=_p[o-i+gr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(S,x*m*E),_.set(f,g*m*E);let M=[E,E,E,E,E,E];v.set(M,p*m*E)}let P=new Le;P.setAttribute("position",new Pe(y,x)),P.setAttribute("uv",new Pe(_,g)),P.setAttribute("faceIndex",new Pe(v,p)),t.push(P),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mp(i,t,e){let n=new Ri(i,t,e);return n.texture.mapping=Ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lv(i,t,e){let n=new Float32Array(As),s=new R(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tf(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function bp(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Sp(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function tf(){return`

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
	`}function Dv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Bh||c===kh,h=c===br||c===Sr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ec(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ec(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Nv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uv(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let P=y[_+0],E=y[_+1],T=y[_+2];f.push(P,E,E,T,T,P)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let P=_+0,E=_+1,T=_+2;f.push(P,E,E,T,T,P)}}else return;let g=new(Sm(f)?Qa:ja)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ov(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bv(i,t,e){let n=new WeakMap,s=new ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*P*4*u),T=new Ka(E,v,P,u);T.type=qn,T.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let L=g[M],D=p[M],N=y[M],W=v*P*4*M;for(let $=0;$<L.count;$++){let q=$*C;d===!0&&(s.fromBufferAttribute(L,$),E[W+q+0]=s.x,E[W+q+1]=s.y,E[W+q+2]=s.z,E[W+q+3]=0),m===!0&&(s.fromBufferAttribute(D,$),E[W+q+4]=s.x,E[W+q+5]=s.y,E[W+q+6]=s.z,E[W+q+7]=0),x===!0&&(s.fromBufferAttribute(N,$),E[W+q+8]=s.x,E[W+q+9]=s.y,E[W+q+10]=s.z,E[W+q+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Rt(v,P)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function kv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var nc=class extends ke{constructor(t,e,n,s,r,o,a,c,l,h=_r){if(h!==_r&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_r&&(n=Cs),n===void 0&&h===Tr&&(n=wr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Am=new ke,wp=new nc(1,1),Rm=new Ka,Cm=new mu,Im=new tc,Tp=[],Ep=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cc(i,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),He(e,n)}}function Xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),He(e,n)}}function qv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),He(e,n)}}function Yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function tM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function eM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wp.compareFunction=bm,r=wp):r=Am,e.setTexture2D(t||r,s)}function nM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cm,s)}function iM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Im,s)}function sM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rm,s)}function rM(i){switch(i){case 5126:return zv;case 35664:return Hv;case 35665:return Vv;case 35666:return Gv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return $v;case 35668:case 35672:return Zv;case 35669:case 35673:return Kv;case 5125:return Jv;case 36294:return jv;case 36295:return Qv;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}function oM(i,t){i.uniform1fv(this.addr,t)}function aM(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function cM(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function lM(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function hM(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uM(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fM(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dM(i,t){i.uniform1iv(this.addr,t)}function pM(i,t){i.uniform2iv(this.addr,t)}function mM(i,t){i.uniform3iv(this.addr,t)}function gM(i,t){i.uniform4iv(this.addr,t)}function xM(i,t){i.uniform1uiv(this.addr,t)}function _M(i,t){i.uniform2uiv(this.addr,t)}function yM(i,t){i.uniform3uiv(this.addr,t)}function vM(i,t){i.uniform4uiv(this.addr,t)}function MM(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Am,r[o])}function bM(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cm,r[o])}function SM(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Im,r[o])}function wM(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rm,r[o])}function TM(i){switch(i){case 5126:return oM;case 35664:return aM;case 35665:return cM;case 35666:return lM;case 35674:return hM;case 35675:return uM;case 35676:return fM;case 5124:case 35670:return dM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return xM;case 36294:return _M;case 36295:return yM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return wM}}var _u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rM(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=TM(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Ip(i,t){i.seq.push(t),i.map[t.id]=t}function EM(i,t,e){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ip(e,l===void 0?new _u(a,i,t):new yu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new vu(a),Ip(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);EM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var AM=37297,RM=0;function CM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lp=new Ht;function IM(i){$t._getMatrix(Lp,$t.workingColorSpace,i);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Rc:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+CM(i.getShaderSource(t),o)}else return s}function PM(i,t){let e=IM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function LM(i,t){let e;switch(t){case Hg:e="Linear";break;case Vg:e="Reinhard";break;case Gg:e="Cineon";break;case Wg:e="ACESFilmic";break;case qg:e="AgX";break;case Yg:e="Neutral";break;case Xg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pa=new R;function DM(){$t.getLuminanceCoefficients(Pa);let i=Pa.x.toFixed(4),t=Pa.y.toFixed(4),e=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function UM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function OM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _o(i){return i!==""}function Np(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var FM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(FM,kM)}var BM=new Map;function kM(i,t){let e=Wt[t];if(e===void 0){let n=BM.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mu(e)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(i){return i.replace(zM,HM)}function HM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function VM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function GM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Sr:t="ENVMAP_TYPE_CUBE";break;case Ec:t="ENVMAP_TYPE_CUBE_UV";break}return t}function WM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Sr&&(t="ENVMAP_MODE_REFRACTION"),t}function XM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gu:t="ENVMAP_BLENDING_MULTIPLY";break;case kg:t="ENVMAP_BLENDING_MIX";break;case zg:t="ENVMAP_BLENDING_ADD";break}return t}function qM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function YM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=VM(e),l=GM(e),h=WM(e),u=XM(e),f=qM(e),d=NM(e),m=UM(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_o).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(g=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ni?LM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,PM("linearToOutputTexel",e.outputColorSpace),DM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),o=Mu(o),o=Np(o,e),o=Up(o,e),a=Mu(a),a=Np(a,e),a=Up(a,e),o=Op(o),a=Op(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,P=Pp(s,s.VERTEX_SHADER,_),E=Pp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(P).trim(),W=s.getShaderInfoLog(E).trim(),$=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,E);else{let et=Dp(s,P,"vertex"),X=Dp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+et+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||W==="")&&(q=!1);q&&(L.diagnostics={runnable:$,programLog:D,vertexShader:{log:N,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(P),s.deleteShader(E),C=new vr(s,x),S=OM(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,AM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=RM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var $M=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Su(t),e.set(t,n)),n}},Su=class{constructor(t){this.id=$M++,this.code=t,this.usedTimes=0}};function ZM(i,t,e,n,s,r,o){let a=new Ja,c=new bu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,D,N){let W=D.fog,$=N.geometry,q=S.isMeshStandardMaterial?D.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),X=et&&et.mapping===Ec?et.image.height:null,rt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ot=dt!==void 0?dt.length:0,Vt=0;$.morphAttributes.position!==void 0&&(Vt=1),$.morphAttributes.normal!==void 0&&(Vt=2),$.morphAttributes.color!==void 0&&(Vt=3);let Qt,Z,it,_t;if(rt){let ce=ti[rt];Qt=ce.vertexShader,Z=ce.fragmentShader}else Qt=S.vertexShader,Z=S.fragmentShader,c.update(S),it=c.getVertexShaderID(S),_t=c.getFragmentShaderID(S);let Q=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),At=N.isInstancedMesh===!0,Ct=N.isBatchedMesh===!0,te=!!S.map,Xt=!!S.matcap,pe=!!et,F=!!S.aoMap,hn=!!S.lightMap,qt=!!S.bumpMap,Zt=!!S.normalMap,Pt=!!S.displacementMap,ye=!!S.emissiveMap,It=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,z=S.clearcoat>0,J=S.dispersion>0,tt=S.iridescence>0,K=S.sheen>0,bt=S.transmission>0,lt=b&&!!S.anisotropyMap,pt=z&&!!S.clearcoatMap,Jt=z&&!!S.clearcoatNormalMap,nt=z&&!!S.clearcoatRoughnessMap,mt=tt&&!!S.iridescenceMap,Lt=tt&&!!S.iridescenceThicknessMap,Ut=K&&!!S.sheenColorMap,gt=K&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,Gt=!!S.specularColorMap,me=!!S.specularIntensityMap,U=bt&&!!S.transmissionMap,ct=bt&&!!S.thicknessMap,Y=!!S.gradientMap,j=!!S.alphaMap,ft=S.alphaTest>0,ht=!!S.alphaHash,kt=!!S.extensions,Ae=ni;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let nn={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:Qt,fragmentShader:Z,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&N._colorsTexture!==null,instancing:At,instancingColor:At&&N.instanceColor!==null,instancingMorph:At&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:cn,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:Xt,envMap:pe,envMapMode:pe&&et.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:hn,bumpMap:qt,normalMap:Zt,displacementMap:f&&Pt,emissiveMap:ye,normalMapObjectSpace:Zt&&S.normalMapType===jg,normalMapTangentSpace:Zt&&S.normalMapType===ju,metalnessMap:It,roughnessMap:A,anisotropy:b,anisotropyMap:lt,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:tt,iridescenceMap:mt,iridescenceThicknessMap:Lt,sheen:K,sheenColorMap:Ut,sheenRoughnessMap:gt,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:me,transmission:bt,transmissionMap:U,thicknessMap:ct,gradientMap:Y,opaque:S.transparent===!1&&S.blending===xr&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:ht,combine:S.combine,mapUv:te&&x(S.map.channel),aoMapUv:F&&x(S.aoMap.channel),lightMapUv:hn&&x(S.lightMap.channel),bumpMapUv:qt&&x(S.bumpMap.channel),normalMapUv:Zt&&x(S.normalMap.channel),displacementMapUv:Pt&&x(S.displacementMap.channel),emissiveMapUv:ye&&x(S.emissiveMap.channel),metalnessMapUv:It&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:lt&&x(S.anisotropyMap.channel),clearcoatMapUv:pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(S.sheenRoughnessMap.channel),specularMapUv:Kt&&x(S.specularMap.channel),specularColorMapUv:Gt&&x(S.specularColorMap.channel),specularIntensityMapUv:me&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:j&&x(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Zt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(te||j),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:N.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&$t.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&$t.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nn.vertexUv1s=l.has(1),nn.vertexUv2s=l.has(2),nn.vertexUv3s=l.has(3),l.clear(),nn}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=m[S.type],L;if(M){let D=ti[M];L=kx.clone(D.uniforms)}else L=S.uniforms;return L}function P(S,M){let L;for(let D=0,N=h.length;D<N;D++){let W=h[D];if(W.cacheKey===M){L=W,++L.usedTimes;break}}return L===void 0&&(L=new YM(i,M,S,r),h.push(L)),L}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function KM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function JM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||JM),n.length>1&&n.sort(f||Bp),s.length>1&&s.sort(f||Bp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kp,i.set(n,[o])):s>=r.length?(o=new kp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function QM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new xt};break;case"SpotLight":e={position:new R,direction:new R,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function tb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eb=0;function nb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ib(i){let t=new QM,e=tb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new Tt,o=new Tt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,P=0,E=0,T=0;l.sort(nb);for(let S=0,M=l.length;S<M;S++){let L=l[S],D=L.color,N=L.intensity,W=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],N);T++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,X=e.get(L);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=q,d++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(D).multiplyScalar(N),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[x]=q;let et=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,et.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=et.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=$,v++}x++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(D).multiplyScalar(N),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=q,g++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let et=L.shadow,X=e.get(L);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,X.shadowCameraNear=et.camera.near,X.shadowCameraFar=et.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=q,m++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(N),q.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==P||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=P,C.numLightProbes=T,n.version=eb++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function zp(i){let t=new ib(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zp(i),t.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var wu=class extends pn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tu=class extends pn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`;function ab(i,t,e){let n=new Eo,s=new Rt,r=new Rt,o=new ne,a=new wu({depthPacking:Jg}),c=new Tu,l={},h=e.maxTextureSize,u={[ii]:an,[an]:ii,[dn]:dn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:rb,fragmentShader:ob}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Le;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let p=this.type;this.render=function(E,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ns),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==bi&&this.type===bi,W=p===bi&&this.type!==bi;for(let $=0,q=E.length;$<q;$++){let et=E[$],X=et.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let rt=X.getFrameExtents();if(s.multiply(rt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||N===!0||W===!0){let ot=this.type!==bi?{minFilter:qe,magFilter:qe}:{};X.map!==null&&X.map.dispose(),X.map=new Ri(s.x,s.y,ot),X.map.texture.name=et.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let dt=X.getViewportCount();for(let ot=0;ot<dt;ot++){let Vt=X.getViewport(ot);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),D.viewport(o),X.updateMatrices(et,ot),n=X.getFrustum(),v(T,C,X.camera,et,this.type)}X.isPointLightShadow!==!0&&this.type===bi&&y(X,C),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,L)};function y(E,T){let C=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ri(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,C,d,x,null)}function _(E,T,C,S){let M=null,L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=M.uuid,N=T.uuid,W=l[D];W===void 0&&(W={},l[D]=W);let $=W[N];$===void 0&&($=M.clone(),W[N]=$,T.addEventListener("dispose",P)),M=$}if(M.visible=T.visible,M.wireframe=T.wireframe,S===bi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=C}return M}function v(E,T,C,S,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===bi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let N=t.update(E),W=E.material;if(Array.isArray(W)){let $=N.groups;for(let q=0,et=$.length;q<et;q++){let X=$[q],rt=W[X.materialIndex];if(rt&&rt.visible){let dt=_(E,rt,S,M);E.onBeforeShadow(i,E,T,C,N,dt,X),i.renderBufferDirect(C,null,N,dt,E,X),E.onAfterShadow(i,E,T,C,N,dt,X)}}}else if(W.visible){let $=_(E,W,S,M);E.onBeforeShadow(i,E,T,C,N,$,null),i.renderBufferDirect(C,null,N,$,E,null),E.onAfterShadow(i,E,T,C,N,$,null)}}let D=E.children;for(let N=0,W=D.length;N<W;N++)v(D[N],T,C,S,M)}function P(E){E.target.removeEventListener("dispose",P);for(let C in l){let S=l[C],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var cb={[Ph]:Lh,[Dh]:Oh,[Nh]:Fh,[Mr]:Uh,[Lh]:Ph,[Oh]:Dh,[Fh]:Nh,[Uh]:Mr};function lb(i,t){function e(){let U=!1,ct=new ne,Y=null,j=new ne(0,0,0,0);return{setMask:function(ft){Y!==ft&&!U&&(i.colorMask(ft,ft,ft,ft),Y=ft)},setLocked:function(ft){U=ft},setClear:function(ft,ht,kt,Ae,nn){nn===!0&&(ft*=Ae,ht*=Ae,kt*=Ae),ct.set(ft,ht,kt,Ae),j.equals(ct)===!1&&(i.clearColor(ft,ht,kt,Ae),j.copy(ct))},reset:function(){U=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,Y=null,j=null,ft=null;return{setReversed:function(ht){if(ct!==ht){let kt=t.get("EXT_clip_control");ct?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=ft;ft=null,this.setClear(Ae)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?Q(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!U&&(i.depthMask(ht),Y=ht)},setFunc:function(ht){if(ct&&(ht=cb[ht]),j!==ht){switch(ht){case Ph:i.depthFunc(i.NEVER);break;case Lh:i.depthFunc(i.ALWAYS);break;case Dh:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Nh:i.depthFunc(i.EQUAL);break;case Uh:i.depthFunc(i.GEQUAL);break;case Oh:i.depthFunc(i.GREATER);break;case Fh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ht}},setLocked:function(ht){U=ht},setClear:function(ht){ft!==ht&&(ct&&(ht=1-ht),i.clearDepth(ht),ft=ht)},reset:function(){U=!1,Y=null,j=null,ft=null,ct=!1}}}function s(){let U=!1,ct=null,Y=null,j=null,ft=null,ht=null,kt=null,Ae=null,nn=null;return{setTest:function(ce){U||(ce?Q(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ce){ct!==ce&&!U&&(i.stencilMask(ce),ct=ce)},setFunc:function(ce,zn,pi){(Y!==ce||j!==zn||ft!==pi)&&(i.stencilFunc(ce,zn,pi),Y=ce,j=zn,ft=pi)},setOp:function(ce,zn,pi){(ht!==ce||kt!==zn||Ae!==pi)&&(i.stencilOp(ce,zn,pi),ht=ce,kt=zn,Ae=pi)},setLocked:function(ce){U=ce},setClear:function(ce){nn!==ce&&(i.clearStencil(ce),nn=ce)},reset:function(){U=!1,ct=null,Y=null,j=null,ft=null,ht=null,kt=null,Ae=null,nn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,P=null,E=null,T=new xt(0,0,0),C=0,S=!1,M=null,L=null,D=null,N=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,et=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=et>=2);let rt=null,dt={},ot=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Qt=new ne().fromArray(ot),Z=new ne().fromArray(Vt);function it(U,ct,Y,j){let ft=new Uint8Array(4),ht=i.createTexture();i.bindTexture(U,ht),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<Y;kt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ct+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ht}let _t={};_t[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Mr),qt(!1),Zt(Hd),Q(i.CULL_FACE),F(ns);function Q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function At(U,ct){return u[U]!==ct?(i.bindFramebuffer(U,ct),u[U]=ct,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ct(U,ct){let Y=d,j=!1;if(U){Y=f.get(ct),Y===void 0&&(Y=[],f.set(ct,Y));let ft=U.textures;if(Y.length!==ft.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,kt=ft.length;ht<kt;ht++)Y[ht]=i.COLOR_ATTACHMENT0+ht;Y.length=ft.length,j=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,j=!0);j&&i.drawBuffers(Y)}function te(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let Xt={[Es]:i.FUNC_ADD,[bg]:i.FUNC_SUBTRACT,[Sg]:i.FUNC_REVERSE_SUBTRACT};Xt[wg]=i.MIN,Xt[Tg]=i.MAX;let pe={[Eg]:i.ZERO,[Ag]:i.ONE,[Rg]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Ng]:i.SRC_ALPHA_SATURATE,[Lg]:i.DST_COLOR,[Ig]:i.DST_ALPHA,[Cg]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[Dg]:i.ONE_MINUS_DST_COLOR,[Pg]:i.ONE_MINUS_DST_ALPHA,[Ug]:i.CONSTANT_COLOR,[Og]:i.ONE_MINUS_CONSTANT_COLOR,[Fg]:i.CONSTANT_ALPHA,[Bg]:i.ONE_MINUS_CONSTANT_ALPHA};function F(U,ct,Y,j,ft,ht,kt,Ae,nn,ce){if(U===ns){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),U!==Mg){if(U!==g||ce!==S){if((p!==Es||v!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,v=Es),ce)switch(U){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vd:i.blendFunc(i.ONE,i.ONE);break;case Gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,P=null,E=null,T.set(0,0,0),C=0,g=U,S=ce}return}ft=ft||ct,ht=ht||Y,kt=kt||j,(ct!==p||ft!==v)&&(i.blendEquationSeparate(Xt[ct],Xt[ft]),p=ct,v=ft),(Y!==y||j!==_||ht!==P||kt!==E)&&(i.blendFuncSeparate(pe[Y],pe[j],pe[ht],pe[kt]),y=Y,_=j,P=ht,E=kt),(Ae.equals(T)===!1||nn!==C)&&(i.blendColor(Ae.r,Ae.g,Ae.b,nn),T.copy(Ae),C=nn),g=U,S=!1}function hn(U,ct){U.side===dn?wt(i.CULL_FACE):Q(i.CULL_FACE);let Y=U.side===an;ct&&(Y=!Y),qt(Y),U.blending===xr&&U.transparent===!1?F(ns):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let j=U.stencilWrite;a.setTest(j),j&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Zt(U){U!==_g?(Q(i.CULL_FACE),U!==L&&(U===Hd?i.cullFace(i.BACK):U===yg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),L=U}function Pt(U){U!==D&&(q&&i.lineWidth(U),D=U)}function ye(U,ct,Y){U?(Q(i.POLYGON_OFFSET_FILL),(N!==ct||W!==Y)&&(i.polygonOffset(ct,Y),N=ct,W=Y)):wt(i.POLYGON_OFFSET_FILL)}function It(U){U?Q(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+$-1),rt!==U&&(i.activeTexture(U),rt=U)}function b(U,ct,Y){Y===void 0&&(rt===null?Y=i.TEXTURE0+$-1:Y=rt);let j=dt[Y];j===void 0&&(j={type:void 0,texture:void 0},dt[Y]=j),(j.type!==U||j.texture!==ct)&&(rt!==Y&&(i.activeTexture(Y),rt=Y),i.bindTexture(U,ct||_t[U]),j.type=U,j.texture=ct)}function z(){let U=dt[rt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(U){Qt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Qt.copy(U))}function gt(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Kt(U,ct){let Y=l.get(ct);Y===void 0&&(Y=new WeakMap,l.set(ct,Y));let j=Y.get(U);j===void 0&&(j=i.getUniformBlockIndex(ct,U.name),Y.set(U,j))}function Gt(U,ct){let j=l.get(ct).get(U);c.get(ct)!==j&&(i.uniformBlockBinding(ct,j,U.__bindingPointIndex),c.set(ct,j))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,dt={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,P=null,E=null,T=new xt(0,0,0),C=0,S=!1,M=null,L=null,D=null,N=null,W=null,Qt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:wt,bindFramebuffer:At,drawBuffers:Ct,useProgram:te,setBlending:F,setMaterial:hn,setFlipSided:qt,setCullFace:Zt,setLineWidth:Pt,setPolygonOffset:ye,setScissorTest:It,activeTexture:A,bindTexture:b,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:mt,texImage3D:Lt,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:Jt,texStorage3D:nt,texSubImage2D:K,texSubImage3D:bt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Ut,viewport:gt,reset:me}}function Hp(i,t,e,n){let s=hb(n);switch(e){case dm:return i*t;case mm:return i*t;case gm:return i*t*2;case $u:return i*t/s.components*s.byteLength;case Zu:return i*t/s.components*s.byteLength;case xm:return i*t*2/s.components*s.byteLength;case Ku:return i*t*2/s.components*s.byteLength;case pm:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Ju:return i*t*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hh:case Gh:return Math.max(i,16)*Math.max(t,8)/4;case zh:case Vh:return Math.max(i,8)*Math.max(t,8)/2;case Wh:case Xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $h:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case au:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _m:case lu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hu:case uu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hb(i){switch(i){case Ai:case hm:return{byteLength:1,components:1};case wo:case um:case No:return{byteLength:2,components:1};case qu:case Yu:return{byteLength:2,components:4};case Cs:case Xu:case qn:return{byteLength:4,components:1};case fm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ub(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return d?new OffscreenCanvas(A,b):To("canvas")}function x(A,b,z){let J=1,tt=It(A);if((tt.width>z||tt.height>z)&&(J=z/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(J*tt.width),bt=Math.floor(J*tt.height);u===void 0&&(u=m(K,bt));let lt=b?m(K,bt):u;return lt.width=K,lt.height=bt,lt.getContext("2d").drawImage(A,0,0,K,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+bt+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,b,z,J,tt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),b===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){let bt=tt?Rc:$t.getTransfer(J);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=bt===he?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(A,b){let z;return A?b===null||b===Cs||b===wr?z=i.DEPTH24_STENCIL8:b===qn?z=i.DEPTH32F_STENCIL8:b===wo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cs||b===wr?z=i.DEPTH_COMPONENT24:b===qn?z=i.DEPTH_COMPONENT32F:b===wo&&(z=i.DEPTH_COMPONENT16),z}function P(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==on?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){let b=A.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function T(A){let b=A.target;b.removeEventListener("dispose",T),M(b)}function C(A){let b=n.get(A);if(b.__webglInit===void 0)return;let z=A.source,J=f.get(z);if(J){let tt=J[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(A),Object.keys(J).length===0&&f.delete(z)}n.remove(A)}function S(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let z=A.source,J=f.get(z);delete J[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let tt=0;tt<b.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=A.textures;for(let J=0,tt=z.length;J<tt;J++){let K=n.get(z[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(A)}let L=0;function D(){L=0}function N(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function W(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function $(A,b){let z=n.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,A,b);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function q(A,b){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function et(A,b){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function X(A,b){let z=n.get(A);if(A.version>0&&z.__version!==A.version){it(z,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let rt={[Rs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},dt={[qe]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ot={[Qg]:i.NEVER,[rx]:i.ALWAYS,[tx]:i.LESS,[bm]:i.LEQUAL,[ex]:i.EQUAL,[sx]:i.GEQUAL,[nx]:i.GREATER,[ix]:i.NOTEQUAL};function Vt(A,b){if(b.type===qn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===on||b.magFilter===yo||b.magFilter===mr||b.magFilter===ei||b.minFilter===on||b.minFilter===yo||b.minFilter===mr||b.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,rt[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,rt[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,rt[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,dt[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qe||b.minFilter!==mr&&b.minFilter!==ei||b.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Qt(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,tt=f.get(J);tt===void 0&&(tt={},f.set(J,tt));let K=W(b);if(K!==A.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[K].usedTimes++;let bt=tt[A.__cacheKey];bt!==void 0&&(tt[A.__cacheKey].usedTimes--,bt.usedTimes===0&&S(b)),A.__cacheKey=K,A.__webglTexture=tt[K].texture}return z}function Z(A,b,z){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let tt=Qt(A,b),K=b.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+z);let bt=n.get(K);if(K.version!==bt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let lt=$t.getPrimaries($t.workingColorSpace),pt=b.colorSpace===Qi?null:$t.getPrimaries(b.colorSpace),Jt=b.colorSpace===Qi||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let nt=x(b.image,!1,s.maxTextureSize);nt=ye(b,nt);let mt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),Ut=_(b.internalFormat,mt,Lt,b.colorSpace,b.isVideoTexture);Vt(J,b);let gt,Kt=b.mipmaps,Gt=b.isVideoTexture!==!0,me=bt.__version===void 0||tt===!0,U=K.dataReady,ct=P(b,nt);if(b.isDepthTexture)Ut=v(b.format===Tr,b.type),me&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ut,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,nt.width,nt.height,0,mt,Lt,null));else if(b.isDataTexture)if(Kt.length>0){Gt&&me&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,Kt[0].width,Kt[0].height);for(let Y=0,j=Kt.length;Y<j;Y++)gt=Kt[Y],Gt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,gt.width,gt.height,mt,Lt,gt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,gt.width,gt.height,0,mt,Lt,gt.data);b.generateMipmaps=!1}else Gt?(me&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,nt.width,nt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,mt,Lt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,nt.width,nt.height,0,mt,Lt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,Kt[0].width,Kt[0].height,nt.depth);for(let Y=0,j=Kt.length;Y<j;Y++)if(gt=Kt[Y],b.format!==Ln)if(mt!==null)if(Gt){if(U)if(b.layerUpdates.size>0){let ft=Hp(gt.width,gt.height,b.format,b.type);for(let ht of b.layerUpdates){let kt=gt.data.subarray(ht*ft/gt.data.BYTES_PER_ELEMENT,(ht+1)*ft/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ht,gt.width,gt.height,1,mt,kt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,gt.width,gt.height,nt.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,gt.width,gt.height,nt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,gt.width,gt.height,nt.depth,mt,Lt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,gt.width,gt.height,nt.depth,0,mt,Lt,gt.data)}else{Gt&&me&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,Kt[0].width,Kt[0].height);for(let Y=0,j=Kt.length;Y<j;Y++)gt=Kt[Y],b.format!==Ln?mt!==null?Gt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ut,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,gt.width,gt.height,mt,Lt,gt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,gt.width,gt.height,0,mt,Lt,gt.data)}else if(b.isDataArrayTexture)if(Gt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,nt.width,nt.height,nt.depth),U)if(b.layerUpdates.size>0){let Y=Hp(nt.width,nt.height,b.format,b.type);for(let j of b.layerUpdates){let ft=nt.data.subarray(j*Y/nt.data.BYTES_PER_ELEMENT,(j+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,mt,Lt,ft)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,nt.width,nt.height,nt.depth,0,mt,Lt,nt.data);else if(b.isData3DTexture)Gt?(me&&e.texStorage3D(i.TEXTURE_3D,ct,Ut,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,nt.width,nt.height,nt.depth,0,mt,Lt,nt.data);else if(b.isFramebufferTexture){if(me)if(Gt)e.texStorage2D(i.TEXTURE_2D,ct,Ut,nt.width,nt.height);else{let Y=nt.width,j=nt.height;for(let ft=0;ft<ct;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ut,Y,j,0,mt,Lt,null),Y>>=1,j>>=1}}else if(Kt.length>0){if(Gt&&me){let Y=It(Kt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Ut,Y.width,Y.height)}for(let Y=0,j=Kt.length;Y<j;Y++)gt=Kt[Y],Gt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,mt,Lt,gt):e.texImage2D(i.TEXTURE_2D,Y,Ut,mt,Lt,gt);b.generateMipmaps=!1}else if(Gt){if(me){let Y=It(nt);e.texStorage2D(i.TEXTURE_2D,ct,Ut,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,mt,Lt,nt);g(b)&&p(J),bt.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function it(A,b,z){if(b.image.length!==6)return;let J=Qt(A,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+z);let bt=$t.getPrimaries($t.workingColorSpace),lt=b.colorSpace===Qi?null:$t.getPrimaries(b.colorSpace),pt=b.colorSpace===Qi||bt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let j=0;j<6;j++)!Jt&&!nt?mt[j]=x(b.image[j],!0,s.maxCubemapSize):mt[j]=nt?b.image[j].image:b.image[j],mt[j]=ye(b,mt[j]);let Lt=mt[0],Ut=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Kt=_(b.internalFormat,Ut,gt,b.colorSpace),Gt=b.isVideoTexture!==!0,me=K.__version===void 0||J===!0,U=tt.dataReady,ct=P(b,Lt);Vt(i.TEXTURE_CUBE_MAP,b);let Y;if(Jt){Gt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Kt,Lt.width,Lt.height);for(let j=0;j<6;j++){Y=mt[j].mipmaps;for(let ft=0;ft<Y.length;ft++){let ht=Y[ft];b.format!==Ln?Ut!==null?Gt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ht.width,ht.height,Ut,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Kt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ht.width,ht.height,Ut,gt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Kt,ht.width,ht.height,0,Ut,gt,ht.data)}}}else{if(Y=b.mipmaps,Gt&&me){Y.length>0&&ct++;let j=It(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Kt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt[j].width,mt[j].height,Ut,gt,mt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,mt[j].width,mt[j].height,0,Ut,gt,mt[j].data);for(let ft=0;ft<Y.length;ft++){let kt=Y[ft].image[j].image;Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,kt.width,kt.height,Ut,gt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Kt,kt.width,kt.height,0,Ut,gt,kt.data)}}else{Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut,gt,mt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,Ut,gt,mt[j]);for(let ft=0;ft<Y.length;ft++){let ht=Y[ft];Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Ut,gt,ht.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Kt,Ut,gt,ht.image[j])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function _t(A,b,z,J,tt,K){let bt=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),pt=_(z.internalFormat,bt,lt,z.colorSpace),Jt=n.get(b),nt=n.get(z);if(nt.__renderTarget=b,!Jt.__hasExternalTextures){let mt=Math.max(1,b.width>>K),Lt=Math.max(1,b.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,pt,mt,Lt,b.depth,0,bt,lt,null):e.texImage2D(tt,K,pt,mt,Lt,0,bt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Zt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,nt.__webglTexture,0,qt(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(A,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let J=b.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=v(b.stencilBuffer,tt),bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=qt(b);Zt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,K,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,A)}else{let J=b.textures;for(let tt=0;tt<J.length;tt++){let K=J[tt],bt=r.convert(K.format,K.colorSpace),lt=r.convert(K.type),pt=_(K.internalFormat,bt,lt,K.colorSpace),Jt=qt(b);z&&Zt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,pt,b.width,b.height):Zt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let tt=J.__webglTexture,K=qt(b);if(b.depthTexture.format===_r)Zt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Tr)Zt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function At(A){let b=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");wt(b.__webglFramebuffer,A)}else if(z){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),Q(b.__webglDepthbuffer[J],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Q(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(A,b,z){let J=n.get(A);b!==void 0&&_t(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&At(A)}function te(A){let b=A.texture,z=n.get(A),J=n.get(b);A.addEventListener("dispose",T);let tt=A.textures,K=A.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let pt=0;pt<b.mipmaps.length;pt++)z.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else z.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)z.__webglFramebuffer[lt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let lt=0,pt=tt.length;lt<pt;lt++){let Jt=n.get(tt[lt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Zt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let pt=tt[lt];z.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);let Jt=r.convert(pt.format,pt.colorSpace),nt=r.convert(pt.type),mt=_(pt.internalFormat,Jt,nt,pt.colorSpace,A.isXRRenderTarget===!0),Lt=qt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)_t(z.__webglFramebuffer[lt][pt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else _t(z.__webglFramebuffer[lt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let lt=0,pt=tt.length;lt<pt;lt++){let Jt=tt[lt],nt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Vt(i.TEXTURE_2D,Jt),_t(z.__webglFramebuffer,A,Jt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),g(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),Vt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)_t(z.__webglFramebuffer[pt],A,b,i.COLOR_ATTACHMENT0,lt,pt);else _t(z.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,lt,0);g(b)&&p(lt),e.unbindTexture()}A.depthBuffer&&At(A)}function Xt(A){let b=A.textures;for(let z=0,J=b.length;z<J;z++){let tt=b[z];if(g(tt)){let K=y(A),bt=n.get(tt).__webglTexture;e.bindTexture(K,bt),p(K),e.unbindTexture()}}}let pe=[],F=[];function hn(A){if(A.samples>0){if(Zt(A)===!1){let b=A.textures,z=A.width,J=A.height,tt=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(A),lt=b.length>1;if(lt)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let Jt=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,tt,i.NEAREST),c===!0&&(pe.length=0,F.length=0,pe.push(i.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(pe.push(K),F.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let Jt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function qt(A){return Math.min(s.maxSamples,A.samples)}function Zt(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function ye(A,b){let z=A.colorSpace,J=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==cn&&z!==Qi&&($t.getTransfer(z)===he?(J!==Ln||tt!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function It(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=et,this.setTextureCube=X,this.rebindTextures=Ct,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Zt}function fb(i,t){function e(n,s=Qi){let r,o=$t.getTransfer(s);if(n===Ai)return i.UNSIGNED_BYTE;if(n===qu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hm)return i.BYTE;if(n===um)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===Xu)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===No)return i.HALF_FLOAT;if(n===dm)return i.ALPHA;if(n===pm)return i.RGB;if(n===Ln)return i.RGBA;if(n===mm)return i.LUMINANCE;if(n===gm)return i.LUMINANCE_ALPHA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===$u)return i.RED;if(n===Zu)return i.RED_INTEGER;if(n===xm)return i.RG;if(n===Ku)return i.RG_INTEGER;if(n===Ju)return i.RGBA_INTEGER;if(n===Ga||n===Wa||n===Xa||n===qa)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zh||n===Hh||n===Vh||n===Gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wh||n===Xh||n===qh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wh||n===Xh)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yh||n===$h||n===Zh||n===Kh||n===Jh||n===jh||n===Qh||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===ou)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$h)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===iu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===su)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ru)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===au||n===cu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_m||n===lu||n===hu||n===uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Eu=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},db={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(db)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new Au,g=e.getContextAttributes(),p=null,y=null,_=[],v=[],P=new Rt,E=null,T=new Be;T.viewport=new ne;let C=new Be;C.viewport=new ne;let S=[T,C],M=new Eu,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=_[Z];return it===void 0&&(it=new bo,_[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=_[Z];return it===void 0&&(it=new bo,_[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=_[Z];return it===void 0&&(it=new bo,_[Z]=it),it.getHandSpace()};function N(Z){let it=v.indexOf(Z.inputSource);if(it===-1)return;let _t=_[it];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,l||o),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<_.length;Z++){let it=v[Z];it!==null&&(v[Z]=null,_[Z].disconnect(it))}L=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ri(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,_t=null,Q=null;g.depth&&(Q=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?Tr:_r,_t=g.stencil?wr:Cs);let wt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ri(f.textureWidth,f.textureHeight,{format:Ln,type:Ai,depthTexture:new nc(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Z){for(let it=0;it<Z.removed.length;it++){let _t=Z.removed[it],Q=v.indexOf(_t);Q>=0&&(v[Q]=null,_[Q].disconnect(_t))}for(let it=0;it<Z.added.length;it++){let _t=Z.added[it],Q=v.indexOf(_t);if(Q===-1){for(let At=0;At<_.length;At++)if(At>=v.length){v.push(_t),Q=At;break}else if(v[At]===null){v[At]=_t,Q=At;break}if(Q===-1)break}let wt=_[Q];wt&&wt.connect(_t)}}let q=new R,et=new R;function X(Z,it,_t){q.setFromMatrixPosition(it.matrixWorld),et.setFromMatrixPosition(_t.matrixWorld);let Q=q.distanceTo(et),wt=it.projectionMatrix.elements,At=_t.projectionMatrix.elements,Ct=wt[14]/(wt[10]-1),te=wt[14]/(wt[10]+1),Xt=(wt[9]+1)/wt[5],pe=(wt[9]-1)/wt[5],F=(wt[8]-1)/wt[0],hn=(At[8]+1)/At[0],qt=Ct*F,Zt=Ct*hn,Pt=Q/(-F+hn),ye=Pt*-F;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ye),Z.translateZ(Pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),wt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let It=Ct+Pt,A=te+Pt,b=qt-ye,z=Zt+(Q-ye),J=Xt*te/A*It,tt=pe*te/A*It;Z.projectionMatrix.makePerspective(b,z,J,tt,It,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,_t=Z.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),M.near=C.near=T.near=it,M.far=C.far=T.far=_t,(L!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,D=M.far),T.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let Q=Z.parent,wt=M.cameras;rt(M,Q);for(let At=0;At<wt.length;At++)rt(wt[At],Q);wt.length===2?X(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),dt(Z,M,Q)};function dt(Z,it,_t){_t===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Rr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ot=null;function Vt(Z,it){if(h=it.getViewerPose(l||o),m=it,h!==null){let _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Q=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,Q=!0);for(let At=0;At<_t.length;At++){let Ct=_t[At],te=null;if(d!==null)te=d.getViewport(Ct);else{let pe=u.getViewSubImage(f,Ct);te=pe.viewport,At===0&&(t.setRenderTargetTextures(y,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(y))}let Xt=S[At];Xt===void 0&&(Xt=new Be,Xt.layers.enable(At),Xt.viewport=new ne,S[At]=Xt),Xt.matrix.fromArray(Ct.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Ct.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(te.x,te.y,te.width,te.height),At===0&&(M.matrix.copy(Xt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Q===!0&&M.cameras.push(Xt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let At=u.getDepthInformation(_t[0]);At&&At.isValid&&At.texture&&x.init(t,At,s.renderState)}}for(let _t=0;_t<_.length;_t++){let Q=v[_t],wt=_[_t];Q!==null&&wt!==void 0&&wt.update(Q,it,l||o)}ot&&ot(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}let Qt=new Em;Qt.setAnimationLoop(Vt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},ws=new Ze,gb=new Tt;function xb(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Tm(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,ws.copy(v),ws.x*=-1,ws.y*=-1,ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),g.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(ws)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _b(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let P=_.program;n.updateUBOMapping(y,P);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),P=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,M=C.length;S<M;S++){let L=C[S];if(d(L,E,S,P)===!0){let D=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],W=0;for(let $=0;$<N.length;$++){let q=N[$],et=x(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,D+W,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,W),W+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,P){let E=y.value,T=_+"_"+v;if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:P[T]=E.clone(),!0;{let C=P[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(y){let _=y.uniforms,v=0,P=16;for(let T=0,C=_.length;T<C;T++){let S=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,L=S.length;M<L;M++){let D=S[M],N=Array.isArray(D.value)?D.value:[D.value];for(let W=0,$=N.length;W<$;W++){let q=N[W],et=x(q),X=v%P,rt=X%et.boundary,dt=X+rt;v+=rt,dt!==0&&P-dt<et.storage&&(v+=P-dt),D.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=et.storage}}}let E=v%P;return E>0&&(v+=P-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ic=class{constructor(t={}){let{canvas:e=bx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=ni,this.toneMappingExposure=1;let v=this,P=!1,E=0,T=0,C=null,S=-1,M=null,L=new ne,D=new ne,N=null,W=new xt(0),$=0,q=e.width,et=e.height,X=1,rt=null,dt=null,ot=new ne(0,0,q,et),Vt=new ne(0,0,q,et),Qt=!1,Z=new Eo,it=!1,_t=!1,Q=new Tt,wt=new Tt,At=new R,Ct=new ne,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function pe(){return C===null?X:1}let F=n;function hn(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),F===null){let B="webgl2";if(F=hn(B,w),F===null)throw hn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,Zt,Pt,ye,It,A,b,z,J,tt,K,bt,lt,pt,Jt,nt,mt,Lt,Ut,gt,Kt,Gt,me,U;function ct(){qt=new Nv(F),qt.init(),Gt=new fb(F,qt),Zt=new Rv(F,qt,t,Gt),Pt=new lb(F,qt),Zt.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),ye=new Fv(F),It=new KM,A=new ub(F,qt,Pt,It,Zt,Gt,ye),b=new Iv(v),z=new Dv(v),J=new Wx(F),me=new Ev(F,J),tt=new Uv(F,J,ye,me),K=new kv(F,tt,J,ye),Ut=new Bv(F,Zt,A),nt=new Cv(It),bt=new ZM(v,b,z,qt,Zt,me,nt),lt=new xb(v,It),pt=new jM,Jt=new sb(qt),Lt=new Tv(v,b,z,Pt,K,d,c),mt=new ab(v,K,Zt),U=new _b(F,ye,Zt,Pt),gt=new Av(F,qt,ye),Kt=new Ov(F,qt,ye),ye.programs=bt.programs,v.capabilities=Zt,v.extensions=qt,v.properties=It,v.renderLists=pt,v.shadowMap=mt,v.state=Pt,v.info=ye}ct();let Y=new Ru(v,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(q,et,!1))},this.getSize=function(w){return w.set(q,et)},this.setSize=function(w,B,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,et=B,e.width=Math.floor(w*X),e.height=Math.floor(B*X),H===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(q*X,et*X).floor()},this.setDrawingBufferSize=function(w,B,H){q=w,et=B,X=H,e.width=Math.floor(w*H),e.height=Math.floor(B*H),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(ot)},this.setViewport=function(w,B,H,V){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,B,H,V),Pt.viewport(L.copy(ot).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,B,H,V){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,B,H,V),Pt.scissor(D.copy(Vt).multiplyScalar(X).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(w){Pt.setScissorTest(Qt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(w=!0,B=!0,H=!0){let V=0;if(w){let k=!1;if(C!==null){let st=C.texture.format;k=st===Ju||st===Ku||st===Zu}if(k){let st=C.texture.type,ut=st===Ai||st===Cs||st===wo||st===wr||st===qu||st===Yu,yt=Lt.getClearColor(),vt=Lt.getClearAlpha(),Ot=yt.r,zt=yt.g,Mt=yt.b;ut?(m[0]=Ot,m[1]=zt,m[2]=Mt,m[3]=vt,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=Ot,x[1]=zt,x[2]=Mt,x[3]=vt,F.clearBufferiv(F.COLOR,0,x))}else V|=F.COLOR_BUFFER_BIT}B&&(V|=F.DEPTH_BUFFER_BIT),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),pt.dispose(),Jt.dispose(),It.dispose(),b.dispose(),z.dispose(),K.dispose(),me.dispose(),U.dispose(),bt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Dd),Y.removeEventListener("sessionend",Nd),_s.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=ye.autoReset,B=mt.enabled,H=mt.autoUpdate,V=mt.needsUpdate,k=mt.type;ct(),ye.autoReset=w,mt.enabled=B,mt.autoUpdate=H,mt.needsUpdate=V,mt.type=k}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){let B=w.target;B.removeEventListener("dispose",kt),Ae(B)}function Ae(w){nn(w),It.remove(w)}function nn(w){let B=It.get(w).programs;B!==void 0&&(B.forEach(function(H){bt.releaseProgram(H)}),w.isShaderMaterial&&bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,H,V,k,st){B===null&&(B=te);let ut=k.isMesh&&k.matrixWorld.determinant()<0,yt=mg(w,B,H,V,k);Pt.setMaterial(V,ut);let vt=H.index,Ot=1;if(V.wireframe===!0){if(vt=tt.getWireframeAttribute(H),vt===void 0)return;Ot=2}let zt=H.drawRange,Mt=H.attributes.position,ee=zt.start*Ot,ge=(zt.start+zt.count)*Ot;st!==null&&(ee=Math.max(ee,st.start*Ot),ge=Math.min(ge,(st.start+st.count)*Ot)),vt!==null?(ee=Math.max(ee,0),ge=Math.min(ge,vt.count)):Mt!=null&&(ee=Math.max(ee,0),ge=Math.min(ge,Mt.count));let ve=ge-ee;if(ve<0||ve===1/0)return;me.setup(k,V,yt,H,vt);let gn,oe=gt;if(vt!==null&&(gn=J.get(vt),oe=Kt,oe.setIndex(gn)),k.isMesh)V.wireframe===!0?(Pt.setLineWidth(V.wireframeLinewidth*pe()),oe.setMode(F.LINES)):oe.setMode(F.TRIANGLES);else if(k.isLine){let St=V.linewidth;St===void 0&&(St=1),Pt.setLineWidth(St*pe()),k.isLineSegments?oe.setMode(F.LINES):k.isLineLoop?oe.setMode(F.LINE_LOOP):oe.setMode(F.LINE_STRIP)}else k.isPoints?oe.setMode(F.POINTS):k.isSprite&&oe.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)oe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let St=k._multiDrawStarts,mi=k._multiDrawCounts,ae=k._multiDrawCount,Hn=vt?J.get(vt).bytesPerElement:1,Zs=It.get(V).currentProgram.getUniforms();for(let vn=0;vn<ae;vn++)Zs.setValue(F,"_gl_DrawID",vn),oe.render(St[vn]/Hn,mi[vn])}else if(k.isInstancedMesh)oe.renderInstances(ee,ve,k.count);else if(H.isInstancedBufferGeometry){let St=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,mi=Math.min(H.instanceCount,St);oe.renderInstances(ee,ve,mi)}else oe.render(ee,ve)};function ce(w,B,H){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,ua(w,B,H),w.side=ii,w.needsUpdate=!0,ua(w,B,H),w.side=dn):ua(w,B,H)}this.compile=function(w,B,H=null){H===null&&(H=w),p=Jt.get(H),p.init(B),_.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==H&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let V=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let st=k.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){let yt=st[ut];ce(yt,H,k),V.add(yt)}else ce(st,H,k),V.add(st)}),_.pop(),p=null,V},this.compileAsync=function(w,B,H=null){let V=this.compile(w,B,H);return new Promise(k=>{function st(){if(V.forEach(function(ut){It.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){k(w);return}setTimeout(st,10)}qt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let zn=null;function pi(w){zn&&zn(w)}function Dd(){_s.stop()}function Nd(){_s.start()}let _s=new Em;_s.setAnimationLoop(pi),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(w){zn=w,Y.setAnimationLoop(w),w===null?_s.stop():_s.start()},Y.addEventListener("sessionstart",Dd),Y.addEventListener("sessionend",Nd),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,C),p=Jt.get(w,_.length),p.init(B),_.push(p),wt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(wt),_t=this.localClippingEnabled,it=nt.init(this.clippingPlanes,_t),g=pt.get(w,y.length),g.init(),y.push(g),Y.enabled===!0&&Y.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&ql(st,B,-1/0,v.sortObjects)}ql(w,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(rt,dt),Xt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Xt&&Lt.addToRenderList(g,w),this.info.render.frame++,it===!0&&nt.beginShadows();let H=p.state.shadowsArray;mt.render(H,w,B),it===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){let st=B.cameras;if(k.length>0)for(let ut=0,yt=st.length;ut<yt;ut++){let vt=st[ut];Od(V,k,w,vt)}Xt&&Lt.render(w);for(let ut=0,yt=st.length;ut<yt;ut++){let vt=st[ut];Ud(g,w,vt,vt.viewport)}}else k.length>0&&Od(V,k,w,B),Xt&&Lt.render(w),Ud(g,w,B);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,B),me.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],it===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ql(w,B,H,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){V&&Ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);let ut=K.update(w),yt=w.material;yt.visible&&g.push(w,ut,yt,H,Ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let ut=K.update(w),yt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ct.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ct.copy(ut.boundingSphere.center)),Ct.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(yt)){let vt=ut.groups;for(let Ot=0,zt=vt.length;Ot<zt;Ot++){let Mt=vt[Ot],ee=yt[Mt.materialIndex];ee&&ee.visible&&g.push(w,ut,ee,H,Ct.z,Mt)}}else yt.visible&&g.push(w,ut,yt,H,Ct.z,null)}}let st=w.children;for(let ut=0,yt=st.length;ut<yt;ut++)ql(st[ut],B,H,V)}function Ud(w,B,H,V){let k=w.opaque,st=w.transmissive,ut=w.transparent;p.setupLightsView(H),it===!0&&nt.setGlobalState(v.clippingPlanes,H),V&&Pt.viewport(L.copy(V)),k.length>0&&ha(k,B,H),st.length>0&&ha(st,B,H),ut.length>0&&ha(ut,B,H),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Od(w,B,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Ri(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?No:Ai,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let st=p.state.transmissionRenderTarget[V.id],ut=V.viewport||L;st.setSize(ut.z,ut.w);let yt=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(W),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&Lt.render(H);let vt=v.toneMapping;v.toneMapping=ni;let Ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),it===!0&&nt.setGlobalState(v.clippingPlanes,V),ha(w,H,V),A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st),qt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Mt=0,ee=B.length;Mt<ee;Mt++){let ge=B[Mt],ve=ge.object,gn=ge.geometry,oe=ge.material,St=ge.group;if(oe.side===dn&&ve.layers.test(V.layers)){let mi=oe.side;oe.side=an,oe.needsUpdate=!0,Fd(ve,H,V,gn,oe,St),oe.side=mi,oe.needsUpdate=!0,zt=!0}}zt===!0&&(A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st))}v.setRenderTarget(yt),v.setClearColor(W,$),Ot!==void 0&&(V.viewport=Ot),v.toneMapping=vt}function ha(w,B,H){let V=B.isScene===!0?B.overrideMaterial:null;for(let k=0,st=w.length;k<st;k++){let ut=w[k],yt=ut.object,vt=ut.geometry,Ot=V===null?ut.material:V,zt=ut.group;yt.layers.test(H.layers)&&Fd(yt,B,H,vt,Ot,zt)}}function Fd(w,B,H,V,k,st){w.onBeforeRender(v,B,H,V,k,st),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,B,H,V,w,st),k.transparent===!0&&k.side===dn&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,v.renderBufferDirect(H,B,V,k,w,st),k.side=ii,k.needsUpdate=!0,v.renderBufferDirect(H,B,V,k,w,st),k.side=dn):v.renderBufferDirect(H,B,V,k,w,st),w.onAfterRender(v,B,H,V,k,st)}function ua(w,B,H){B.isScene!==!0&&(B=te);let V=It.get(w),k=p.state.lights,st=p.state.shadowsArray,ut=k.state.version,yt=bt.getParameters(w,k.state,st,B,H),vt=bt.getProgramCacheKey(yt),Ot=V.programs;V.environment=w.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(w.isMeshStandardMaterial?z:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",kt),Ot=new Map,V.programs=Ot);let zt=Ot.get(vt);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===ut)return kd(w,yt),zt}else yt.uniforms=bt.getUniforms(w),w.onBeforeCompile(yt,v),zt=bt.acquireProgram(yt,vt),Ot.set(vt,zt),V.uniforms=yt.uniforms;let Mt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),kd(w,yt),V.needsLights=xg(w),V.lightsStateVersion=ut,V.needsLights&&(Mt.ambientLightColor.value=k.state.ambient,Mt.lightProbe.value=k.state.probe,Mt.directionalLights.value=k.state.directional,Mt.directionalLightShadows.value=k.state.directionalShadow,Mt.spotLights.value=k.state.spot,Mt.spotLightShadows.value=k.state.spotShadow,Mt.rectAreaLights.value=k.state.rectArea,Mt.ltc_1.value=k.state.rectAreaLTC1,Mt.ltc_2.value=k.state.rectAreaLTC2,Mt.pointLights.value=k.state.point,Mt.pointLightShadows.value=k.state.pointShadow,Mt.hemisphereLights.value=k.state.hemi,Mt.directionalShadowMap.value=k.state.directionalShadowMap,Mt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Mt.spotShadowMap.value=k.state.spotShadowMap,Mt.spotLightMatrix.value=k.state.spotLightMatrix,Mt.spotLightMap.value=k.state.spotLightMap,Mt.pointShadowMap.value=k.state.pointShadowMap,Mt.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function Bd(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=vr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function kd(w,B){let H=It.get(w);H.outputColorSpace=B.outputColorSpace,H.batching=B.batching,H.batchingColor=B.batchingColor,H.instancing=B.instancing,H.instancingColor=B.instancingColor,H.instancingMorph=B.instancingMorph,H.skinning=B.skinning,H.morphTargets=B.morphTargets,H.morphNormals=B.morphNormals,H.morphColors=B.morphColors,H.morphTargetsCount=B.morphTargetsCount,H.numClippingPlanes=B.numClippingPlanes,H.numIntersection=B.numClipIntersection,H.vertexAlphas=B.vertexAlphas,H.vertexTangents=B.vertexTangents,H.toneMapping=B.toneMapping}function mg(w,B,H,V,k){B.isScene!==!0&&(B=te),A.resetTextureUnits();let st=B.fog,ut=V.isMeshStandardMaterial?B.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:cn,vt=(V.isMeshStandardMaterial?z:b).get(V.envMap||ut),Ot=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!H.morphAttributes.position,ee=!!H.morphAttributes.normal,ge=!!H.morphAttributes.color,ve=ni;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ve=v.toneMapping);let gn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=gn!==void 0?gn.length:0,St=It.get(V),mi=p.state.lights;if(it===!0&&(_t===!0||w!==M)){let In=w===M&&V.id===S;nt.setState(V,w,In)}let ae=!1;V.version===St.__version?(St.needsLights&&St.lightsStateVersion!==mi.state.version||St.outputColorSpace!==yt||k.isBatchedMesh&&St.batching===!1||!k.isBatchedMesh&&St.batching===!0||k.isBatchedMesh&&St.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&St.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&St.instancing===!1||!k.isInstancedMesh&&St.instancing===!0||k.isSkinnedMesh&&St.skinning===!1||!k.isSkinnedMesh&&St.skinning===!0||k.isInstancedMesh&&St.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&St.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&St.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&St.instancingMorph===!1&&k.morphTexture!==null||St.envMap!==vt||V.fog===!0&&St.fog!==st||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==nt.numPlanes||St.numIntersection!==nt.numIntersection)||St.vertexAlphas!==Ot||St.vertexTangents!==zt||St.morphTargets!==Mt||St.morphNormals!==ee||St.morphColors!==ge||St.toneMapping!==ve||St.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,St.__version=V.version);let Hn=St.currentProgram;ae===!0&&(Hn=ua(V,B,k));let Zs=!1,vn=!1,io=!1,Me=Hn.getUniforms(),Qn=St.uniforms;if(Pt.useProgram(Hn.program)&&(Zs=!0,vn=!0,io=!0),V.id!==S&&(S=V.id,vn=!0),Zs||M!==w){Pt.buffers.depth.getReversed()?(Q.copy(w.projectionMatrix),wx(Q),Tx(Q),Me.setValue(F,"projectionMatrix",Q)):Me.setValue(F,"projectionMatrix",w.projectionMatrix),Me.setValue(F,"viewMatrix",w.matrixWorldInverse);let Xi=Me.map.cameraPosition;Xi!==void 0&&Xi.setValue(F,At.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,vn=!0,io=!0)}if(k.isSkinnedMesh){Me.setOptional(F,k,"bindMatrix"),Me.setOptional(F,k,"bindMatrixInverse");let In=k.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Me.setValue(F,"boneTexture",In.boneTexture,A))}k.isBatchedMesh&&(Me.setOptional(F,k,"batchingTexture"),Me.setValue(F,"batchingTexture",k._matricesTexture,A),Me.setOptional(F,k,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",k._indirectTexture,A),Me.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",k._colorsTexture,A));let so=H.morphAttributes;if((so.position!==void 0||so.normal!==void 0||so.color!==void 0)&&Ut.update(k,H,Hn),(vn||St.receiveShadow!==k.receiveShadow)&&(St.receiveShadow=k.receiveShadow,Me.setValue(F,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Qn.envMap.value=vt,Qn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(Qn.envMapIntensity.value=B.environmentIntensity),vn&&(Me.setValue(F,"toneMappingExposure",v.toneMappingExposure),St.needsLights&&gg(Qn,io),st&&V.fog===!0&&lt.refreshFogUniforms(Qn,st),lt.refreshMaterialUniforms(Qn,V,X,et,p.state.transmissionRenderTarget[w.id]),vr.upload(F,Bd(St),Qn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vr.upload(F,Bd(St),Qn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(F,"center",k.center),Me.setValue(F,"modelViewMatrix",k.modelViewMatrix),Me.setValue(F,"normalMatrix",k.normalMatrix),Me.setValue(F,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let In=V.uniformsGroups;for(let Xi=0,qi=In.length;Xi<qi;Xi++){let zd=In[Xi];U.update(zd,Hn),U.bind(zd,Hn)}}return Hn}function gg(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function xg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,B,H){It.get(w.texture).__webglTexture=B,It.get(w.depthTexture).__webglTexture=H;let V=It.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let H=It.get(w);H.__webglFramebuffer=B,H.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,H=0){C=w,E=B,T=H;let V=!0,k=null,st=!1,ut=!1;if(w){let vt=It.get(w);if(vt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(vt.__hasExternalTextures)A.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(vt.__boundDepthTexture!==Mt){if(Mt!==null&&It.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ut=!0);let zt=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?k=zt[B][H]:k=zt[B],st=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?k=It.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[H]:k=zt,L.copy(w.viewport),D.copy(w.scissor),N=w.scissorTest}else L.copy(ot).multiplyScalar(X).floor(),D.copy(Vt).multiplyScalar(X).floor(),N=Qt;if(Pt.bindFramebuffer(F.FRAMEBUFFER,k)&&V&&Pt.drawBuffers(w,k),Pt.viewport(L),Pt.scissor(D),Pt.setScissorTest(N),st){let vt=It.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,vt.__webglTexture,H)}else if(ut){let vt=It.get(w.texture),Ot=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,Ot)}S=-1},this.readRenderTargetPixels=function(w,B,H,V,k,st,ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(yt=yt[ut]),yt){Pt.bindFramebuffer(F.FRAMEBUFFER,yt);try{let vt=w.texture,Ot=vt.format,zt=vt.type;if(!Zt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&H>=0&&H<=w.height-k&&F.readPixels(B,H,V,k,Gt.convert(Ot),Gt.convert(zt),st)}finally{let vt=C!==null?It.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,B,H,V,k,st,ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(yt=yt[ut]),yt){let vt=w.texture,Ot=vt.format,zt=vt.type;if(!Zt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-V&&H>=0&&H<=w.height-k){Pt.bindFramebuffer(F.FRAMEBUFFER,yt);let Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,st.byteLength,F.STREAM_READ),F.readPixels(B,H,V,k,Gt.convert(Ot),Gt.convert(zt),0);let ee=C!==null?It.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,ee);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Sx(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,st),F.deleteBuffer(Mt),F.deleteSync(ge),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,H=0){w.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),k=Math.floor(w.image.width*V),st=Math.floor(w.image.height*V),ut=B!==null?B.x:0,yt=B!==null?B.y:0;A.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,ut,yt,k,st),Pt.unbindTexture()},this.copyTextureToTexture=function(w,B,H=null,V=null,k=0){w.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],B=arguments[2],k=arguments[3]||0,H=null);let st,ut,yt,vt,Ot,zt,Mt,ee,ge,ve=w.isCompressedTexture?w.mipmaps[k]:w.image;H!==null?(st=H.max.x-H.min.x,ut=H.max.y-H.min.y,yt=H.isBox3?H.max.z-H.min.z:1,vt=H.min.x,Ot=H.min.y,zt=H.isBox3?H.min.z:0):(st=ve.width,ut=ve.height,yt=ve.depth||1,vt=0,Ot=0,zt=0),V!==null?(Mt=V.x,ee=V.y,ge=V.z):(Mt=0,ee=0,ge=0);let gn=Gt.convert(B.format),oe=Gt.convert(B.type),St;B.isData3DTexture?(A.setTexture3D(B,0),St=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),St=F.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),St=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let mi=F.getParameter(F.UNPACK_ROW_LENGTH),ae=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Hn=F.getParameter(F.UNPACK_SKIP_PIXELS),Zs=F.getParameter(F.UNPACK_SKIP_ROWS),vn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);let io=w.isDataArrayTexture||w.isData3DTexture,Me=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Qn=It.get(w),so=It.get(B),In=It.get(Qn.__renderTarget),Xi=It.get(so.__renderTarget);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qi=0;qi<yt;qi++)io&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(w).__webglTexture,k,zt+qi),w.isDepthTexture?(Me&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(B).__webglTexture,k,ge+qi),F.blitFramebuffer(vt,Ot,st,ut,Mt,ee,st,ut,F.DEPTH_BUFFER_BIT,F.NEAREST)):Me?F.copyTexSubImage3D(St,k,Mt,ee,ge+qi,vt,Ot,st,ut):F.copyTexSubImage2D(St,k,Mt,ee,ge+qi,vt,Ot,st,ut);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(St,k,Mt,ee,ge,st,ut,yt,gn,oe,ve.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(St,k,Mt,ee,ge,st,ut,yt,gn,ve.data):F.texSubImage3D(St,k,Mt,ee,ge,st,ut,yt,gn,oe,ve):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,Mt,ee,st,ut,gn,oe,ve.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,Mt,ee,ve.width,ve.height,gn,ve.data):F.texSubImage2D(F.TEXTURE_2D,k,Mt,ee,st,ut,gn,oe,ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,mi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Hn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vn),k===0&&B.generateMipmaps&&F.generateMipmap(St),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,H=null,V=null,k=0){return w.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],B=arguments[3],k=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,H,V,k)},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,Pt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var sc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dr=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new R,Is=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ao=class extends pn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,lo=new R,ur=new R,fr=new R,dr=new Rt,ho=new Rt,Pm=new Tt,La=new R,uo=new R,Da=new R,Vp=new Rt,vh=new Rt,Gp=new Rt,rc=class extends Se{constructor(t=new Ao){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nr(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Is(n,3,0,!1)),hr.setAttribute("uv",new Is(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new Rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Pm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Na(La.set(-.5,-.5,0),fr,o,ur,s,r),Na(uo.set(.5,-.5,0),fr,o,ur,s,r),Na(Da.set(.5,.5,0),fr,o,ur,s,r),Vp.set(0,0),vh.set(1,0),Gp.set(1,1);let a=t.ray.intersectTriangle(La,uo,Da,!1,lo);if(a===null&&(Na(uo.set(-.5,.5,0),fr,o,ur,s,r),vh.set(0,1),a=t.ray.intersectTriangle(La,Da,uo,!1,lo),a===null))return;let c=t.ray.origin.distanceTo(lo);c<t.near||c>t.far||e.push({distance:c,point:lo.clone(),uv:ts.getInterpolation(lo,La,uo,Da,Vp,vh,Gp,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Na(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ho.x=r*dr.x-s*dr.y,ho.y=s*dr.x+r*dr.y):ho.copy(dr),i.copy(t),i.x+=ho.x,i.y+=ho.y,i.applyMatrix4(Pm)}var Wp=new R,Xp=new ne,qp=new ne,yb=new R,Yp=new Tt,Ua=new R,Mh=new Sn,$p=new Tt,bh=new Cr,oc=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xd,this.bindMatrix=new Tt,this.bindMatrixInverse=new Tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(s),t.ray.intersectsSphere(Mh)!==!1&&($p.copy(s).invert(),bh.copy(t.ray).applyMatrix4($p),!(this.boundingBox!==null&&bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$g?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Xp.fromBufferAttribute(s.attributes.skinIndex,t),qp.fromBufferAttribute(s.attributes.skinWeight,t),Wp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=qp.getComponent(r);if(o!==0){let a=Xp.getComponent(r);Yp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(yb.copy(Wp).applyMatrix4(Yp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ro=class extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}},ac=class extends ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qe,h=qe,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zp=new Tt,vb=new Tt,cc=class i{constructor(t=[],e=[]){this.uuid=Yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Tt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Tt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:vb;Zp.multiplyMatrices(a,e[r]),Zp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ac(e,t,t,Ln,qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ro),this.bones.push(o),this.boneInverses.push(new Tt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ci=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Tt,Kp=new Tt,Oa=[],Jp=new Dn,Mb=new Tt,fo=new jt,po=new Sn,xn=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Jp.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Jp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),po.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Kp.multiplyMatrices(n,pr),fo.matrixWorld=Kp,fo.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,e.push(c)}Oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(s*this.count),s,this.count,$u,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Co=class extends pn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lc=new R,hc=new R,jp=new Tt,mo=new Cr,Fa=new Sn,Sh=new R,Qp=new R,Ur=class extends Se{constructor(t=new Le,e=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)lc.fromBufferAttribute(e,s-1),hc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=lc.distanceTo(hc);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;jp.copy(s).invert(),mo.copy(t.ray).applyMatrix4(jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),_=Ba(this,t,mo,c,p,y);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Ba(this,t,mo,c,x,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Ba(this,t,mo,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Ba(this,t,mo,c,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(lc.fromBufferAttribute(o,s),hc.fromBufferAttribute(o,r),e.distanceSqToSegment(lc,hc,Sh,Qp)>n)return;Sh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sh);if(!(c<t.near||c>t.far))return{distance:c,point:Qp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var tm=new R,em=new R,uc=class extends Ur{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)tm.fromBufferAttribute(e,s),em.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tm.distanceTo(em);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fc=class extends Ur{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Io=class extends pn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nm=new Tt,Cu=new Cr,ka=new Sn,za=new R,dc=class extends Se{constructor(t=new Le,e=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;nm.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(nm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);za.fromBufferAttribute(u,g),im(za,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)za.fromBufferAttribute(u,m),im(za,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function im(i,t,e,n,s,r,o){let a=Cu.distanceSqToPoint(i);if(a<e){let c=new R;Cu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pc=class extends ke{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=qe,this.minFilter=qe,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ii=class extends ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Iu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,s=[],r=[],o=[],a=new R,c=new Tt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ef(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ha=new R,wh=new ef,Th=new ef,Eh=new ef,mc=class extends Iu{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),l=Ha);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),wh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Th.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Eh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Th.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Eh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(wh.calc(c),Th.calc(c),Eh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Or=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(d,2));function y(){let v=new R,P=new R,E=0,T=(e-t)/n;for(let C=0;C<=r;C++){let S=[],M=C/r,L=M*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,W=N*c+a,$=Math.sin(W),q=Math.cos(W);P.x=L*$,P.y=-M*n+g,P.z=L*q,u.push(P.x,P.y,P.z),v.set($,T,q).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-M),S.push(m++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let M=x[S][C],L=x[S+1][C],D=x[S+1][C+1],N=x[S][C+1];(t>0||S!==0)&&(h.push(M,L,N),E+=3),(e>0||S!==r-1)&&(h.push(L,D,N),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){let P=m,E=new Rt,T=new R,C=0,S=v===!0?t:e,M=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let W=D/s*c+a,$=Math.cos(W),q=Math.sin(W);T.x=S*q,T.y=g*M,T.z=S*$,u.push(T.x,T.y,T.z),f.push(0,M,0),E.x=$*.5+.5,E.y=q*.5*M+.5,d.push(E.x,E.y),m++}for(let D=0;D<s;D++){let N=P+D,W=L+D;v===!0?h.push(W,W+1,N):h.push(W+1,W,N),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gc=class i extends Or{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pu=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new R,v=new R,P=new R;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],P),c(_,v,P,y)}function c(y,_,v,P){let E=P+1,T=[];for(let C=0;C<=E;C++){T[C]=[];let S=y.clone().lerp(v,C/E),M=_.clone().lerp(v,C/E),L=E-C;for(let D=0;D<=L;D++)D===0&&C===E?T[C][D]=S:T[C][D]=S.clone().lerp(M,D/L)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){let M=Math.floor(S/2);S%2===0?(f(T[C][M+1]),f(T[C+1][M]),f(T[C][M])):(f(T[C][M+1]),f(T[C+1][M+1]),f(T[C+1][M]))}}function l(y){let _=new R;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new R;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;o.push(v,1-P)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],P=o[y+4],E=Math.max(_,v,P),T=Math.min(_,v,P);E>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let y=new R,_=new R,v=new R,P=new R,E=new Rt,T=new Rt,C=new Rt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),P.copy(y).add(_).add(v).divideScalar(3);let L=g(P);x(E,M+0,y,L),x(T,M+2,_,L),x(C,M+4,v,L)}}function x(y,_,v,P){P<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Po=class i extends Pu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fr=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,f=new R,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],P=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,E),(p!==n-1||c<Math.PI)&&d.push(v,P,E)}this.setIndex(d),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class extends pn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},An=class extends En{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var si=class extends pn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Va(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sb(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function sm(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function Lm(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lu=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qd,endingEnd:qd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yd:r=t,a=2*e-n;break;case $d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yd:o=t,c=2*n-e;break;case $d:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+y*o[l+P]+_*o[c+P]+v*o[u+P];return r}},Du=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Nu=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Va(e,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Va(t.times,Array),values:Va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Ar:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&bb(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ar;var rs=class extends Un{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Er;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Un{};xc.prototype.ValueTypeName="color";var Pi=class extends Un{};Pi.prototype.ValueTypeName="number";var Uu=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Re.slerpFlat(r,0,o,l-a,o,l,c);return r}},Li=class extends Un{InterpolantFactoryMethodLinear(t){return new Uu(this.times,this.values,this.getValueSize(),t)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Un{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Er;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Un{};Di.prototype.ValueTypeName="vector";var _c=class{constructor(t="",e=-1,n=[],s=Zg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Tb(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Sb(c);c=sm(c,1,h),l=sm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Pi(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Lm(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Pi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Di,d+".position",f,"pos",s),n(Li,d+".quaternion",f,"rot",s),n(Di,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function wb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return xc;case"quaternion":return Li;case"bool":case"boolean":return rs;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=wb(i.type);if(i.times===void 0){let e=[],n=[];Lm(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var es={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ou=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},nf=new Ou,Ni=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Fu=class extends Error{constructor(t,e){super(t),this.response=e}},Lo=class extends Ni{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=es.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Mi[t]!==void 0){Mi[t].push({onLoad:e,onProgress:n,onError:s});return}Mi[t]=[],Mi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Mi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,T=h.length;E<T;E++){let C=h[E];C.onProgress&&C.onProgress(P)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Fu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{es.add(t,l);let h=Mi[t];delete Mi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Mi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Mi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Bu=class extends Ni{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=es.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=To("img");function c(){h(),es.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var yc=class extends Ni{constructor(t){super(t)}load(t,e,n,s){let r=new ke,o=new Bu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Br=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vc=class extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ah=new Tt,rm=new R,om=new R,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rm.setFromMatrixPosition(t.matrixWorld),e.position.copy(rm),om.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(om),e.updateMatrixWorld(),Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ku=class extends Do{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Rr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Mc=class extends Br{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ku}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},am=new Tt,go=new R,Rh=new R,zu=class extends Do{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),go.setFromMatrixPosition(t.matrixWorld),n.position.copy(go),Rh.copy(n.position),Rh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Rh),n.updateMatrixWorld(),s.makeTranslation(-go.x,-go.y,-go.z),am.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(am)}},bc=class extends Br{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Hu=class extends Do{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Hu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var as=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Sc=class extends Ni{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=es.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return es.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),es.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});es.add(t,c),r.manager.itemStart(t)}};var wc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=cm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function cm(){return performance.now()}var sf="\\[\\]\\.:\\/",Eb=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",Ab="[^"+sf.replace("\\.","")+"]",Rb=/((?:WC+[\/:])*)/.source.replace("WC",rf),Cb=/(WCOD+)?/.source.replace("WCOD",Ab),Ib=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),Pb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),Lb=new RegExp("^"+Rb+Cb+Ib+Pb+"$"),Db=["material","materials","bones","map"],Vu=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(t){let e=Lb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Db.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Vu;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Je=8,Rn=1.6,Bt=15,Ps={day:{name:"\u0413\u043E\u0440\u043D\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430",control:[[-200,0,-150],[0,2,-175],[200,6,-150],[285,10,-60],[265,13,60],[180,9,125],[100,4,95],[35,2,150],[60,6,240],[-40,11,285],[-185,8,235],[-265,4,120],[-235,1,10],[-285,0,-85]],tunnel:{a:735,in:782,out:888,b:935,depth:7},ramps:[{i:192,off:-3.7,w:5.4,len:11,h:1.7},{i:218,off:3.7,w:5.4,len:11,h:1.7},{i:966,off:0,w:6,len:10,h:1.3}]},canyon:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043A\u0430\u043D\u044C\u043E\u043D",control:[[-230,0,-150],[-40,0,-175],[150,4,-170],[290,12,-110],[300,20,10],[190,22,60],[130,16,140],[215,12,230],[170,14,330],[30,18,350],[-60,14,260],[-50,8,140],[-150,5,70],[-260,6,130],[-370,4,90],[-390,1,-30],[-330,0,-120]],tunnel:{a:1268,in:1304,out:1392,b:1428,depth:6},ramps:[{i:205,off:3.7,w:5.4,len:11,h:1.8},{i:236,off:-3.7,w:5.4,len:11,h:1.8},{i:798,off:0,w:6,len:10,h:1.3}]}},of=Object.keys(Ps);function Ve(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}var Ls=class{constructor(t="day"){this.id=Ps[t]?t:"day",this.map=Ps[this.id];let e=this.tunnel=this.map.tunnel,n=this.map.control.map(([u,f,d])=>new R(u,f,d));this.curve=new mc(n,!0,"centripetal"),this.length=this.curve.getLength();let s=this.N=Math.round(this.length/1.5);if(this.seg=this.length/s,this.pts=this.curve.getSpacedPoints(s).slice(0,s),e.depth)for(let u=0;u<s;u++)this.pts[u].y-=e.depth*Ve(e.a,e.in+8,u)*(1-Ve(e.out-8,e.b,u));this.tan=[],this.side=[];for(let u=0;u<s;u++){let f=this.pts[(u-1+s)%s],d=this.pts[(u+1)%s],m=new R(d.x-f.x,0,d.z-f.z).normalize();this.tan.push(m),this.side.push(new R(m.z,0,-m.x))}let r=u=>Math.atan2(u.x,u.z);this.curv=[];for(let u=0;u<s;u++){let f=r(this.tan[(u+3)%s])-r(this.tan[(u-3+s)%s]);this.curv.push(Math.atan2(Math.sin(f),Math.cos(f))/(6*this.seg))}this.corner=this.curv.map((u,f)=>{let d=0;for(let m=-14;m<=14;m++)d=Math.max(d,Math.abs(this.curv[(f+m+s)%s]));return Ve(1/110,1/55,d)});let o=1/0,a=-1/0,c=1/0,l=-1/0,h=1/0;for(let u of this.pts)o=Math.min(o,u.x),a=Math.max(a,u.x),c=Math.min(c,u.z),l=Math.max(l,u.z),h=Math.min(h,u.y);this.bounds={minX:o,maxX:a,minZ:c,maxZ:l},this.cx=(o+a)/2,this.cz=(c+l)/2,this.groundY=h-.6}at(t,e,n=0){let s=this.pts[t],r=this.side[t];return new R(s.x+r.x*e,s.y+n,s.z+r.z*e)}rampAt(t,e,n){for(let s of this.map.ramps){let r=(t-s.i)*this.seg+e;if(r<=0||r>=s.len)continue;let o=s.w/2-Math.abs(n-s.off);if(!(o<=0))return s.h*(r/s.len)**1.25*Math.min(1,o/.5)}return 0}under(t){return t>=this.tunnel.in&&t<=this.tunnel.out&&this.tunnel.depth>0}isCurb(t){return this.corner[t]>.3}project(t,e,n=-1){let s=this.N,r=0,o=1/0;if(n>=0)for(let p=-30;p<=30;p++){let y=(n+p+s)%s,_=this.pts[y],v=(_.x-t)**2+(_.z-e)**2;v<o&&(o=v,r=y)}(n<0||o>900)&&({best:r,bd:o}=this.nearestGlobal(t,e));let a=this.pts[r],c=this.tan[r],l=this.side[r],h=t-a.x,u=e-a.z,f=h*c.x+u*c.z,d=h*l.x+u*l.z,m=this.pts[(r+1)%s],x=this.pts[(r-1+s)%s],g=(m.y-x.y)/(2*this.seg);return{i:r,off:d,along:f,y:a.y+g*f,slope:g,t:c,s:l}}nearestGlobal(t,e){let n=this.N,s=0,r=1/0;for(let a=0;a<n;a+=4){let c=this.pts[a],l=(c.x-t)**2+(c.z-e)**2;l<r&&(r=l,s=a)}let o=s;for(let a=-4;a<=4;a++){let c=(o+a+n)%n,l=this.pts[c],h=(l.x-t)**2+(l.z-e)**2;h<r&&(r=h,s=c)}return{best:s,bd:r}}gridPose(t){let e=Math.floor(t/2),n=t%2,s=8+e*9,r=(-Math.round(s/this.seg)%this.N+this.N)%this.N,o=this.tan[r];return{pos:this.at(r,n?3.4:-3.4,0),yaw:Math.atan2(o.x,o.z),i:r}}ranges(t){let e=this.N,n=[],s=-1;for(let r=0;r<=e;r++){let o=r<e&&t(r);o&&s<0&&(s=r),!o&&s>=0&&(n.push([s,r-s]),s=-1)}return n}};var Um={skyTop:684e3,skyMid:3120372,skyLow:11132152,cloud:16777215,road:6053734,roadDark:5461597,shoulder:8092798,apron:8685452,pave:13882059,paveDark:12763837,line:16777215,center:16762394,ink:1843760,red:14689838,white:16250092,rail:13226198,railDark:9279392,grass:7320124,grassDark:5215794,grassDry:10730828,verge:8700743,sand:15126419,rock:9667183,rockDark:7562840,snow:16514559,water:1688518,waterDeep:826804,poplar:4165423,poplarLight:6073141,trunk:8016435,pine:2914885,bush:5742902,wallA:15979914,wallB:15774860,wallC:16181968,wallD:15044460,roof:11883066,window:2785175,frame:4481164,door:9065008,dome:1484725,tile:1929144,green:3116878},af={day:{fog:11132152,fogNear:260,fogFar:1500,sky:14478591,bounce:11578260,hemi:1.8,sun:16773330,sunPower:2.8},canyon:{fog:16762255,fogNear:200,fogFar:1300,sky:16769992,bounce:12089678,hemi:1.75,sun:16767392,sunPower:2.9,pal:{skyTop:4157380,skyMid:16095835,skyLow:16767392,cloud:16770767,road:6445402,roadDark:5853009,shoulder:9075312,apron:10521208,pave:14468002,paveDark:13414540,grass:14457430,grassDark:13008706,grassDry:15250026,verge:14260826,sand:15780234,rock:12869690,rockDark:10307372,snow:14846550,poplar:5212741,poplarLight:6987084,pine:4685898,bush:9280074}}},G={...Um};function Nb(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Oe(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ri(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Oe(e,n)*(1-o)+Oe(e+1,n)*o)*(1-a)+(Oe(e,n+1)*(1-o)+Oe(e+1,n+1)*o)*a}var Dm=new Map;function Ic(i){let t=Dm.get(i);return t||Dm.set(i,t=new xt(i)),t}var ls=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,s,r=1){let o=Ic(s);this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let a=0;a<3;a++)this.c.push(o.r*r,o.g*r,o.b*r)}quad(t,e,n,s,r,o=1){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}box(t,e,n,s,r,o,a,c,l=c){let h=t(e,s,o),u=t(n,s,o),f=t(n,s,a),d=t(e,s,a),m=t(e,r,o),x=t(n,r,o),g=t(n,r,a),p=t(e,r,a);this.quad(d,f,g,p,c),this.quad(u,h,m,x,c),this.quad(f,u,x,g,c),this.quad(h,d,p,m,c),this.quad(p,g,x,m,l)}lathe(t,e,n,s,r=0){let o=(a,c)=>{let[l,h]=n[a],u=(c+a%2*r)/e*Math.PI*2;return t(Math.cos(u)*l,h,Math.sin(u)*l)};for(let a=0;a<n.length-1;a++)for(let c=0;c<e;c++){let l=o(a,c),h=o(a,c+1),u=o(a+1,c+1),f=o(a+1,c),d=typeof s=="function"?s(a,c):s;n[a][0]>.001&&this.tri(l,f,h,d),n[a+1][0]>.001&&this.tri(h,f,u,d)}}mesh(t){let e=new Le;e.setAttribute("position",new fe(this.p,3)),e.setAttribute("color",new fe(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere();let n=new jt(e,t);return n.matrixAutoUpdate=!1,n}},Nm=14,Vr=2,Oo=class{constructor(t,e,n){this.track=t,this.sunDir=n,this.canyon=t.id==="canyon",this.group=new Ie,Object.assign(G,Um,af[t.id].pal),this.rnd=Nb(20261218),this.mat=new si({vertexColors:!0}),this.chunks=Array.from({length:Nm},()=>new ls),this.shade=new ls,this.groundY=Math.min(...t.pts.map(o=>o.y))-.6,this.lake=this.canyon?{x:1e5,z:1e5,r:1,y:this.groundY-1.2}:{x:-72,z:2,r:92,y:this.groundY-1.2},this.taken=[],this.road(),this.rails(),this.signs(),this.ramps(),this.tunnel(),this.start(),this.lamps(),this.skidArt(),this.canyon?(this.cliffs(),this.arches(),this.desert()):(this.bazaar(),this.village(),this.madrasa(),this.rocks(),this.trees());let s=[...this.chunks.map(o=>o.mesh(this.mat)),this.ground()];for(let o of s)o.receiveShadow=!0;this.group.add(...s,this.mountains(),this.sky(),this.clouds()),this.canyon||this.group.add(this.water());let r=this.shade.mesh(new we({color:1318972,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,stencilWrite:!0,stencilFunc:Mm,stencilRef:0,stencilZPass:vm}));r.renderOrder=1,this.group.add(r),e.add(this.group),this.chunks=this.shade=null}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}cliffs(){let{N:t,pts:e}=this.track,n=[12145455,14252616,12869690,15243874,11028779,13659200],s=4;for(let r of[-1,1]){let o=[];for(let h=0;h<t;h+=s){let u=this.v(h,r*58),f=1e9;for(let y=0;y<t;y+=4)Math.min(Math.abs(h-y),t-Math.abs(h-y))>45&&(f=Math.min(f,(e[y].x-u[0])**2+(e[y].z-u[2])**2));let d=Ve(.34,.5,ri(h*.021+r*9,3.3)),m=Ve(26,44,Math.sqrt(f)),x=h<40||h>t-40?0:1,g=Ve(1/40,1/70,Math.max(0,this.track.curv[h]*r)),p=this.track.under(h+14)||this.track.under(h-14)?0:1;o.push((14+ri(h*.05,r*5)*26)*d*m*x*g*p)}let a=o.length,c=o.map((h,u)=>(o[(u-1+a)%a]+o[u]*2+o[(u+1)%a])/4),l=[[0,0],[.3,1.6],[.34,4.2],[.66,5.6],[.7,8.6],[1,10],[1.02,20],[.4,34],[-.1,40]];for(let h=0;h<a;h++){let u=h*s,f=u+s>t?t:u+s,d=c[h],m=c[(h+1)%a],x=this.chunk(u);if(d<2.5&&m<2.5)continue;let g=(y,_,v)=>this.v(y,r*(Bt+4.5+l[_][1]+(Oe(y%t,_*3+r)-.5)*2.2),-1.5+l[_][0]*v);for(let y=0;y<l.length-1;y++){let _=g(u,y,d),v=g(f,y,m),P=g(f,y+1,m),E=g(u,y+1,d),C=y===1||y===3||y>4?G.grass:n[(y+Math.floor(d/7))%n.length],S=.92+Oe(h,y)*.16;r>0?x.quad(_,v,P,E,C,S):x.quad(_,E,P,v,C,S)}let p=g(u,2,d);this.taken.push([p[0],p[2],13])}}}arches(){for(let t of[120,640,1090]){let e=this.frame(t,1e-4),n=this.chunk(t),s=12,r=Bt+5,o=(a,c,l)=>{let h=a/s*Math.PI,u=.9+Oe(a,t)*.25;return e(l*u,Math.sin(h)*(c-4)*.92-1,Math.cos(h)*c)};for(let a=0;a<s;a++){let c=a%2?G.rock:14252616,l=r+5+Oe(a,t)*1.5,h=r+5+Oe(a+1,t)*1.5,u=3.4;n.quad(o(a,r,-u),o(a+1,r,-u),o(a+1,h,-u),o(a,l,-u),c),n.quad(o(a,l,u),o(a+1,h,u),o(a+1,r,u),o(a,r,u),c),n.quad(o(a,l,-u),o(a+1,h,-u),o(a+1,h,u),o(a,l,u),G.grass),n.quad(o(a,r,u),o(a+1,r,u),o(a+1,r,-u),o(a,r,-u),G.rockDark)}for(let a of[-1,1]){let c=e(0,0,a*(r+2));this.taken.push([c[0],c[2],7])}}}desert(){let t=this.rnd,{N:e,cx:n,cz:s}=this.track;for(let a=0;a<e;a+=4)for(let c of[-1,1]){if(t()>.6)continue;let l=c*(Bt+3+t()*t()*60),[h,,u]=this.v(a,l),f=t();if(!this.free(h,u,1,Bt+1))continue;this.taken.push([h,u,1.2]);let d=this.height(h,u),m=this.chunk(a),x=t()*6.28,g=Math.cos(x),p=Math.sin(x),y=(_,v,P)=>[h+_*g-P*p,d+v,u+_*p+P*g];if(f<.45){let _=2.6+t()*3,v=4164172,P=3438145,E=(T,C)=>C%2?v:P;m.lathe(y,6,[[.42,-.5],[.46,_*.8],[.3,_*.96],[0,_]],E);for(let T of[-1,1]){if(t()>.75)continue;let C=_*(.35+t()*.2),S=_*(.25+t()*.15);m.box((M,L,D)=>y(M,L,D),Math.min(0,T*1.15),Math.max(0,T*1.15),C-.22,C+.22,-.22,.22,v),m.lathe((M,L,D)=>y(M+T*1.05,L,D),6,[[.27,C-.2],[.29,C+S],[0,C+S+.3]],E)}this.shadowTree(h,u,.5,_)}else if(f<.75){let _=.5+t()*.8;m.lathe(y,6,[[_*.7,-.3],[_*1.1,_*.5],[0,_]],(v,P)=>P%2?G.bush:11045448,.5)}else{let _=.8+t()*2.4;m.lathe(y,6,[[_,-.6],[_*.9,_*.5],[_*.4,_*1.05],[0,_*1.1]],(v,P)=>(v+P)%2?G.rock:G.rockDark,.5)}}let r=this.chunk(0),o=[G.rockDark,13659200,G.rock,15243874,12145455];for(let a=0;a<16;a++){let c=a/16*6.283+t()*.3,l=420+t()*260,h=n+Math.cos(c)*l,u=s+Math.sin(c)*l,f=34+t()*46,d=60+t()*80,m=this.groundY+8,x=(g,p,y)=>{let _=.85+ri(g*.06+a,y*.06)*.35;return[h+g*_,m+p,u+y*_]};r.lathe(x,9,[[f*1.7,-30],[f*1.25,d*.3],[f,d*.36],[f*.96,d*.6],[f*.9,d*.64],[f*.86,d],[0,d*1.01]],(g,p)=>g>4?G.grass:o[(g+p%2)%5])}}chunk(t){let e=this.track.N;return this.chunks[Math.floor((t%e+e)%e/e*Nm)]}v(t,e,n=0){let s=this.track.N,r=(t%s+s)%s,o=this.track.pts[r],a=this.track.side[r];return[o.x+a.x*e,o.y+n,o.z+a.z*e]}frame(t,e,n=0,s=0){let r=this.track.N,o=(t%r+r)%r,a=this.v(o,e,n),c=this.track.side[o],l=-Math.sign(e)||1,h=Math.cos(s),u=Math.sin(s),f=c.x*l,d=c.z*l,m=f*h+d*u,x=d*h-f*u;return(g,p,y)=>[a[0]+x*g+m*y,a[1]+p,a[2]-m*g+x*y]}free(t,e,n,s=Bt+3){let r=this.track.nearestGlobal(t,e);if(Math.sqrt(r.bd)<s+n)return!1;let o=this.track.tunnel;return o.depth&&r.best>o.in-10&&r.best<o.out+10&&r.bd<3844?!1:this.taken.every(([a,c,l])=>(a-t)**2+(c-e)**2>(l+n)**2)}paved(t){let e=this.track,n=e.N,s=(t%n+n)%n;if(s>n-34||s<(this.canyon?40:196))return!0;for(let r=-24;r<=24;r+=8)if(e.corner[(s+r+n)%n]>.3)return!0;return!1}curb(t){let e=this.track.N;return this.track.isCurb((t%e+e)%e)}road(){let{N:t}=this.track,e=Je,n=Je+Rn,s=[-27,-19.5,-Bt-.6,-12.2,-n,-e,-e+.35,-e+.7,-4.25,-4,-.42,-.16,.16,.42,4,4.25,e-.7,e-.35,e,n,12.2,Bt+.6,19.5,27],r=(c,l)=>{let h=Math.abs(c);return h===n&&this.curb(l)?.1:h>26?-5.5:h>19?-.5:h>Bt?-.3:h>n-.01?-.02:0},o=(c,l,h)=>{let u=Math.abs(c);return u>n&&this.track.under(h)?[u<12.2?G.apron:l%2?G.pave:G.paveDark,1]:u>Bt?[u>19.5?G.grassDark:G.grass,.94+Oe(l,Math.sign(c)*3)*.12]:u>n&&this.paved(h)?u<12.2?[G.apron,1]:[l%2?G.pave:G.paveDark,1]:u>n?[G.verge,.95+Oe(l,Math.sign(c))*.1]:u>e?this.curb(h)?[l%2?G.red:G.white,1]:[G.shoulder,1]:u>e-.7&&u<e-.35?[G.line,1]:u>4&&u<4.25?[l%4<2?G.line:G.road,1]:u>.16&&u<.42?[G.center,1]:[u>1&&u<3.9?G.road:G.roadDark,1]},a=Math.floor(t/Vr);for(let c=0;c<a;c++){let l=c*Vr,h=c===a-1?t:l+Vr,u=this.chunk(l),f=this.track.under(l);for(let d=0;d<s.length-1;d++){let m=s[d],x=s[d+1],[g,p]=o((m+x)/2,c,l);if(f&&Math.abs(m+x)/2>Bt+.6)continue;let y=f?p*.5:p;u.quad(this.v(l,m,r(m,l)),this.v(h,m,r(m,h)),this.v(h,x,r(x,h)),this.v(l,x,r(x,l)),g,y)}}}rails(){let{N:t}=this.track,e=[[.14,.42],[-.04,.6],[.06,.72],[-.04,.84],[.14,1.02]];for(let n of[-1,1])for(let s=0;s<t;s+=Vr*2){let r=Math.min(t,s+Vr*2),o=this.chunk(s),a=n*Bt,c=this.curb(s)?s/(Vr*2)%2?G.red:G.white:G.rail,l=(h,u,f,d,m,x,g)=>{let p=this.v(s,a+n*h,u),y=this.v(r,a+n*h,u),_=this.v(r,a+n*f,d),v=this.v(s,a+n*f,d);n>0===m?o.quad(p,y,_,v,x,g):o.quad(p,v,_,y,x,g)};for(let h=0;h<e.length-1;h++)l(...e[h],...e[h+1],!0,c,h%2?.8:1);l(.15,.4,.15,1.03,!1,G.railDark,1),o.box(this.frame(s,a+n*.25),-.08,.08,-.6,.95,-.08,.08,G.railDark)}}ramps(){for(let t of this.track.map.ramps){let e=this.track,n=this.chunk(t.i),s=8,r=(l,h,u)=>{let f=t.i+l/e.seg,d=Math.floor(f),m=f-d,x=this.v(d,t.off+h,u),g=this.v(d+1,t.off+h,u);return x.map((p,y)=>p+(g[y]-p)*m)},o=l=>.03+t.h*(l/t.len)**1.25,a=t.w/2;for(let l=0;l<s;l++){let h=l/s*t.len,u=(l+1)/s*t.len,f=l%2?G.center:G.ink;n.quad(r(h,-a,o(h)),r(u,-a,o(u)),r(u,a,o(u)),r(h,a,o(h)),l===s-1?G.red:f),n.quad(r(h,a,-.1),r(h,a,o(h)),r(u,a,o(u)),r(u,a,-.1),G.red,.9),n.quad(r(h,-a,o(h)),r(h,-a,-.1),r(u,-a,-.1),r(u,-a,o(u)),G.red,.9)}let c=t.len;n.quad(r(c,a,-.1),r(c,a,o(c)),r(c,-a,o(c)),r(c,-a,-.1),G.railDark);for(let l of[-20,-13,-6])for(let h of[-1,1]){let u=r(l,0,.04),f=r(l+1.6,0,.04),d=r(l-1.8,h*a*.6,.04),m=r(l-.2,h*a*.6,.04);h>0?n.quad(u,f,m,d,G.white):n.quad(d,m,f,u,G.white)}}}tunnel(){let{in:t,out:e}=this.track.tunnel,n=Bt+.75,s=3,r=[[n,-.6],[n,4.2],[n*.86,6.4],[n*.55,7.8],[0,8.4],[-n*.55,7.8],[-n*.86,6.4],[-n,4.2],[-n,-.6]],o=[[58,-9],[40,.5],[27,6.5],[15,10.6],[0,11.8],[-15,10.6],[-27,6.5],[-40,.5],[-58,-9]],a=(c,l,h,u,f,d,m,x)=>{let[g,p]=u[f],[y,_]=u[f+1],v=this.v(l,g,p),P=this.v(h,g,p),E=this.v(h,y,_),T=this.v(l,y,_);x?c.quad(v,P,E,T,d,m):c.quad(v,T,E,P,d,m)};for(let c=t;c<e;c+=s){let l=Math.min(e,c+s),h=this.chunk(c),u=(c-t)/s;for(let f=0;f<r.length-1;f++)a(h,c,l,r,f,u%4===0?9278623:6121077,f>1&&f<6?.75:.9,!0);for(let f of[-1,1]){let d=f>0?16762394:2610175,m=[[f*(n-.08),1.5],[f*(n-.08),1.8]];if(f<0&&m.reverse(),a(h,c,l,m,0,d,2.2,!0),u%2===0){let x=[[f*4.2+.5,7.85],[f*4.2-.5,7.85]];a(h,c,l,x,0,G.white,2.4,!0)}}for(let f=0;f<o.length-1;f++)a(h,c,l,o,f,Oe(u,f)>.5?G.grass:G.grassDark,1,!1)}for(let[c,l]of[[t,!1],[e,!0]]){let h=this.chunk(c===t?t:e-1),u=d=>{for(let m=0;m<o.length-1;m++)if(d<=o[m][0]&&d>=o[m+1][0])return o[m+1][1]+(o[m][1]-o[m+1][1])*(d-o[m+1][0])/(o[m][0]-o[m+1][0]);return-9},f=(d,m,x,g,p)=>{let y=[this.v(c,d,m),this.v(c,d,u(d)+.5),this.v(c,x,u(x)+.5),this.v(c,x,g)];l||y.reverse(),h.quad(...y,p)};for(let d=0;d<r.length-1;d++)r[d][0]!==r[d+1][0]&&f(r[d][0],r[d][1],r[d+1][0],r[d+1][1],12167829);for(let d of[-1,1]){let m=[n,21,27,40,58].map(x=>x*d);for(let x=0;x<m.length-1;x++){let[g,p]=d>0?[m[x+1],m[x]]:[m[x],m[x+1]];f(g,-14,p,-14,x?G.rock:12167829)}for(let x=0;x<6;x++){let g=-.4+x*.8,p=[this.v(c,d*(n-.02),g),this.v(c,d*(n-.02),g+.8),this.v(c,d*(n+.7),g+.8),this.v(c,d*(n+.7),g)],y=this.track.tan[c],_=l?.06:-.06;for(let v of p)v[0]+=y.x*_,v[2]+=y.z*_;d>0===l&&p.reverse(),h.quad(...p,x%2?G.white:G.red)}}}}signs(){let t=this.track;for(let[e,n]of t.ranges(s=>t.corner[s]>.3)){let s=0;for(let a=e;a<e+n;a++)Math.abs(t.curv[a])>Math.abs(s)&&(s=t.curv[a]);let r=s>0,o=r?-1:1;for(let a=0;a<5;a++)this.arrow(e-2+a*8,o*(Bt+2.6),r);for(let a of[-1,1])this.arrow(e-34,a*(Bt+2.2),r);for(let a=0;a<4;a++){let c=this.frame(e-14+a*2,o*(Bt+1.1),-.3);this.chunk(e).lathe(c,8,[[.55,0],[.6,.45],[.6,.85],[.55,1.3],[0,1.32]],l=>l===1?G.white:G.center)}}}arrow(t,e,n){let s=this.track.N,r=(t%s+s)%s,o=this.track.tan[r],a=this.track.side[r],c=this.v(r,e,-.3),l=this.chunk(t),h=-o.x-a.x*Math.sign(e)*.35,u=-o.z-a.z*Math.sign(e)*.35,f=Math.hypot(h,u);h/=f,u/=f;let d=(N,W,$)=>[c[0]+u*N+h*$,c[1]+W,c[2]-h*N+u*$],m=2.1,x=1.7,g=5;this.taken.push([c[0],c[2],2.2]);for(let N of[-m*.72,m*.72])l.box(d,N-.11,N+.11,-.8,g-.2,-.32,-.12,G.railDark);l.box(d,-m,m,x,g,-.1,.06,10134701),l.quad(d(-m+.1,x+.1,.09),d(m-.1,x+.1,.09),d(m-.1,g-.1,.09),d(-m+.1,g-.1,.09),G.white,2);let p=n?-1:1,y=x+.45,_=(N,W)=>d(N*p,y+W,.14),v=(N,W,$,q)=>p>0?l.quad(N,W,$,q,G.red,1.4):l.quad(q,$,W,N,G.red,1.4);v(_(-1.4,0),_(-.75,0),_(-.75,.7),_(-1.4,.7));let P=.05,E=.7,T=1.45,C=.8;for(let N=0;N<4;N++){let W=Math.PI-N*Math.PI/8,$=Math.PI-(N+1)*Math.PI/8,q=Math.cos(W),et=Math.sin(W),X=Math.cos($),rt=Math.sin($);v(_(P+T*q,E+T*et),_(P+C*q,E+C*et),_(P+C*X,E+C*rt),_(P+T*X,E+T*rt))}v(_(P,E+C),_(P+.45,E+C),_(P+.45,E+T),_(P,E+T));let S=_(P+.45,E+C-.4),M=_(P+1.4,E+(C+T)/2),L=_(P+.45,E+T+.4);p>0?l.tri(S,M,L,G.red,1.4):l.tri(L,M,S,G.red,1.4);let D=(N,W)=>this.drop(c[0]+u*N,c[2]-h*N,W);this.shadowPoly([D(-m,x),D(m,x),D(m,g),D(-m,g)])}lamps(){for(let e=8,n=0;e<this.track.N-6;e+=22,n++){if(this.track.under(e))continue;let s=n%2?1:-1,r=this.chunk(e),o=this.frame(e,s*(Bt+.9),-.3),a=o(0,0,0);this.taken.push([a[0],a[2],.5]),r.lathe(o,5,[[.16,-.6],[.09,8.4]],G.railDark),r.box(o,-.07,.07,8.4-.12,8.4,0,2.6,G.railDark),r.box(o,-.16,.16,8.4-.3,8.4-.1,2,3.1,G.white)}}skidArt(){let t=this.track,e=this.rnd,n=t.N,s=(r,o,a)=>{for(let c of[-.82,.82])for(let l=0;l<o;l+=2){let h=r+l,u=r+l+2,f=g=>.14*Math.min(1,g/8,(o-g)/8)+.02,d=(g,p)=>this.v(g,p,.05),m=a(l/o)+c,x=a((l+2)/o)+c;this.shadowPoly([d(h,m-f(l)),d(u,x-f(l+2)),d(u,x+f(l+2)),d(h,m+f(l))])}};for(let[r,o]of t.ranges(a=>t.corner[a]>.3)){let a=0;for(let l=r;l<r+o;l++)Math.abs(t.curv[l])>Math.abs(a)&&(a=t.curv[l]);let c=Math.sign(a);for(let l=0;l<3;l++){let h=-c*(2+e()*4.5),u=c*(1+e()*5),f=-c*(1+e()*5),d=Math.floor(e()*26);s(r-22+d,44+Math.floor(e()*26),m=>m<.5?h+(u-h)*Ve(0,.5,m):u+(f-u)*Ve(.5,1,m))}}for(let r=0;r<6;r++)s(n-34+r*6,14+Math.floor(e()*10),()=>r%2?3.4:-3.4)}start(){let t=this.chunk(0),e=14,n=(Je*2-1.4)/e,s=this.track.tan[0],r=(l,h)=>{let u=this.v(0,h,.03);return[u[0]+s.x*l*n,u[1],u[2]+s.z*l*n]};for(let l=0;l<3;l++)for(let h=0;h<e;h++){let u=-Je+.7+h*n;t.quad(r(l,u),r(l+1,u),r(l+1,u+n),r(l,u+n),(l+h)%2?G.ink:G.white)}let o=this.frame(1,1e-4),a=7.4,c=Bt+1.4;for(let l of[-1,1])t.box(o,-.9,.9,-.5,a+2,l*c-.7,l*c+.7,G.red),t.box(o,-1.2,1.2,-.5,1.2,l*c-1,l*c+1,G.white);t.box(o,-.7,.7,a,a+2,-c,c,G.red);for(let l of[-.75,.75])for(let h=0;h<20;h++)for(let u=0;u<2;u++){let f=-7+h*.7,d=a+.3+u*.7,m=(h+u)%2?G.ink:G.white,x=[o(l,d,f),o(l,d,f+.7),o(l,d+.7,f+.7),o(l,d+.7,f)];l>0&&x.reverse(),t.quad(...x,m)}for(let l of[-1,1])this.flag(t,o,0,a+2,l*(c-.2),l>0?G.center:G.dome);for(let l of[-9,-5,5,9])this.flag(t,o,0,a+2,l,G.white);this.startPos=new R(...this.v(0,0))}flag(t,e,n,s,r,o){t.box(e,n-.06,n+.06,s,s+2.6,r-.06,r+.06,G.railDark);let a=e(n,s+2.6,r),c=e(n,s+1.5,r),l=e(n-.4,s+2.1,r+1.9);t.tri(a,c,l,o),t.tri(l,c,a,o)}house(t,e,n,s,r,o,a={}){let c=this.chunk(t),l=this.frame(t,e,-.5,a.turn||0),h=l(0,0,0),u=3.1,f=r*u+.5,d=n/2,m=s/2;if(!this.free(h[0],h[2],Math.max(d,m)*.9,Bt+1))return;if(this.taken.push([h[0],h[2],Math.hypot(d,m)*.8]),c.box(l,-d,d,-4,f,-m,m,o),c.box(l,-d-.08,d+.08,-4,.9,-m-.08,m+.08,12167829),a.gable){let y=f+s*.28,_=f-.05,v=l(-d-.5,_,m+.5),P=l(d+.5,_,m+.5),E=l(d+.5,_,-m-.5),T=l(-d-.5,_,-m-.5),C=l(-d-.5,y,0),S=l(d+.5,y,0);c.quad(v,P,S,C,a.roof||G.roof),c.quad(E,T,C,S,a.roof||G.roof),c.tri(P,E,S,o),c.tri(T,v,C,o),c.quad(P,v,T,E,9071184)}else c.box(l,-d-.35,d+.35,f,f+.45,-m-.35,m+.35,a.roof||G.frame,13616820);let x=(p,y,_,v,P,E)=>{let T=(C,S,M)=>c.quad(p(y-v/2-C,_-C,S),p(y+v/2+C,_-C,S),p(y+v/2+C,_+P+C,S),p(y-v/2-C,_+P+C,S),M);T(.16,.06,G.frame),T(0,.12,E)};[[(p,y,_)=>l(p,y,m+_),n],[(p,y,_)=>l(d+_,y,-p),s],[(p,y,_)=>l(-d-_,y,p),s]].forEach(([p,y],_)=>{let v=Math.max(1,Math.floor(y/3));for(let P=0;P<v;P++)for(let E=0;E<r;E++){let T=(P-(v-1)/2)*(y/v);_===0&&E===0&&P===v>>1?x(p,T,.95,1.4,1.9,G.door):x(p,T,1.35+E*u,1.2,1.4,Oe(P+t,E)>.8?9426656:G.window)}}),this.shadowBox(l,d,m,f)}stall(t,e,n){let s=this.chunk(t),r=this.frame(t,e,-.4),o=r(0,0,0);if(!this.free(o[0],o[2],1.2,Bt+.6))return;this.taken.push([o[0],o[2],2.6]);let a=2.6,c=1.6;for(let f of[-a,a])for(let d of[-c,c])s.box(r,f-.07,f+.07,-1,d>0?2.5:3.2,d-.07,d+.07,G.trunk);let l=8,h=(a*2+.6)/l;for(let f=0;f<l;f++){let d=-a-.3+f*h,m=f%2?G.white:n,x=r(d,2.45,c+.6),g=r(d+h,2.45,c+.6),p=r(d+h,3.3,-c-.2),y=r(d,3.3,-c-.2);s.quad(x,g,p,y,m),s.quad(y,p,g,x,m,.6),s.quad(r(d,2.1,c+.62),r(d+h,2.1,c+.62),g,x,m)}s.box(r,-a,a,-1,1,.3,c,12157512,9067568);let u=[15763996,G.red,16043807,7058734,8138618];for(let f=0;f<5;f++){let d=-a+.55+f*1.02;s.lathe((m,x,g)=>r(d+m,1+x,.95+g),6,[[.46,0],[.34,.25],[0,.42]],u[(f+t)%5])}this.shadowBox(r,a,c,2.9)}bazaar(){let t=[G.wallA,G.wallB,G.wallC,G.wallD],e=[G.red,G.dome,G.center,G.green],n=this.rnd;this.taken.push([...this.madrasaAt(),27]);for(let r of[-1,1]){let o=r>0?1:0;for(let a=14,c=0;a<190;a+=9,c++)this.house(a,r*(Bt+12),11+n()*2,9,1+Math.floor(n()*3),t[(c+o*2)%4],{gable:n()>.6,roof:n()>.5?G.roof:G.frame});for(let a=20,c=0;a<180;a+=6,c++)c%4!==3&&this.stall(a,r*(Bt+3.2),e[(c+o)%4])}let s=[G.red,G.center,G.white,G.dome,G.green];for(let r of[34,62,90,118,146]){let o=this.chunk(r),a=22,c=Bt+1,l=this.frame(r,1e-4);for(let u of[-1,1])o.box(l,-.12,.12,-.8,8,u*c-.12,u*c+.12,G.trunk);let h=u=>{let f=u/a*2-1;return[f*c,6.3+f*f*1.6]};for(let u=0;u<a;u++){let[f,d]=h(u),[m,x]=h(u+1),g=l(0,d,f),p=l(0,x,m),y=l(0,(d+x)/2-1,(f+m)/2);o.tri(g,y,p,s[u%5]),o.tri(p,y,g,s[u%5])}}}village(){let t=[G.wallC,G.wallA,G.wallD,G.wallB],e=this.rnd;for(let[n,s,r]of[[405,490,15],[520,600,16],[700,800,19],[980,1060,18]])for(let o=n,a=0;o<s;o+=r,a++)for(let c of[-1,1])e()>.78||this.house(o+Math.floor(e()*5),c*(Bt+11+e()*7),8+e()*4,7+e()*2,e()>.45?2:1,t[(a+(c>0?1:0))%4],{gable:e()>.3,turn:(e()-.5)*.3})}madrasaAt(){let t=this.v(150,-(Bt+34));return[t[0],t[2]]}madrasa(){let t=this.chunk(150),e=this.frame(150,-(Bt+34),-1.2),n=15784358,s=14270604,r=1200254;t.box(e,-21,21,-5,9,-9,7,n,s),t.box(e,-21.3,21.3,8.6,9.8,-9.3,7.3,G.tile,s),t.box(e,-8,8,-5,18,-5,8.5,n,s),t.box(e,-8.3,8.3,17,18.6,-5.3,8.8,G.tile,s);let o=(c,l,h,u,f)=>{let d=[[-l,0],[l,0],[l,h*.55],[l*.8,h*.76],[l*.4,h*.92],[0,h],[-l*.4,h*.92],[-l*.8,h*.76],[-l,h*.55]].map(([m,x])=>e(c+m,x,u));for(let m=1;m<d.length-1;m++)t.tri(d[0],d[m],d[m+1],f)};t.quad(e(-6.8,0,8.6),e(6.8,0,8.6),e(6.8,16,8.6),e(-6.8,16,8.6),G.tile),o(0,5.6,14.6,8.72,G.center),o(0,5.1,14,8.84,r),o(0,2,5,8.96,G.door);for(let c of[-17,-12.5,12.5,17])o(c,1.75,6.8,7.12,G.tile),o(c,1.4,6.2,7.24,r);let a=(c,l,h,u)=>{let f=(d,m,x)=>e(c+d,h+m,l+x);t.lathe(f,12,[[u*.92,-2],[u*.92,1.4]],(d,m)=>m%2?G.tile:n),t.lathe(f,12,[[u,1.4],[u*1.08,3],[u*.98,u*.75+1],[u*.66,u*1.1+1],[u*.25,u*1.36+1],[0,u*1.5+1]],(d,m)=>m%2?G.dome:2079172),t.lathe(f,4,[[.16,u*1.45+1],[.05,u*1.5+4]],G.center)};a(0,-3,19.5,6.4),a(-15,-1,10.5,3.6),a(15,-1,10.5,3.6);for(let c of[-24,24]){let l=(h,u,f)=>e(c+h,u,4+f);t.lathe(l,8,[[2.1,-5],[1.7,10],[1.5,23]],(h,u)=>(h+u)%2?n:14926984),t.lathe(l,8,[[1.5,23],[2.2,24],[2.2,25],[1.4,25.2],[1.4,27.4]],h=>h<3?G.tile:n),t.lathe(l,8,[[1.7,27.4],[1.3,29.2],[0,31]],G.dome)}}rocks(){let t=this.track,e=this.rnd,n=(s,r,o)=>{let a=this.v(s,r),c=a[0],l=a[2];if(!this.free(c,l,o*1.15,Bt+1.5))return;this.taken.push([c,l,o*.8]);let h=a[1]-1.5-o*.15,u=e()*9,f=o*(.9+e()*.9),d=(m,x,g)=>{let p=.82+ri(m*.9+u,g*.9+x)*.4;return[c+m*p,h+x,l+g*p]};this.chunk(s).lathe(d,7,[[o,-3],[o*.95,f*.35],[o*.7,f*.75],[o*.3,f],[0,f*1.02]],(m,x)=>m>1?G.grass:(m+x)%2?G.rock:G.rockDark,.5)};for(let[s,r]of[[215,390],[600,700],[820,960],[1070,1150]])for(let o=s;o<r;o+=5)e()>.25&&n(o,Bt+8+e()*5,4+e()*5);for(let s=0;s<t.N;s+=23)n(s,(e()>.5?1:-1)*(Bt+8+e()*14),1.6+e()*2)}trees(){let t=this.rnd;for(let[e,n,s]of[[195,400,[-1]],[400,490,[1,-1]],[560,660,[1]],[700,960,[-1,1]],[1070,1185,[1,-1]]])for(let r=e;r<n;r+=7)for(let o of s)t()>.12&&this.tree(r,o*(Bt+3.6+t()*1.2),"poplar",9+t()*5);for(let e=0;e<this.track.N;e+=5)for(let n of[-1,1]){if(t()>.55)continue;let s=t();this.tree(e,n*(Bt+5+t()*t()*70),s<.35?"pine":s<.6?"poplar":s<.8?"round":"bush",5+t()*5)}}tree(t,e,n,s){let[r,,o]=this.v(t,e),a=this.rnd,c=this.lake;if(!this.free(r,o,n==="bush"?.8:1.1,Bt+1.2)||Math.hypot(r-c.x,o-c.z)<c.r+14)return;this.taken.push([r,o,1]);let l=this.height(r,o),h=this.chunk(t),u=a()*6.28,f=Math.cos(u),d=Math.sin(u),m=(g,p,y)=>[r+g*f-y*d,l+p,o+g*d+y*f];if(n==="bush"){let g=.9+a()*.9;h.lathe(m,6,[[g,-.3],[g*1.15,g*.55],[g*.6,g*1.25],[0,g*1.4]],(p,y)=>y%2?G.bush:G.grassDark,.5);return}h.lathe(m,5,[[.34,-1],[.26,s*.3]],G.trunk);let x;if(n==="poplar"){let g=a()>.5?G.poplar:G.poplarLight;x=s*.1,h.lathe(m,6,[[x*.45,s*.12],[x,s*.3],[x*1.02,s*.52],[x*.7,s*.78],[0,s]],(p,y)=>(p+y)%3?g:G.poplar,.5)}else if(n==="pine"){x=s*.24;for(let g=0;g<3;g++)h.lathe(m,6,[[.1,s*(.24+g*.23)],[x*(1-g*.26),s*(.2+g*.23)],[0,s*(.56+g*.22)]],g%2?3443280:G.pine)}else x=s*.34,h.lathe(m,7,[[x*.55,s*.28],[x,s*.5],[x*.85,s*.78],[x*.4,s*.97],[0,s]],(g,p)=>(g+p)%2?G.bush:G.poplarLight,.5);this.shadowTree(r,o,x,s)}drop(t,e,n){let s=this.sunDir,r=n/s.y,o=t-s.x*r,a=e-s.z*r,c=this.track.project(o,a),l=Math.abs(c.off);if(l>19)return null;let h=l>Je+Rn?Math.min(.3,(l-Je-Rn)/6*.28):0;return[o,c.y-h+.07,a]}shadowPoly(t){if(t.some(n=>!n))return;let e=[0,0,0];for(let n of t)n.forEach((s,r)=>e[r]+=s/t.length);for(let n=0;n<t.length;n++){let s=t[n],r=t[(n+1)%t.length];(s[2]-e[2])*(r[0]-e[0])-(s[0]-e[0])*(r[2]-e[2])>0?this.shade.tri(e,s,r,16777215):this.shade.tri(e,r,s,16777215)}}shadowTree(t,e,n,s){let r=this.sunDir,o=Math.hypot(r.x,r.z),a=-r.z/o*n,c=r.x/o*n,l=[[.12,.45],[.3,1],[.52,1.02],[.78,.7],[1,.05]],h=([u,f],d)=>this.drop(t+a*f*d,e+c*f*d,s*u);for(let u=0;u<l.length-1;u++)this.shadowPoly([h(l[u],1),h(l[u+1],1),h(l[u+1],-1),h(l[u],-1)])}shadowBox(t,e,n,s){for(let[r,o]of[[[-e,n],[e,n]],[[e,n],[e,-n]],[[-e,-n],[-e,n]]])for(let a=0;a<5;a++)for(let c=0;c<3;c++){let l=(m,x)=>{let g=t(r[0]+(o[0]-r[0])*m,0,r[1]+(o[1]-r[1])*m);return this.drop(g[0],g[2],x)},h=c/3,u=(c+1)/3,f=s*a/5,d=s*(a+1)/5;this.shadowPoly([l(h,f),l(u,f),l(u,d),l(h,d)])}}inside(t,e){let n=this.track.pts,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r],c=n[o];a.z>e!=c.z>e&&t<(c.x-a.x)*(e-a.z)/(c.z-a.z)+a.x&&(s=!s)}return s}terrain(t,e){let{best:n,bd:s}=this.track.nearestGlobal(t,e),r=Math.sqrt(s),o=this.lake,a=this.groundY+ri(t*.02,e*.02)*5;this.inside(t,e)||(a+=Ve(50,330,r)*(46+ri(t*.011+5,e*.011)*60));let c=Math.hypot(t-o.x,e-o.z)-(o.r+(ri(t*.03,e*.03)-.5)*34),l=Ve(-6,45,c);a=a*l+(o.y+1.6)*(1-l)-(1-Ve(-14,8,c))*6;let h=Ve(Bt+14,Bt+62,r);return(this.track.pts[n].y-3.2)*(1-h)+a*h}height(t,e){let n=this.track.project(t,e),s=Math.abs(n.off),r=s>27?-99:n.y-(s<19.5?.45:.5+(s-19.5)/7.5*5);return Math.max(r,this.terrain(t,e)-.5)}ground(){let t=new ls,e=18,n=48,s=this.track.cx-n*e/2,r=this.track.cz-n*e/2,o=[],a=this.lake;for(let l=0;l<=n;l++)for(let h=0;h<=n;h++){let u=s+h*e+(Oe(h,l)-.5)*e*.5,f=r+l*e+(Oe(l,h+7)-.5)*e*.5;o.push([u,this.terrain(u,f),f])}let c=(l,h,u)=>{let f=(l[1]+h[1]+u[1])/3,d=(l[0]+h[0]+u[0])/3,m=(l[2]+h[2]+u[2])/3,x=Math.max(l[1],h[1],u[1])-Math.min(l[1],h[1],u[1]),g=ri(d*.025+3,m*.025),p=g>.66?G.grassDry:g>.42?G.grass:G.grassDark;Math.hypot(d-a.x,m-a.z)<a.r+40&&f<a.y+2?p=G.sand:x>13&&(p=Oe(d,m)>.5?G.rock:G.rockDark),t.tri(l,h,u,p)};for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=l*(n+1)+h,f=o[u],d=o[u+1],m=o[u+n+2],x=o[u+n+1];(h+l)%2?(c(f,x,d),c(d,x,m)):(c(f,x,m),c(f,m,d))}return t.mesh(this.mat)}water(){let t=new ls,e=this.lake,n=26,s=[0,.35,.62,.84,1],r=(o,a)=>{let c=a%n/n*6.2832+o%2*.12,l=s[o]*(e.r+26);return[e.x+Math.cos(c)*l,e.y+(o&&o<4?(Oe(a%n,o)-.5)*.5:0),e.z+Math.sin(c)*l]};for(let o=0;o<s.length-1;o++)for(let a=0;a<n;a++){let c=l=>Oe(a+l*31,o)>.5?G.water:o<2?G.waterDeep:2872015;t.tri(r(o,a),r(o+1,a+1),r(o+1,a),c(0)),o&&t.tri(r(o,a),r(o,a+1),r(o+1,a+1),c(1))}return t.mesh(this.mat)}mountains(){let t=new ls,e=84,{cx:n,cz:s}=this.track,r=[372,450,550,670,820,1e3],o=[-60,66,132,176,96,-20],a=[0,.22,.62,1,.3,0],c=[[-.1,.24,290],[.9,.12,120],[1.75,.16,190],[2.6,.13,130],[3.6,.17,210],[4.5,.12,120],[5.4,.14,160]],l=(u,f)=>{let d=f%e,m=(d+u%2*.5)/e*6.2832,x=r[u]*(.96+Oe(d,u)*.08),g=o[u]*(.45+ri(d*.55,u*.9+2)*1.05);for(let[p,y,_]of c)g+=_*a[u]*Math.max(0,1-Math.abs(Math.atan2(Math.sin(m-p),Math.cos(m-p)))/y);return[n+Math.cos(m)*x,this.groundY+g,s+Math.sin(m)*x]},h=(u,f,d)=>{let m=(u[1]+f[1]+d[1])/3+(Oe(u[0],f[2])-.5)*44;t.tri(u,f,d,m>205?G.snow:m>150?this.canyon?G.rockDark:9410477:m>92?G.rock:m>62?this.canyon?14252616:8231498:G.grassDark)};for(let u=0;u<r.length-1;u++)for(let f=0;f<e;f++){let d=l(u,f),m=l(u,f+1),x=l(u+1,f+1),g=l(u+1,f);u%2?(h(d,m,x),h(d,x,g)):(h(d,m,g),h(m,x,g))}return t.mesh(this.mat)}sky(){let t=new Fr(2400,24,14),e=t.attributes.position,n=[],s=new xt,r=Ic(G.skyTop),o=Ic(G.skyMid),a=Ic(G.skyLow);for(let l=0;l<e.count;l++){let h=e.getY(l)/2400;h<.25?s.copy(a).lerp(o,Ve(0,.25,h)):s.copy(o).lerp(r,Ve(.25,.75,h)),n.push(s.r,s.g,s.b)}t.setAttribute("color",new fe(n,3));let c=new jt(t,new we({vertexColors:!0,side:an,fog:!1,depthWrite:!1}));return c.position.set(this.track.cx,0,this.track.cz),c.renderOrder=-10,c.frustumCulled=!1,c}clouds(){let t=new ls,e=this.rnd,{cx:n,cz:s}=this.track;for(let r=0;r<15;r++){let o=r/15*6.2832+e()*.3,a=900+e()*500,c=n+Math.cos(o)*a,l=s+Math.sin(o)*a,h=330+e()*260,u=50+e()*60;for(let f=-1;f<=1;f++){let d=u*(f?.62:1),m=-Math.sin(o)*f*u*1.05,x=Math.cos(o)*f*u*1.05,g=e()*9,p=(y,_,v)=>{let P=.8+ri(y*.05+g,v*.05)*.5;return[c+m+y*P,h+_,l+x+v*P]};t.lathe(p,7,[[0,-d*.16],[d*.85,-d*.12],[d,d*.12],[d*.6,d*.46],[0,d*.58]],G.cloud,.5)}}return t.mesh(new si({vertexColors:!0,fog:!1,emissive:12570848,emissiveIntensity:.75}))}};var hs={launch:15,power:420,air:.00134,nitro:27,nitroTop:105,brake:36,shift:.13},Ds=[0,13,24,36,48,59,90],Gr=1.2,Ub=1.02;function Lc(i,t){let e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>21)return null;let s=Math.sin(i.yaw),r=Math.cos(i.yaw),o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=f=>Math.min(Gr,Math.max(-Gr,f)),l=null,h=(f,d)=>{let m=e+s*f-o*d,x=n+r*f-a*d,g=Math.hypot(m,x);(!l||g<l.d)&&(l={d:g,x:m,z:x})};for(let f of[Gr,-Gr])h(f,c((e+s*f)*o+(n+r*f)*a));for(let f of[Gr,-Gr])h(c((o*f-e)*s+(a*f-n)*r),f);let u=Ub*2-l.d;if(u<=0)return null;if(l.d<.05){let f=Math.hypot(e,n)||1;return{depth:u,nx:e/f||1,nz:n/f}}return{depth:u,nx:l.x/l.d,nz:l.z/l.d}}var Pc={side:33,downforce:.27},Om={sport:{v:1.05,a:1.02,g:.99,n:.95},coupe:{v:1.02,a:1,g:.99,n:1},hatch:{v:.97,a:1.04,g:1.05,n:.96},sedan:{v:1.01,a:.97,g:1,n:1.04},jeep:{v:.96,a:1.05,g:1,n:1},bus:{v:.95,a:.98,g:1.03,n:1.06},police:{v:1.03,a:1.03,g:.98,n:.97}},Dc={v:1,a:1,g:1,n:1},Nc=i=>Math.min(hs.launch,hs.power/Math.max(1,i)),Uc=i=>hs.air*i*i,cf=i=>hs.nitro*Math.min(1,Math.max(0,(hs.nitroTop-i)/25)),Fm=i=>Pc.side+Pc.downforce*i,Oc=i=>{let t=Math.max(1e-4,Math.abs(i)),e=Pc.downforce;return(e+Math.sqrt(e*e+4*t*Pc.side))/(2*t)};function lf(i,t){if(t===ym)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Uo||t===Ac){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===Uo)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Fc=class extends Ni{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new If(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=as.extractUrlBase(t);o=as.resolveURL(l,this.path)}else o=as.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Lo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Vm){try{o[Yt.KHR_BINARY_GLTF]=new Pf(t)}catch(u){s&&s(u);return}r=JSON.parse(o[Yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Bf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Yt.KHR_MATERIALS_UNLIT:o[u]=new pf;break;case Yt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Lf(r,this.dracoLoader);break;case Yt.KHR_TEXTURE_TRANSFORM:o[u]=new Df;break;case Yt.KHR_MESH_QUANTIZATION:o[u]=new Nf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function Ob(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var Yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},df=class{constructor(t){this.parser=t,this.name=Yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new xt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],cn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new bc(h),l.distance=u;break;case"spot":l=new Mc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},pf=class{constructor(){this.name=Yt.KHR_MATERIALS_UNLIT}getMaterialType(){return we}extendParams(t,e,n){let s=[];t.color=new xt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],cn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Te))}return Promise.all(s)}},mf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},gf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Rt(a,a)}return Promise.all(r)}},xf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},_f=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},yf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new xt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Te)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},vf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Mf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new xt().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},bf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Sf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new xt().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Te)),Promise.all(r)}},wf=class{constructor(t){this.parser=t,this.name=Yt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Tf=class{constructor(t){this.parser=t,this.name=Yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ef=class{constructor(t){this.parser=t,this.name=Yt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Af=class{constructor(t){this.parser=t,this.name=Yt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Rf=class{constructor(t){this.parser=t,this.name=Yt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Cf=class{constructor(t){this.name=Yt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},If=class{constructor(t){this.name=Yt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Tt,g=new R,p=new Re,y=new R(1,1,1),_=new xn(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(g,p,y));for(let v in c)if(v==="_COLOR_0"){let P=c[v];_.instanceColor=new Ci(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Se.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Vm="glTF",Fo=12,Bm={JSON:1313821514,BIN:5130562},Pf=class{constructor(t){this.name=Yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Fo,r=new DataView(t,Fo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Bm.JSON){let l=new Uint8Array(t,Fo+o,a);this.content=n.decode(l)}else if(c===Bm.BIN){let l=Fo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Yt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Of[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Of[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Wr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,cn,f)})})}},Df=class{constructor(){this.name=Yt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Nf=class{constructor(){this.name=Yt.KHR_MESH_QUANTIZATION}},Bc=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,_=p-f+u;for(let v=0;v!==a;v++){let P=o[x+v+a],E=o[x+v+c]*h,T=o[m+v+a],C=o[m+v]*h;r[v]=y*P+_*E+g*T+p*C}return r}},Fb=new Re,Uf=class extends Bc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Fb.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},km={9728:qe,9729:on,9984:Wu,9985:yo,9986:mr,9987:ei},zm={33071:wi,33648:So,10497:Rs},hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bb={CUBICSPLINE:void 0,LINEAR:Ar,STEP:Er},uf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new En({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),i.DefaultMaterial}function Ns(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ui(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function zb(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Hb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vb(i){let t,e=i.extensions&&i.extensions[Yt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ff(e.attributes):t=i.indices+":"+ff(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+ff(i.targets[n]);return t}function ff(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Ff(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wb=new Tt,Bf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Ob,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new yc(this.options.manager):this.textureLoader=new Sc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ns(r,a,s),Ui(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Yt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(as.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=hf[s.type],a=Wr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Pe(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=hf[s.type],l=Wr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=e.cache.get(y);_||(x=new l(a,p*d,s.count*d/h),_=new Nr(x,d/h),e.cache.add(y,_)),g=new Is(_,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new Pe(x,c,m);if(s.sparse!==void 0){let p=hf.SCALAR,y=Wr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,P=new y(o[1],_,s.sparse.count*p),E=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Pe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,C=P.length;T<C;T++){let S=P[T];if(g.setX(S,E[T*c]),c>=2&&g.setY(S,E[T*c+1]),c>=3&&g.setZ(S,E[T*c+2]),c>=4&&g.setW(S,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=km[f.magFilter]||on,h.minFilter=km[f.minFilter]||ei,h.wrapS=zm[f.wrapS]||Rs,h.wrapT=zm[f.wrapT]||Rs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qe&&h.minFilter!==on,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(x){let g=new ke(x);g.needsUpdate=!0,f(g)}),e.load(as.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ui(u,o),u.userData.mimeType=o.mimeType||Gb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Yt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Yt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Io,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Co,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return En}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[Yt.KHR_MATERIALS_UNLIT]){let u=s[Yt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],cn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Te)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=dn);let h=r.alphaMode||uf.OPAQUE;if(h===uf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===uf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==we&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Rt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==we&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==we){let u=r.emissiveFactor;a.emissive=new xt().setRGB(u[0],u[1],u[2],cn)}return r.emissiveTexture!==void 0&&o!==we&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Te)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ui(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ns(s,u,r),u})}createUniqueName(t){let e=xe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Hm(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=Vb(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Yt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Hm(new Le,l,e),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?kb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,y=l[d];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new oc(x,y):new jt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===On.TRIANGLE_STRIP?p.geometry=lf(p.geometry,Ac):g.mode===On.TRIANGLE_FAN&&(p.geometry=lf(p.geometry,Uo));else if(g.mode===On.LINES)p=new uc(x,y);else if(g.mode===On.LINE_STRIP)p=new Ur(x,y);else if(g.mode===On.LINE_LOOP)p=new fc(x,y);else if(g.mode===On.POINTS)p=new dc(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Hb(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Ui(p,r),g.extensions&&Ns(s,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Ns(s,u[0],r),u[0];let f=new Ie;r.extensions&&Ns(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Be(Ke.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Lr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ui(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Tt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new cc(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let v=f[y],P=d[y],E=m[y],T=x[y],C=g[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=n._createAnimationTracks(v,P,E,T,C);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new _c(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Wb)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ro:l.length>1?h=new Ie:l.length===1?h=l[0]:h=new Se,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ui(h,r),r.extensions&&Ns(n,h,r),r.matrix!==void 0){let u=new Tt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Ie;n.name&&(r.name=s.createUniqueName(n.name)),Ui(r,n),n.extensions&&Ns(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof pn||f instanceof ke)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];us[r.path]===us.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(us[r.path]){case us.weights:l=Pi;break;case us.rotation:l=Li;break;case us.position:case us.scale:l=Di;break;default:n.itemSize===1?l=Pi:l=Di;break}let h=s.interpolation!==void 0?Bb[s.interpolation]:Ar,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+us[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Ff(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Li?Uf:Bc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Xb(i,t,e){let n=t.attributes,s=new Dn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),a.normalized){let h=Ff(Wr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Ff(Wr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Hm(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Of[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return $t.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$t.workingColorSpace}" not supported.`),Ui(i,t),Xb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?zb(i,t.targets,e):i})}var Wm=.52,Xm=.112,zc=.5,Gm=.25,Hc=.5,Gc=["01","02","03","04","05","06","07","08","09"],qb="#f8c300",kc='"Bahnschrift", "DIN Alternate", "Arial Narrow", Arial, sans-serif',Yb=/[^A-Z]/g;function Bo(i){if(i=i&&typeof i=="object"?i:{},i.style==="custom")return{style:"custom",text:String(i.text??"").toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").replace(/\s+/g," ").trim().slice(0,9)||"NITRO"};let t=String(i.num??"").replace(/\D/g,"").slice(0,4).padStart(4,"0"),e=String(i.ser??"").toUpperCase().replace(Yb,"").slice(0,2).padEnd(2,"A"),n=Gc.includes(i.reg)?i.reg:"01";return{style:"tj",num:t,ser:e,reg:n}}function ko(){let i="ABCEHKMOPTXY",t=e=>Math.floor(Math.random()*e);return{style:"tj",num:String(1e3+t(9e3)),ser:i[t(i.length)]+i[t(i.length)],reg:Gc[t(5)]}}function Wc(i){return["wave","emblem","none"].includes(i)?i:"wave"}function $b(i,t,e,n){i.beginPath();for(let s=0;s<10;s++){let r=-Math.PI/2+s*Math.PI/5,o=s%2?n*.42:n;i.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}i.closePath(),i.fill()}function qm(i,t,e,n,s){let r=s*2/7,o=s*3/7;i.fillStyle="#cc0000",i.fillRect(t,e,n,r),i.fillStyle="#ffffff",i.fillRect(t,e+r,n,o),i.fillStyle="#006600",i.fillRect(t,e+r+o,n,s-r-o);let a=t+n/2,c=o,l=c*.36,h=e+r+c*.78;i.fillStyle=qb,i.fillRect(a-l/2,h-c*.07,l,c*.07);for(let[d,m]of[[0,.11],[-.12,.075],[.12,.075]])i.beginPath(),i.arc(a+d*c,h-c*.08,m*c,Math.PI,0),i.fill(),i.beginPath(),i.arc(a+d*c,h-c*.08-m*c-c*.025,c*.022,0,Math.PI*2),i.fill();let u=h+c*.02,f=c*.5;for(let d=0;d<7;d++){let m=-Math.PI/2+(d-3)*.33;$b(i,a+Math.cos(m)*f,u+Math.sin(m)*f,c*.062)}}function Xc(i,t){let e=Bo(t),n=i.getContext("2d"),s=i.width,r=i.height;return n.clearRect(0,0,s,r),n.fillStyle="#f7f7f4",n.beginPath(),n.roundRect(3,3,s-6,r-6,12),n.fill(),n.lineWidth=5,n.strokeStyle="#111",n.stroke(),n.fillStyle="#111",n.textBaseline="middle",n.textAlign="center",e.style==="custom"?(n.font=`700 74px ${kc}`,n.fillText(e.text,s/2,r/2+3,s-40),e):(qm(n,14,14,70,40),n.strokeStyle="#333",n.lineWidth=1.5,n.strokeRect(14,14,70,40),n.fillStyle="#0a2a7a",n.font=`700 32px ${kc}`,n.fillText("TJ",49,80),n.fillStyle="#111",n.font=`700 80px ${kc}`,n.fillText(`${e.num} ${e.ser}`,252,r/2+4,300),n.fillRect(410,12,3,r-24),n.font=`700 64px ${kc}`,n.fillText(e.reg,462,r/2+4),e)}var Ym=new Tn(Wm,Xm),$m=new wn(Wm+.02,Xm+.02,.012),Zm=new En({color:723723,roughness:.6,metalness:0});function Zb(i){let t=document.createElement("canvas");t.width=512,t.height=112;let e=new Ii(t);e.colorSpace=Te,e.anisotropy=4;let n=new En({map:e,roughness:.38,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=()=>{let o=new Ie,a=new jt($m,Zm);a.position.z=-.008;let c=new jt(Ym,n);return o.add(a,c),o},r={front:s(),rear:s(),set(o){r.value=Xc(t,o),e.needsUpdate=!0}};return r.set(i),r}var Us=null;function Km(){if(Us)return Us;let i=document.createElement("canvas");return i.width=512,i.height=256,qm(i.getContext("2d"),0,0,512,256),Us=new Ii(i),Us.colorSpace=Te,Us.anisotropy=4,Us.userData.shared=!0,Us}var Jm=new Tn(zc,Gm,20,6).translate(zc/2,-Gm/2,0),jm=new Or(.011,.013,Hc,8).translate(0,Hc/2,0),Qm=new Fr(.022,10,8),t0=new Or(.035,.045,.04,12),Vc=new En({color:13225686,metalness:0,roughness:.5}),e0=new En({color:16302848,metalness:0,roughness:.5}),n0=new Tn(.3,.15),i0=new wn(.32,.17,.014),s0=[Ym,$m,Zm,Jm,jm,Qm,t0,Vc,e0,n0,i0];function Kb(i){let t={uTime:{value:0},uAmp:{value:.02},uStretch:{value:0},uFreq:{value:4}},e=new En({map:Km(),side:dn,roughness:.62,metalness:0});e.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uAmp, uStretch, uFreq;`).replace("#include <beginnormal_vertex>",`float fk = position.x / ${zc.toFixed(3)};
         float ph = position.x * 13.0 - uTime * uFreq + position.y * 3.0;
         float dz = cos(ph) * 13.0 * uAmp * fk + sin(ph) * uAmp / ${zc.toFixed(3)};
         vec3 objectNormal = normalize(vec3(-dz, 0.0, 1.0));
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`).replace("#include <begin_vertex>",`vec3 transformed = position;
         transformed.z += sin(ph) * uAmp * fk;
         // \u0431\u0435\u0437 \u0432\u0435\u0442\u0440\u0430 \u043F\u043E\u043B\u043E\u0442\u043D\u043E \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442 \u0432\u043D\u0438\u0437, \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0430\u0434
         float hang = 1.0 - uStretch;
         transformed.y -= position.x * hang * 0.85;
         transformed.x *= mix(0.55, 1.0, uStretch);`)};let n=new Ie,s=new jt(jm,Vc),r=new jt(Qm,e0);r.position.y=Hc+.015;let o=new jt(t0,Vc),a=new jt(Jm,e);a.position.set(.012,Hc-.01,0),a.rotation.y=Math.PI/2,a.castShadow=!i,s.castShadow=!0,n.add(o,s,r,a);let c=0;return{object:n,update(l,h){let u=Math.abs(h);c+=(Math.min(1,u/18)-c)*Math.min(1,l*2.5),t.uStretch.value=c,t.uAmp.value=.012+c*.045,t.uFreq.value=3+u*.32,t.uTime.value+=l},dispose(){e.dispose()}}}function Jb(){let i=new Ie,t=new jt(i0,Vc);t.position.z=-.004;let e=new jt(n0,new En({map:Km(),roughness:.25,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.position.z=.0045,i.add(t,e),{object:i,update(){},dispose(){e.material.dispose()}}}function r0(i,t,e){let n=Zb(t.plate),s=(a,c,l)=>{a.position.copy(c.pos),a.rotation.set(c.rotX||0,l?Math.PI:0,0),i.body.add(a)};e.plateF&&s(n.front,e.plateF,!1),e.plateR&&s(n.rear,e.plateR,!0),i.plates=n,i.setPlate=a=>n.set(a);let r=Wc(t.flag),o=null;if(r==="wave"&&e.flagWave)o=Kb(t.lowQuality),o.object.position.copy(e.flagWave);else if(r==="emblem"&&e.emblem){o=Jb();let{pos:a,normal:c}=e.emblem;o.object.position.copy(a),o.object.lookAt(a.clone().add(c))}return o&&i.body.add(o.object),i.flag=o,i}function o0(i){let t=i.getCenter(new R),e=i.max.y-i.min.y;return{plateF:{pos:new R(t.x,i.min.y+e*.28,i.max.z+.02)},plateR:{pos:new R(t.x,i.min.y+e*.32,i.min.z-.02)},flagWave:new R(i.min.x+.3,i.max.y-.02,i.min.z+.45),emblem:{pos:new R(t.x,i.min.y+e*.55,i.min.z-.02),normal:new R(0,0,-1)}}}var $c=68,Oi={sport:"\u041A\u043E\u043C\u0435\u0442\u0430",coupe:"\u0421\u0442\u0440\u0435\u043B\u0430",hatch:"\u0418\u0441\u043A\u0440\u0430",sedan:"\u0411\u0430\u0440\u0441",jeep:"\u041F\u0430\u043C\u0438\u0440",bus:"\u041A\u0430\u0440\u0430\u0432\u0430\u043D",police:"\u041F\u0430\u0442\u0440\u0443\u043B\u044C"},l0={sport:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430",coupe:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u043E\u0435 \u043A\u0443\u043F\u0435",hatch:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",sedan:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",jeep:"\u0413\u043E\u0440\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",bus:"\u0412\u0435\u0441\u0451\u043B\u044B\u0439 \u0444\u0443\u0440\u0433\u043E\u043D",police:"\u041F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0434\u0430\u043D \u0441 \u043C\u0438\u0433\u0430\u043B\u043A\u043E\u0439"},h0=["police"],Zc="coupe",oi={red:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439",hex:14886446},orange:{name:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439",hex:16747038},yellow:{name:"\u0416\u0451\u043B\u0442\u044B\u0439",hex:16763167},green:{name:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",hex:3123279},teal:{name:"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439",hex:1226173},blue:{name:"\u0421\u0438\u043D\u0438\u0439",hex:2385120},white:{name:"\u0411\u0435\u043B\u044B\u0439",hex:16053488},black:{name:"\u0427\u0451\u0440\u043D\u044B\u0439",hex:2961981}},Go="red",Kc=i=>"#"+(oi[i]||oi[Go]).hex.toString(16).padStart(6,"0"),fs=new si({vertexColors:!0});fs.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
    float gloss = vColor.a;
    vec3 eyeD = normalize(vViewPosition), refl = reflect(-eyeD, normal);
    float upR = dot(refl, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
    float edge = pow(1.0 - max(dot(normal, eyeD), 0.0), 3.0);
    vec3 sky = mix(vec3(0.16, 0.17, 0.18), mix(vec3(0.72, 0.84, 0.95), vec3(0.22, 0.55, 0.95), smoothstep(0.1, 0.85, upR)), smoothstep(-0.04, 0.08, upR));
    outgoingLight = mix(outgoingLight, sky, gloss * (0.05 + 0.5 * edge));
    #if NUM_DIR_LIGHTS > 0
      outgoingLight += gloss * pow(max(dot(refl, directionalLights[0].direction), 0.0), 70.0) * vec3(1.0, 0.95, 0.85);
    #endif
    #include <opaque_fragment>`)};var u0=new si({vertexColors:!0,color:3814706,flatShading:!0}),f0=new we({color:16722460}),d0=new we({color:16758062}),kf=new wn(1,1,1),p0=new gc(.15,.95,5).rotateX(-Math.PI/2).translate(0,0,-.45),Ho=new Set([fs,u0,f0,d0,kf,p0,...s0]),Os={},jb=0;async function m0(i){let t=new Fc,e=Object.keys(Oi);await Promise.all(e.map(async n=>{let s=await t.loadAsync(`/models/${n}.glb`),r={};for(let o of["body","wheel","far"]){let a=s.scene.getObjectByName(o);r[o]=a.geometry,o==="body"&&Object.assign(r,a.userData),a.geometry.computeBoundingBox(),Ho.add(a.geometry)}Os[n]=r,i&&i(++jb/e.length)}))}var g0=()=>Object.keys(Os).length>0,Yc=new Map;function Xr(i,t,e){let n=i+t+e,s=Yc.get(n);if(s)return s;let r=Os[i][t],o=r.attributes.color.clone(),a=r.attributes._paint,c=new xt((oi[e]||oi[Go]).hex);for(let l=0;l<a.count;l++){let h=a.getX(l);h>0&&o.setXYZ(l,c.r*h,c.g*h,c.b*h)}return s=new Le,s.setIndex(r.index),s.setAttribute("position",r.attributes.position),s.setAttribute("normal",r.attributes.normal),s.setAttribute("color",o),s.boundingBox=r.boundingBox,s.computeBoundingSphere(),Yc.set(n,s),Ho.add(s),s}var x0=["front","rear","mirrorL","mirrorR","top"],Vo=32,ds=512;function Qb(i,t,e){let n=Os[i].parts||{},s=x0.filter((r,o)=>e&1<<o&&n[r]);return s.length?_0(i,t,"no"+s.join(),r=>!s.some(o=>r>=n[o][0]&&r<n[o][0]+n[o][1])):Xr(i,"body",t)}function _0(i,t,e,n){let s=`${i}body${t}${e}`,r=Yc.get(s);if(r)return r;let o=Xr(i,"body",t);r=new Le,r.setIndex(new Pe(o.index.array.filter((a,c)=>n(c)),1));for(let a in o.attributes)r.setAttribute(a,o.attributes[a]);return r.boundingBox=o.boundingBox,r.boundingSphere=o.boundingSphere,Yc.set(s,r),Ho.add(r),r}function y0(i,t){let e=Os[i.model],n=t>=Vo?Math.log2(t/Vo):-1;if(n>=0)return{geo:e.wheel,mat:fs,at:e.wheels[n],c:[0,0,0],r:e.R};let s=x0[Math.log2(t)],r=e.parts&&e.parts[s];return r&&{geo:_0(i.model,i.paint(),"only"+s,o=>o>=r[0]&&o<r[0]+r[1]),mat:fs,at:r.slice(2),c:r.slice(2),r:.12}}function Fs(i,t){t&&t.flag&&t.flag.dispose(),i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!Ho.has(e.geometry)&&e.geometry.dispose();for(let n of[].concat(e.material||[]))Ho.has(n)||(n.map&&!n.map.userData.shared&&n.map.dispose(),n.dispose())})}var qc=i=>new R(...i);function t1(i,t){let e=o0(t);return i.plateF&&(e.plateF.pos=qc(i.plateF)),i.plateR&&(e.plateR.pos=qc(i.plateR),e.emblem.pos=qc([i.plateR[0],i.plateR[1]+.21,i.plateR[2]])),i.flag&&(e.flagWave=qc(i.flag)),e}function Bs(i,t,e={}){let n=t==="police",s=Os[t]?t:Zc,r=Os[s],o=new Ie,a=new Ie,c=new Ie;o.add(a);let l=n?"white":oi[e.paint]?e.paint:Go,h=(T,C,S)=>{let M=new jt(T,C);return M.castShadow=S,M},u=h(Xr(s,"body",l),fs,!0),f=h(Xr(s,"far",l),fs,!1);f.visible=!1,a.add(u,c),o.add(f);let d=new xn(r.wheel,fs,4);d.castShadow=!0,d.frustumCulled=!1,o.add(d);let m=r.body.boundingBox,x=m.max.x-m.min.x,g=m.max.y-m.min.y,p=r.brake||[x*.29,m.min.y+g*.5,m.min.z-.01,x*.17,.08],y=r.exhaust||[.4,m.min.y+.18,m.min.z],_=new Ie;for(let T of[-1,1]){let C=h(kf,f0,!1);C.scale.set(p[3]+.02,p[4]+.02,.05),C.position.set(T*p[0],p[1],p[2]),_.add(C)}_.visible=!1;let v=[-1,1].map(T=>{let C=h(p0,d0,!1);return C.position.set(T*y[0],y[1],y[2]),C.visible=!1,C});a.add(_,...v);let P={group:o,body:a,shell:u,far:f,detail:c,wheels:d,brake:_,flames:v,wheelR:r.R,hubs:r.wheels,spin:0,steerA:0,model:s,lost:0,paint:()=>l};P.setLost=T=>{T!==P.lost&&(P.lost=T,u.geometry=Qb(s,l,T),c.scale.setScalar(T&3?1e-4:1),u.material=T&ds?u0:fs,zf(P))};let E=r0({body:c},e,t1(r,m));if(P.flag=E.flag,P.setPlate=E.setPlate,P.setPaint=T=>{n||!oi[T]||(l=T,u.geometry=Xr(s,"body",T),f.geometry=Xr(s,"far",T))},n){let T=r.body.attributes.position,C=0,S=0;for(let M=0;M<T.count;M++)T.getY(M)>m.max.y-.04&&(C+=T.getZ(M),S++);C/=S||1,P.siren=[16722474,2780159].map((M,L)=>{let D=h(kf,new we({color:M}),!1);return D.scale.set(.46,.15,.34),D.position.set(L?.25:-.25,m.max.y-.03,C),D.userData={on:new xt(M),off:new xt(M).multiplyScalar(.25)},a.add(D),D})}return zf(P),P}function v0(i,t){let e=t>55;i.far.visible=e,i.body.visible=i.wheels.visible=!e,i.detail.visible=t<13,i.shell.castShadow=i.wheels.castShadow=t<35}var e1=new Tt,n1=new Re,a0=new Ze(0,0,0,"YXZ"),i1=new R,c0=new R(1,1,1);function zf(i){for(let t=0;t<4;t++){c0.setScalar(i.lost&Vo<<t?0:1);let e=i.hubs[t],n=t%2===1;a0.set(n?-i.spin:i.spin,(t<2?i.steerA:0)+(n?Math.PI:0),0),i.wheels.setMatrixAt(t,e1.compose(i1.set(e[0],e[1],e[2]),n1.setFromEuler(a0),c0))}i.wheels.instanceMatrix.needsUpdate=!0}function Yr(i,t,e,n,s,r){if(i.body.visible){i.spin=(i.spin+e/i.wheelR*t)%(Math.PI*2);let o=Math.max(-.56,Math.min(.56,n));i.steerA+=(o-i.steerA)*Math.min(1,t*14),zf(i),i.flag&&i.detail.visible&&i.flag.update(t,e);for(let a of i.flames)a.visible=s,s&&a.scale.set(1,1,.7+Math.random()*.7);i.brake.visible=!!r&&!(i.lost&ds)}if(r1(i,t,e),i.siren){let o=performance.now()/1e3%.5<.25?0:1;i.siren.forEach((a,c)=>a.material.color.copy(c===o?a.userData.on:a.userData.off))}}var s1={stiffness:95,damping:13,pitchPerAcc:.003,rollPerAcc:.0021,maxPitch:.055,maxRoll:.09};function r1(i,t,e){let n=s1,s=i._susp??(i._susp={spd:e,yaw:i.group.rotation.y,acc:0,lat:0,p:0,pv:0,r:0,rv:0});if(t<=0)return;let r=i.group.rotation.y-s.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));let o=(e-s.spd)/t,a=e*(r/t);s.spd=e,s.yaw=i.group.rotation.y;let c=Math.min(1,t*8);s.acc+=(Ke.clamp(o,-60,60)-s.acc)*c,s.lat+=(Ke.clamp(a,-55,55)-s.lat)*c;let l=Ke.clamp(-s.acc*n.pitchPerAcc,-n.maxPitch*.7,n.maxPitch),h=Ke.clamp(s.lat*n.rollPerAcc,-n.maxRoll,n.maxRoll),u=Math.min(t,.1);for(;u>0;){let f=Math.min(u,.008333333333333333);s.pv+=(n.stiffness*(l-s.p)-n.damping*s.pv)*f,s.rv+=(n.stiffness*(h-s.r)-n.damping*s.rv)*f,s.p+=s.pv*f,s.r+=s.rv*f,u-=f}i.body.rotation.x=s.p,i.body.rotation.z=s.r,i.body.position.y=-Math.abs(s.p)*.6}function Jc(i,t){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.font='bold 56px "Segoe UI", Arial, sans-serif';let s=Math.min(500,n.measureText(i).width+70),r=(512-s)/2;n.fillStyle="rgba(8,10,16,0.72)",n.beginPath(),n.roundRect(r,20,s,88,22),n.fill(),n.fillStyle=t,n.fillRect(r+16,44,12,40),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(i,r+42,66,s-56);let o=new Ii(e);o.colorSpace=Te;let a=new rc(new Ao({map:o,transparent:!0,fog:!1,depthWrite:!1}));return a.scale.set(4.4,1.1,1),a.position.y=2.9,a}var zo={boostAfter:.55,minSpeed:9,powerSpeed:18,tapMax:.45,grip:7,gripOff:6,gripHandbrake:.9,gripDrift:1.9,gripDriftLift:4.2,counterGrip:1.4,maxSlip:.95,exitSlip:.1,handbrakeYaw:1.5,angle:.36,angleSteer:.24,angleGas:.08,angleHold:3.2,keepYaw:.75,carry:.32,regain:3.2},o1={steerIn:9,steerInFast:5.5,steerBack:10,yawMax:2.2,inertia:13,scrub:.16,returnAngle:.26,returnPull:2.6,align:.9},a1=24;function Hf(i,t,e,n){if(i.y===void 0||Math.abs(i.y-t)>14)return Object.assign(i,{y:t,vy:0,air:0,ramp:0}),0;let s=0;if(i.air>0||i.ramp>.25&&t<i.y-.12)i.air+=n,i.vy-=a1*n,i.y+=i.vy*n,i.y<=t&&(s=Math.max(0,-i.vy),Object.assign(i,{y:t,vy:0,air:0}));else{let r=(t-i.y)/Math.max(n,.001);i.vy=e>0?i.vy+(Math.min(14,Math.max(0,r))-i.vy)*Math.min(1,n*40):0,i.y=t}return i.ramp=e,s}var qr=class{constructor(){this.pos=new R,this.yaw=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.nitro=1,this.nitroLock=!1,this.hint=-1,this.pitch=0,this.onRoad=!0,this.boosting=!1,this.braking=!1,this.drifting=!1,this.wallHit=0,this.proj=null,this.driftMode=!1,this.driftT=0,this.charge=0,this.miniT=0,this.grip=zo.grip,this.yawV=0,this.ride={},this.land=0,this.pull=0,this.sens=1,this.spec=Dc,this.gear=1,this.shiftT=0,this.brakeT=0,this.kick=0}reset(t,e){this.pos.copy(t),this.yaw=e,this.vx=this.vz=this.fwd=this.lat=this.steer=0,this.hint=-1,this.ride={},this.driftMode=!1,this.charge=this.miniT=0,this.yawV=this.shiftT=this.brakeT=this.kick=this.feint=this.driftT=0,this.gear=1,this.grip=zo.grip}update(t,e,n){let s=this.ride.air>0;s&&(e={steer:.25*(e.steer??(e.left?1:0)-(e.right?1:0)),nitro:e.nitro});let r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=Math.cos(this.yaw),c=-Math.sin(this.yaw),l=this.vx*r+this.vz*o,h=this.vx*a+this.vz*c,u=n.project(this.pos.x,this.pos.z,this.hint);this.hint=u.i,this.onRoad=Math.abs(u.off)<Je+Rn,this.nitro<=.001?this.nitroLock=!0:this.nitro>=.15&&(this.nitroLock=!1);let f=!!(e.nitro&&!e.down&&!this.nitroLock&&l>1);this.miniT=e.down?0:Math.max(0,this.miniT-t),this.boosting=f||this.miniT>0;let d=e.draft||0;f?this.nitro=Math.max(0,this.nitro-.3*t):this.nitro=Math.min(1,this.nitro+((this.drifting?.14:.05)+d*.08)*t),f&&!this.wasNitro&&(this.kick=.35),this.wasNitro=f,this.kick=Math.max(0,this.kick-t);let m=Math.abs(u.off);this.onCurb=m>Je&&m<Je+Rn&&n.isCurb(u.i);let x=Math.max(0,l);this.gear<6&&x>Ds[this.gear]?(this.gear++,e.up&&(this.shiftT=hs.shift)):this.gear>1&&x<Ds[this.gear-1]-2.5&&this.gear--,this.shiftT=Math.max(0,this.shiftT-t);let g=this.spec,p=-Math.sign(l)*Uc(l)*(g.a/g.v**3)*(1-d*.35);(e.up||f)&&(p+=Nc(x)*g.a*(this.shiftT>0&&!f?.2:1)+d*2,l<0&&(p+=20)),f&&(p+=cf(x)*g.n*(this.kick>0?1.5:1)),this.miniT>0&&(p+=cf(x+8)*.9),e.down&&(p-=l>1?hs.brake:l>-14?15:0),this.braking=!!(e.down&&l>1),l+=p*t;let y=(this.onRoad?0:.13)+(this.onCurb?.1:0)+(e.up||e.down||f||s?0:.16)+(e.handbrake?.75:0);l-=l*y*t;let _=o1,v=e.steer!==void 0?e.steer:(e.left?1:0)-(e.right?1:0),P=Math.min(1,Math.abs(l)/$c),T=Math.abs(v)>Math.abs(this.steer)&&v*this.steer>=0?_.steerIn+(_.steerInFast-_.steerIn)*P:_.steerBack;this.steer+=(v-this.steer)*Math.min(1,t*T*this.sens*(this.driftMode?1.5:1));let C=Math.max(this.onRoad||Math.abs(l)<.8?0:.45,Math.min(1,Math.abs(l)/8)),S=Fm(Math.abs(l))*g.g*(this.onRoad?1:.9),M=this.sens<1?.5+.5*this.sens:1+(this.sens-1)*.18,L=this.steer*M*Math.min(_.yawMax*C,S/Math.max(1,Math.abs(l)))*(l<0?-1:1),D=zo,N=Math.abs(l),W=Math.atan2(Math.abs(h),Math.max(1,N));this.feint=Math.max(0,(this.feint||0)-t),e.down?this.brakeT+=t:(this.brakeT>0&&this.brakeT<D.tapMax&&Math.abs(this.steer)>.45&&N>D.powerSpeed&&(this.feint=.3),this.brakeT=0);let $=Math.atan2(-h,Math.max(1,N));!this.driftMode&&N>D.minSpeed&&(e.handbrake||this.feint>0&&e.up&&!e.down)&&(this.driftMode=!0,this.driftDir=Math.sign(Math.abs(this.steer)>.2?this.steer:$)||1),this.driftMode&&e.handbrake&&Math.abs($)>.05&&(this.driftDir=Math.sign($)),this.driftMode&&(N<D.minSpeed-2||$*this.driftDir<D.exitSlip&&!e.handbrake&&this.driftT>.3)&&(this.driftMode=!1),this.driftT=this.driftMode?this.driftT+t:0;let q=Math.sign(h)||1,et=this.driftMode&&this.steer*q>.15;if(e.handbrake)L*=D.handbrakeYaw;else if(this.driftMode){let Q=this.driftDir,wt=Math.atan2(-h,Math.max(1,Math.abs(l))),At=Math.min(1,Math.max(0,this.steer*Q*2.5)),Ct=Q*Math.max(0,(D.angle+(e.up?D.angleGas:-D.angleGas))*At+D.angleSteer*this.steer*Q);L=L*D.keepYaw+(Ct-wt)*D.angleHold}let X=this.onRoad?D.grip:D.gripOff;e.handbrake?X=D.gripHandbrake:this.driftMode&&(X=e.up?D.gripDrift:D.gripDriftLift),et&&(X+=D.counterGrip),W>D.maxSlip&&(X+=(W-D.maxSlip)*14),this.grip+=(X-this.grip)*Math.min(1,t*(X>this.grip?D.regain:12));let rt=Math.abs(h),dt=Math.min(rt*(1-Math.exp(-this.grip*t)),S*(this.driftMode?1.5:1.15)*t);if(h-=Math.sign(h)*dt,!this.driftMode&&N>12&&(l-=l*_.scrub*Math.min(1,(dt/t/S)**2)*t),this.driftMode&&e.up&&l>0&&!e.handbrake&&(l+=(rt-Math.abs(h))*D.carry),this.vx=r*l+a*h,this.vz=o*l+c*h,!this.driftMode&&v===0&&!s&&this.onRoad&&l>10){let Q=Math.atan2(u.t.x,u.t.z)-this.yaw;Q=Math.atan2(Math.sin(Q),Math.cos(Q)),Math.abs(Q)<.35&&(L+=Q*_.align*Math.min(1,l/30))}if(!this.onRoad&&!this.driftMode&&!s&&l>1){let Q=Math.atan2(u.t.x,u.t.z)-Math.sign(u.off)*_.returnAngle-this.yaw;Q=Math.atan2(Math.sin(Q),Math.cos(Q)),Math.abs(Q)<1.7&&(L+=Math.max(-.6,Math.min(.6,Q))*_.returnPull*(v*Q<0?.35:1))}this.pull&&!s&&(L+=this.pull*Math.min(1,l/20)),this.yawV+=(L-this.yawV)*Math.min(1,t*_.inertia),this.yaw+=this.yawV*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.fwd=l,this.lat=h,this.drifting=this.driftMode&&Math.abs(h)>3&&Math.abs(l)>9,this.drifting&&this.onRoad&&(this.charge=Math.min(2,this.charge+t)),this.charge>0&&!e.handbrake&&(this.heldBrake&&this.charge>=zo.boostAfter||!this.driftMode)&&(this.charge>=zo.boostAfter&&e.up&&(this.miniT=.6+this.charge*.4),this.charge=0),this.heldBrake=!!e.handbrake;let ot=n.project(this.pos.x,this.pos.z,this.hint);this.hint=ot.i;let Vt=Bt-1.1;if(this.wallHit=0,this.scrape=null,Math.abs(ot.off)>Vt){this.scrape={x:this.pos.x+ot.s.x*Math.sign(ot.off)*1,z:this.pos.z+ot.s.z*Math.sign(ot.off)*1,y:ot.y};let Q=Math.sign(ot.off),wt=Math.abs(ot.off)-Vt,At=ot.s.x*Q,Ct=ot.s.z*Q;this.pos.x-=At*wt,this.pos.z-=Ct*wt;let te=this.vx*At+this.vz*Ct;if(te>0){this.vx-=At*te*1.25,this.vz-=Ct*te*1.25;let Xt=1-Math.min(.35,Math.max(0,te-4)*.014);this.vx*=Xt,this.vz*=Xt,this.wallHit=te}}for(let Q of[1.6,-1.6]){let wt=this.pos.x+Math.sin(this.yaw)*Q,At=this.pos.z+Math.cos(this.yaw)*Q,Ct=n.project(wt,At,this.hint),te=Bt-.55;if(Math.abs(Ct.off)<=te)continue;let Xt=Math.sign(Ct.off),pe=Ct.s.x*Xt,F=Ct.s.z*Xt,hn=Math.abs(Ct.off)-te;this.pos.x-=pe*hn,this.pos.z-=F*hn;let qt=this.vx*pe+this.vz*F;qt>0&&(this.vx-=pe*qt*1.2,this.vz-=F*qt*1.2,this.wallHit=Math.max(this.wallHit,qt)),this.scrape||(this.scrape={x:wt+pe*.4,z:At+F*.4,y:Ct.y})}if(this.wallHit>3&&(this.charge=this.miniT=0),this.scrape&&this.fwd>.5){this.vx-=this.vx*.25*t,this.vz-=this.vz*.25*t;let Q=Math.atan2(ot.t.x,ot.t.z)-this.yaw;Q=Math.atan2(Math.sin(Q),Math.cos(Q)),Math.abs(Q)<1.55&&(this.yaw+=Q*Math.min(1,t*4))}let Qt=n.rampAt(ot.i,ot.along,ot.off);this.ground=ot.y-.3*Ve(Je+Rn,Je+Rn+1.5,Math.abs(ot.off)),this.land=Hf(this.ride,this.ground+Qt,Qt,t),this.pos.y=this.ride.y;let Z=Math.sin(this.yaw)*ot.t.x+Math.cos(this.yaw)*ot.t.z,it=-Math.atan(ot.slope*Z),_t=Qt>0||s?-Math.atan2(this.ride.vy,Math.max(10,Math.abs(this.fwd))):it;this.pitch+=(_t-this.pitch)*Math.min(1,t*(Qt>0?18:s?5:14)),this.proj=ot}};var Gf=6,c1=["\u0420\u0443\u0441\u0442\u0430\u043C","\u04B6\u0430\u043C\u0448\u0435\u0434","\u0492\u0430\u0439\u0440\u0430\u0442","\u049A\u043E\u0441\u0438\u043C","\u0414\u0430\u043B\u0435\u0440","\u0424\u0438\u0440\u0443\u0437","\u0428\u0443\u0445\u0440\u0430\u0442","\u0421\u043E\u043C\u043E\u043D","\u041F\u0430\u0440\u0432\u0438\u0437","\u0411\u0430\u04B3\u0440\u043E\u043C"],l1=["coupe","hatch","sport","sedan","jeep"],h1=[["blue","#2464e0"],["yellow","#ffc91f"],["green","#2fa84f"],["orange","#ff8a1e"],["teal","#12b5bd"],["white","#f4f4f0"],["black","#2d323d"],["red","#e3262e"]],ps=(i,t,e)=>Math.min(e,Math.max(t,i)),Vf=i=>i.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]);function M0(i,t){let e=Vf(c1),n=Vf(h1),s=Vf(l1);return Array.from({length:i},(r,o)=>({id:t(),bot:!0,name:"\u0411\u043E\u0442 "+e[o%e.length],color:n[o%n.length][1],model:s[o%s.length],look:{paint:n[o%n.length][0],flag:"wave",plate:{style:"tj",num:String(1e3+Math.floor(Math.random()*9e3)),ser:"BT",reg:"0"+(1+Math.floor(Math.random()*9))}},role:"race",ready:!0,racing:!0,finished:!1,place:0,time:null}))}function u1(i){if(i.botLine)return i.botLine;let t=i.N,e=i.curv.map(s=>Math.min(68,Oc(s)*1.06));for(let s=2*t;s>0;s--){let r=s%t,o=(r+1)%t;e[r]=Math.min(e[r],Math.sqrt(e[o]*e[o]+40*i.seg))}let n=i.curv.map((s,r)=>{let o=0;for(let a=-16;a<=16;a+=2)o+=i.curv[(r+a+t)%t];return ps(o/17*260,-4.2,4.2)});return i.botLine={v:e,off:n}}var jc=class{constructor(t,e){this.track=t,this.line=u1(t),this.t=0,this.cars=e.map((n,s)=>{let r=t.gridPose(n.slot);return{b:n,q:(r.i>t.N/2?r.i-t.N:r.i)*t.seg,off:n.slot%2?3.4:-3.4,vo:0,v:0,yaw:r.yaw,skill:.68+s/Math.max(1,e.length-1)*.15,hold:s*16-24,lane:(Math.random()-.5)*3.6,phase:Math.random()*6.28,wait:.1+Math.random()*.35,brake:0}})}add(t,e){let n=this.track.N,s=this.track.project(e.p[0],e.p[2]),o=((e.prog>=n?Math.floor(e.prog/n)-1:s.i>n/2?-1:0)*n+s.i)*this.track.seg+s.along,a=ps(s.off,-8,8);this.cars.push({b:t,q:o,q0:o,off:a,vo:0,v:Math.max(0,e.s),yaw:e.r,skill:.78,hold:40,lane:ps(a,-2,2),phase:0,wait:0,brake:0})}remove(t){this.cars=this.cars.filter(e=>e.b.id!==t)}step(t,e){let{track:n,line:s}=this,r=n.N,o=r*n.seg;this.t+=t;let a=this.cars.map(l=>({c:l,q:(l.q%o+o)%o,off:l.off,v:l.v})),c=-1/0;for(let l of e){let h=n.project(l.p[0],l.p[2],l.hint??-1);l.hint=h.i,Math.abs(h.off)<Bt&&a.push({q:h.i*n.seg+h.along,off:h.off,v:l.s,human:!0}),l.finished||(c=Math.max(c,(l.prog>=r?l.prog-r:l.prog)*n.seg))}for(let l of this.cars){if(this.t<l.wait)continue;let h=(Math.floor(l.q/n.seg)%r+r)%r,u=c===-1/0?0:l.q-c+Math.max(0,l.q/o-1)*22,f=u>l.hold?1-Math.min(.32,(u-l.hold)/160):u<-30?1+Math.min(.08,-u/1500):1,d=s.v[(h+2)%r]*l.skill*f*(l.b.finished?.6:1),m=ps(s.off[(h+14)%r]+l.lane+Math.sin(this.t*.25+l.phase)*.8,-5.8,5.8);for(let p of a){if(p.c===l)continue;let y=p.q-(l.q%o+o)%o;y-=Math.round(y/o)*o;let _=l.off-p.off;if(p.human&&Math.abs(y)<4.6&&Math.abs(_)<2.2&&(l.vo=(Math.sign(_)||1)*3.5,l.v=y<0?l.v+Math.max(0,p.v-l.v)*.3:l.v*.96),y>0&&y<7+Math.max(0,l.v-p.v)*1.4&&Math.abs(_)<2.9){let v=Math.abs(_)>.8?Math.sign(_):p.off>0?-1:1;m=p.off+v*3.3,Math.abs(m)>6.6&&(m=p.off-v*3.3),y<7&&Math.abs(_)<2.2&&(d=Math.min(d,Math.max(3,p.v*.96)))}else Math.abs(y)<5.2&&Math.abs(_)<3.1&&(m=p.off+(Math.sign(_)||1)*3.4)}m=ps(m,-6.6,6.6);let x=l.v<d?Math.max(1,Nc(l.v)*.95-Uc(l.v)):-Math.min(30,(l.v-d)*6);l.brake=x<-6?1:0,l.v=Math.max(0,l.v+x*t);let g=ps((m-l.off)*1.6,-1,1)*Math.min(5,Math.max(this.t>6?1.5:0,l.v*.2));l.vo+=(g-l.vo)*Math.min(1,t*5),l.off+=l.vo*t,l.q+=l.v*t/Math.max(.6,1-n.curv[h]*l.off)}}done(t){return this.cars.filter(e=>!e.b.finished&&e.q>=t*this.track.N*this.track.seg).map(e=>e.b)}rest(t){let e=t*this.track.N*this.track.seg;return this.cars.filter(n=>!n.b.finished).sort((n,s)=>s.q-n.q).map(n=>({b:n.b,prog:this.prog(n),left:(e-n.q)/ps(n.q/Math.max(1,this.t),25,60)}))}prog(t){let e=Math.floor(t.q/this.track.seg);return e<0?e:this.track.N+e}states(){let{track:t}=this,e=t.N,n=s=>Math.round(s*100)/100;return this.cars.map(s=>{let r=s.q/t.seg,o=Math.floor(r),a=r-o,c=(o%e+e)%e,l=(c+1)%e,h=t.pts[c],u=t.pts[l],f=t.side[c],d=t.side[l],m=(y,_)=>y+(_-y)*a,x=m(t.tan[c].x,t.tan[l].x),g=m(t.tan[c].z,t.tan[l].z),p=Math.atan2(x,g)+Math.atan2(s.vo,Math.max(6,s.v))+ps(t.curv[c]*s.v*.16,-.22,.22);return{id:s.b.id,p:[n(m(h.x,u.x)+m(f.x,d.x)*s.off),n(m(h.y,u.y)),n(m(h.z,u.z)+m(f.z,d.z)*s.off)],r:Math.round(p*1e3)/1e3,s:n(s.v),prog:this.prog(s),n:0,b:s.brake}})}};var b0=window.__ASSETS||{};nf.setURLModifier(i=>{let t=i.match(/([a-z-]+\.glb|colormap\.png|[a-z0-9_]+\.jpg)$/i);return t&&b0[t[1]]?b0[t[1]]:i});var Qc=3,S0=4e3,f1=1e4,tl=class{constructor(){this.handlers={},this.offline=!0,this.me=null,this.phase="lobby",this.startAt=0,this.seq=0,this.botId=0,this.canOnline=!1}use(){}get open(){return!0}botStep(){let t=Date.now(),e=this.me,n=Math.min(.25,(t-(this.botT||t))/1e3);if(this.botT=t,t>=this.startAt&&this.field.step(n,e.state?[Object.assign(e.state,{finished:e.finished})]:[]),this.phase==="race")for(let s of this.field.done(Qc))Object.assign(s,{finished:!0,place:++this.order,time:t-this.startAt}),this.emit("finished",{id:s.id,time:s.time,place:s.place});this.emit("snap",{t,players:this.field.states()})}connect(){return Promise.resolve()}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}out(t){setTimeout(()=>this.emit(t.type,t),0)}lobby(){let t=this.me;this.out({type:"lobby",phase:this.phase,startAt:this.startAt,laps:Qc,map:this.map,players:[...this.bots||[],{id:t.id,name:t.name,color:t.color,model:t.model,look:t.look,ready:t.ready,racing:t.racing,finished:t.finished,place:t.place,time:t.time}]})}send(t){let e=this.me;switch(t.type){case"join":this.map=t.map||"day",this.me={id:"me",name:t.name,color:t.color,model:t.model,look:t.look,ready:!1,racing:!1,finished:!1,place:0,time:null},this.out({type:"welcome",id:"me",map:this.map,serverTime:Date.now(),laps:Qc}),this.lobby();break;case"state":e&&(e.state=t);break;case"ping":this.out({type:"pong",c:t.c,s:Date.now()});break;case"ready":{if(!e||this.phase!=="lobby")return;if(e.ready=!!t.value,!e.ready)return this.lobby();let n=++this.seq;this.phase="countdown",this.startAt=Date.now()+S0,Object.assign(e,{racing:!0,finished:!1,place:0,time:null}),this.bots=M0(Gf-1,()=>"b"+ ++this.botId),this.bots.forEach((s,r)=>s.slot=r),this.field=new jc(new Ls(this.map),this.bots),this.order=0,this.out({type:"countdown",startAt:this.startAt,slots:{me:Gf-1}}),clearInterval(this.botTimer),this.botTimer=setInterval(()=>this.botStep(),50),this.lobby(),setTimeout(()=>{n!==this.seq||this.phase!=="countdown"||(this.phase="race",this.lobby())},S0);break}case"finish":{if(!e||this.phase!=="race"||e.finished)return;e.finished=!0,e.place=++this.order,e.time=Date.now()-this.startAt,this.out({type:"finished",id:"me",time:e.time,place:e.place}),this.phase="results";for(let s of this.field.rest(Qc))Object.assign(s.b,{finished:!0,place:++this.order,time:e.time+Math.max(0,s.left)*1e3});this.out({type:"results",list:[e,...this.bots].sort((s,r)=>s.place-r.place).map(({id:s,name:r,color:o,place:a,time:c})=>({id:s,name:r,color:o,place:a,time:c}))}),this.lobby();let n=this.seq;setTimeout(()=>{n===this.seq&&(this.phase="lobby",clearInterval(this.botTimer),this.bots=[],Object.assign(e,{ready:!1,racing:!1,finished:!1,place:0,time:null}),this.lobby())},f1);break}}}};var Wf=class{constructor(){this.ws=null,this.open=!1,this.handlers={},this.heard=0}connect(t=15e3){if(this.pending)return this.pending;let e=this.dial(t).finally(()=>this.pending=null);return this.pending=e}dial(t){return new Promise((e,n)=>{let s=location.protocol==="https:"?"wss":"ws",r=this.ws=new WebSocket(`${s}://${location.host}`),o=setTimeout(()=>{if(!this.open){n(new Error("timeout"));try{r.close()}catch{}}},t);r.onopen=()=>{if(clearTimeout(o),r!==this.ws)return r.close();this.open=!0,this.heard=Date.now(),e()},r.onerror=a=>{this.open||n(a)},r.onclose=a=>{if(r!==this.ws)return n(new Error("replaced"));let c=this.open;this.open=!1,c?this.emit("close",{reason:a.reason}):n(new Error(a.reason||"closed"))},r.onmessage=a=>{if(r!==this.ws)return;this.heard=Date.now();let c;try{c=JSON.parse(a.data)}catch{return}c&&typeof c.type=="string"&&this.emit(c.type,c)}})}quiet(){let t=this.ws;this.ws=null,this.open=!1,t&&t.close()}drop(){let t=this.ws;if(this.open){this.ws=null,this.open=!1;try{t.close()}catch{}this.emit("close",{})}}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}send(t){this.open&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},el=class{constructor(){this.online=new Wf,this.local=new tl,this.cur=this.online,this.canOnline=!0}use(t){this.cur=t==="offline"?this.local:this.online}get offline(){return this.cur.offline===!0}get open(){return this.cur.open}get heard(){return this.cur.heard}on(t,e){this.online.on(t,e),this.local.on(t,e)}emit(t,e){this.cur.emit(t,e)}connect(t){return this.cur.connect(t)}send(t){this.cur.send(t)}drop(){this.cur.drop&&this.cur.drop()}quiet(){this.cur.quiet&&this.cur.quiet()}};var je=i=>document.getElementById(i);function ms(i){if(!Number.isFinite(i)||i<0)return"\u2014";let t=Math.floor(i/6e4),e=Math.floor(i%6e4/1e3),n=Math.floor(i%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}var w0="#ffc61a",nl="#101b34",T0='"NR", "Arial Black", sans-serif',il=class{constructor(){this.el={hud:je("hud"),posNum:je("posNum"),posOf:je("posOf"),lapNum:je("lapNum"),lapTotal:je("lapTotal"),timer:je("timer"),speed:je("speed"),nitroFill:je("nitroFill"),nitroBar:je("nitroBar"),center:je("center"),msg:je("msg"),raceInfo:je("raceInfo"),help:je("help"),nitroBtn:document.querySelector("#touch .n")},this.map=je("minimap"),this.mctx=this.map.getContext("2d"),this.centerTimer=0,this.msgTimer=0,this.lastGauge=0,this.lastMap=0,this.last={}}show(t){this.el.hud.classList.toggle("hidden",!t),t&&this.resize()}resize(){let t=Math.min(devicePixelRatio||1,2),e=!1;for(let n of[this.map]){let s=n.getBoundingClientRect();if(!s.width)continue;n===this.map&&(this.mapCss=s.width);let r=Math.round(s.width*t),o=Math.round(s.height*t);(n.width!==r||n.height!==o)&&(n.width=r,n.height=o,e=!0)}e&&this.track&&this.initMap(this.track),this.lastGauge=this.lastMap=0}initMap(t){this.track=t;let{minX:e,maxX:n,minZ:s,maxZ:r}=t.bounds,o=this.map.width,a=o*.09,c=(o-a*2)/Math.max(n-e,r-s),l=(o-(n-e)*c)/2,h=(o-(r-s)*c)/2;this.mscale=o/220,this.tx=_=>l+(_-e)*c,this.tz=_=>h+(_-s)*c;let u=document.createElement("canvas");u.width=u.height=o;let f=u.getContext("2d");f.lineJoin="round";let d=()=>{f.beginPath(),t.pts.forEach((_,v)=>v?f.lineTo(this.tx(_.x),this.tz(_.z)):f.moveTo(this.tx(_.x),this.tz(_.z))),f.closePath()},m=this.mscale;f.strokeStyle=nl,f.lineWidth=15*m,d(),f.stroke(),f.strokeStyle="#ffffff",f.lineWidth=7*m,d(),f.stroke();let x=t.pts[0],g=this.tx(x.x),p=this.tz(x.z),y=3*m;for(let _=0;_<2;_++)for(let v=0;v<2;v++)f.fillStyle=(_+v)%2?"#111":"#fff",f.fillRect(g-y+_*y,p-y+v*y,y,y);this.mapBg=u,this.lastMap=0}label(t,e,n){let s=`${t}|${e}|${n?1:0}`,r=(this.labels??(this.labels=new Map)).get(s);if(r)return r;this.labels.size>80&&this.labels.clear();let o=document.createElement("canvas"),a=o.getContext("2d"),c=`800 ${e}px ${T0}`;a.font=c;let l=a.measureText(t).width+e*.4;return o.width=Math.ceil(l+4),o.height=Math.ceil(e*1.6),a.font=c,a.textAlign="center",a.textBaseline="bottom",a.lineJoin="round",a.lineWidth=e*.32,a.strokeStyle=nl,a.strokeText(t,o.width/2,o.height-e*.25),a.fillStyle=n?w0:"#ffffff",a.fillText(t,o.width/2,o.height-e*.25),this.labels.set(s,r={c:o,w:l}),r}drawMap(t){let e=performance.now();if(e-this.lastMap<66)return;this.lastMap=e;let n=this.mctx,s=this.mscale;n.clearRect(0,0,this.map.width,this.map.height),n.drawImage(this.mapBg,0,0);for(let a of t){let c=this.tx(a.x),l=this.tz(a.z);a.me?(n.save(),n.translate(c,l),n.rotate(Math.PI-a.yaw),n.beginPath(),n.moveTo(0,-14*s),n.lineTo(10*s,10*s),n.lineTo(0,5*s),n.lineTo(-10*s,10*s),n.closePath(),n.fillStyle=w0,n.fill(),n.lineWidth=3*s,n.lineJoin="round",n.strokeStyle=nl,n.stroke(),n.restore()):(n.beginPath(),n.arc(c,l,7*s,0,Math.PI*2),n.fillStyle=a.color,n.fill(),n.lineWidth=2.5*s,n.strokeStyle=nl,n.stroke())}let r=Math.round(12*this.map.width/(this.mapCss||220));n.font=`800 ${r}px ${T0}`,n.textAlign="center",n.textBaseline="bottom",n.lineJoin="round";let o=[];for(let a of[...t].sort((c,l)=>(l.me?1:0)-(c.me?1:0))){if(!a.name)continue;let c=a.name.length>11?a.name.slice(0,10)+"\u2026":a.name,l=this.map.width,h=this.map.height,u=this.label(c,r,a.me),f=u.w/2,d=this.tz(a.z)-(a.me?14:9)*s,m=Math.sqrt(Math.max(0,(h*.46)**2-f*f));d=Math.max(h/2-m+r,Math.min(h/2+m,d));let x=Math.max(Math.abs(d-h/2),Math.abs(d-r-h/2)),g=Math.sqrt(Math.max(0,(h/2)**2-x*x))*.92,p=Math.max(l/2-g+f,Math.min(l/2+g-f,this.tx(a.x))),y=_=>o.some(v=>Math.abs(v.x-p)<v.half+f&&Math.abs(v.z-_)<r*1.05);y(d)&&(d=Math.min(h/2+m,this.tz(a.z)+9*s+r),y(d))||(o.push({x:p,z:d,half:f}),n.drawImage(u.c,Math.round(p-u.c.width/2),Math.round(d-u.c.height+r*.25)))}}setStartLights(t,e){let n=this.lights??(this.lights=je("lights"));n.classList.toggle("hidden",t<0),n.classList.toggle("go",!!e),[...n.children].forEach((s,r)=>s.classList.toggle("on",!e&&r<t))}setDrift(t,e){let n=this.driftEl??(this.driftEl=je("drift"));n.classList.toggle("hidden",t<1),n.classList.toggle("ready",!!e),t>=1&&((this.driftPts??(this.driftPts=je("driftPts"))).textContent=`+${Math.round(t)}`)}setSpeed(t,e,n,s){let r=this.last,o=this.el,a=Math.round(t);r.sp!==a&&(o.speed.textContent=r.sp=a);let c=Math.round(e*100);r.n!==c&&(o.nitroFill.style.width=`${c}%`,o.nitroBtn&&o.nitroBtn.style.setProperty("--n",String(c/100)),r.n=c),r.boost!==n&&(o.nitroBar.classList.toggle("on",n),r.boost=n),r.lock!==!!s&&(o.nitroBar.classList.toggle("lock",!!s),o.nitroBtn&&o.nitroBtn.classList.toggle("lock",!!s),r.lock=!!s)}setRace(t,e,n,s,r,o){if(this.el.raceInfo.classList.toggle("hidden",!t),!t)return;let a=`${e}/${n}/${s}/${r}`;this.last.race!==a&&(this.last.race=a,this.el.posNum.textContent=e,this.el.posOf.textContent=`/${n}`,this.el.lapNum.textContent=s,this.el.lapTotal.textContent=r),this.el.timer.textContent=ms(o)}center(t,e=0,n=""){let s=this.el.center,r=s.textContent;s.textContent=t,s.className=n,s.classList.toggle("hidden",!t),t&&t!==r&&(s.style.animation="none",s.offsetWidth,s.style.animation=""),clearTimeout(this.centerTimer),t&&e&&(this.centerTimer=setTimeout(()=>s.classList.add("hidden"),e))}message(t,e=3500){let n=this.el.msg;n.textContent=t,n.classList.add("show"),clearTimeout(this.msgTimer),this.msgTimer=setTimeout(()=>n.classList.remove("show"),e)}helpHint(){let t=!localStorage.getItem("nr_hint");document.body.classList.toggle("hints",t),this.el.help.classList.toggle("hidden",!t),clearTimeout(this.helpTimer),this.helpTimer=setTimeout(()=>this.el.help.classList.add("hidden"),15e3)}hintsDone(){localStorage.setItem("nr_hint","1"),this.helpHint()}};var sl=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("nr_mute")==="1",this.lastGear=1,this.lastThrottle=0,this.popCd=0,this.lastT=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=4,n.attack.value=.005,n.release.value=.2,this.slowLp=e.createBiquadFilter(),this.slowLp.type="lowpass",this.slowLp.frequency.value=2e4,this.master.connect(this.slowLp).connect(n).connect(e.destination),this.bus=e.createGain(),this.bus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.4,2.6),this.verbSend=e.createGain(),this.verbSend.gain.value=.18,this.verbSend.connect(this.verb).connect(this.master);let s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let N=0;N<s;N++)o[N]=Math.random()*2-1;this.noiseBuf=r;let a=e.createBuffer(1,s,e.sampleRate),c=a.getChannelData(0),l=0;for(let N=0;N<s;N++)l=(l+.02*(Math.random()*2-1))/1.02,c[N]=l*3.5;this.brownBuf=a;let h=this.eng={};h.out=e.createGain(),h.out.gain.value=0,h.out.connect(this.bus),h.out.connect(this.verbSend),h.lp=e.createBiquadFilter(),h.lp.type="lowpass",h.lp.Q.value=.9,h.lp.frequency.value=600,h.drive=e.createWaveShaper(),h.drive.curve=this.satCurve(2.2),h.drive.oversample="2x",h.am=e.createGain(),h.am.gain.value=.75,h.mix=e.createGain(),h.mix.gain.value=.5,h.mix.connect(h.drive).connect(h.am).connect(h.lp).connect(h.out),h.o1=e.createOscillator(),h.o1.type="sawtooth",h.o2=e.createOscillator(),h.o2.type="sawtooth",h.o2.detune.value=9,h.sub=e.createOscillator(),h.sub.type="triangle";let u=e.createGain(),f=e.createGain(),d=e.createGain();u.gain.value=.55,f.gain.value=.25,d.gain.value=.7,h.o1.connect(u).connect(h.mix),h.o2.connect(f).connect(h.mix),h.sub.connect(d).connect(h.mix),h.lfo=e.createOscillator(),h.lfo.type="sine",h.lfoDepth=e.createGain(),h.lfoDepth.gain.value=.25,h.lfo.connect(h.lfoDepth).connect(h.am.gain),h.exh=this.noise(this.brownBuf),h.exhBp=e.createBiquadFilter(),h.exhBp.type="bandpass",h.exhBp.Q.value=1.2,h.exhG=e.createGain(),h.exhG.gain.value=0,h.exh.connect(h.exhBp).connect(h.exhG).connect(h.lp);for(let N of[h.o1,h.o2,h.sub,h.lfo])N.start();this.turbo=e.createOscillator(),this.turbo.type="sine",this.turboG=e.createGain(),this.turboG.gain.value=0,this.turbo.connect(this.turboG).connect(this.bus),this.turbo.start(),this.sq=e.createGain(),this.sq.gain.value=0,this.sq.connect(this.bus),this.sq.connect(this.verbSend);let m=this.noise(this.noiseBuf),x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=1150,x.Q.value=10;let g=e.createGain();g.gain.value=1.6,m.connect(x).connect(g).connect(this.sq),this.sqTone=e.createOscillator(),this.sqTone.type="triangle",this.sqTone.frequency.value=950;let p=e.createOscillator();p.frequency.value=9;let y=e.createGain();y.gain.value=35,p.connect(y).connect(this.sqTone.frequency);let _=e.createGain();_.gain.value=.06,this.sqTone.connect(_).connect(this.sq),this.sqTone.start(),p.start();let v=this.noise(this.noiseBuf);this.windLp=e.createBiquadFilter(),this.windLp.type="lowpass",this.windLp.frequency.value=300,this.windG=e.createGain(),this.windG.gain.value=0,v.connect(this.windLp).connect(this.windG).connect(this.bus);let P=this.noise(this.brownBuf);this.roadLp=e.createBiquadFilter(),this.roadLp.type="lowpass",this.roadLp.frequency.value=160,this.roadG=e.createGain(),this.roadG.gain.value=0,P.connect(this.roadLp).connect(this.roadG).connect(this.bus);let E=this.noise(this.noiseBuf),T=e.createBiquadFilter();T.type="bandpass",T.frequency.value=700,T.Q.value=.8,this.gravG=e.createGain(),this.gravG.gain.value=0,E.connect(T).connect(this.gravG).connect(this.bus);let C=this.noise(this.brownBuf),S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=220,this.curbGate=e.createGain(),this.curbGate.gain.value=.5,this.curbLfo=e.createOscillator(),this.curbLfo.type="square",this.curbLfo.frequency.value=10;let M=e.createGain();M.gain.value=.5,this.curbLfo.connect(M).connect(this.curbGate.gain),this.curbG=e.createGain(),this.curbG.gain.value=0,C.connect(S).connect(this.curbGate).connect(this.curbG).connect(this.bus),this.curbLfo.start();let L=this.noise(this.noiseBuf),D=e.createBiquadFilter();D.type="highpass",D.frequency.value=2600,this.nitG=e.createGain(),this.nitG.gain.value=0,L.connect(D).connect(this.nitG).connect(this.bus)}siren(t){if(!this.ctx)return;let e=this.ctx,n=e.currentTime;if(!this.sir){if(t<=0)return;let s=e.createOscillator();s.type="sawtooth",s.frequency.value=900;let r=e.createOscillator();r.type="triangle",r.frequency.value=.32;let o=e.createGain();o.gain.value=330,r.connect(o).connect(s.frequency);let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1100,a.Q.value=.8;let c=e.createGain();c.gain.value=0,s.connect(a).connect(c),c.connect(this.bus),c.connect(this.verbSend),s.start(),r.start(),this.sir={o:s,lfo:r,g:c}}this.sir.g.gain.setTargetAtTime(Math.max(0,t)*.07,n,.2)}slowmo(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.slowLp.frequency.cancelScheduledValues(e),this.slowLp.frequency.setTargetAtTime(t?520:2e4,e,t?.12:.3),t&&this.burst(.8)}noise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*1.5),e}satCurve(t){let n=new Float32Array(1024);for(let s=0;s<1024;s++){let r=s/1023*2-1;n[s]=Math.tanh(t*r)/Math.tanh(t)}return n}impulse(t,e){let n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return r}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=Math.min(.1,Math.max(0,e-this.lastT));this.lastT=e;let s=t.speed>.6,r=s?(t.rpm-.25)/.75:0,o=s?1200+r*6300:850+t.throttle*1800,a=o/30,c=t.throttle,l=.035,h=this.eng;h.o1.frequency.setTargetAtTime(a,e,l),h.o2.frequency.setTargetAtTime(a*2,e,l),h.sub.frequency.setTargetAtTime(a*.5,e,l),h.lfo.frequency.setTargetAtTime(a*.5,e,l),h.lfoDepth.gain.setTargetAtTime(.32-r*.18,e,.1),h.exhBp.frequency.setTargetAtTime(a*3,e,l),h.exhG.gain.setTargetAtTime(.25+c*.55,e,.06),h.lp.frequency.setTargetAtTime(180+o*.16+c*(600+r*1600),e,.06),h.mix.gain.setTargetAtTime(.35+c*.45,e,.05);let u=.13+c*.1+r*.05;t.gear>this.lastGear&&c>.5&&t.speed>8&&(h.out.gain.cancelScheduledValues(e),h.out.gain.setValueAtTime(h.out.gain.value,e),h.out.gain.linearRampToValueAtTime(u*.3,e+.05),h.out.gain.linearRampToValueAtTime(u,e+.16),this.hiss(.22,.35),this.shiftUntil=e+.16),this.lastGear=t.gear,this.shiftUntil>e||h.out.gain.setTargetAtTime(u,e,.05),this.popCd-=n,c<.5&&r>.45&&this.popCd<=0&&Math.random()<n*9&&(this.pop(.25+Math.random()*.35),this.popCd=.06+Math.random()*.12),this.lastThrottle>.5&&c<.5&&r>.6&&(this.popCd=.05),this.lastThrottle=c,this.turbo.frequency.setTargetAtTime(1800+r*2600,e,.15),this.turboG.gain.setTargetAtTime(c*r*r*.012,e,.25);let f=t.skid||0;this.sq.gain.setTargetAtTime(f*.22,e,f>.05?.04:.09),this.sqTone.frequency.setTargetAtTime(820+f*260+(t.speed||0)*2,e,.1);let d=Math.min(1,t.speed/80);this.windLp.frequency.setTargetAtTime(300+d*1300,e,.2),this.windG.gain.setTargetAtTime(d*d*.12,e,.2),this.roadLp.frequency.setTargetAtTime(110+d*220,e,.2),this.roadG.gain.setTargetAtTime(Math.min(1,t.speed/25)*(t.offroad?.45:.16),e,.12),this.gravG.gain.setTargetAtTime(t.offroad?Math.min(1,t.speed/20)*.1:0,e,.08),this.curbLfo.frequency.setTargetAtTime(Math.max(2,t.speed/2),e,.05),this.curbG.gain.setTargetAtTime(t.curb?.55:0,e,.03),this.nitG.gain.setTargetAtTime(t.boost?.05:0,e,t.boost?.05:.15)}pop(t){let e=this.ctx,n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=180+Math.random()*260,r.Q.value=1.5;let o=e.createGain();o.gain.setValueAtTime(t*1.4,n),o.gain.exponentialRampToValueAtTime(.001,n+.07),s.connect(r).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n,Math.random()*1.5),s.stop(n+.08)}hiss(t,e){let n=this.ctx,s=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuf;let o=n.createBiquadFilter();o.type="bandpass",o.Q.value=2,o.frequency.setValueAtTime(4200,s),o.frequency.exponentialRampToValueAtTime(1600,s+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(t*.25,s+.02),a.gain.exponentialRampToValueAtTime(.001,s+e),r.connect(o).connect(a).connect(this.bus),r.start(s,Math.random()*1.5),r.stop(s+e)}beep(t=440,e=.18){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.value=t,r.type="sine",r.frequency.value=t*2;let a=this.ctx.createGain();a.gain.value=.25,o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.22,n+.01),o.gain.setValueAtTime(.22,n+e*.7),o.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(o),r.connect(a).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n),r.start(n),s.stop(n+e),r.stop(n+e)}burst(t,e="crash"){if(!this.ctx)return;let n=this.ctx,s=n.currentTime,r=Math.min(1,Math.max(.05,t));if(e!=="crash"){this.hiss(.9,.5);return}let o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(110+r*40,s),o.frequency.exponentialRampToValueAtTime(38,s+.25);let a=n.createGain();a.gain.setValueAtTime(.9*r,s),a.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(a).connect(this.bus),o.start(s),o.stop(s+.32);let c=n.createBufferSource();c.buffer=this.noiseBuf;let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900+r*1500;let h=n.createGain();h.gain.setValueAtTime(.7*r,s),h.gain.exponentialRampToValueAtTime(.001,s+.18),c.connect(l).connect(h).connect(this.bus),c.start(s,Math.random()*1.5),c.stop(s+.2);let u=n.createBufferSource();u.buffer=this.noiseBuf;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=2200+Math.random()*1400,f.Q.value=14;let d=n.createGain();d.gain.setValueAtTime(1.4*r,s),d.gain.exponentialRampToValueAtTime(.001,s+.45),u.connect(f).connect(d),d.connect(this.bus),d.connect(this.verbSend),u.start(s,Math.random()*1.5),u.stop(s+.5)}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[this.eng.out.gain,this.sq.gain,this.windG.gain,this.roadG.gain,this.gravG.gain,this.curbG.gain,this.nitG.gain,this.turboG.gain])e.setTargetAtTime(0,t,.1);this.siren(0)}toggleMute(){return this.muted=!this.muted,localStorage.setItem("nr_mute",this.muted?"1":"0"),this.master&&(this.master.gain.value=this.muted?0:.55),this.muted}};var Wo=new Tt().makeScale(0,0,0),rl=class{constructor(t,e=1200){let n=new Tn(.3,.72).rotateX(-Math.PI/2),s=new we({color:2369068,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.mesh=new xn(n,s,e),this.mesh.instanceMatrix.setUsage(zr),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0,this.max=e,this.next=0,this.m=new Tt,this.q=new Re,this.p=new R,this.s=new R(1,1,1),this.up=new R(0,1,0),t.add(this.mesh)}add(t,e,n,s){this.m.compose(this.p.set(t,e+.03,n),this.q.setFromAxisAngle(this.up,s),this.s),this.mesh.setMatrixAt(this.next,this.m),this.next=(this.next+1)%this.max,this.mesh.count=Math.max(this.mesh.count,this.next),this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.mesh.count=this.next=0}},ol=class{constructor(t,e=60){this.mesh=new xn(new wn(.06,.06,.34),new we({color:16763194}),e),this.mesh.instanceMatrix.setUsage(zr),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},()=>({p:new R,v:new R,life:1,max:1})),this.next=0,this.m=new Tt,this.q=new Re,this.s=new R,this.fwd=new R(0,0,1),this.dir=new R,t.add(this.mesh)}emit(t,e,n,s,r,o=6){for(let a=0;a<o;a++){let c=this.parts[this.next++%this.parts.length];c.p.set(t,e+.5,n),c.v.set(s*.4+(Math.random()-.5)*8,2+Math.random()*5,r*.4+(Math.random()-.5)*8),c.life=0,c.max=.3+Math.random()*.4}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1;for(let n=0;n<this.parts.length;n++){let s=this.parts[n];if(s.life+=t,s.life<s.max){e=!0,s.v.y-=18*t,s.p.addScaledVector(s.v,t),this.q.setFromUnitVectors(this.fwd,this.dir.copy(s.v).normalize());let r=1-s.life/s.max;this.mesh.setMatrixAt(n,this.m.compose(s.p,this.q,this.s.set(r,r,r)))}else this.mesh.setMatrixAt(n,Wo)}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0}},al=class{constructor(t,e=40){let n=new Po(1,1);this.fade=new Ci(new Float32Array(e),1),this.fade.setUsage(zr),n.setAttribute("aFade",this.fade);let s=new si({flatShading:!0,transparent:!0,opacity:.62,depthWrite:!1,emissive:16777215,emissiveIntensity:.34});s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},this.mesh=new xn(n,s,e),this.mesh.instanceMatrix.setUsage(zr),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new R,v:new R,life:9,max:1,size:1,q:new Re().setFromEuler(new Ze(o*1.7,o*2.3,o))})),this.col=new xt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.col.set(16777215)),this.mesh.setMatrixAt(r,Wo);this.next=0,this.skip=0,this.every=2,this.m=new Tt,this.s=new R,t.add(this.mesh)}emit(t,e,n,s,r,o=16777215){if(this.skip++%this.every)return;let a=this.next++%this.parts.length,c=this.parts[a];c.p.set(t+(Math.random()-.5)*.5,e+.35,n+(Math.random()-.5)*.5),c.v.set(s*.12+(Math.random()-.5)*2,.9+Math.random()*1.1,r*.12+(Math.random()-.5)*2),c.life=0,c.max=.9+Math.random()*.5,c.size=.75+Math.random()*.55,this.mesh.setColorAt(a,this.col.set(o)),this.mesh.instanceColor.needsUpdate=!0,this.mesh.visible=!0}clear(){for(let t of this.parts)t.life=9;this.mesh.visible=!1}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*1.8);for(let s=0;s<this.parts.length;s++){let r=this.parts[s];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(s,Wo);continue}e=!0,r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n);let o=r.life/r.max,a=r.size*(.4+o*1.5);this.fade.array[s]=Math.min(1,o*8)*(1-o),this.mesh.setMatrixAt(s,this.m.compose(r.p,r.q,this.s.set(a,a*.85,a)))}this.mesh.visible=e,this.fade.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0}},cl=class{constructor(t,e=22){let n=new wn(.02,.02,1);this.mat=new we({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.mesh=new xn(n,this.mat,e),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.parts=Array.from({length:e},(s,r)=>({a:r/e*6.283+Math.random()*.2,r:3.6+Math.random()*3,z:-Math.random()*34,len:1.5+Math.random()*3})),this.m=new Tt,t.add(this.mesh)}update(t,e,n){let s=Math.min(1,Math.max(0,(e-34)/26))*.4+(n?.3:0);if(this.mat.opacity+=(s-this.mat.opacity)*Math.min(1,t*4),this.mesh.visible=this.mat.opacity>.02,!!this.mesh.visible){for(let r=0;r<this.parts.length;r++){let o=this.parts[r];o.z+=(e*.9+12)*t,o.z>-2&&(o.z-=34),this.m.makeScale(1,1,o.len).setPosition(Math.cos(o.a)*o.r,Math.sin(o.a)*o.r*.62,o.z),this.mesh.setMatrixAt(r,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}}},ll=class{constructor(){this.k=0,this.size=new Rt,this.tex=null,this.mat=new Nn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null},k:{value:0},c:{value:new Rt(.5,.5)}},vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`});let t=new jt(new Tn(2,2),this.mat);t.frustumCulled=!1,this.scene=new Dr,this.scene.add(t),this.cam=new Pr}render(t,e,n){if(this.k+=(n-this.k)*Math.min(1,e*5),this.k<.03)return;t.getDrawingBufferSize(this.size),(!this.tex||this.tex.image.width!==this.size.x||this.tex.image.height!==this.size.y)&&(this.tex&&this.tex.dispose(),this.tex=new pc(this.size.x,this.size.y),this.tex.minFilter=this.tex.magFilter=on,this.mat.uniforms.map.value=this.tex),t.copyFramebufferToTexture(this.tex),this.mat.uniforms.k.value=this.k;let s=t.autoClear;t.autoClear=!1,t.render(this.scene,this.cam),t.autoClear=s}},hl=class{constructor(t,e=16){let n=document.createElement("canvas");n.width=64,n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(0,0,0,.7)"),r.addColorStop(.55,"rgba(0,0,0,.35)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.setTransform(1,0,0,2,0,0),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new Tn(2.9,5.6).rotateX(-Math.PI/2);this.mesh=new xn(o,new we({map:new Ii(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1712448}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.count=0,this.m=new Tt,this.q=new Re,this.up=new R(0,1,0),this.p=new R,this.s=new R(1,1,1),t.add(this.mesh)}update(t){let e=0;for(let n of t){if(e>=this.mesh.instanceMatrix.count)break;this.mesh.setMatrixAt(e++,this.m.compose(this.p.set(n.x,n.y+.04,n.z),this.q.setFromAxisAngle(this.up,n.yaw),this.s))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},ul=class{constructor(t,e=70){this.mesh=new xn(new Tn(.07,.11),new we({side:dn,fog:!1,depthTest:!1}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.visible=!1;let n=[16762394,16777215,14886446,2385120,3123279,1226173],s=new xt;this.parts=Array.from({length:e},(r,o)=>(this.mesh.setColorAt(o,s.set(n[o%n.length])),{p:new R,v:new R,a:0,w:0})),this.t=9,this.m=new Tt,this.q=new Re,this.e=new Ze,this.s=new R(1,1,1),t.add(this.mesh)}burst(){this.t=0,this.mesh.visible=!0;for(let t of this.parts)t.p.set((Math.random()-.5)*3.2,1.2+Math.random()*1.4,-2.2-Math.random()*1.5),t.v.set((Math.random()-.5)*1.2,-.4-Math.random()*.8,0),t.a=Math.random()*6,t.w=4+Math.random()*8}update(t){if(this.mesh.visible){if(this.t+=t,this.t>3.5)return this.mesh.visible=!1;this.parts.forEach((e,n)=>{e.p.addScaledVector(e.v,t),e.p.x+=Math.sin(this.t*3+n)*t*.3,e.a+=e.w*t,this.mesh.setMatrixAt(n,this.m.compose(e.p,this.q.setFromEuler(this.e.set(e.a,e.a*.7,0)),this.s))}),this.mesh.instanceMatrix.needsUpdate=!0}}},fl=class{constructor(t,e=20){this.scene=t,this.max=e,this.list=[],this.m=new Tt,this.q=new Re,this.one=new R(1,1,1)}add(t,e,n,s){this.list.length>=this.max&&this.drop(0);let r=new jt(t.geo,t.mat);r.matrixAutoUpdate=!1,r.frustumCulled=!1,this.scene.add(r);let o=new R(...t.at).applyMatrix4(e),a=new Re().setFromRotationMatrix(e),c=t.r>.2?14:8;this.list.push({mesh:r,p:o,rot:a,v:n,c:t.c,r:t.r,w:new R((Math.random()-.5)*c,(Math.random()-.5)*c,(Math.random()-.5)*c),life:0,ground:s})}drop(t){this.scene.remove(this.list[t].mesh),this.list.splice(t,1)}clear(){for(;this.list.length;)this.drop(0)}update(t){for(let e=this.list.length-1;e>=0;e--){let n=this.list[e];if((n.life+=t)>5){this.drop(e);continue}n.v.y-=20*t,n.p.addScaledVector(n.v,t);let s=n.ground(n.p.x,n.p.z)+n.r;if(n.p.y<s){n.p.y=s,n.v.y=n.v.y<-1.5?-n.v.y*.45:0;let a=Math.exp(-t*(n.r>.2?.9:5));n.v.x*=a,n.v.z*=a,n.w.multiplyScalar(n.r>.2?.97:.85)}let r=n.w.length()*t;r>1e-5&&n.rot.premultiply(this.q.setFromAxisAngle(this.m0?this.m0.copy(n.w).normalize():this.m0=n.w.clone().normalize(),r));let o=n.life>4.4?Math.max(.01,(5-n.life)/.6):1;n.mesh.matrix.compose(n.p,n.rot,this.one.setScalar(o)).multiply(this.m.makeTranslation(-n.c[0],-n.c[1],-n.c[2])),n.mesh.matrixWorldNeedsUpdate=!0}}},dl=class{constructor(t,e=64){let n=new Po(1,0),s=[];for(let r=0;r<20;r++){let o=.72+r*7%10*.036;for(let a=0;a<3;a++)s.push(o,o*(.9+o*.1),o)}n.setAttribute("color",new fe(s,3)),this.mesh=new xn(n,new we({vertexColors:!0}),e),this.mesh.instanceMatrix.setUsage(zr),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new R,v:new R,life:9,max:1,size:1,q:new Re().setFromEuler(new Ze(o,o*2,o*3))})),this.c=new xt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.c),this.mesh.setMatrixAt(r,Wo);this.next=0,this.m=new Tt,this.s=new R,this.ramp=[16774856,16762170,16742940,12070938,3814454].map(r=>new xt(r)),t.add(this.mesh)}emit(t,e,n,s,r,o,a=1){for(let c=0;c<o;c++){let l=this.parts[this.next++%this.parts.length],h=Math.random()*6.283,u=(2+Math.random()*9)*a;l.p.set(t,e+.5,n),l.v.set(s+Math.cos(h)*u,(1+Math.random()*9)*a,r+Math.sin(h)*u),l.life=-Math.random()*.08,l.max=(.5+Math.random()*.9)*(.5+a*.5),l.size=(.25+Math.random()*.5)*a}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*3);for(let s=0;s<this.parts.length;s++){let r=this.parts[s];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(s,Wo);continue}e=!0;let o=Math.max(0,r.life/r.max),a=o*3.99,c=Math.floor(a),l=r.size*Math.sin(Math.min(1,o*1.15+.15)*Math.PI)*1.5;r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n),this.mesh.setColorAt(s,this.c.copy(this.ramp[c]).lerp(this.ramp[c+1],a-c)),this.mesh.setMatrixAt(s,this.m.compose(r.p,r.q,this.s.setScalar(Math.max(.01,l))))}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}};var Xf=1/120,qf=150,E0=180,ks=(i,t,e)=>Math.max(t,Math.min(e,i)),A0=i=>Math.atan2(Math.sin(i),Math.cos(i)),$r=i=>document.getElementById(i),pl=class{constructor({scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}){Object.assign(this,{scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el={box:$r("chaseHud"),role:$r("chRole"),time:$r("chTime"),dist:$r("chDist"),meter:$r("chMeter"),meterBox:$r("chMeterBox")}}start(t,e,n){this.stop();let{track:s}=this;Object.assign(this,{role:t,active:!0,state:"go",t:0,meter:0,result:null,stuck:0,rev:0,side:0,blockT:0,slowT:0,endT:0,timeScale:1,cine:null,lockPlayer:!1,acc:0,smokeAcc:0,skidAcc:0,weave:Math.random()*10,mistakeT:void 0,impact:0,hitCd:0,lastInp:{},lowT:0,shown:!1,hinted:!1});let r=s.N,o=e.proj?e.proj.i:s.project(e.pos.x,e.pos.z).i,a=t==="runner"?-Math.round(75/s.seg):Math.round(45/s.seg),c=((o+a)%r+r)%r,l=s.tan[c];this.phys=new qr,this.phys.reset(s.at(c,t==="runner"?3.5:-3.5,0),Math.atan2(l.x,l.z)),this.phys.proj=s.project(this.phys.pos.x,this.phys.pos.z);let h=["black","white","red","blue","green","orange"];this.car=Bs(t==="runner"?"#2a5bff":"#ff2a4d",n,{plate:ko(),flag:"wave",paint:h[Math.floor(Math.random()*h.length)]}),this.car.group.add(Jc(t==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446",t==="runner"?"#2a5bff":"#ff2a4d")),this.scene.add(this.car.group),this.place();let u=this.el;u.box.classList.remove("hidden"),u.box.classList.toggle("cop",t==="cop"),u.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",u.meterBox.classList.toggle("hidden",t!=="cop"),this.hud.center(t==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435! \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(qf/60*10)/10} \u043C\u0438\u043D \u2014 \u043D\u0435 \u0434\u0430\u0439 \u0441\u0435\u0431\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",5e3)}startOnline(t,e,n){this.stop(),Object.assign(this,{role:t,online:!0,active:!0,state:"go",t:0,meter:0,result:null,timeScale:1,cine:null,lockPlayer:!1,shown:!1,hinted:!1,endT:0,slowT:0,startAt:e,limit:n/1e3,oppPos:new R,caughtCd:0});let s=this.el;s.box.classList.remove("hidden"),s.box.classList.toggle("cop",t==="cop"),s.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",s.meterBox.classList.remove("hidden"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u0442\u0430\u0440\u0442\u0443\u0435\u0442 \u043F\u043E\u0437\u0430\u0434\u0438 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(this.limit/60*10)/10} \u043C\u0438\u043D \u0438 \u043D\u0435 \u0434\u0430\u0439 \u043F\u0440\u0438\u0436\u0430\u0442\u044C \u0441\u0435\u0431\u044F!`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",6e3)}updateOnline(t,e){let n=t*this.timeScale,s=this.now();this.state==="go"&&s>=this.startAt&&(this.state="run",this.hud.center(this.role==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small")),this.state!=="done"&&(this.t=Math.max(0,(s-this.startAt)/1e3));let r=this.getOpp?this.getOpp():null,o=1/0;if(r&&(this.oppPos.set(r.x,r.y,r.z),o=Math.hypot(e.pos.x-r.x,e.pos.z-r.z)),this.state==="run")if(this.role==="runner"){let a=Math.hypot(e.vx,e.vz);o<10?this.meter=Math.min(1,this.meter+n/(a<10?1.4:3)):this.meter=Math.max(0,this.meter-n/4),this.caughtCd-=n,this.meter>=1&&this.caughtCd<=0&&(this.caughtCd=1,this.onCaught())}else this.meter=r&&r.m||0;this.engine.siren(this.role==="cop"?.45:r&&this.state!=="done"?ks(1.1-o/260,.12,1):0),this.state==="done"&&this.finishLogic(t,n,e,o),this.updateHud(o)}endOnline(t){!this.online||this.state==="done"||(this.state="done",this.result=t,this.lockPlayer=!0,this.endT=0,this.shown=!1,t==="caught"||t==="arrested"?(this.slowT=0,this.cine={a:Math.random()*Math.PI*2,pos:new R},this.engine.slowmo(!0)):(this.slowT=99,this.hud.center(t==="escaped"?"\u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small")))}stop(){this.online=!1,this.car&&(this.scene.remove(this.car.group),Fs(this.car.group,this.car),this.car=null),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el.box.classList.add("hidden"),this.engine.siren(0),this.engine.slowmo(!1)}gapAlong(t,e){let n=this.track.length,s=(t.proj.i-e.proj.i)*this.track.seg;return s-=Math.round(s/n)*n,s}aim(t,e,n){let s=this.phys,r=this.track,o=r.N,a=s.proj,c=Math.max(0,s.fwd),l=Math.round((7+c*.42)/r.seg),h=r.at((a.i+l)%o,ks(t,-6.2,6.2)),u=A0(Math.atan2(h.x-s.pos.x,h.z-s.pos.z)-s.yaw),f=0,d=Math.round((18+c*1.7)/r.seg);for(let g=0;g<d;g+=3)f=Math.max(f,Math.abs(r.curv[(a.i+g)%o]));let m=Math.min(85,Oc(f)*.93*e),x={steer:ks(u*2.6,-1,1)};return Math.abs(u)>1.6&&c>8?x.down=!0:c<m?x.up=!0:c>m+2.5&&(x.down=!0),x.nitro=n&&x.up&&Math.abs(u)<.25,this.ang=u,x}update(t,e){if(!this.active)return;if(this.online)return this.updateOnline(t,e);let n=t*this.timeScale,s=this.phys;if(this.t+=n,this.hitCd-=n,!e.proj)return;let r=Math.hypot(e.pos.x-s.pos.x,e.pos.z-s.pos.z),o=Math.hypot(e.vx,e.vz),a;this.role==="runner"?a=this.copBrain(n,e,r,o):a=this.runnerBrain(n,e,r);let c=["pursue","overtake","flee"].includes(this.state);c&&Math.abs(s.fwd)<2&&a.up?this.stuck+=n:this.rev<=0&&(this.stuck=0),this.stuck>1.2&&this.rev<=0&&(this.rev=1.1),this.rev>0&&(this.rev-=n,a={down:!0,steer:-Math.sign(this.ang||1)},this.rev<=0&&(this.stuck=0)),this.lowT=c&&Math.abs(s.fwd)<3?this.lowT+n:0,this.lowT>6&&r>90&&!this.inView(e)&&(this.respawnBot(),this.lowT=0),this.acc+=n;let l=0;for(;this.acc>=Xf&&l<30;)s.update(Xf,a,this.track),this.acc-=Xf,l++;l===30&&(this.acc=0),this.lastInp=a,this.collide(e),this.place(n,a),this.effects(n,a);let h=this.role==="runner"?this.state!=="done"||this.result==="caught":!0;this.engine.siren(this.role==="cop"?.45:h?ks(1.1-r/260,.12,1):0),this.finishLogic(t,n,e,r),this.updateHud(r)}copBrain(t,e,n,s){let r=this.phys,o=this.gapAlong(e,r);switch(this.state){case"go":return this.t>2.5&&(this.state="pursue",this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0435\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435!",2e3)),{handbrake:!0};case"pursue":{let a=this.aim(e.proj.off*.8,1.04,o>30);return o>30&&(r.nitro=1),o<22&&o>-6&&(this.state="overtake",this.side=e.proj.off>0?-1:1),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"overtake":{r.nitro=Math.max(r.nitro,.5);let a=this.aim(e.proj.off+this.side*4.6,1.12,!0);return o<-9&&r.fwd>12&&(this.state="block",this.blockT=0,this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0434\u043E\u0440\u043E\u0433\u0443!",1600)),o>50&&(this.state="pursue"),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"block":{this.blockT+=t;let a=r.proj.t,c=Math.abs(A0(r.yaw-Math.atan2(a.x,a.z))),l;return this.blockT<1.1&&c<1.25?l={handbrake:!0,steer:this.side,up:this.blockT<.2}:l={down:!0,handbrake:!0,steer:0},n<8&&s<9&&this.arrest(),this.blockT>2&&n<22&&s<2.5&&this.arrest(),(o>14&&this.blockT>1.2||this.blockT>8)&&(this.state="pursue",this.hud.message("\u0423\u0448\u043B\u0438 \u043E\u0442 \u043A\u043E\u0440\u0434\u043E\u043D\u0430! \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F",1600)),l}default:return{down:!0,handbrake:!0}}}nearArrest(t,e,n){e<7&&n<6?this.meter+=t/1.2:this.meter=Math.max(0,this.meter-t),this.meter>=1&&this.arrest()}runnerBrain(t,e,n){let s=this.phys,r=this.gapAlong(s,e);if(this.state==="go"&&(this.state="flee"),this.state!=="flee")return{down:!0,handbrake:Math.abs(s.fwd)>3};let o=r>150?.68:r>90?.8:r>30?.9:.86;this.mistakeT=(this.mistakeT??12+Math.random()*10)-t,this.mistakeT<0&&(o*=.45,this.mistakeT<-1.3&&(this.mistakeT=12+Math.random()*12));let a=Math.sin(this.t*.33+this.weave)*4.2,c=this.aim(a,o,r<45);return n<11?this.meter+=t/2.6:this.meter=Math.max(0,this.meter-t/6),this.meter>=1&&this.arrest(),c}inView(t){let e=this.phys,n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,r=Math.hypot(n,s)||1;return(n*Math.sin(t.yaw)+s*Math.cos(t.yaw))/r>.34&&r<220}respawnBot(){let t=this.phys,e=this.track,n=t.proj.i,s=e.tan[n];t.reset(e.at(n,0,0),Math.atan2(s.x,s.z)),t.proj=e.project(t.pos.x,t.pos.z),this.stuck=0,this.rev=0}collide(t){let e=this.phys,n=0,s=Lc({x:t.pos.x,z:t.pos.z,yaw:t.yaw},{x:e.pos.x,z:e.pos.z,yaw:e.yaw});if(s){let{nx:r,nz:o}=s,a=s.depth/2;t.pos.x+=r*a,t.pos.z+=o*a,e.pos.x-=r*a,e.pos.z-=o*a;let c=(t.vx-e.vx)*r+(t.vz-e.vz)*o;if(c<0){let l=-1.3*c/2;t.vx+=r*l,t.vz+=o*l,e.vx-=r*l,e.vz-=o*l,n=-c}}n>3&&this.hitCd<=0&&(this.hitCd=.35,this.onHit(n),this.state==="block"&&n>3&&this.arrest(),this.role==="cop"&&this.state==="flee"&&(this.meter+=Math.min(.35,n/25)))}place(t=0,e={}){let n=this.phys,s=this.car;s.group.position.copy(n.pos),s.group.rotation.set(n.pitch,n.yaw,0,"YXZ");let r=ks(n.lat*.012+n.steer*Math.abs(n.fwd)*.0018,-.09,.09);s.body.rotation.z+=(r-s.body.rotation.z)*Math.min(1,t*6),Yr(s,t,n.fwd,n.steer*.45,n.boosting,n.braking||e.handbrake&&Math.abs(n.fwd)<2)}effects(t,e){let n=this.phys;if(!(n.drifting||e.handbrake&&Math.abs(n.fwd)>6)){this.smokeAcc=0,this.skidAcc=0;return}let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);for(this.smokeAcc+=t*30;this.smokeAcc>=1;){this.smokeAcc-=1;for(let h of[-1,1])this.smoke.emit(n.pos.x-r*1.4+a*h*.9,n.pos.y,n.pos.z-o*1.4+c*h*.9,n.vx,n.vz)}this.skidAcc+=Math.hypot(n.vx,n.vz)*t;let l=Math.atan2(n.vx,n.vz);for(;this.skidAcc>=.5;){this.skidAcc-=.5;for(let h of[-1,1])this.skids.add(n.pos.x-r*1.45+a*h*.8,n.pos.y,n.pos.z-o*1.45+c*h*.8,l)}}arrest(){this.state!=="done"&&(this.state="done",this.result=this.role==="runner"?"caught":"arrested",this.slowT=0,this.endT=0,this.lockPlayer=!0,this.cine={a:Math.random()*Math.PI*2,pos:new R},this.engine.slowmo(!0))}finishLogic(t,e,n,s){if(this.state!=="done"){let r=this.role==="runner"?qf:E0;this.t>=r&&(this.state="done",this.result=this.role==="runner"?"escaped":"lost",this.lockPlayer=!0,this.endT=0,this.slowT=99,this.hud.center(this.role==="runner"?"\u041F\u041E\u0411\u0415\u0413 \u0423\u0414\u0410\u041B\u0421\u042F: \u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small"));return}if(this.cine){this.slowT+=t;let r=this.online?this.oppPos:this.phys.pos,o=this.cine.pos.copy(n.pos).add(r).multiplyScalar(.5);o.y=Math.max(n.pos.y,r.y),this.cine.a+=t*.55,this.cine.r=ks(Number.isFinite(s)?s*.6+7:18,8,18);let a=this.slowT<2.4?.18:1;this.timeScale+=(a-this.timeScale)*Math.min(1,t*6),this.slowT>=2.4&&!this.shown&&(this.shown=!0,this.engine.slowmo(!1),this.hud.center(this.result==="caught"?"\u0422\u0415\u0411\u042F \u041F\u041E\u0419\u041C\u0410\u041B\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0417\u0410\u0414\u0415\u0420\u0416\u0410\u041D!",0,this.result==="caught"?"warn big":"small")),this.slowT>4.5&&(this.cine=null)}this.endT+=t,this.endT>2.5&&!this.hinted&&(this.hinted=!0,this.hud.message(this.online?"\u0421\u043A\u043E\u0440\u043E \u0441\u043D\u043E\u0432\u0430 \u043B\u043E\u0431\u0431\u0438 \u2014 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u043F\u043E\u0433\u043E\u043D\u0438":"Enter \u2014 \u0435\u0449\u0451 \u0440\u0430\u0437, Esc \u2014 \u0432 \u043C\u0435\u043D\u044E",6e3)),this.endT>8&&!this.online&&this.restart()}restart(){this.shown=!1,this.hinted=!1,this.hud.center(""),this.onRestart()}updateHud(t){let e=this.el,n=this.online?this.limit:this.role==="runner"?qf:E0,s=Math.max(0,n-this.t),r=Math.floor(s/60),o=Math.floor(s%60);e.time.textContent=`${r}:${String(o).padStart(2,"0")}`;let a=this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446";e.dist.textContent=Number.isFinite(t)?`${a}: ${Math.round(t)} \u043C`:`${a}: \u2014`,e.dist.classList.toggle("near",t<40),(this.role==="cop"||this.online)&&(e.meter.style.width=`${Math.round(ks(this.meter,0,1)*100)}%`)}mapDot(){return!this.active||this.online?null:{x:this.phys.pos.x,z:this.phys.pos.z,color:this.role==="runner"?"#2a5bff":"#ff2a4d",name:this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446"}}};var O=i=>document.getElementById(i),qs=O("game"),fi=new ic({canvas:qs,antialias:!0,stencil:!0,powerPreference:"high-performance"});fi.setPixelRatio(Math.min(devicePixelRatio,1.5));fi.setSize(innerWidth,innerHeight);fi.debug.checkShaderErrors=!1;fi.toneMapping=ni;fi.shadowMap.enabled=!0;fi.shadowMap.type=Tc;var de=new Dr;de.fog=new sc(11132152,260,1500);var ie=new Be(70,innerWidth/innerHeight,.3,3200),Bl=new R().setFromSphericalCoords(1,Ke.degToRad(48),Ke.degToRad(215)),Sl=new vc(14478591,11578260,1.8);de.add(Sl);var kn=new kr(16773330,2.8);kn.castShadow=!0;var $o=34,sd=1024;kn.shadow.mapSize.set(sd,sd);Object.assign(kn.shadow.camera,{left:-$o,right:$o,top:$o,bottom:-$o,near:1,far:260});kn.shadow.bias=-6e-4;kn.shadow.normalBias=.04;de.add(kn,kn.target);var zi=["low","high"].includes(localStorage.getItem("nr_gfx"))?localStorage.getItem("nr_gfx"):"auto",Ko=!1,Jo=zi!=="low",$n=1;function jo(){Jo=zi!=="low"&&!(zi==="auto"&&Ko),Fn&&(Fn.every=Jo?2:5),kn.castShadow=Jo;let i=(zi==="low"?1:Math.min(devicePixelRatio,1.5))*$n;fi.setPixelRatio(i),yd()}function yd(){fi.setSize(innerWidth,innerHeight),ie.aspect=innerWidth/innerHeight,ie.updateProjectionMatrix(),Nt&&Nt.resize()}addEventListener("resize",yd);var Kr=Ps[localStorage.getItem("nr_map")]?localStorage.getItem("nr_map"):"day",Ft=new Ls(Kr),El=new Oo(Ft,de,Bl);function k0(){let i=af[Ft.id];de.fog.color.set(i.fog),de.fog.near=i.fogNear,de.fog.far=i.fogFar,Sl.color.set(i.sky),Sl.groundColor.set(i.bounce),Sl.intensity=i.hemi,kn.color.set(i.sun),kn.intensity=i.sunPower}k0();function vd(i){if(!Ps[i]||i===Ft.id)return;El.dispose(),Ft=new Ls(i),El=new Oo(Ft,de,Bl),k0(),Nt.initMap(Ft),Dt.track=Ft,to.clear(),Fn.clear(),kl.clear(),Zr=null,gs=[],jr=1/0;let t=Ft.gridPose(0);I.reset(t.pos,t.yaw),I.proj=Ft.project(t.pos.x,t.pos.z),xs=t.i,li=t.yaw;for(let e of Ne.values())e.buf.length=0,e.hint=-1,e.shown=!1;be||no()}var Nt=new il;Nt.initMap(Ft);var Fn=new al(de),to=new rl(de),Ws=new ol(de),kl=new fl(de),Al=new dl(de);de.add(ie);var d1=new cl(ie),p1=new ll,m1=new hl(de),z0=new ul(ie),Md=(localStorage.getItem("nr_blur")||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on"))==="on",R0=!1,ai=0,Yf=0,Qo=0,C0=!1,Xo=0,ml=0,gl=0,gs=[],Zr=null,mn=null,$f=0;function g1(){mn&&de.remove(mn.group),mn=Bs("#ffffff",De,{plate:_e.plate,flag:"none"}),mn.group.traverse(i=>{i.isMesh&&(i.castShadow=!1,i.material=i.material.clone(),i.material.transparent=!0,i.material.opacity=.3,i.material.depthWrite=!1)}),mn.group.visible=!1,de.add(mn.group)}function x1(i,t){let e=Ce&&!Fe&&tn>=1&&t>=Cn;if(e&&($f+=i,$f>=.05&&($f=0,gs.push([t-Il,I.pos.x,I.pos.y,I.pos.z,I.yaw,I.pitch]))),!mn||(mn.group.visible=!!(e&&Zr),!mn.group.visible))return;let n=t-Il,s=Zr.findIndex(l=>l[0]>n);if(s<0){mn.group.visible=!1;return}let r=Zr[s],o=Zr[Math.max(0,s-1)],a=r[0]>o[0]?(n-o[0])/(r[0]-o[0]):0,c=r[4]-o[4];c=Math.atan2(Math.sin(c),Math.cos(c)),mn.group.position.set(o[1]+(r[1]-o[1])*a,o[2]+(r[2]-o[2])*a,o[3]+(r[3]-o[3])*a),mn.group.rotation.set(o[5]+(r[5]-o[5])*a,o[4]+c*a,0,"YXZ")}function _1(i){i>0&&i<=jr&&gs.length>20&&(Zr=gs,mn||g1(),Nt.message(`\u041B\u0443\u0447\u0448\u0438\u0439 \u043A\u0440\u0443\u0433 ${ms(i)} \u2014 \u0442\u0435\u043F\u0435\u0440\u044C \u0441 \u0442\u043E\u0431\u043E\u0439 \u0435\u0434\u0435\u0442 \u043F\u0440\u0438\u0437\u0440\u0430\u043A`,2500)),gs=[]}var en=new sl,Et=new el,yn="race",Dt=new pl({scene:de,track:Ft,hud:Nt,engine:en,smoke:Fn,skids:to,onHit:i=>{Ye=Math.max(Ye,Math.min(.9,i/20)),en.burst(i/30)},onRestart:()=>H0()});Dt.onCaught=()=>Et.send({type:"caught"});Dt.now=()=>oa();Dt.getOpp=()=>{let i=null,t=1/0;for(let[e,n]of Ne){let s=ci[e];if(!n.shown||!s||s===Dt.role||Ys.has(e))continue;let r=Math.hypot(n.x-I.pos.x,n.z-I.pos.z);r<t&&(t=r,i={x:n.x,y:n.car.group.position.y,z:n.z,m:n.m||0})}return i};var _n="race",xl="race",ci={},Ys=new Set;function y1(){if(!be||yn==="race"||Ce||ln!=="lobby")return;!(Kn.length<=1)&&Dt.active&&!Dt.online&&(Dt.stop(),Nt.center(""),Nt.message("\u0414\u0440\u0443\u0433 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435!",3e3))}function H0(){let i=Ft.gridPose(0);I.reset(i.pos,i.yaw),I.nitro=1,I.proj=Ft.project(i.pos.x,i.pos.z),xs=i.i,li=i.yaw,to.clear(),Fn.clear(),Nt.center("");let t=["sport","coupe","hatch","sedan","jeep"].filter(e=>e!==De);Dt.start(yn,I,yn==="runner"?"police":t[Math.floor(Math.random()*t.length)])}var Jn="MAIN",di="",$s=null,Rl=!1,Cl=i=>i.slice(0,3)+" "+i.slice(3);location.search&&history.replaceState(null,"",location.pathname);jo();var be=!1,Ee=null,ia=0,Bi=3,ln="lobby",Hi="",jn="#e3262e",Ce=!1,Cn=0,tn=0,xs=0,Gs=!1,Fe=!1,zl=0,Il=0,jr=1/0,Pl=0,rd=0,ta=!1,Kn=[],I0="",P0=0,_l=0,Ll=0,li=0,Ye=0,qo=0,Zf=0,Kf=0,Fi="",Ne=new Map,I=new qr,$e=null,oa=()=>Date.now()+ia,Ge={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(Ge[i.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!(i.repeat||!be)&&(i.code==="Enter"&&Dt.active&&!Dt.online&&Dt.state==="done"&&Dt.restart(),i.code==="Escape"&&ca(O("settings").classList.contains("hidden")),i.code==="KeyR"&&Hl(),i.code==="KeyC"&&(Ll^=1),i.code==="KeyF"&&wd(),i.code==="KeyM"&&Nt.message(en.toggleMute()?"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D":"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D",1500),i.code==="KeyQ"&&(W0(zi==="low"?"high":"low"),Nt.message(zi!=="low"?"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u0432\u044B\u0441\u043E\u043A\u0430\u044F":"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u043D\u0438\u0437\u043A\u0430\u044F (\u0431\u044B\u0441\u0442\u0440\u0435\u0435)",1500))))});addEventListener("keyup",i=>Ge[i.code]=!1);var aa=()=>{for(let i in Ge)Ge[i]=!1;for(let i of Dl)i();for(let i of document.querySelectorAll("#touch b.on"))i.classList.remove("on")};addEventListener("blur",aa);document.addEventListener("visibilitychange",()=>{aa(),dg.getDelta()});var od=!1,v1=()=>{let i={up:Ge.KeyW||Ge.ArrowUp,down:Ge.KeyS||Ge.ArrowDown,left:Ge.KeyA||Ge.ArrowLeft,right:Ge.KeyD||Ge.ArrowRight,handbrake:Ge.Space,nitro:Ge.KeyT||Ge.ShiftLeft||Ge.ShiftRight};return(i.left||i.right||i.handbrake||wl)&&(od=!0),ue.ctl!=="keys"&&ue.gas==="auto"&&!i.down&&!Fe&&(od||Ce||Dt.active)&&(i.up=!0),!i.left&&!i.right&&wl!==0&&(i.steer=wl),i},Dl=[],M1="ontouchstart"in window||navigator.maxTouchPoints>0,Xs=M1&&matchMedia("(pointer: coarse)").matches;{for(let t of document.querySelectorAll("#touch b")){let e=t.dataset.k,n=new Set,s=o=>{o.preventDefault(),n.add(o.pointerId),Ge[e]=!0,t.classList.add("on"),e==="KeyR"&&be&&Hl(),e==="KeyC"&&be&&(Ll^=1)},r=o=>{o.preventDefault(),n.delete(o.pointerId),!n.size&&(Ge[e]=!1,t.classList.remove("on"))};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),Dl.push(()=>{n.clear(),Ge[e]=!1,t.classList.remove("on")})}let i=t=>{if(!t.touches||t.touches.length===0)for(let e of Dl)e()};document.addEventListener("touchend",i,{passive:!0}),document.addEventListener("touchcancel",i,{passive:!0}),O("touch").addEventListener("contextmenu",t=>t.preventDefault())}document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var ue={ctl:localStorage.getItem("nr_ctl"),side:localStorage.getItem("nr_side")==="right"?"right":"left",sens:Number(localStorage.getItem("nr_sens"))||1,gas:localStorage.getItem("nr_gas")==="manual"?"manual":"auto"};Xs?["buttons","wheel"].includes(ue.ctl)||(ue.ctl="buttons"):ue.ctl="keys";ue.sens=Math.min(2,Math.max(.5,ue.sens));var ad=2.4,ui=O("wheel"),wl=0,Vs=0,hi=null,V0=i=>{let t=ui.getBoundingClientRect();return Math.atan2(i.clientY-(t.top+t.height/2),i.clientX-(t.left+t.width/2))};ui.addEventListener("pointerdown",i=>{i.preventDefault();try{ui.setPointerCapture(i.pointerId)}catch{}hi={id:i.pointerId,last:V0(i)},ui.classList.add("on")});ui.addEventListener("pointermove",i=>{if(!hi||i.pointerId!==hi.id)return;i.preventDefault();let t=V0(i),e=t-hi.last;e=Math.atan2(Math.sin(e),Math.cos(e)),hi.last=t,Vs=Math.max(-ad,Math.min(ad,Vs+e))});var b1=i=>{!hi||i.pointerId!==hi.id||(hi=null,ui.classList.remove("on"))};for(let i of["pointerup","pointercancel","lostpointercapture"])ui.addEventListener(i,b1);Dl.push(()=>{hi=null,ui.classList.remove("on")});function S1(i){hi||(Vs*=Math.exp(-i*9)),Math.abs(Vs)<.002&&(Vs=0);let t=-Vs/ad*ue.sens;wl=ue.ctl==="wheel"&&Math.abs(t)>.03?Math.max(-1,Math.min(1,t)):0,ui.firstElementChild.style.transform=`rotate(${Vs}rad)`}var ea=document.documentElement,bd=!!(ea.requestFullscreen||ea.webkitRequestFullscreen),Sd=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0,w1=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||Sd;async function wd(i){var t,e;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):bd?(ea.requestFullscreen?await ea.requestFullscreen({navigationUI:"hide"}):ea.webkitRequestFullscreen(),Xs&&await((e=(t=screen.orientation)==null?void 0:t.lock)==null?void 0:e.call(t,"landscape").catch(()=>{}))):!i&&!Sd&&ca(!0)}catch{}}O("fsHint").textContent=Sd?"\u0418\u0433\u0440\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D.":bd?Xs?"":"\u041A\u043B\u0430\u0432\u0438\u0448\u0430 F \u2014 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.":"\u041D\u0430 iPhone: \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB \u2192 \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0414\u043E\u043C\u043E\u0439\xBB. \u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439 \u0438\u0433\u0440\u0443 \u0441 \u044D\u0442\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438 \u2014 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D, \u043A\u0430\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.";O("fsBtn2").classList.toggle("hidden",!bd);function Wi(){let i=ue.ctl!=="keys";document.body.classList.toggle("touch",i),document.body.classList.toggle("autogas",i&&ue.gas==="auto"),O("gasRow").classList.toggle("hidden",!Xs);for(let t of O("gasSeg").children)t.classList.toggle("on",t.dataset.v===ue.gas);document.body.classList.toggle("wheelmode",ue.ctl==="wheel"),document.body.classList.toggle("swapped",i&&ue.side==="right"),O("ctlRow").classList.toggle("hidden",!Xs),O("sideRow").classList.toggle("hidden",!Xs);for(let t of O("sideSeg").children)t.classList.toggle("on",t.dataset.v===ue.side);O("touch").classList.toggle("hidden",!i),ui.classList.toggle("hidden",ue.ctl!=="wheel");for(let t of O("ctlSeg").children)t.classList.toggle("on",t.dataset.v===ue.ctl);I.sens=ue.ctl==="wheel"?1:ue.sens,O("sens").value=ue.sens,O("sensVal").textContent="\xD7"+ue.sens.toFixed(1);for(let t of O("blurSeg").children)t.classList.toggle("on",t.dataset.v==="on"===Md);for(let t of O("gfxSeg").children)t.classList.toggle("on",t.dataset.v===zi);for(let t of O("sndSeg").children)t.classList.toggle("on",t.dataset.v==="off"==!!en.muted)}function ca(i){O("settings").classList.toggle("hidden",!i),O("exitBtn").classList.toggle("hidden",!be),i&&Wi()}O("setBtn").onclick=i=>{i.currentTarget.blur(),ca(O("settings").classList.contains("hidden"))};O("fsBtn2").onclick=i=>{i.currentTarget.blur(),wd()};O("homeSet").onclick=()=>ca(!0);var G0=!1,Td=()=>{G0=!0,sessionStorage.removeItem("nr_back"),location.reload()};O("exitBtn").onclick=Td;O("setClose").onclick=i=>{i.currentTarget.blur(),ca(!1)};O("ctlSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;!t||i.target.disabled||(i.target.blur(),ue.ctl=t,localStorage.setItem("nr_ctl",t),aa(),Wi(),yd())};O("sideSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),ue.side=t,localStorage.setItem("nr_side",t),aa(),Wi())};O("gasSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),ue.gas=t,localStorage.setItem("nr_gas",t),aa(),Wi())};O("sens").oninput=i=>{ue.sens=Number(i.target.value),localStorage.setItem("nr_sens",String(ue.sens)),I.sens=ue.ctl==="wheel"?1:ue.sens,Wi()};function W0(i){zi=i,Ko=!1,localStorage.setItem("nr_gfx",i),jo(),Wi()}O("blurSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),Md=t==="on",localStorage.setItem("nr_blur",t),Wi())};O("gfxSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),W0(t))};O("sndSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),t==="off"!=!!en.muted&&en.toggleMute(),Wi())};Wi();var ki={from:8,perHit:1.7,heal:3,healAfter:4,wheelToBoom:1.1,boomTime:1.9},se={hp:100,mask:0,cd:0,calm:99,wheelT:0,boomT:0},T1=(i,t)=>{let e=Ft.project(i,t);return e.y-(Math.abs(e.off)>Je+Rn?.3:0)};function E1(i,t,e,n,s,r,o=4){let a=y0(i,t);if(!a)return;i.group.updateMatrixWorld();let c=()=>(Math.random()-.5)*4;kl.add(a,i.group.matrixWorld,new R(e*.65+s*5+c(),o+Math.random()*3,n*.65+r*5+c()),T1)}function A1(i,t,e,n,s){Al.emit(i,t,e,n*.25,s*.25,52,1.25),Ws.emit(i,t+.4,e,n*.5,s*.5,30);let r=Math.hypot(i-ie.position.x,e-ie.position.z);r<120&&(en.burst(1.2-r/120),en.burst(1-r/130)),r<60&&(Ye=Math.max(Ye,1.1-r/70))}function X0(i,t,e,n,s,r,o,a=0,c=0){let l=t&~i.lost;if(l){for(let h=1;h<ds;h<<=1)l&h&&E1(i,h,r,o,a,c,l&ds?7:3.5);l&ds&&A1(e,n,s,r,o)}i.setLost(t)}var R1=ds-1;function cd(){Object.assign(se,{hp:100,mask:0,cd:0,calm:99,wheelT:0,boomT:0}),I.pull=0,$e&&$e.setLost(0)}function ld(i,t,e,n){let s=Math.sin(i)*t+Math.cos(i)*e,r=Math.cos(i)*t-Math.sin(i)*e;return(s>.55?1:s<-.55?2:r>0?4:8)|(n>20?16:0)}function q0(i,t,e){if(se.boomT>0||se.cd>0||i<ki.from||Fe||Dt.cine)return;se.cd=.3,se.calm=0,se.hp=Math.max(0,se.hp-(i-ki.from+3)*ki.perHit);let n=se.mask;if(i>11&&(n|=ld(I.yaw,t,e,i)),se.hp<45&&(n|=ld(I.yaw,-t,-e,0)),se.hp<=0&&!se.wheelT){let s=Math.sin(I.yaw)*t+Math.cos(I.yaw)*e,r=Math.cos(I.yaw)*t-Math.sin(I.yaw)*e;n|=Vo<<(s<0?2:0)+(r<0?1:0),se.wheelT=ki.wheelToBoom,I.pull=(r<0?-1:1)*.5,Nt.message("\u041A\u043E\u043B\u0435\u0441\u043E \u043E\u0442\u043B\u0435\u0442\u0435\u043B\u043E!",1200)}Y0(n,t,e)}function Y0(i,t=0,e=0){se.mask=i,X0($e,i,I.pos.x,I.pos.y,I.pos.z,I.vx,I.vz,t,e)}function C1(i){se.cd-=i,se.calm+=i,se.wheelT>0?(Ws.emit(I.pos.x,I.pos.y-.4,I.pos.z,I.vx*.3,I.vz*.3,1),Math.random()<i*22&&Al.emit(I.pos.x,I.pos.y+.3,I.pos.z,I.vx*.8,I.vz*.8,1,.6),(se.wheelT-=i)<=0&&(se.wheelT=0,se.boomT=ki.boomTime,Y0(R1|ds),I.vx=I.vz=I.yawV=0,Nt.center("\u0412\u0417\u0420\u042B\u0412!",1200,"small"))):se.boomT>0?(I.vx=I.vz=0,Math.random()<i*14&&Al.emit(I.pos.x,I.pos.y+.4,I.pos.z,0,0,1,.7),(se.boomT-=i)<=0&&(cd(),Hl())):se.calm>ki.healAfter&&se.hp<100&&(se.hp=Math.min(100,se.hp+ki.heal*i),se.hp>=100&&cd());let t=O("hpBar"),e=Math.round(se.hp);t.dataset.w!==String(e)&&(t.dataset.w=e,t.classList.toggle("hidden",e>=100),t.classList.toggle("low",e<40),t.firstElementChild.style.width=`${e}%`)}function Hl(){if(Ce&&oa()<Cn||se.boomT>0)return;let i=I.proj||Ft.project(I.pos.x,I.pos.z),t=Ft.N,e=i.i;for(let r=0;r<20;r++){let o=Ft.pts[e],a=!1;for(let c of Ne.values())c.shown&&Math.hypot(c.x-o.x,c.z-o.z)<7&&(a=!0);if(!a)break;e=(e-4+t)%t}let n=Ft.tan[e],s=I.nitro;I.reset(Ft.at(e,0,0),Math.atan2(n.x,n.z)),I.nitro=s,li=I.yaw,ai=0}var Bn=O("nameInput");Bn.value=localStorage.getItem("nr_name")||"";var Vl=i=>String(i??"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,16),_e=(()=>{try{return JSON.parse(localStorage.getItem("nr_look"))||{}}catch{return{}}})();_e={paint:oi[_e.paint]?_e.paint:Go,plate:_e.plate?Bo(_e.plate):ko(),flag:Wc(_e.flag)};jn=Kc(_e.paint);var Gl=()=>localStorage.setItem("nr_look",JSON.stringify(_e)),Ed="home";function eo(i){Ed=i;for(let t of document.querySelectorAll("#menu .screen"))t.hidden=t.dataset.screen!==i;i==="friends"&&Wl("list"),i==="garage"&&Id(),re&&no()}for(let i of document.querySelectorAll("#menu .back"))i.onclick=()=>eo("home");O("friendsBtn").onclick=()=>eo("friends");O("offlineBtn").onclick=()=>Ad()||eo("maps");O("soloGo").onclick=()=>{Et.use("offline"),Xl("SOLO","race",!0)};var $0=(i,t)=>{let e=document.createElement("button"),n=document.createElement("b");if(e.type="button",e.dataset.v=i,n.textContent=Ps[i].name,t)e.append(n);else{let s=new Image(320,160),r=document.createElement("small");s.alt="",s.src=(window.__ASSETS||{})[i+".webp"]||`/maps/${i}.webp`,r.textContent=i==="day"?"1,8 \u043A\u043C \xB7 \u0433\u043E\u0440\u043E\u0434, \u0433\u043E\u0440\u044B, \u043F\u043E\u0434\u0437\u0435\u043C\u043A\u0430":"2,2 \u043A\u043C \xB7 \u0441\u043A\u0430\u043B\u044B, \u0430\u0440\u043A\u0438, \u043F\u043E\u0434\u0437\u0435\u043C\u043A\u0430",e.append(s,n,r)}return e};O("mapCards").append(...of.map(i=>$0(i)));O("mapSeg").append(...of.map(i=>$0(i,!0)));var Z0=()=>{for(let i of O("mapCards").children)i.classList.toggle("sel",i.dataset.v===Kr)};Z0();O("mapCards").onclick=i=>{let t=i.target.closest("button");t&&(Kr=t.dataset.v,localStorage.setItem("nr_map",Kr),Z0(),vd(Kr))};O("mapSeg").onclick=i=>{let t=i.target.closest("button");t&&$s===Ee&&t.dataset.v!==Ft.id&&Et.send({type:"map",value:t.dataset.v})};if(!Et.canOnline)for(let i of["offlineBtn","friendsBtn"])O(i).classList.add("hidden");O("garageBtn").onclick=()=>eo("garage");Bn.addEventListener("input",()=>localStorage.setItem("nr_name",Vl(Bn.value)));Bn.addEventListener("keydown",i=>i.key==="Enter"&&(Bn.blur(),O("playBtn").click()));Bn.addEventListener("input",()=>Bn.classList.remove("need"));function Ad(){return Vl(Bn.value)?!1:(eo("home"),Bn.classList.add("need"),O("menuErr").textContent="\u041D\u0430\u043F\u0438\u0448\u0438 \u0441\u0432\u043E\u0439 \u043D\u0438\u043A \u2014 \u0435\u0433\u043E \u0443\u0432\u0438\u0434\u044F\u0442 \u0434\u0440\u0443\u0437\u044C\u044F",Bn.focus(),!0)}var hd=!1,Rd="list";function Wl(i){Rd=i;let t=hd=i==="join";for(let e of O("roomSeg").children)e.classList.toggle("on",e.dataset.v===i);O("roomsBox").hidden=i!=="list",O("roomForm").hidden=O("friendsGo").hidden=i==="list",i==="list"&&K0(),O("idRow").hidden=!t,O("passInput").placeholder=t?"\u0415\u0441\u043B\u0438 \u0435\u0441\u0442\u044C":"\u041C\u043E\u0436\u043D\u043E \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F",O("friendsGo").textContent=t?"\u0412\u043E\u0439\u0442\u0438":"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",O("roomErr").textContent=""}O("roomSeg").onclick=i=>i.target.dataset.v&&Wl(i.target.dataset.v);var Jf=!1;async function K0(){if(!(be||Jf||Ed!=="friends"||Rd!=="list")){if(Et.use("online"),!Et.open){Jf=!0,O("roomsList").children.length||(O("roomsHint").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026");try{await Et.connect()}catch{O("roomsHint").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437\u2026";return}finally{Jf=!1}}Et.send({type:"rooms"})}}setInterval(K0,3e3);Et.on("rooms",i=>{O("roomsHint").textContent=i.list.length?"":"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 \u043A\u043E\u043C\u043D\u0430\u0442 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E \u0438 \u0441\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0437\u044C\u044F\u043C ID.",O("roomsList").replaceChildren(...i.list.map(t=>{let e=document.createElement("li"),n=document.createElement("button"),s=document.createElement("b"),r=document.createElement("span"),o=document.createElement("i");return n.type="button",s.textContent=Cl(t.id),r.textContent=t.host+(t.race?" \xB7 \u0435\u0434\u0443\u0442":"")+(t.lock?" \xB7 \u043F\u0430\u0440\u043E\u043B\u044C":""),o.textContent=`${t.n}/${i.max}`,n.append(s,o,r),n.disabled=t.n>=i.max,n.onclick=()=>{t.lock?(Wl("join"),O("codeInput").value=Cl(t.id),O("passInput").focus()):(di="",Xl(t.id,"race",!1))},e.append(n),e}))});O("codeInput").addEventListener("input",()=>{let i=O("codeInput").value.replace(/\D/g,"").slice(0,6);O("codeInput").value=i.length>3?Cl(i):i,O("roomErr").textContent=""});for(let i of["codeInput","passInput"])O(i).addEventListener("keydown",t=>t.key==="Enter"&&(O(i).blur(),O("friendsGo").click()));function la(i,t){if(Vi(!1),O("menuErr").textContent="",Ed!=="friends")return void(O("menuErr").textContent=i);Rd==="list"&&Wl("join"),O("roomErr").textContent=i,t&&O(t).focus()}var ud=O("paints");for(let[i,t]of Object.entries(oi)){let e=document.createElement("button");e.type="button",e.className="swatch"+(i===_e.paint?" sel":""),e.dataset.id=i,e.style.background=Kc(i),e.title=t.name,e.setAttribute("aria-label",t.name),e.onclick=()=>{_e.paint=i,jn=Kc(i),Gl();for(let n of ud.children)n.classList.toggle("sel",n===e);re&&re.setPaint&&re.setPaint(i),J0()},ud.append(e)}function J0(){let i=h0.includes(De);for(let t of ud.children)t.disabled=i;O("paintName").textContent=i?"\u2014 \u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0430\u044F \u0440\u0430\u0441\u043A\u0440\u0430\u0441\u043A\u0430":oi[_e.paint].name}for(let i of Gc)O("plReg").append(new Option(i,i));var j0=O("platePreview");function Q0(){let i=_e.plate;for(let t of O("plateStyle").children)t.classList.toggle("on",t.dataset.v===i.style);O("plateTj").hidden=i.style!=="tj",O("plateCustom").hidden=i.style!=="custom",i.style==="tj"?(O("plNum").value=i.num,O("plSer").value=i.ser,O("plReg").value=i.reg):O("plText").value=i.text,Xc(j0,i)}function Cd(){var t;let i=((t=O("plateStyle").querySelector(".on"))==null?void 0:t.dataset.v)||"tj";O("plNum").value=O("plNum").value.replace(/\D/g,"").slice(0,4),O("plSer").value=O("plSer").value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,2),O("plText").value=O("plText").value.toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9),_e.plate=Bo(i==="tj"?{style:i,num:O("plNum").value,ser:O("plSer").value,reg:O("plReg").value}:{style:i,text:O("plText").value}),Gl(),Xc(j0,_e.plate),re&&re.setPlate&&re.setPlate(_e.plate)}for(let i of["plNum","plSer","plText"])O(i).addEventListener("input",Cd);O("plReg").onchange=Cd;O("plateStyle").onclick=i=>{let t=i.target.closest("button");t&&t.dataset.v!==_e.plate.style&&(_e.plate=t.dataset.v==="tj"?ko():{style:"custom",text:Vl(Bn.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9)||"NITRO"},_e.plate=Bo(_e.plate),Q0(),Cd())};Q0();function tg(){for(let i of O("flagSel").children)i.classList.toggle("on",i.dataset.v===_e.flag)}O("flagSel").onclick=i=>{let t=i.target.closest("button");t&&(_e.flag=Wc(t.dataset.v),Gl(),tg(),no())};tg();var Zo=Object.keys(Oi),De=Oi[localStorage.getItem("nr_model")]?localStorage.getItem("nr_model"):Zc,re=null;function no(){if(!g0())return;re&&(de.remove(re.group),Fs(re.group,re)),re=Bs(jn,De,_e);let i=Ft.gridPose(0);re.group.position.copy(i.pos),re.group.rotation.y=i.yaw,de.add(re.group),O("carName").textContent=Oi[De],O("carSpec").textContent=l0[De]||"",O("garageCar").textContent=Oi[De],Id(),J0(),L1()}var fd=5,I1=.012,Jr=Math.max(0,Math.floor(Number(localStorage.getItem("nr_coins")??500))||0),na={};try{na=JSON.parse(localStorage.getItem("nr_ups"))||{}}catch{}var dd=(i,t)=>{var e;return Math.min(fd,Math.max(0,Math.floor(Number((e=na[i])==null?void 0:e[t])||0)))},P1=i=>150+i*100;function eg(i){Jr+=i,localStorage.setItem("nr_coins",Jr)}var ng=i=>Object.fromEntries(Object.entries(Om[i]||Dc).map(([t,e])=>[t,e+dd(i,t)*I1]));function Id(){O("coins").textContent=`${Jr} \u043C\u043E\u043D\u0435\u0442`,O("stats").replaceChildren(...[["v","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C"],["a","\u0420\u0430\u0437\u0433\u043E\u043D"],["g","\u0420\u0443\u043B\u044C"],["n","\u041D\u0438\u0442\u0440\u043E"]].flatMap(([i,t])=>{let e=document.createElement("dt"),n=document.createElement("dd"),s=document.createElement("i"),r=document.createElement("button"),o=dd(De,i),a=P1(o);return e.textContent=t,s.style.width=`${Math.round((ng(De)[i]-.92)/.2*100)}%`,n.append(s),r.type="button",r.textContent=o>=fd?"\u043C\u0430\u043A\u0441":`+ ${a}`,r.disabled=o>=fd||Jr<a,r.setAttribute("aria-label",`\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C: ${t}, ${a} \u043C\u043E\u043D\u0435\u0442`),r.onclick=()=>{Jr<a||dd(De,i)!==o||(eg(-a),na[De]={...na[De],[i]:o+1},localStorage.setItem("nr_ups",JSON.stringify(na)),Id())},[e,n,r]}))}var ig=i=>sg(Zo[(Zo.indexOf(De)+i+Zo.length)%Zo.length]),sg=i=>{De=i,localStorage.setItem("nr_model",i),no()};for(let i of Zo){let t=document.createElement("button"),e=new Image(208,112);t.type="button",t.dataset.id=i,t.setAttribute("aria-label",Oi[i]),e.alt="",e.loading="lazy",e.src=(window.__ASSETS||{})[i+".webp"]||`/cars/${i}.webp`,t.append(e),t.onclick=()=>sg(i),O("cars").append(t)}function L1(){for(let i of O("cars").children){let t=i.dataset.id===De;i.classList.toggle("sel",t),i.setAttribute("aria-pressed",t),t&&i.offsetWidth&&(O("cars").scrollLeft=i.offsetLeft-O("cars").offsetLeft-(O("cars").clientWidth-i.offsetWidth)/2)}}O("carPrev").onclick=()=>ig(-1);O("carNext").onclick=()=>ig(1);var Vi=i=>{for(let t of["playBtn","friendsGo"])O(t).disabled=i};Vi(!1);O("menuErr").textContent="";var rg=!1,og=0,ag=m0(i=>og=Math.round(i*100)).then(()=>{rg=!0,O("menuErr").textContent.startsWith("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430")&&(O("menuErr").textContent=""),no(),N1()},()=>{O("menuErr").textContent="\u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."});ag.catch(()=>{});eo("home");var Zn={yaw:.7,pitch:.16,dist:6.9,idle:99,drag:null};qs.addEventListener("pointerdown",i=>{be||(Zn.drag={x:i.clientX,y:i.clientY,id:i.pointerId},qs.setPointerCapture(i.pointerId))});qs.addEventListener("pointermove",i=>{let t=Zn.drag;!t||t.id!==i.pointerId||(Zn.yaw-=(i.clientX-t.x)*.008,Zn.pitch=Math.max(.04,Math.min(1.1,Zn.pitch+(i.clientY-t.y)*.005)),t.x=i.clientX,t.y=i.clientY,Zn.idle=0)});var cg=()=>Zn.drag=null;qs.addEventListener("pointerup",cg);qs.addEventListener("pointercancel",cg);qs.addEventListener("wheel",i=>{be||(i.preventDefault(),Zn.dist=Math.max(4.2,Math.min(13,Zn.dist*(1+Math.sign(i.deltaY)*.1))),Zn.idle=0)},{passive:!1});var Nl=!1;async function Xl(i,t,e){if(Ad())return;if(Vi(!0),!rg){let r=setInterval(()=>O("menuErr").textContent=`\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u0430\u0448\u0438\u043D ${og}%`,150);try{await ag}catch{clearInterval(r),Vi(!1);return}finally{clearInterval(r)}}Jn=i||"MAIN",yn=t,Nl=e,Hi=Vl(Bn.value),localStorage.setItem("nr_name",Hi),i!=="SOLO"&&Et.use("online"),localStorage.setItem("nr_color",jn),Gl(),en.start(),Xs&&!w1()&&await Promise.race([wd(!0),new Promise(r=>setTimeout(r,800))]);let n=Date.now(),s=setInterval(()=>{let r=Math.round((Date.now()-n)/1e3);O("menuErr").textContent=r<4?"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026":`\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F: ${r} \u0441 (\u0431\u044B\u0432\u0430\u0435\u0442 \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B)`},250);try{Et.open||await Et.connect()}catch{O("menuErr").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.",Vi(!1);return}finally{clearInterval(s)}Et.send({type:"join",name:Hi,color:jn,model:De,look:_e,room:i||void 0,map:Kr,create:!i,pass:di,role:yn})}O("playBtn").onclick=()=>Ad()?0:Et.canOnline?Xl("MAIN","race",!0):O("offlineBtn").onclick();O("friendsGo").onclick=()=>{let i=O("codeInput").value.replace(/\D/g,"");if(hd&&i.length!==6)return la("ID \u2014 \u044D\u0442\u043E 6 \u0446\u0438\u0444\u0440. \u0421\u043F\u0440\u043E\u0441\u0438 \u0443 \u0434\u0440\u0443\u0433\u0430.","codeInput");di=O("passInput").value.trim(),Xl(hd?i:null,"race",!1)};O("leaveBtn").onclick=Td;O("lostBtn").onclick=O("menuBtn").onclick=Td;O("againBtn").onclick=()=>{Nl=!0,O("againBtn").disabled=!0,ln==="lobby"&&lg()};function lg(){!Nl||ln!=="lobby"||ta||!be||(Nl=!1,Et.send({type:"ready",value:!0}))}O("readyBtn").onclick=i=>{let t=$s===Ee;t&&Kn.length<2&&yn!=="race"?(H0(),Ld()):t?Et.send({type:"start"}):Et.send({type:"ready",value:!ta}),i.currentTarget.blur()};var Gi="",Hs=0,sa=!1,Ul=!1,pd=()=>Dt.active&&!Dt.online;Et.on("welcome",i=>{if(vd(i.map),Ee=i.id,Gi=i.token||"",Pd(),Ul){Ul=!1,i.room&&(Jn=i.room),ia=i.serverTime-Date.now();return}di=i.pass||"",i.room&&(Jn=i.room),od=!1,ia=i.serverTime-Date.now(),Et.send({type:"ping",c:Date.now()}),Bi=i.laps,be=!0,re&&(de.remove(re.group),Fs(re.group,re),re=null),hg();let t=Ft.gridPose(Math.floor(Math.random()*8));I.reset(t.pos,t.yaw),xs=t.i,li=t.yaw,O("menuErr").textContent="",O("menu").classList.add("hidden"),document.body.classList.add("ingame"),Nt.show(!0),Nt.helpHint()});var jf=1/0;setInterval(()=>be&&Et.send({type:"ping",c:Date.now()}),2e3);setInterval(()=>be&&!Et.offline&&Et.open&&Date.now()-Et.heard>6e3&&Et.drop(),1e3);Et.on("pong",i=>{let t=Date.now(),e=t-i.c;if(e<0||e>5e3)return;let n=i.s+e/2-t;e<=jf*1.5&&(ia+=(n-ia)*.3),jf=Math.min(jf*1.05,e)});var Ol=0;Et.on("lobby",i=>{vd(i.map);let t=ln;ln=i.phase,Bi=i.laps,Cn=i.startAt,i.game&&(_n=i.game),Kn=i.players,U1(i.players),ln==="lobby"&&(O("results").classList.add("hidden"),t!=="lobby"&&(Ce=!1,Fe=!1,Dt.online&&Dt.stop(),Ys.clear(),Nt.center(""))),Ol=i.goAt||0,$s=i.host??null,Rl=!!i.bots,y1(),Ld(),lg()});Et.on("countdown",i=>{Cn=i.startAt,ln="countdown",_n=i.game||"race",ci=i.roles||{},Ys.clear();let t=i.slots[Ee];if(t===void 0)return;Ce=!0,xl=ci[Ee]||"race",Fe=!1,tn=0,Gs=!1,jr=1/0,zl=0;let e=Ft.gridPose(t);if(_n==="chase"){let n=Object.keys(ci).filter(r=>ci[r]===xl).map(Number).sort((r,o)=>r-o),s=Math.max(0,n.indexOf(Ee));if(e=Ft.gridPose(s),xl==="cop"){let r=Ft.N,o=((e.i-Math.round(52/Ft.seg))%r+r)%r,a=Ft.tan[o];e={pos:Ft.at(o,s%2?3.4:-3.4,0),yaw:Math.atan2(a.x,a.z),i:o}}Dt.startOnline(xl,i.startAt,i.chaseMs||15e4)}else Dt.active&&Dt.stop();sa=!1,cd(),kl.clear(),I.reset(e.pos,e.yaw),I.nitro=1,xs=e.i,li=e.yaw,Fi="",to.clear(),Fn.clear(),ai=0,Ye=0,Ld()});Et.on("snap",i=>{for(let t of i.players){if(t.id===Ee)continue;let e=Ne.get(t.id);if(!e)continue;t.t=t.t||i.t,e.seen=i.t,e.prog=t.prog,e.m=t.m||0;let n=e.buf[e.buf.length-1];n&&t.t<=n.t||(e.buf.push(t),e.buf.length>40&&e.buf.shift(),e.prog=t.prog,e.m=t.m||0)}});Et.on("caught",i=>{if(Ys.add(i.id),i.id===Ee)Dt.endOnline("caught");else{let t=Ne.get(i.id);Nt.message(`${t?t.name:"\u0411\u0435\u0433\u043B\u0435\u0446"} \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D!`,3e3)}});Et.on("chaseEnd",i=>{let t=Object.keys(ci).map(Number),e=i.result==="caught"?t.filter(r=>ci[r]==="cop"):t.filter(r=>ci[r]==="runner"&&!Ys.has(r)),n=e.map(Qr).join(", "),s=i.result==="caught"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442: ${n}`:`${n} ${e.length>1?"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u044E\u0442 \u2014 \u0443\u0448\u043B\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!":"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u2014 \u0443\u0448\u0451\u043B \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!"}`;Dt.online&&(Dt.role==="cop"?Dt.endOnline(i.result==="caught"?"arrested":"lost"):Dt.endOnline(i.result==="escaped"?"escaped":"caught")),setTimeout(()=>{ln==="results"&&(O("resTitle").textContent="\u0418\u0442\u043E\u0433\u0438 \u043F\u043E\u0433\u043E\u043D\u0438",O("resMe").classList.add("hidden"),O("againBtn").disabled=!1,O("resWinner").textContent=n?s:"",O("resTable").replaceChildren(...t.map(r=>{let o=document.createElement("tr");r===Ee&&(o.className="me");let a=document.createElement("td");a.textContent=e.includes(r)?"1":"";let c=document.createElement("td");c.textContent=Qr(r);let l=document.createElement("td");return l.textContent=ci[r]==="cop"?"\u043F\u043E\u043B\u0438\u0446\u0438\u044F":Ys.has(r)?"\u043F\u043E\u0439\u043C\u0430\u043D":"\u0443\u0448\u0451\u043B",o.append(a,c,l),o})),O("results").classList.remove("hidden"))},4600)});function Qr(i){if(i===Ee)return Hi;let t=Ne.get(i);if(t)return t.name;let e=Kn.find(n=>n.id===i);return e?e.name:"\u0418\u0433\u0440\u043E\u043A"}Et.on("noFinish",i=>{!Ce||_n!=="race"||(Fe=!1,tn=i.prog>=Ft.N?Math.min(Bi,Math.floor(i.prog/Ft.N)):0,Gs=(i.prog%Ft.N+Ft.N)%Ft.N>Ft.N*.4,sa=!0,Nt.center(`\u041A\u0420\u0423\u0413 ${Math.max(1,tn)} \u0418\u0417 ${Bi}`,2e3,"small"))});Et.on("finished",i=>{if(i.id===Ee)Fe||(Pl=i.time),Fe=!0,zl=i.place,Nt.center(i.place===1?"\u041F\u041E\u0411\u0415\u0414\u0410!":`\u0424\u0418\u041D\u0418\u0428! ${i.place} \u041C\u0415\u0421\u0422\u041E`,5e3,"small"),i.place<=3&&z0.burst();else{let t=Ne.get(i.id);t&&(t.finished=!0,t.place=i.place),i.place===1&&Nt.center(`${Qr(i.id).toUpperCase()} \u041F\u041E\u0411\u0415\u0416\u0414\u0410\u0415\u0422!`,3500,"small"),Nt.message(`${Qr(i.id)} \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B ${i.place}-\u043C \u2014 ${ms(i.time)}`)}});Et.on("results",i=>{O("resTable").replaceChildren(...i.list.map(s=>{let r=document.createElement("tr");s.id===Ee&&(r.className="me");let o=document.createElement("td");o.textContent=s.place??"\u2014";let a=document.createElement("td"),c=document.createElement("span");c.className="dot",c.style.background=s.color,a.append(c,document.createTextNode(s.name));let l=document.createElement("td");return l.textContent=s.place?ms(s.time):"\u043D\u0435 \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B",r.append(o,a,l),r}));let e=i.list.find(s=>s.place===1),n=i.list.find(s=>s.id===Ee);if(O("resTitle").textContent="\u0424\u0438\u043D\u0438\u0448",O("resMe").classList.toggle("hidden",!n),O("resPos").textContent=n&&n.place||"\u2014",O("resTime").textContent=n&&n.place?ms(n.time):"\u2014",O("resBest").textContent=ms(jr),n&&N0!==Cn){N0=Cn;let s=n.place?[300,220,170,130,100,80][n.place-1]??60:30;eg(s),O("resCoins").textContent=`+${s} (\u0432\u0441\u0435\u0433\u043E ${Jr})`}O("againBtn").disabled=!1,Nt.hintsDone(),O("resWinner").textContent=e?`${e.name} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442!`:"\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0434\u043E\u0435\u0445\u0430\u043B \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430",O("results").classList.remove("hidden"),Nt.center("")});Et.on("left",i=>ra(i.id));Et.on("full",()=>{la("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 14 \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.")});Et.on("noRoom",()=>la("\u041D\u0435\u0442 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0441 \u0442\u0430\u043A\u0438\u043C ID. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0438\u0444\u0440\u044B \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.","codeInput"));Et.on("needPass",()=>la("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0441 \u043F\u0430\u0440\u043E\u043B\u0435\u043C. \u0412\u043F\u0438\u0448\u0438 \u043F\u0430\u0440\u043E\u043B\u044C.","passInput"));Et.on("badPass",()=>la("\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442.","passInput"));O("inviteBtn").onclick=async i=>{let t=i.currentTarget,e=t.querySelector("span");t.blur();let n=`NITRO RUSH: ID ${Jn}`+(di?`, \u043F\u0430\u0440\u043E\u043B\u044C ${di}`:"");try{await navigator.clipboard.writeText(n),e.textContent="\u0413\u043E\u0442\u043E\u0432\u043E!"}catch{prompt("\u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0434\u0440\u0443\u0433\u0443:",n)}setTimeout(()=>e.textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",2e3)};function hg(){$e&&(de.remove($e.group),Fs($e.group,$e));let i=yn==="cop"?"police":De;I.spec=ng(i),$e=Bs(jn,i,_e),de.add($e.group)}O("roleSeg").onclick=i=>{let t=i.target.dataset.v;!t||t===yn||(yn=t,hg(),Et.send({type:"role",value:t,model:t==="cop"?"police":De}))};O("botsBtn").onclick=()=>Et.send({type:"bots",value:!Rl});var Tl=15e3,D1=i=>new Promise(t=>setTimeout(t,i)),md=null;function Pd(){Hs=0,clearInterval(md),O("rejoin").classList.add("hidden")}Et.on("close",async()=>{if(!be)return Vi(!1);if(!Gi)return D0();if(!Hs){Hs=Date.now();let t=()=>{O("rejoin").classList.toggle("hidden",pd());let e=Math.max(0,Math.ceil((Hs+Tl-Date.now())/1e3));O("rejoinTxt").textContent=`\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C ${Ce?"\u0432 \u0433\u043E\u043D\u043A\u0443":"\u0432 \u0438\u0433\u0440\u0443"}: ${e} \u0441`};t(),clearInterval(md),md=setInterval(t,250)}let i=Hs;for(;Hs===i&&(pd()||Date.now()-i<Tl);){try{return await Et.connect(4e3),Et.send({type:"resume",token:Gi})}catch{}await D1(Date.now()-i<Tl?600:3e3)}Hs===i&&D0()});Et.on("resumed",i=>{be||(Et.emit("welcome",{...i,token:Gi}),i.racing&&(Et.emit("countdown",{...i,slots:{[i.id]:0}}),Fe=!0)),Pd();for(let t of Ne.values())t.buf.length=0;for(let t of i.caught||[])Ys.add(t);Ce&&i.racing&&_n==="race"?i.finished?(Fe=!0,Pl=i.time,zl=i.place):i.state&&L0(i.state):Ce&&i.racing&&i.state&&L0(i.state),Nt.message("\u0421\u0432\u044F\u0437\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C",1500)});setInterval(()=>{G0||!be||(Ce&&!Fe&&Gi?sessionStorage.setItem("nr_back",JSON.stringify({token:Gi,room:Jn,pass:di,name:Hi,model:De,color:jn,mode:yn,t:Date.now()})):sessionStorage.removeItem("nr_back"))},1e3);async function N1(){let i=null;try{i=JSON.parse(sessionStorage.getItem("nr_back"))}catch{}if(!(!i||!i.token||Date.now()-i.t>Tl)){Vi(!0),O("menuErr").textContent="\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C \u0432 \u0433\u043E\u043D\u043A\u0443\u2026",di=i.pass||"",{token:Gi,room:Jn,name:Hi,color:jn,mode:yn}=i,Oi[i.model]&&(De=i.model);try{await Et.connect(8e3),Et.send({type:"resume",token:Gi})}catch{O("menuErr").textContent="",Vi(!1)}for(let t of["pointerdown","keydown"])addEventListener(t,()=>en.start(),{once:!0})}}function L0(i){if(!Fe&&Math.hypot(i.p[0]-I.pos.x,i.p[2]-I.pos.z)<60)return;let t=Ft.N,e=I.nitro;I.reset(new R(...i.p),i.r),I.nitro=e,I.vx=Math.sin(i.r)*i.s,I.vz=Math.cos(i.r)*i.s,I.proj=Ft.project(i.p[0],i.p[2]),xs=I.proj.i,li=i.r,Fe=!1,_n==="race"&&(tn=i.prog>=t?Math.min(Bi,Math.floor(i.prog/t)):0,Gs=xs>t*.4,sa=!0,gs=[])}Et.on("resumeFail",()=>{if(Gi="",!be)return sessionStorage.removeItem("nr_back"),O("menuErr").textContent="",Vi(!1),Et.quiet();Ul=pd();for(let i of[...Ne.keys()])ra(i);Ce=Fe=!1,Dt.active&&!Ul&&Dt.stop(),Nt.setStartLights(-1),Nt.center(""),ln="lobby",Et.send({type:"join",name:Hi,color:jn,model:De,look:_e,room:Jn,create:/^\d{6}$/.test(Jn),pass:di,role:yn})});Et.on("away",i=>{i.id!==Ee&&Nt.message(i.on?`${Qr(i.id)}: \u043F\u0440\u043E\u043F\u0430\u043B\u0430 \u0441\u0432\u044F\u0437\u044C, \u0435\u0434\u0435\u0442 \u0431\u043E\u0442`:`${Qr(i.id)} \u0441\u043D\u043E\u0432\u0430 \u0432 \u0438\u0433\u0440\u0435`,2500)});function D0(){Pd(),be=!1,document.body.classList.remove("ingame"),en.silence(),Nt.show(!1),O("lobbyPanel").classList.add("hidden"),O("results").classList.add("hidden");for(let i of[...Ne.keys()])ra(i);$e&&(de.remove($e.group),$e=null),Ce=!1,Dt.stop(),mn&&(mn.group.visible=!1),Nt.setStartLights(-1),Nt.center(""),to.clear(),Fn.clear(),no(),O("menu").classList.remove("hidden"),O("lost").classList.remove("hidden")}function U1(i){let t=new Set;for(let e of i){if(e.id===Ee)continue;t.add(e.id);let n=Ne.get(e.id);if(n&&n.model!==e.model&&(ra(e.id),n=null),!n){let s=Bs(e.color,e.model,e.look||{});s.tag=Jc(e.name,e.color),s.group.add(s.tag),s.group.visible=!1,de.add(s.group),n={car:s,buf:[],hint:-1,name:e.name,color:e.color,model:e.model,bot:!!e.bot,prog:-1e9,x:0,z:0,yaw:0,shown:!1},Ne.set(e.id,n)}n.racing=e.racing,n.finished=e.finished,n.place=e.place}for(let e of[...Ne.keys()])t.has(e)||ra(e)}function ra(i){let t=Ne.get(i);t&&(de.remove(t.car.group),Fs(t.car.group,t.car),Ne.delete(i))}function Ld(){let i=/^\d{6}$/.test(Jn)&&!Et.offline,t=i&&ln==="lobby",e=$s===Ee,n=c=>(window.__ASSETS||{})[c+".webp"]||`/cars/${c}.webp`;O("lobbyList").replaceChildren(...Kn.map(c=>{let l=document.createElement("li");c.id===Ee&&(l.className="me");let h;t?(h=new Image(208,112),h.alt="",h.src=n(Oi[c.model]?c.model:Zc)):(h=document.createElement("span"),h.className="dot"),t?h.style.borderBottom=`4px solid ${c.color}`:h.style.background=c.color;let u=document.createElement("span");u.className="lname",u.textContent=c.name+(c.id===Ee?" (\u0442\u044B)":"");let f=document.createElement("span");f.className="st";let d={cop:"\u043F\u043E\u043B\u0438\u0446\u0438\u044F",runner:"\u0443\u0431\u0435\u0433\u0430\u0435\u0442"};if(ln==="lobby"){let m=c.id===$s;f.textContent=(m?"\u0445\u043E\u0437\u044F\u0438\u043D":c.ready?"\u0433\u043E\u0442\u043E\u0432":"\u0436\u0434\u0451\u0442")+(_n==="chase"||t&&d[c.role]?` \xB7 ${d[c.role]||"\u043B\u044E\u0431\u0430\u044F \u0440\u043E\u043B\u044C"}`:""),(c.ready||m)&&f.classList.add("ok")}else c.racing?f.textContent=_n==="chase"?d[ci[c.id]]||"\u0432 \u043F\u043E\u0433\u043E\u043D\u0435":"\u0432 \u0433\u043E\u043D\u043A\u0435":f.textContent="\u0437\u0440\u0438\u0442\u0435\u043B\u044C";return l.append(h,u,f),l}));let s=Kn.find(c=>c.id===Ee);ta=!!(s&&s.ready);let r=O("readyBtn");r.textContent=i&&e?"\u0421\u0442\u0430\u0440\u0442":ta?"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C":"\u0413\u043E\u0442\u043E\u0432",r.classList.toggle("on",ta),r.disabled=ln!=="lobby",O("lobbyTitle").textContent=Jn==="SOLO"?"\u041E\u0444\u043B\u0430\u0439\u043D":i?"\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0434\u0440\u0443\u0437\u0435\u0439":"\u041E\u0431\u0449\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430",O("lobbyCount").textContent=i?`${Kn.filter(c=>!c.bot).length} \u0438\u0437 14`:"",O("roomId").textContent=i?Cl(Jn):"",O("roomPass").textContent=di||"\u043D\u0435\u0442";for(let c of O("mapSeg").children)c.classList.toggle("on",c.dataset.v===Ft.id),c.disabled=!e;for(let c of O("roleSeg").children)c.classList.toggle("on",c.dataset.v===yn);O("botsBtn").textContent=`\u0411\u043E\u0442\u044B: ${Rl?"\u0434\u0430":"\u043D\u0435\u0442"}`,O("botsBtn").setAttribute("aria-pressed",Rl),O("botsBtn").classList.toggle("hidden",!e||Kn.length<2||_n==="chase"),ug();let o=Dt.active&&!Dt.online,a=be&&!Ce&&ln!=="results"&&!o;O("lobbyPanel").classList.toggle("hidden",!a),O("lobbyPanel").classList.toggle("room",t),document.body.classList.toggle("lobbyOpen",a),document.body.classList.toggle("roomOpen",a&&t)}function ug(){let i=Math.ceil((Ol-oa())/1e3);O("lobbyHint").textContent=ln!=="lobby"?"\u0418\u0434\u0451\u0442 \u0437\u0430\u0435\u0437\u0434. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0433\u043E, \u043F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":Ol&&i>0?`\u0421\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 ${i} \u0441`:$s===null?"\u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u041F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":$s!==Ee?"\u041D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u0417\u0430\u0435\u0437\u0434 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D \u0438\u043B\u0438 \u0441\u0430\u043C, \u043A\u043E\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432\u044B \u0432\u0441\u0435.":Kn.length>1?`\u0413\u043E\u0442\u043E\u0432\u044B: ${Kn.filter(t=>t.ready&&t.id!==Ee).length} \u0438\u0437 ${Kn.length-1}. \u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443.`:yn==="race"?"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0435\u0434\u0435\u0448\u044C \u0441 \u0431\u043E\u0442\u0430\u043C\u0438.":"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0433\u043E\u043D\u044F \u0431\u0443\u0434\u0435\u0442 \u0441 \u0431\u043E\u0442\u043E\u043C."}setInterval(()=>Ol&&ln==="lobby"&&ug(),250);var O1={handbrake:!0},Qf=1/120,yl=0,vl=0,N0=0,Qe=new R;function F1(i,t){let e=Ce&&t<Cn||Dt.lockPlayer||se.boomT>0||document.body.classList.contains("roomOpen"),n=e?O1:{...v1(),draft:B1()};yl+=i;let s=0,r=0,o=null,a=0;for(;yl>=Qf&&s<30;)I.update(Qf,n,Ft),r=Math.max(r,I.wallHit),a=Math.max(a,I.land),I.ride.air>0&&(vl=I.ride.air),o=I.scrape||o,yl-=Qf,s++;if(s===30&&(yl=0),I.wallHit=r,I.scrape=o,I.proj||(I.proj=Ft.project(I.pos.x,I.pos.z)),se.boomT<=0&&z1(i,t,!!n.up),I.wallHit>ki.from&&I.scrape){let M=I.scrape.x-I.pos.x,L=I.scrape.z-I.pos.z,D=Math.hypot(M,L)||1;q0(I.wallHit,M/D,L/D)}if(C1(i),a>3&&vl>.25){let M=Math.round(vl*Math.hypot(I.vx,I.vz));Ye=Math.max(Ye,Math.min(.5,a/32)),en.burst(a/40);for(let L=0;L<6;L++)Fn.emit(I.pos.x,I.pos.y,I.pos.z,I.vx*.5,I.vz*.5);M>12&&(I.nitro=Math.min(1,I.nitro+.12),Nt.message(`\u041F\u0440\u044B\u0436\u043E\u043A ${M} \u043C \u2014 \u043D\u0438\u0442\u0440\u043E!`,1500)),vl=0}let c=$e.group;c.position.copy(I.pos),c.rotation.set(I.pitch,I.yaw,0,"YXZ"),Yr($e,i,I.fwd,I.steer*.45,I.boosting,I.braking||e);let l=Math.sin(I.yaw),h=Math.cos(I.yaw),u=Math.cos(I.yaw),f=-Math.sin(I.yaw),d=n.up&&!e&&I.fwd>.5&&I.fwd<9,m=I.drifting||d||n.handbrake&&Math.abs(I.fwd)>8,x=Math.hypot(I.vx,I.vz),g=!I.onRoad&&Math.abs(I.fwd)>8,p=(M,L=0)=>[I.pos.x-l*1.4+u*M*.95-I.vx/(x||1)*L,I.pos.z-h*1.4+f*M*.95-I.vz/(x||1)*L];if(m||g)for(ml+=i*(m?30:14);ml>=1;){ml-=1;for(let M of[-1,1]){let[L,D]=p(M);Fn.emit(L,I.pos.y,D,I.vx,I.vz,I.onRoad||El.paved(I.proj.i)?16777215:14731402)}}else ml=0;if(m&&I.onRoad){Xo+=x*i;let M=Math.atan2(I.vx,I.vz);for(;Xo>=.5;){Xo-=.5;for(let L of[-1,1]){let[D,N]=p(L,Xo);to.add(D,I.pos.y,N,M)}}}else Xo=0;if(Qo-=i,I.wallHit>6&&(Ye=Math.max(Ye,Math.min(.8,(I.wallHit-5)/22)),Qo<=0&&(en.burst(I.wallHit/30),I.scrape&&Ws.emit(I.scrape.x,I.scrape.y,I.scrape.z,I.vx,I.vz,16),Qo=.3)),I.boosting&&!C0){en.burst(1,"nitro"),Ye=Math.max(Ye,.18);for(let M of[-.4,.4]){let L=I.pos.x-l*2.3+u*M,D=I.pos.z-h*2.3+f*M;Ws.emit(L,I.pos.y+.35,D,-I.vx*.3,-I.vz*.3,10),Fn.emit(L,I.pos.y,D,-I.vx*.2,-I.vz*.2)}}if(I.miniT>0&&!R0&&Nt.message("\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435!",900),R0=I.miniT>0,document.body.classList.toggle("boosting",I.boosting),C0=I.boosting,x1(i,t),I.scrape&&Math.abs(I.fwd)>5){gl+=i*50;let M=Math.floor(gl);gl-=M,M&&Ws.emit(I.scrape.x,I.scrape.y,I.scrape.z,I.vx,I.vz,M)}else gl=0;$e.body.position.y=I.onCurb&&Math.abs(I.fwd)>5?(Math.random()-.5)*.06:0,I.drifting&&I.onRoad?(ai+=Math.abs(I.lat)*Math.abs(I.fwd)*i*.5,Yf=0):ai>0&&(Yf+=i,I.wallHit>3?(ai=0,Nt.message("\u0414\u0440\u0438\u0444\u0442 \u0441\u043E\u0440\u0432\u0430\u043D \u0443\u0434\u0430\u0440\u043E\u043C",1200)):Yf>.7&&(ai>50&&(I.nitro=Math.min(1,I.nitro+Math.min(.35,ai/3e3))),ai=0)),Nt.setDrift(ai>30?ai:0,I.charge>=.55||I.miniT>0);let y=Ft.N,_=I.proj.i;if(Ce&&_n==="race"&&!Fe&&t>=Cn){let M=_-xs;if(M<-y/2){if(tn===0||Gs){if(tn++,Gs=!1,tn>=2){let L=t-Il;sa?gs=[]:(L<jr&&(jr=L),_1(L)),sa=!1}else gs=[];Il=t,tn>Bi?(Fe=!0,Pl=t-Cn,Et.send({type:"finish"}),Nt.center("\u0424\u0418\u041D\u0418\u0428!",2500,"small")):tn===Bi?Nt.center("\u041F\u041E\u0421\u041B\u0415\u0414\u041D\u0418\u0419 \u041A\u0420\u0423\u0413",2e3,"small"):tn>1&&Nt.center(`\u041A\u0420\u0423\u0413 ${tn}`,1500,"small")}}else M>y/2&&tn>0&&(tn--,Gs=!0);Math.abs(_-y/2)<y*.1&&(Gs=!0)}xs=_,rd=tn*y+(tn===0&&_>y/2?_-y:_),qo=(l*I.proj.t.x+h*I.proj.t.z)*I.fwd<-5?qo+i:0,_l=Ce&&_n==="race"&&!Fe&&t>Cn+1500&&n.up&&Math.abs(I.fwd)<2?_l+i:0,Ce&&_n==="race"&&!Fe&&(_l>2||qo>2.5)&&(_l=qo=0,Hl(),Nt.message("\u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",1500));let P=Math.abs(I.fwd),E=I.gear,T=.25+.75*Ke.clamp((P-Ds[E-1])/(Ds[E]-Ds[E-1]),0,1);en.update({rpm:T,gear:E,speed:P,throttle:n.up&&!e&&I.shiftT<=0?1:0,boost:I.boosting,brake:I.braking,skid:m&&I.onRoad?Math.min(1,P/20):0,curb:I.onCurb&&P>5,offroad:g}),Nt.setSpeed(P*3.6,I.nitro,I.boosting,I.nitroLock);let C=Ce&&_n==="race",S=Fe?Pl:Math.max(0,t-Cn);if(Kf+=i,Kf>.25){Kf=0;let M=k1(),L=M.findIndex(D=>D.me)+1;Nt.setRace(C,L||1,M.length||1,Math.min(Math.max(tn,1),Bi),Bi,S)}else C&&performance.now()-P0>60&&(P0=performance.now(),O("timer").textContent=ms(S));if(Ce&&t<Cn+1e3){let M=Cn-t,L=M>0?Math.min(5,Math.floor((4e3-M)/700)+1):5;Nt.setStartLights(L,M<=0);let D=M>0?`L${L}`:"GO!";D!==Fi&&(Fi=D,en.beep(M>0?440:880,M>0?.18:.6),M<=0&&Nt.center("GO!",900));let N=M>0&&M<=3e3?String(Math.ceil(M/1e3)):"";N&&N!==I0&&(I0=N,Nt.center(N,950,"count"))}else Fi==="GO!"?(Nt.setStartLights(-1),Fi=""):qo>1.2&&!Fe?(Fi!=="WRONG"&&Nt.center("\u041D\u0415\u0412\u0415\u0420\u041D\u041E\u0415 \u041D\u0410\u041F\u0420\u0410\u0412\u041B\u0415\u041D\u0418\u0415",0,"warn"),Fi="WRONG"):Fi==="WRONG"&&(Nt.center(""),Fi="");if(Zf+=i,Zf>=.05){Zf=0;let M=L=>Math.round(L*100)/100;Et.send({type:"state",t:Math.round(oa()),p:[M(I.pos.x),M(I.pos.y),M(I.pos.z)],r:Math.round(I.yaw*1e3)/1e3,s:M(I.fwd),prog:rd,n:I.boosting?1:0,b:I.braking?1:0,d:se.mask||void 0,m:Dt.online&&Dt.role==="runner"&&Dt.meter>0?Math.round(Dt.meter*100)/100:void 0})}}function B1(){let i=Math.sin(I.yaw),t=Math.cos(I.yaw),e=0;if(Math.abs(I.fwd)<20)return 0;for(let n of Ne.values()){if(!n.shown)continue;let s=n.x-I.pos.x,r=n.z-I.pos.z,o=Math.hypot(s,r);if(o<3||o>24)continue;let a=(s*i+r*t)/o,c=Math.cos(n.yaw-I.yaw);a>.96&&c>.9&&(e=Math.max(e,1-o/24))}return e}var gd=new Map;function k1(){let i=[];Ce&&i.push({id:Ee,name:Hi,color:jn,prog:rd,place:zl,me:!0});for(let[t,e]of Ne)e.racing&&i.push({id:t,name:e.name,color:e.color,prog:e.prog,place:e.place||0});return i.sort((t,e)=>t.place&&e.place?t.place-e.place:t.place?-1:e.place?1:e.prog-t.prog),gd=_n==="race"&&(Ce||ln==="race")?new Map(i.map((t,e)=>[t.id,e+1])):new Map,i}function z1(i,t,e){for(let n of Ne.values()){if(!n.shown)continue;let s=t<(n.ghostTill||0)||Math.abs(I.pos.y-n.car.group.position.y)>1.3?null:Lc({x:I.pos.x,z:I.pos.z,yaw:I.yaw},n);if(!s){n.touchT=Math.max(0,(n.touchT||0)-i*2);continue}let{nx:r,nz:o,depth:a}=s,c=Math.min(a,.9)*(1-Math.exp(-i*22));I.pos.x+=r*c,I.pos.z+=o*c;let l=Math.sin(I.yaw),h=Math.cos(I.yaw),u=l*r+h*o,f=Math.abs(u)<.7,d=(I.vx-n.vx)*r+(I.vz-n.vz)*o,m=Math.min(.3,c*.5+Math.max(0,-d)*.012);if(n.bx=Ke.clamp((n.bx||0)-r*m,-.45,.45),n.bz=Ke.clamp((n.bz||0)-o*m,-.45,.45),d<1){let g=d<0?-d*(f?.9:.6):0,p=f?(1-Math.max(0,d))*Math.min(1,i*12):0;I.vx+=r*(g+p),I.vz+=o*(g+p)}let x=Math.sign(h*r-l*o)||1;f&&u<0?I.yaw+=x*Math.min(1,-u*4)*1.3*i:u<=-.7&&e&&(I.vx+=h*x*9*i,I.vz-=l*x*9*i),n.touchT=(n.touchT||0)+i,n.touchT>.8&&e&&Math.hypot(I.vx,I.vz)<10&&(n.ghostTill=t+1500,n.touchT=0),-d>4&&Ws.emit(I.pos.x-r*1.05,I.pos.y+.5,I.pos.z-o*1.05,I.vx*.5,I.vz*.5,Math.min(14,Math.round(-d))),-d>ki.from&&(q0(-d*.8,-r,-o),n.bot&&-d>10&&t>(n.hurtAt||0)&&(n.hurtAt=t+400,n.botLost=(n.botLost||0)|ld(n.yaw,r,o,-d),n.fixAt=t+12e3)),-d>9&&(Ye=Math.max(Ye,Math.min(.45,-d/40)),Qo<=0&&(en.burst(-d/35),Qo=.35))}}var fg=.5;function H1(i,t){let e=i.buf,n=e[e.length-1],s=n;for(let m=e.length-2;m>=0&&n.t-s.t<90;m--)s=e[m];let r=(n.t-s.t)/1e3,o=Math.min(fg,Math.max(0,(t-n.t)/1e3)),a={x:n.p[0],y:n.p[1],z:n.p[2],r:n.r,s:n.s,n:n.n,b:n.b,vx:0,vz:0};if(r<.02||r>1)return a;let c=(n.p[0]-s.p[0])/r,l=(n.p[2]-s.p[2])/r;if(Math.hypot(c,l)>130)return a;let h=Ke.clamp(Math.atan2(Math.sin(n.r-s.r),Math.cos(n.r-s.r))/r,-2,2),u=h*(r+o)*.5,f=Math.cos(u),d=Math.sin(u);return[c,l]=[c*f+l*d,l*f-c*d],a.x+=c*o,a.z+=l*o,a.r+=h*o,t-n.t<900&&(a.vx=c,a.vz=l),a}function V1(i,t){for(let e of Ne.values()){let n=e.buf[e.buf.length-1],s=n&&t-(e.seen||n.t)<3e3?H1(e,t):null,r=e.shown;if(e.shown=!!s,e.car.group.visible=e.shown,!s)continue;e.vx=s.vx,e.vz=s.vz;let o=Math.hypot(s.x-(e.x??s.x),s.z-(e.z??s.z));if(!r||e.x===void 0||o>30)e.x=s.x,e.z=s.z,e.yaw=s.r;else{let m=1-Math.exp(-i*9),x=t-n.t<fg*1e3?i:0;e.x+=e.vx*x,e.z+=e.vz*x,e.x+=(s.x-e.x)*m,e.z+=(s.z-e.z)*m;let g=s.r-e.yaw;g=Math.atan2(Math.sin(g),Math.cos(g)),e.yaw+=g*(1-Math.exp(-i*14))}s.x=e.x,s.z=e.z,s.r=e.yaw;let a=Ft.project(s.x,s.z,e.hint);e.hint=a.i;let c=-Math.atan(a.slope*(Math.sin(s.r)*a.t.x+Math.cos(s.r)*a.t.z)),l=e.ride&&(e.ride.air>0||e.ride.ramp>0)?-Math.atan2(e.ride.vy,Math.max(10,Math.abs(s.s))):c,h=e.pitch=(e.pitch??c)+(l-(e.pitch??c))*Math.min(1,i*9);e.bx=(e.bx||0)*Math.exp(-i*4),e.bz=(e.bz||0)*Math.exp(-i*4),s.y=a.y-.3*Ve(Je+Rn,Je+Rn+1.5,Math.abs(a.off));let u=Ft.rampAt(a.i,a.along,a.off);e.ride??(e.ride={}),Hf(e.ride,s.y+u,u,Math.min(i,.05)),e.ground=s.y,s.y=e.ride.y,e.car.group.position.set(s.x+e.bx,s.y,s.z+e.bz),e.car.group.rotation.set(h,s.r,0,"YXZ");let f=Math.hypot(s.x-ie.position.x,s.z-ie.position.z);v0(e.car,f*(Jo?1:2.2)),e.car.tag&&(e.car.tag.visible=f>11&&f<140),Yr(e.car,i,s.s,0,!!s.n,!!s.b),e.botLost&&t>e.fixAt&&(e.botLost=0);let d=n.d||e.botLost||0;if(d!==e.car.lost&&X0(e.car,d,s.x,s.y,s.z,e.vx,e.vz),e.prevYaw!==void 0&&i>0){let m=s.r-e.prevYaw;if(m=Math.atan2(Math.sin(m),Math.cos(m)),Math.abs(m/i)>.9&&Math.abs(s.s)>12)for(e.smokeAcc=(e.smokeAcc||0)+i*24;e.smokeAcc>=1;)e.smokeAcc-=1,Fn.emit(s.x-Math.sin(s.r)*1.4,s.y,s.z-Math.cos(s.r)*1.4,0,0)}e.prevYaw=s.r}}var U0=0,td=0,ed=0,O0=0;function G1(i){if(Dt.cine){let l=Dt.cine;Qe.set(l.pos.x+Math.sin(l.a)*l.r,l.pos.y+3.2,l.pos.z+Math.cos(l.a)*l.r);let h=Ft.project(Qe.x,Qe.z,I.hint),u=Bt+4;if(Math.abs(h.off)>u){let f=Math.sign(h.off)*(Math.abs(h.off)-u);Qe.x-=h.s.x*f,Qe.z-=h.s.z*f}ie.position.lerp(Qe,1-Math.exp(-i*4)),ie.lookAt(l.pos.x,l.pos.y+.8,l.pos.z),ie.fov+=(55-ie.fov)*Math.min(1,i*3),ie.updateProjectionMatrix(),_d(l.pos);return}let t=I.pos,e=Math.abs(I.fwd)>8?Ke.clamp(Math.atan2(I.lat,Math.abs(I.fwd)),-.7,.7):0,n=I.yaw+e*.45-li;n=Math.atan2(Math.sin(n),Math.cos(n)),li+=n*(1-Math.exp(-i*5));let s=Math.min(1.3,Math.abs(I.fwd)/$c),r=Math.sin(I.yaw),o=Math.cos(I.yaw);if(Ll===0){let l=i>0?Ke.clamp((I.fwd-O0)/i,-40,32):0;O0=I.fwd,td+=(l*(l>0?.034:.022)-td)*(1-Math.exp(-i*3.5));let h=5.5+s*.9+td,u=1.9+s*.12;Qe.set(t.x-Math.sin(li)*h,t.y+u,t.z-Math.cos(li)*h);let f=Ft.project(Qe.x,Qe.z,I.hint),d=Bt-.8;if(Math.abs(f.off)>d){let g=Math.sign(f.off)*(Math.abs(f.off)-d);Qe.x-=f.s.x*g,Qe.z-=f.s.z*g}Qe.y=Math.max(Qe.y,f.y+1.2),ie.position.lerp(Qe,1-Math.exp(-i*17));let m=Math.sin(I.yaw+e*.5),x=Math.cos(I.yaw+e*.5);ie.lookAt(t.x+m*5,t.y+1.1,t.z+x*5),ed+=(Ke.clamp(-I.yawV*I.fwd*8e-4,-.035,.035)-ed)*(1-Math.exp(-i*4)),ie.rotateZ(ed)}else ie.position.set(t.x+r*.4,t.y+1.45,t.z+o*.4),ie.lookAt(t.x+r*20,t.y+1,t.z+o*20);if(Ye>.01){let l=performance.now()/1e3;ie.position.x+=Math.sin(l*47.3)*Math.sin(l*13.1)*Ye*.35,ie.position.y+=Math.sin(l*39.7+1.3)*Ye*.3,Ye*=Math.exp(-i*7)}else Ye=0;let a=U0+=((I.boosting?1:0)-U0)*Math.min(1,i*5),c=Ll?Math.min(80,72+s*6+a*4):62+s*s*13+a*9;ie.fov+=(c-ie.fov)*Math.min(1,i*4),ie.updateProjectionMatrix(),_d(t)}var Fl=Bl.clone().negate(),xd=new R(0,1,0).cross(Fl).normalize(),F0=Fl.clone().cross(xd),nd=new R;function _d(i){let t=$o*2/sd,e=Math.round(i.dot(xd)/t)*t,n=Math.round(i.dot(F0)/t)*t,s=i.dot(Fl);nd.copy(xd).multiplyScalar(e).addScaledVector(F0,n).addScaledVector(Fl,s),kn.target.position.copy(nd),kn.position.copy(nd).addScaledVector(Bl,120)}function W1(i){let t=Zn;t.idle+=i,t.idle>4&&!t.drag&&(t.yaw+=i*.22);let e=innerWidth<innerHeight,n=re?re.group.position:El.startPos,s=re?re.group.rotation.y:0,r=innerWidth/innerHeight,o=t.dist*(e?1.35:Math.max(1,1.75/r)),a=s+t.yaw,c=Math.cos(t.pitch)*o;ie.position.set(n.x+Math.sin(a)*c,n.y+.55+Math.sin(t.pitch)*o,n.z+Math.cos(a)*c);let l=document.querySelector("#menu .screen:not([hidden])"),u=(l&&!e?l.getBoundingClientRect().right/innerWidth:0)*Math.tan(ie.fov*Math.PI/360)*r*o;Qe.set(Math.cos(a),0,-Math.sin(a)).multiplyScalar(-u),ie.lookAt(n.x+Qe.x,n.y+.6-(e?o*.16:0),n.z+Qe.z),ie.fov!==45&&(ie.fov=45,ie.updateProjectionMatrix()),re&&Yr(re,i,0,0,!1,!1),_d(n)}var Ml=0,bl=0,id=0,B0=0,Yo=0;function X1(i){if(!be||document.hidden||(bl+=i,id++,bl<2))return;let t=bl/id*1e3;if(bl=0,id=0,Ml){t>Ml*.9&&(Ko=!1,Yo=t,jo()),Ml=0;return}let e=$n;if($n===1&&(B0=t),!(Yo&&t<Yo*1.4)){if(Yo=0,$n<.85&&t>24&&t>B0*.92){if(zi==="auto"&&!Ko){Ko=!0,Ml=t,$n=1,jo();return}Yo=t,e=1}else t>24&&$n>.55?e=Math.max(.55,$n-.1):t<18&&$n<1&&(e=Math.min(1,$n+.05));e!==$n&&($n=e,jo())}}var zs=[],dg=new wc;function pg(){requestAnimationFrame(pg);let i=Math.min(dg.getDelta(),1/15);X1(i),S1(i);let t=oa(),e=Dt.active?Dt.timeScale:1;if(be&&$e?(F1(i*e,t),Dt.update(i,I),G1(i)):W1(i),V1(i,t),Fn.update(i*e),Ws.update(i*e),kl.update(i*e),Al.update(i*e),z0.update(i),be){zs.length=0,$e&&zs.push({x:I.pos.x,y:I.ground??I.pos.y,z:I.pos.z,yaw:I.yaw});for(let r of Ne.values())r.shown&&zs.push({x:r.x,y:r.ground??r.car.group.position.y,z:r.z,yaw:r.yaw});let s=Dt.car&&Dt.car.group.visible?Dt.car.group.position:null;s&&zs.push({x:s.x,y:s.y,z:s.z,yaw:Dt.car.group.rotation.y})}else re&&(zs.length=0,zs.push({x:re.group.position.x,y:re.group.position.y,z:re.group.position.z,yaw:re.group.rotation.y}));if(m1.update(zs),d1.update(i,be?Math.abs(I.fwd):0,I.boosting),be){let s=[],r=(a,c)=>gd.has(a)?`${gd.get(a)} ${c}`:c;for(let[a,c]of Ne)c.shown&&s.push({x:c.x,z:c.z,color:c.color,name:r(a,c.name)});let o=Dt.mapDot();o&&s.push(o),$e&&s.push({x:I.pos.x,z:I.pos.z,color:jn,me:!0,yaw:I.yaw,name:r(Ee,Hi)}),Nt.drawMap(s)}fi.render(de,ie);let n=Math.min(1,Math.max(0,(Math.abs(I.fwd)-34)/28));Md&&Jo&&be&&p1.render(fi,i,Dt.cine?0:n*.6+(I.boosting?.4:0))}pg();window.__nrReady=!0;})();
