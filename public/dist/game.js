(()=>{var cg=0,Nd=1,lg=2;var Nc=1,hg=2,Li=3,di=0,je=1,pe=2,os=0,Tr=1,Fn=2,Ud=3,Od=4,ug=5,Ls=100,fg=101,dg=102,pg=103,mg=104,gg=200,xg=201,_g=202,yg=203,Dh=204,Nh=205,vg=206,Mg=207,bg=208,Sg=209,wg=210,Eg=211,Tg=212,Ag=213,Rg=214,Uh=0,Oh=1,Fh=2,Ir=3,Bh=4,kh=5,zh=6,Hh=7,Yu=0,Cg=1,Ig=2,fi=0,Pg=1,Lg=2,Dg=3,Ng=4,Ug=5,Og=6,Fg=7,Fd="attached",Bg="detached",em=300,Pr=301,Lr=302,Vh=303,Gh=304,Uc=306,Fi=1e3,Ni=1001,Lo=1002,Qe=1003,Zu=1004;var wr=1005;var hn=1006,Ro=1007;var ui=1008;var Bi=1009,nm=1010,im=1011,Do=1012,$u=1013,Ns=1014,Qn=1015,Ho=1016,Ku=1017,Ju=1018,Dr=1020,sm=35902,rm=1021,om=1022,On=1023,am=1024,cm=1025,Ar=1026,Nr=1027,ju=1028,Qu=1029,lm=1030,tf=1031;var ef=1033,Qa=33776,tc=33777,ec=33778,nc=33779,Wh=35840,Xh=35841,qh=35842,Yh=35843,Zh=36196,$h=37492,Kh=37496,Jh=37808,jh=37809,Qh=37810,tu=37811,eu=37812,nu=37813,iu=37814,su=37815,ru=37816,ou=37817,au=37818,cu=37819,lu=37820,hu=37821,ic=36492,uu=36494,fu=36495,hm=36283,du=36284,pu=36285,mu=36286;var Ur=2300,Or=2301,Jl=2302,Bd=2400,kd=2401,zd=2402,kg=2500;var um=0,Oc=1,Vo=2,zg=3200,Hg=3201;var nf=0,Vg=1,is="",me="srgb",fn="srgb-linear",Fc="linear",de="srgb";var rr=7680;var fm=7682;var dm=514;var Hd=519,Gg=512,Wg=513,Xg=514,pm=515,qg=516,Yg=517,Zg=518,$g=519,gu=35044,Go=35048;var Vd="300 es",Ui=2e3,sc=2001,as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=1234567,Co=Math.PI/180,Fr=180/Math.PI;function ti(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Je(s,t,e){return Math.max(t,Math.min(e,s))}function sf(s,t){return(s%t+t)%t}function Kg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Jg(s,t,e){return s!==t?(e-s)/(t-s):0}function Io(s,t,e){return(1-e)*s+e*t}function jg(s,t,e,n){return Io(s,t,1-Math.exp(-e*n))}function Qg(s,t=1){return t-Math.abs(sf(s,t*2)-t)}function tx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ex(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function nx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ix(s,t){return s+Math.random()*(t-s)}function sx(s){return s*(.5-Math.random())}function rx(s){s!==void 0&&(Gd=s);let t=Gd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ox(s){return s*Co}function ax(s){return s*Fr}function cx(s){return(s&s-1)===0&&s!==0}function lx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ux(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var _n={DEG2RAD:Co,RAD2DEG:Fr,generateUUID:ti,clamp:Je,euclideanModulo:sf,mapLinear:Kg,inverseLerp:Jg,lerp:Io,damp:jg,pingpong:Qg,smoothstep:tx,smootherstep:ex,randInt:nx,randFloat:ix,randFloatSpread:sx,seededRandom:rx,degToRad:ox,radToDeg:ax,isPowerOfTwo:cx,ceilPowerOfTwo:lx,floorPowerOfTwo:hx,setQuaternionFromProperEuler:ux,normalize:ue,denormalize:jn},At=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],p=i[3],m=i[6],y=i[1],v=i[4],_=i[7],E=i[2],S=i[5],A=i[8];return r[0]=o*x+a*y+c*E,r[3]=o*p+a*v+c*S,r[6]=o*m+a*_+c*A,r[1]=l*x+h*y+u*E,r[4]=l*p+h*v+u*S,r[7]=l*m+h*_+u*A,r[2]=f*x+d*y+g*E,r[5]=f*p+d*v+g*S,r[8]=f*m+d*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jl.makeScale(t,e)),this}rotate(t){return this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Xt;function mm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function No(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fx(){let s=No("canvas");return s.style.display="block",s}var Wd={};function To(s){s in Wd||(Wd[s]=!0,console.warn(s))}function dx(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function px(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mx(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Fc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xd=[.64,.33,.3,.6,.15,.06],qd=[.2126,.7152,.0722],Yd=[.3127,.329],Zd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[fn]:{primaries:Xd,whitePoint:Yd,transfer:Fc,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:qd,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:Xd,whitePoint:Yd,transfer:de,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:qd,outputColorSpaceConfig:{drawingBufferColorSpace:me}}});var or,xu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{or===void 0&&(or=No("canvas")),or.width=t.width,or.height=t.height;let n=or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=or}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gx=0,rc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ql(i[o].image)):r.push(Ql(i[o]))}else r=Ql(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xx=0,Ve=class s extends as{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ni,i=Ni,r=hn,o=ui,a=On,c=Bi,l=s.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=ti(),this.name="",this.source=new rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==em)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=em;Ve.DEFAULT_ANISOTROPY=1;var oe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,E=(m+1)/2,S=(h+f)/4,A=(u+x)/4,R=(g+p)/4;return v>_&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=A/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=R/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_u=class extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new rc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends _u{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oc=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yu=class extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-a,m=c*f+l*d+h*g+u*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),S=Math.atan2(E,m*y);p=Math.sin(p*S)/E,a=Math.sin(a*S)/E}let _=a*y;if(c=c*p+f*_,l=l*p+d*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new I,Kd=new Ge,Bn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Sa.subVectors(this.max,mo),ar.subVectors(t.a,mo),cr.subVectors(t.b,mo),lr.subVectors(t.c,mo),Ji.subVectors(cr,ar),ji.subVectors(lr,cr),Es.subVectors(ar,lr);let e=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-Es.z,Es.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,Es.z,0,-Es.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-Es.y,Es.x,0];return!eh(e,ar,cr,lr,Sa)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,ar,cr,lr,Sa))?!1:(wa.crossVectors(Ji,ji),e=[wa.x,wa.y,wa.z],eh(e,ar,cr,lr,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new I,new I,new I,new I,new I,new I,new I,new I],$n=new I,ba=new Bn,ar=new I,cr=new I,lr=new I,Ji=new I,ji=new I,Es=new I,mo=new I,Sa=new I,wa=new I,Ts=new I;function eh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ts.fromArray(s,r);let a=i.x*Math.abs(Ts.x)+i.y*Math.abs(Ts.y)+i.z*Math.abs(Ts.z),c=t.dot(Ts),l=e.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var _x=new Bn,go=new I,nh=new I,In=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_x.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(nh)),this.expandByPoint(go.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new I,ih=new I,Ea=new I,Qi=new I,sh=new I,Ta=new I,rh=new I,Br=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ih.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ea),a=Qi.dot(this.direction),c=-Qi.dot(Ea),l=Qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ih).addScaledVector(Ea,f),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,i,r){sh.subVectors(e,t),Ta.subVectors(n,t),rh.crossVectors(sh,Ta);let o=this.direction.dot(rh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let c=a*this.direction.dot(Ta.crossVectors(Qi,Ta));if(c<0)return null;let l=a*this.direction.dot(sh.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(rh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,p)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yx,t,vx)}lookAt(t,e,n){let i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ts.crossVectors(n,Rn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ts.crossVectors(n,Rn)),ts.normalize(),Aa.crossVectors(Rn,ts),i[0]=ts.x,i[4]=Aa.x,i[8]=Rn.x,i[1]=ts.y,i[5]=Aa.y,i[9]=Rn.y,i[2]=ts.z,i[6]=Aa.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],v=n[7],_=n[11],E=n[15],S=i[0],A=i[4],R=i[8],b=i[12],M=i[1],P=i[5],B=i[9],L=i[13],H=i[2],Z=i[6],V=i[10],et=i[14],k=i[3],K=i[7],it=i[11],pt=i[15];return r[0]=o*S+a*M+c*H+l*k,r[4]=o*A+a*P+c*Z+l*K,r[8]=o*R+a*B+c*V+l*it,r[12]=o*b+a*L+c*et+l*pt,r[1]=h*S+u*M+f*H+d*k,r[5]=h*A+u*P+f*Z+d*K,r[9]=h*R+u*B+f*V+d*it,r[13]=h*b+u*L+f*et+d*pt,r[2]=g*S+x*M+p*H+m*k,r[6]=g*A+x*P+p*Z+m*K,r[10]=g*R+x*B+p*V+m*it,r[14]=g*b+x*L+p*et+m*pt,r[3]=y*S+v*M+_*H+E*k,r[7]=y*A+v*P+_*Z+E*K,r[11]=y*R+v*B+_*V+E*it,r[15]=y*b+v*L+_*et+E*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=u*p*l-x*f*l+x*c*d-a*p*d-u*c*m+a*f*m,v=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*m+o*u*m,E=g*u*c-h*x*c-g*a*f+o*x*f+h*a*p-o*u*p,S=e*y+n*v+i*_+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=y*A,t[1]=(x*f*r-u*p*r-x*i*d+n*p*d+u*i*m-n*f*m)*A,t[2]=(a*p*r-x*c*r+x*i*l-n*p*l-a*i*m+n*c*m)*A,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*A,t[4]=v*A,t[5]=(h*p*r-g*f*r+g*i*d-e*p*d-h*i*m+e*f*m)*A,t[6]=(g*c*r-o*p*r-g*i*l+e*p*l+o*i*m-e*c*m)*A,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*A,t[8]=_*A,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*m-e*u*m)*A,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*A,t[12]=E*A,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*p+e*u*p)*A,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*p-e*a*p)*A,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,y=c*l,v=c*h,_=c*u,E=n.x,S=n.y,A=n.z;return i[0]=(1-(x+m))*E,i[1]=(d+_)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+m))*S,i[6]=(p+y)*S,i[7]=0,i[8]=(g+v)*A,i[9]=(p-y)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=hr.set(i[0],i[1],i[2]).length(),o=hr.set(i[4],i[5],i[6]).length(),a=hr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Kn.copy(this);let l=1/r,h=1/o,u=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Ui){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===Ui)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ui){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,d=(n+i)*h,g,x;if(a===Ui)g=(o+r)*u,x=-2*u;else if(a===sc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hr=new I,Kn=new wt,yx=new I(0,0,0),vx=new I(1,1,1),ts=new I,Aa=new I,Rn=new I,Jd=new wt,jd=new Ge,en=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jd.setFromEuler(this),this.setFromQuaternion(jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var ac=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mx=0,Qd=new I,ur=new Ge,Ri=new wt,Ra=new I,xo=new I,bx=new I,Sx=new Ge,tp=new I(1,0,0),ep=new I(0,1,0),np=new I(0,0,1),ip={type:"added"},wx={type:"removed"},fr={type:"childadded",child:null},oh={type:"childremoved",child:null},Ce=class s extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new en,n=new Ge,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new Xt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(tp,t)}rotateY(t){return this.rotateOnAxis(ep,t)}rotateZ(t){return this.rotateOnAxis(np,t)}translateOnAxis(t,e){return Qd.copy(t).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tp,t)}translateY(t){return this.translateOnAxis(ep,t)}translateZ(t){return this.translateOnAxis(np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(xo,Ra,this.up):Ri.lookAt(Ra,xo,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),ur.setFromRotationMatrix(Ri),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ip),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wx),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ip),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,bx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ce.DEFAULT_UP=new I(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new I,Ci=new I,ah=new I,Ii=new I,dr=new I,pr=new I,sp=new I,ch=new I,lh=new I,hh=new I,uh=new oe,fh=new oe,dh=new oe,ss=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Jn.subVectors(i,e),Ci.subVectors(n,e),ah.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(Ci),c=Jn.dot(ah),l=Ci.dot(Ci),h=Ci.dot(ah),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,n),dh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),Ci.subVectors(t,e),Jn.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Jn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;dr.subVectors(i,n),pr.subVectors(r,n),ch.subVectors(t,n);let c=dr.dot(ch),l=pr.dot(ch);if(c<=0&&l<=0)return e.copy(n);lh.subVectors(t,i);let h=dr.dot(lh),u=pr.dot(lh);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(dr,o);hh.subVectors(t,r);let d=dr.dot(hh),g=pr.dot(hh);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(pr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return sp.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(sp,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function ph(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=sf(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=gm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Jt.fromWorkingColorSpace(ln.copy(this),t),Math.round(Je(ln.r*255,0,255))*65536+Math.round(Je(ln.g*255,0,255))*256+Math.round(Je(ln.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ln.copy(this),e);let n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=me){Jt.fromWorkingColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,i=ln.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Ca);let n=Io(es.h,Ca.h,e),i=Io(es.s,Ca.s,e),r=Io(es.l,Ca.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new lt;lt.NAMES=gm;var Ex=0,gn=class extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ti(),this.name="",this.blending=Tr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dh&&(n.blendSrc=this.blendSrc),this.blendDst!==Nh&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends gn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new I,Ia=new At,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gu&&(t.usage=this.usage),t}};var cc=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lc=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tx=0,Un=new wt,mh=new Ce,mr=new I,Cn=new Bn,_o=new Bn,Ke=new I,jt=class s extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mm(t)?lc:cc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Cn.min,_o.min),Cn.expandByPoint(Ke),Ke.addVectors(Cn.max,_o.max),Cn.expandByPoint(Ke)):(Cn.expandByPoint(_o.min),Cn.expandByPoint(_o.max))}Cn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ke.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(t,l),Ke.add(mr)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,h=new I,u=new I,f=new At,d=new At,g=new At,x=new I,p=new I;function m(R,b,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[b].add(x),a[M].add(x),c[R].add(p),c[b].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){let M=y[R],P=M.start,B=M.count;for(let L=P,H=P+B;L<H;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new I,_=new I,E=new I,S=new I;function A(R){E.fromBufferAttribute(i,R),S.copy(E);let b=a[R];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),_.crossVectors(S,b);let P=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,b=y.length;R<b;++R){let M=y[R],P=M.start,B=M.count;for(let L=P,H=P+B;L<H;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Me(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rp=new wt,As=new Br,Pa=new In,op=new I,La=new I,Da=new I,Na=new I,gh=new I,Ua=new I,ap=new I,Oa=new I,Ht=class extends Ce{constructor(t=new jt,e=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(gh.fromBufferAttribute(u,t),o?Ua.addScaledVector(gh,h):Ua.addScaledVector(gh.sub(e),h))}e.add(Ua)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Pa.containsPoint(As.origin)===!1&&(As.intersectSphere(Pa,op)===null||As.origin.distanceToSquared(op)>(t.far-t.near)**2))&&(rp.copy(r).invert(),As.copy(t.ray).applyMatrix4(rp),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,E=v;_<E;_+=3){let S=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);i=Fa(this,m,t,n,l,h,u,S,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),v=a.getX(p+1),_=a.getX(p+2);i=Fa(this,o,t,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,E=v;_<E;_+=3){let S=_,A=_+1,R=_+2;i=Fa(this,m,t,n,l,h,u,S,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,v=p+1,_=p+2;i=Fa(this,o,t,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Ax(s,t,e,n,i,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===di,a),c===null)return null;Oa.copy(a),Oa.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Oa);return l<e.near||l>e.far?null:{distance:l,point:Oa.clone(),object:s}}function Fa(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,La),s.getVertexPosition(c,Da),s.getVertexPosition(l,Na);let h=Ax(s,t,e,n,La,Da,Na,ap);if(h){let u=new I;ss.getBarycoord(ap,La,Da,Na,u),i&&(h.uv=ss.getInterpolatedAttribute(i,a,c,l,u,new At)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,c,l,u,new At)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};ss.getNormal(La,Da,Na,f.normal),h.face=f,h.barycoord=u}return h}var nn=class s extends jt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(x,p,m,y,v,_,E,S,A,R,b){let M=_/A,P=E/R,B=_/2,L=E/2,H=S/2,Z=A+1,V=R+1,et=0,k=0,K=new I;for(let it=0;it<V;it++){let pt=it*P-L;for(let Ct=0;Ct<Z;Ct++){let gt=Ct*M-B;K[x]=gt*y,K[p]=pt*v,K[m]=H,l.push(K.x,K.y,K.z),K[x]=0,K[p]=0,K[m]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ct/A),u.push(1-it/R),et+=1}}for(let it=0;it<R;it++)for(let pt=0;pt<A;pt++){let Ct=f+pt+Z*it,gt=f+pt+Z*(it+1),q=f+(pt+1)+Z*(it+1),tt=f+(pt+1)+Z*it;c.push(Ct,gt,tt),c.push(gt,q,tt),k+=6}a.addGroup(d,k,b),d+=k,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function kr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function mn(s){let t={};for(let e=0;e<s.length;e++){let n=kr(s[e]);for(let i in n)t[i]=n[i]}return t}function Rx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xm(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Cx={clone:kr,merge:mn},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends gn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=Rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new I,cp=new At,lp=new At,He=class extends zr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,cp,lp),e.subVectors(lp,cp)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gr=-90,xr=1,vu=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new He(gr,xr,t,e);i.layers=this.layers,this.add(i);let r=new He(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new He(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new He(gr,xr,t,e);a.layers=this.layers,this.add(a);let c=new He(gr,xr,t,e);c.layers=this.layers,this.add(c);let l=new He(gr,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hc=class extends Ve{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Pr,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mu=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:os});r.uniforms.tEquirect.value=e;let o=new Ht(i,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=hn),new vu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},xh=new I,Lx=new I,Dx=new Xt,Di=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=xh.subVectors(n,e).cross(Lx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dx.getNormalMatrix(t),i=this.coplanarPoint(xh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new In,Ba=new I,Uo=class{constructor(t=new Di,e=new Di,n=new Di,i=new Di,r=new Di,o=new Di){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],p=i[11],m=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-r,f-l,p-d,_-m).normalize(),n[1].setComponents(c+r,f+l,p+d,_+m).normalize(),n[2].setComponents(c+o,f+h,p+g,_+y).normalize(),n[3].setComponents(c-o,f-h,p-g,_-y).normalize(),n[4].setComponents(c-a,f-u,p-x,_-v).normalize(),e===Ui)n[5].setComponents(c+a,f+u,p+x,_+v).normalize();else if(e===sc)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ba.x=i.normal.x>0?t.max.x:t.min.x,Ba.y=i.normal.y>0?t.max.y:t.min.y,Ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _m(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nx(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var tn=class s extends jt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*f-o;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let v=y+l*m,_=y+l*(m+1),E=y+1+l*(m+1),S=y+1+l*m;d.push(v,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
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
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,$x=`#ifdef USE_BUMPMAP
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o_=`vec3 transformedNormal = objectNormal;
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
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",f_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b_=`#ifdef USE_GRADIENTMAP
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
}`,S_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L_=`PhysicalMaterial material;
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
#endif`,D_=`struct PhysicalMaterial {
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
}`,N_=`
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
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
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`#include <common>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,$y=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,Qy=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,ov=`#define TOON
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
}`,av=`#define TOON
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
}`,cv=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Ux,alphahash_pars_fragment:Ox,alphamap_fragment:Fx,alphamap_pars_fragment:Bx,alphatest_fragment:kx,alphatest_pars_fragment:zx,aomap_fragment:Hx,aomap_pars_fragment:Vx,batching_pars_vertex:Gx,batching_vertex:Wx,begin_vertex:Xx,beginnormal_vertex:qx,bsdfs:Yx,iridescence_fragment:Zx,bumpmap_pars_fragment:$x,clipping_planes_fragment:Kx,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:jx,clipping_planes_vertex:Qx,color_fragment:t_,color_pars_fragment:e_,color_pars_vertex:n_,color_vertex:i_,common:s_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:o_,displacementmap_pars_vertex:a_,displacementmap_vertex:c_,emissivemap_fragment:l_,emissivemap_pars_fragment:h_,colorspace_fragment:u_,colorspace_pars_fragment:f_,envmap_fragment:d_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:A_,envmap_vertex:x_,fog_vertex:__,fog_pars_vertex:y_,fog_fragment:v_,fog_pars_fragment:M_,gradientmap_pars_fragment:b_,lightmap_pars_fragment:S_,lights_lambert_fragment:w_,lights_lambert_pars_fragment:E_,lights_pars_begin:T_,lights_toon_fragment:R_,lights_toon_pars_fragment:C_,lights_phong_fragment:I_,lights_phong_pars_fragment:P_,lights_physical_fragment:L_,lights_physical_pars_fragment:D_,lights_fragment_begin:N_,lights_fragment_maps:U_,lights_fragment_end:O_,logdepthbuf_fragment:F_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:k_,logdepthbuf_vertex:z_,map_fragment:H_,map_pars_fragment:V_,map_particle_fragment:G_,map_particle_pars_fragment:W_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:Z_,morphnormal_vertex:$_,morphtarget_pars_vertex:K_,morphtarget_vertex:J_,normal_fragment_begin:j_,normal_fragment_maps:Q_,normal_pars_fragment:ty,normal_pars_vertex:ey,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ry,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ay,opaque_fragment:cy,packing:ly,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:fy,dithering_pars_fragment:dy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:xy,shadowmap_vertex:_y,shadowmask_pars_fragment:yy,skinbase_vertex:vy,skinning_pars_vertex:My,skinning_vertex:by,skinnormal_vertex:Sy,specularmap_fragment:wy,specularmap_pars_fragment:Ey,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ay,transmission_fragment:Ry,transmission_pars_fragment:Cy,uv_pars_fragment:Iy,uv_pars_vertex:Py,uv_vertex:Ly,worldpos_vertex:Dy,background_vert:Ny,background_frag:Uy,backgroundCube_vert:Oy,backgroundCube_frag:Fy,cube_vert:By,cube_frag:ky,depth_vert:zy,depth_frag:Hy,distanceRGBA_vert:Vy,distanceRGBA_frag:Gy,equirect_vert:Wy,equirect_frag:Xy,linedashed_vert:qy,linedashed_frag:Yy,meshbasic_vert:Zy,meshbasic_frag:$y,meshlambert_vert:Ky,meshlambert_frag:Jy,meshmatcap_vert:jy,meshmatcap_frag:Qy,meshnormal_vert:tv,meshnormal_frag:ev,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:ov,meshtoon_frag:av,points_vert:cv,points_frag:lv,shadow_vert:hv,shadow_frag:uv,sprite_vert:fv,sprite_frag:dv},at={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},hi={basic:{uniforms:mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new lt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:mn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:mn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:mn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new lt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:mn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:mn([at.points,at.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:mn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:mn([at.common,at.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:mn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:mn([at.sprite,at.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:mn([at.common,at.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:mn([at.lights,at.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};hi.physical={uniforms:mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var ka={r:0,b:0,g:0},Cs=new en,pv=new wt;function mv(s,t,e,n,i,r,o){let a=new lt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=g(y);_===null?m(a,c):_&&_.isColor&&(m(_,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Uc)?(h===void 0&&(h=new Ht(new nn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:kr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(Cs)),h.material.toneMapped=Jt.getTransfer(_.colorSpace)!==de,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ht(new tn(2,2),new xn({name:"BackgroundMaterial",uniforms:kr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(ka,xm(s)),n.buffers.color.setClear(ka.r,ka.g,ka.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:p}}function gv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,P,B,L,H){let Z=!1,V=u(L,B,P);r!==V&&(r=V,l(r.object)),Z=d(M,L,B,H),Z&&g(M,L,B,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(M,P,B,L),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,P,B){let L=B.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let Z=H[P.id];Z===void 0&&(Z={},H[P.id]=Z);let V=Z[L];return V===void 0&&(V=f(c()),Z[L]=V),V}function f(M){let P=[],B=[],L=[];for(let H=0;H<e;H++)P[H]=0,B[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,P,B,L){let H=r.attributes,Z=P.attributes,V=0,et=B.getAttributes();for(let k in et)if(et[k].location>=0){let it=H[k],pt=Z[k];if(pt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),it===void 0||it.attribute!==pt||pt&&it.data!==pt.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(M,P,B,L){let H={},Z=P.attributes,V=0,et=B.getAttributes();for(let k in et)if(et[k].location>=0){let it=Z[k];it===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));let pt={};pt.attribute=it,it&&it.data&&(pt.data=it.data),H[k]=pt,V++}r.attributes=H,r.attributesNum=V,r.index=L}function x(){let M=r.newAttributes;for(let P=0,B=M.length;P<B;P++)M[P]=0}function p(M){m(M,0)}function m(M,P){let B=r.newAttributes,L=r.enabledAttributes,H=r.attributeDivisors;B[M]=1,L[M]===0&&(s.enableVertexAttribArray(M),L[M]=1),H[M]!==P&&(s.vertexAttribDivisor(M,P),H[M]=P)}function y(){let M=r.newAttributes,P=r.enabledAttributes;for(let B=0,L=P.length;B<L;B++)P[B]!==M[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function v(M,P,B,L,H,Z,V){V===!0?s.vertexAttribIPointer(M,P,B,H,Z):s.vertexAttribPointer(M,P,B,L,H,Z)}function _(M,P,B,L){x();let H=L.attributes,Z=B.getAttributes(),V=P.defaultAttributeValues;for(let et in Z){let k=Z[et];if(k.location>=0){let K=H[et];if(K===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let it=K.normalized,pt=K.itemSize,Ct=t.get(K);if(Ct===void 0)continue;let gt=Ct.buffer,q=Ct.type,tt=Ct.bytesPerElement,xt=q===s.INT||q===s.UNSIGNED_INT||K.gpuType===$u;if(K.isInterleavedBufferAttribute){let ot=K.data,vt=ot.stride,Ot=K.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<k.locationSize;Ft++)m(k.location+Ft,ot.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<k.locationSize;Ft++)p(k.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let Ft=0;Ft<k.locationSize;Ft++)v(k.location+Ft,pt/k.locationSize,q,it,vt*tt,(Ot+pt/k.locationSize*Ft)*tt,xt)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot,K.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let ot=0;ot<k.locationSize;ot++)v(k.location+ot,pt/k.locationSize,q,it,pt*tt,pt/k.locationSize*ot*tt,xt)}}else if(V!==void 0){let it=V[et];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(k.location,it);break;case 3:s.vertexAttrib3fv(k.location,it);break;case 4:s.vertexAttrib4fv(k.location,it);break;default:s.vertexAttrib1fv(k.location,it)}}}}y()}function E(){R();for(let M in n){let P=n[M];for(let B in P){let L=P[B];for(let H in L)h(L[H].object),delete L[H];delete P[B]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let B in P){let L=P[B];for(let H in L)h(L[H].object),delete L[H];delete P[B]}delete n[M.id]}function A(M){for(let P in n){let B=n[P];if(B[M.id]===void 0)continue;let L=B[M.id];for(let H in L)h(L[H].object),delete L[H];delete B[M.id]}}function R(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function xv(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _v(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==On&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Bi&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!R)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:S}}function yv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Di,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,v=y*4,_=m.clippingState||null;c.value=_,_=h(g,f,v,d);for(let E=0;E!==v;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function vv(s){let t=new WeakMap;function e(o,a){return a===Vh?o.mapping=Pr:a===Gh&&(o.mapping=Lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vh||a===Gh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Mu(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hr=class extends zr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Er=4,hp=[.125,.215,.35,.446,.526,.582],Ds=20,_h=new Hr,up=new lt,yh=null,vh=0,Mh=0,bh=!1,Ps=(1+Math.sqrt(5))/2,_r=1/Ps,fp=[new I(-Ps,_r,0),new I(Ps,_r,0),new I(-_r,0,Ps),new I(_r,0,Ps),new I(0,Ps,-_r),new I(0,Ps,_r),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Vr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,vh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Ho,format:On,colorSpace:fn,depthBuffer:!1},i=dp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(r)),this._blurMaterial=bv(r,t,e)}return i}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,_h)}_sceneToCubeUV(t,e,n,i){let a=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(up),h.toneMapping=fi,h.autoClear=!1;let d=new Dt({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Ht(new nn,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(up),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let v=this._cubeSize;za(i,y*v,m>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Pr||t.mapping===Lr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;za(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,_h)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fp[(i-r-1)%fp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ds-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Ds;p>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ds}`);let m=[],y=0;for(let A=0;A<Ds;++A){let R=A/x,b=Math.exp(-R*R/2);m.push(b),A===0?y+=b:A<p&&(y+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[i],E=3*_*(i>v-Er?i-v+Er:0),S=4*(this._cubeSize-_);za(e,E,S,3*_,2*_),c.setRenderTarget(e),c.render(u,_h)}};function Mv(s){let t=[],e=[],n=[],i=s,r=s-Er+1+hp.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Er?c=hp[o-s+Er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),v=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,R=S>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(b,x*g*S),v.set(f,p*g*S);let M=[S,S,S,S,S,S];_.set(M,m*g*S)}let E=new jt;E.setAttribute("position",new Me(y,x)),E.setAttribute("uv",new Me(v,p)),E.setAttribute("faceIndex",new Me(_,m)),t.push(E),i>Er&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dp(s,t,e){let n=new ei(s,t,e);return n.texture.mapping=Uc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function za(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function bv(s,t,e){let n=new Float32Array(Ds),i=new I(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rf(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function pp(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function mp(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function rf(){return`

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
	`}function Sv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vh||c===Gh,h=c===Pr||c===Lr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Vr(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Vr(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&To("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ev(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let E=y[v+0],S=y[v+1],A=y[v+2];f.push(E,S,S,A,A,E)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let E=v+0,S=v+1,A=v+2;f.push(E,S,S,A,A,E)}}else return;let p=new(mm(f)?lc:cc)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Tv(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*x[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Av(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rv(s,t,e){let n=new WeakMap,i=new oe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),A=new oc(S,_,E,u);A.type=Qn,A.needsUpdate=!0;let R=v*4;for(let M=0;M<u;M++){let P=p[M],B=m[M],L=y[M],H=_*E*4*M;for(let Z=0;Z<P.count;Z++){let V=Z*R;d===!0&&(i.fromBufferAttribute(P,Z),S[H+V+0]=i.x,S[H+V+1]=i.y,S[H+V+2]=i.z,S[H+V+3]=0),g===!0&&(i.fromBufferAttribute(B,Z),S[H+V+4]=i.x,S[H+V+5]=i.y,S[H+V+6]=i.z,S[H+V+7]=0),x===!0&&(i.fromBufferAttribute(L,Z),S[H+V+8]=i.x,S[H+V+9]=i.y,S[H+V+10]=i.z,S[H+V+11]=L.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new At(_,E)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Cv(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var uc=class extends Ve{constructor(t,e,n,i,r,o,a,c,l,h=Ar){if(h!==Ar&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ar&&(n=Ns),n===void 0&&h===Nr&&(n=Dr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ym=new Ve,gp=new uc(1,1),vm=new oc,Mm=new yu,bm=new hc,xp=[],_p=[],yp=new Float32Array(16),vp=new Float32Array(9),Mp=new Float32Array(4);function $r(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=xp[i];if(r===void 0&&(r=new Float32Array(i),xp[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Bc(s,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Iv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function Nv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Mp.set(n),s.uniformMatrix2fv(this.addr,!1,Mp),Xe(e,n)}}function Uv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;vp.set(n),s.uniformMatrix3fv(this.addr,!1,vp),Xe(e,n)}}function Ov(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;yp.set(n),s.uniformMatrix4fv(this.addr,!1,yp),Xe(e,n)}}function Fv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function zv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function Hv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function Xv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(gp.compareFunction=pm,r=gp):r=ym,e.setTexture2D(t||r,i)}function qv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mm,i)}function Yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||bm,i)}function Zv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vm,i)}function $v(s){switch(s){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Ov;case 5124:case 35670:return Fv;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return Vv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Kv(s,t){s.uniform1fv(this.addr,t)}function Jv(s,t){let e=$r(t,this.size,2);s.uniform2fv(this.addr,e)}function jv(s,t){let e=$r(t,this.size,3);s.uniform3fv(this.addr,e)}function Qv(s,t){let e=$r(t,this.size,4);s.uniform4fv(this.addr,e)}function tM(s,t){let e=$r(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function eM(s,t){let e=$r(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nM(s,t){let e=$r(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function iM(s,t){s.uniform1iv(this.addr,t)}function sM(s,t){s.uniform2iv(this.addr,t)}function rM(s,t){s.uniform3iv(this.addr,t)}function oM(s,t){s.uniform4iv(this.addr,t)}function aM(s,t){s.uniform1uiv(this.addr,t)}function cM(s,t){s.uniform2uiv(this.addr,t)}function lM(s,t){s.uniform3uiv(this.addr,t)}function hM(s,t){s.uniform4uiv(this.addr,t)}function uM(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ym,r[o])}function fM(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Mm,r[o])}function dM(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||bm,r[o])}function pM(s,t,e){let n=this.cache,i=t.length,r=Bc(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||vm,r[o])}function mM(s){switch(s){case 5126:return Kv;case 35664:return Jv;case 35665:return jv;case 35666:return Qv;case 35674:return tM;case 35675:return eM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return cM;case 36295:return lM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}var bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}},Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mM(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function bp(s,t){s.seq.push(t),s.map[t.id]=t}function gM(s,t,e){let n=s.name,i=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),o=Sh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){bp(e,l===void 0?new bu(a,s,t):new Su(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new wu(a),bp(e,u)),e=u}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);gM(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Sp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var xM=37297,_M=0;function yM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wp=new Xt;function vM(s){Jt._getMatrix(wp,Jt.workingColorSpace,s);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Fc:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ep(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+yM(s.getShaderSource(t),o)}else return i}function MM(s,t){let e=vM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bM(s,t){let e;switch(t){case Pg:e="Linear";break;case Lg:e="Reinhard";break;case Dg:e="Cineon";break;case Ng:e="ACESFilmic";break;case Og:e="AgX";break;case Fg:e="Neutral";break;case Ug:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ha=new I;function SM(){Jt.getLuminanceCoefficients(Ha);let s=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function EM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function TM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ao(s){return s!==""}function Tp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ap(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(s){return s.replace(AM,CM)}var RM=new Map;function CM(s,t){let e=Zt[t];if(e===void 0){let n=RM.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eu(e)}var IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(s){return s.replace(IM,PM)}function PM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Cp(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function LM(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===hg?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function DM(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Pr:case Lr:t="ENVMAP_TYPE_CUBE";break;case Uc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function NM(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Lr&&(t="ENVMAP_MODE_REFRACTION"),t}function UM(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yu:t="ENVMAP_BLENDING_MULTIPLY";break;case Cg:t="ENVMAP_BLENDING_MIX";break;case Ig:t="ENVMAP_BLENDING_ADD";break}return t}function OM(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function FM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=LM(e),l=DM(e),h=NM(e),u=UM(e),f=OM(e),d=wM(e),g=EM(r),x=i.createProgram(),p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),m.length>0&&(m+=`
`)):(p=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),m=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==fi?bM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,MM("linearToOutputTexel",e.outputColorSpace),SM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),o=Eu(o),o=Tp(o,e),o=Ap(o,e),a=Eu(a),a=Tp(a,e),a=Ap(a,e),o=Rp(o),a=Rp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+p+o,_=y+m+a,E=Sp(i,i.VERTEX_SHADER,v),S=Sp(i,i.FRAGMENT_SHADER,_);i.attachShader(x,E),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(x).trim(),L=i.getShaderInfoLog(E).trim(),H=i.getShaderInfoLog(S).trim(),Z=!0,V=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,S);else{let et=Ep(i,E,"vertex"),k=Ep(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+et+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(L===""||H==="")&&(V=!1);V&&(P.diagnostics={runnable:Z,programLog:B,vertexShader:{log:L,prefix:p},fragmentShader:{log:H,prefix:m}})}i.deleteShader(E),i.deleteShader(S),R=new Cr(i,x),b=TM(i,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,xM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_M++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}var BM=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Au(t),e.set(t,n)),n}},Au=class{constructor(t){this.id=BM++,this.code=t,this.usedTimes=0}};function kM(s,t,e,n,i,r,o){let a=new ac,c=new Tu,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,P,B,L){let H=B.fog,Z=L.geometry,V=b.isMeshStandardMaterial?B.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),k=et&&et.mapping===Uc?et.image.height:null,K=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let it=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pt=it!==void 0?it.length:0,Ct=0;Z.morphAttributes.position!==void 0&&(Ct=1),Z.morphAttributes.normal!==void 0&&(Ct=2),Z.morphAttributes.color!==void 0&&(Ct=3);let gt,q,tt,xt;if(K){let he=hi[K];gt=he.vertexShader,q=he.fragmentShader}else gt=b.vertexShader,q=b.fragmentShader,c.update(b),tt=c.getVertexShaderID(b),xt=c.getFragmentShaderID(b);let ot=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,Ft=L.isBatchedMesh===!0,se=!!b.map,ne=!!b.matcap,Fe=!!et,O=!!b.aoMap,Dn=!!b.lightMap,Qt=!!b.bumpMap,te=!!b.normalMap,Pt=!!b.displacementMap,we=!!b.emissiveMap,It=!!b.metalnessMap,C=!!b.roughnessMap,w=b.anisotropy>0,z=b.clearcoat>0,j=b.dispersion>0,nt=b.iridescence>0,$=b.sheen>0,Et=b.transmission>0,ht=w&&!!b.anisotropyMap,mt=z&&!!b.clearcoatMap,ie=z&&!!b.clearcoatNormalMap,st=z&&!!b.clearcoatRoughnessMap,_t=nt&&!!b.iridescenceMap,Lt=nt&&!!b.iridescenceThicknessMap,Bt=$&&!!b.sheenColorMap,yt=$&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Yt=!!b.specularColorMap,_e=!!b.specularIntensityMap,D=Et&&!!b.transmissionMap,ct=Et&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,dt=b.alphaTest>0,ut=!!b.alphaHash,Gt=!!b.extensions,Pe=fi;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Pe=s.toneMapping);let an={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:gt,fragmentShader:q,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ft,batchingColor:Ft&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:fn,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:ne,envMap:Fe,envMapMode:Fe&&et.mapping,envMapCubeUVHeight:k,aoMap:O,lightMap:Dn,bumpMap:Qt,normalMap:te,displacementMap:f&&Pt,emissiveMap:we,normalMapObjectSpace:te&&b.normalMapType===Vg,normalMapTangentSpace:te&&b.normalMapType===nf,metalnessMap:It,roughnessMap:C,anisotropy:w,anisotropyMap:ht,clearcoat:z,clearcoatMap:mt,clearcoatNormalMap:ie,clearcoatRoughnessMap:st,dispersion:j,iridescence:nt,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:yt,specularMap:ee,specularColorMap:Yt,specularIntensityMap:_e,transmission:Et,transmissionMap:D,thicknessMap:ct,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:dt,alphaHash:ut,combine:b.combine,mapUv:se&&x(b.map.channel),aoMapUv:O&&x(b.aoMap.channel),lightMapUv:Dn&&x(b.lightMap.channel),bumpMapUv:Qt&&x(b.bumpMap.channel),normalMapUv:te&&x(b.normalMap.channel),displacementMapUv:Pt&&x(b.displacementMap.channel),emissiveMapUv:we&&x(b.emissiveMap.channel),metalnessMapUv:It&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:ht&&x(b.anisotropyMap.channel),clearcoatMapUv:mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(b.sheenRoughnessMap.channel),specularMapUv:ee&&x(b.specularMap.channel),specularColorMapUv:Yt&&x(b.specularColorMap.channel),specularIntensityMapUv:_e&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:ct&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(te||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Z.attributes.uv&&(se||Q),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pe,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&Jt.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:we&&b.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pe,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],P;if(M){let B=hi[M];P=Cx.clone(B.uniforms)}else P=b.uniforms;return P}function E(b,M){let P;for(let B=0,L=h.length;B<L;B++){let H=h[B];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new FM(s,M,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function zM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function HM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ip(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||HM),n.length>1&&n.sort(f||Ip),i.length>1&&i.sort(f||Ip)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function VM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Pp,s.set(n,[o])):i>=r.length?(o=new Pp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function GM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new lt};break;case"SpotLight":e={position:new I,direction:new I,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function WM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var XM=0;function qM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function YM(s){let t=new GM,e=WM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new wt,o=new wt;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,y=0,v=0,_=0,E=0,S=0,A=0;l.sort(qM);for(let b=0,M=l.length;b<M;b++){let P=l[b],B=P.color,L=P.intensity,H=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*L,u+=B.g*L,f+=B.b*L;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],L);A++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=V,d++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(L),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[x]=V;let et=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,et.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=et.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=Z,_++}x++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(B).multiplyScalar(L),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=V,p++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let et=P.shadow,k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,k.shadowCameraNear=et.camera.near,k.shadowCameraFar=et.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=V,g++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(L),V.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[m]=V,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=E,R.numLightProbes=A,n.version=XM++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let v=l[m];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Lp(s){let t=new YM(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ZM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Lp(s),t.set(i,[a])):r>=o.length?(a=new Lp(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ru=class extends gn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cu=class extends gn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`;function JM(s,t,e){let n=new Uo,i=new At,r=new At,o=new oe,a=new Ru({depthPacking:Hg}),c=new Cu,l={},h=e.maxTextureSize,u={[di]:je,[je]:di,[pe]:pe},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:$M,fragmentShader:KM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let m=this.type;this.render=function(S,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(os),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==Li&&this.type===Li,H=m===Li&&this.type!==Li;for(let Z=0,V=S.length;Z<V;Z++){let et=S[Z],k=et.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let K=k.getFrameExtents();if(i.multiply(K),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||L===!0||H===!0){let pt=this.type!==Li?{minFilter:Qe,magFilter:Qe}:{};k.map!==null&&k.map.dispose(),k.map=new ei(i.x,i.y,pt),k.map.texture.name=et.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let it=k.getViewportCount();for(let pt=0;pt<it;pt++){let Ct=k.getViewport(pt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),B.viewport(o),k.updateMatrices(et,pt),n=k.getFrustum(),_(A,R,k.camera,et,this.type)}k.isPointLightShadow!==!0&&this.type===Li&&y(k,R),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(b,M,P)};function y(S,A){let R=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ei(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,R,d,x,null)}function v(S,A,R,b){let M=null,P=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=M.uuid,L=A.uuid,H=l[B];H===void 0&&(H={},l[B]=H);let Z=H[L];Z===void 0&&(Z=M.clone(),H[L]=Z,A.addEventListener("dispose",E)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Li?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=s.properties.get(M);B.light=R}return M}function _(S,A,R,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Li)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let L=t.update(S),H=S.material;if(Array.isArray(H)){let Z=L.groups;for(let V=0,et=Z.length;V<et;V++){let k=Z[V],K=H[k.materialIndex];if(K&&K.visible){let it=v(S,K,b,M);S.onBeforeShadow(s,S,A,R,L,it,k),s.renderBufferDirect(R,null,L,it,S,k),S.onAfterShadow(s,S,A,R,L,it,k)}}}else if(H.visible){let Z=v(S,H,b,M);S.onBeforeShadow(s,S,A,R,L,Z,null),s.renderBufferDirect(R,null,L,Z,S,null),S.onAfterShadow(s,S,A,R,L,Z,null)}}let B=S.children;for(let L=0,H=B.length;L<H;L++)_(B[L],A,R,b,M)}function E(S){S.target.removeEventListener("dispose",E);for(let R in l){let b=l[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var jM={[Uh]:Oh,[Fh]:zh,[Bh]:Hh,[Ir]:kh,[Oh]:Uh,[zh]:Fh,[Hh]:Bh,[kh]:Ir};function QM(s,t){function e(){let D=!1,ct=new oe,Y=null,Q=new oe(0,0,0,0);return{setMask:function(dt){Y!==dt&&!D&&(s.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ut,Gt,Pe,an){an===!0&&(dt*=Pe,ut*=Pe,Gt*=Pe),ct.set(dt,ut,Gt,Pe),Q.equals(ct)===!1&&(s.clearColor(dt,ut,Gt,Pe),Q.copy(ct))},reset:function(){D=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,Y=null,Q=null,dt=null;return{setReversed:function(ut){if(ct!==ut){let Gt=t.get("EXT_clip_control");ct?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Pe=dt;dt=null,this.setClear(Pe)}ct=ut},getReversed:function(){return ct},setTest:function(ut){ut?ot(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!D&&(s.depthMask(ut),Y=ut)},setFunc:function(ut){if(ct&&(ut=jM[ut]),Q!==ut){switch(ut){case Uh:s.depthFunc(s.NEVER);break;case Oh:s.depthFunc(s.ALWAYS);break;case Fh:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case Bh:s.depthFunc(s.EQUAL);break;case kh:s.depthFunc(s.GEQUAL);break;case zh:s.depthFunc(s.GREATER);break;case Hh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=ut}},setLocked:function(ut){D=ut},setClear:function(ut){dt!==ut&&(ct&&(ut=1-ut),s.clearDepth(ut),dt=ut)},reset:function(){D=!1,Y=null,Q=null,dt=null,ct=!1}}}function i(){let D=!1,ct=null,Y=null,Q=null,dt=null,ut=null,Gt=null,Pe=null,an=null;return{setTest:function(he){D||(he?ot(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(he){ct!==he&&!D&&(s.stencilMask(he),ct=he)},setFunc:function(he,Yn,wi){(Y!==he||Q!==Yn||dt!==wi)&&(s.stencilFunc(he,Yn,wi),Y=he,Q=Yn,dt=wi)},setOp:function(he,Yn,wi){(ut!==he||Gt!==Yn||Pe!==wi)&&(s.stencilOp(he,Yn,wi),ut=he,Gt=Yn,Pe=wi)},setLocked:function(he){D=he},setClear:function(he){an!==he&&(s.clearStencil(he),an=he)},reset:function(){D=!1,ct=null,Y=null,Q=null,dt=null,ut=null,Gt=null,Pe=null,an=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,v=null,_=null,E=null,S=null,A=new lt(0,0,0),R=0,b=!1,M=null,P=null,B=null,L=null,H=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=et>=2);let K=null,it={},pt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),gt=new oe().fromArray(pt),q=new oe().fromArray(Ct);function tt(D,ct,Y,Q){let dt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(D,ut),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<Y;Gt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(ct+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ut}let xt={};xt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),o.setFunc(Ir),Qt(!1),te(Nd),ot(s.CULL_FACE),O(os);function ot(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function vt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ot(D,ct){return u[D]!==ct?(s.bindFramebuffer(D,ct),u[D]=ct,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ct),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ft(D,ct){let Y=d,Q=!1;if(D){Y=f.get(ct),Y===void 0&&(Y=[],f.set(ct,Y));let dt=D.textures;if(Y.length!==dt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Gt=dt.length;ut<Gt;ut++)Y[ut]=s.COLOR_ATTACHMENT0+ut;Y.length=dt.length,Q=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Y)}function se(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let ne={[Ls]:s.FUNC_ADD,[fg]:s.FUNC_SUBTRACT,[dg]:s.FUNC_REVERSE_SUBTRACT};ne[pg]=s.MIN,ne[mg]=s.MAX;let Fe={[gg]:s.ZERO,[xg]:s.ONE,[_g]:s.SRC_COLOR,[Dh]:s.SRC_ALPHA,[wg]:s.SRC_ALPHA_SATURATE,[bg]:s.DST_COLOR,[vg]:s.DST_ALPHA,[yg]:s.ONE_MINUS_SRC_COLOR,[Nh]:s.ONE_MINUS_SRC_ALPHA,[Sg]:s.ONE_MINUS_DST_COLOR,[Mg]:s.ONE_MINUS_DST_ALPHA,[Eg]:s.CONSTANT_COLOR,[Tg]:s.ONE_MINUS_CONSTANT_COLOR,[Ag]:s.CONSTANT_ALPHA,[Rg]:s.ONE_MINUS_CONSTANT_ALPHA};function O(D,ct,Y,Q,dt,ut,Gt,Pe,an,he){if(D===os){x===!0&&(vt(s.BLEND),x=!1);return}if(x===!1&&(ot(s.BLEND),x=!0),D!==ug){if(D!==p||he!==b){if((m!==Ls||_!==Ls)&&(s.blendEquation(s.FUNC_ADD),m=Ls,_=Ls),he)switch(D){case Tr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFunc(s.ONE,s.ONE);break;case Ud:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Od:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Tr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ud:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Od:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,E=null,S=null,A.set(0,0,0),R=0,p=D,b=he}return}dt=dt||ct,ut=ut||Y,Gt=Gt||Q,(ct!==m||dt!==_)&&(s.blendEquationSeparate(ne[ct],ne[dt]),m=ct,_=dt),(Y!==y||Q!==v||ut!==E||Gt!==S)&&(s.blendFuncSeparate(Fe[Y],Fe[Q],Fe[ut],Fe[Gt]),y=Y,v=Q,E=ut,S=Gt),(Pe.equals(A)===!1||an!==R)&&(s.blendColor(Pe.r,Pe.g,Pe.b,an),A.copy(Pe),R=an),p=D,b=!1}function Dn(D,ct){D.side===pe?vt(s.CULL_FACE):ot(s.CULL_FACE);let Y=D.side===je;ct&&(Y=!Y),Qt(Y),D.blending===Tr&&D.transparent===!1?O(os):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),we(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function te(D){D!==cg?(ot(s.CULL_FACE),D!==P&&(D===Nd?s.cullFace(s.BACK):D===lg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),P=D}function Pt(D){D!==B&&(V&&s.lineWidth(D),B=D)}function we(D,ct,Y){D?(ot(s.POLYGON_OFFSET_FILL),(L!==ct||H!==Y)&&(s.polygonOffset(ct,Y),L=ct,H=Y)):vt(s.POLYGON_OFFSET_FILL)}function It(D){D?ot(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function C(D){D===void 0&&(D=s.TEXTURE0+Z-1),K!==D&&(s.activeTexture(D),K=D)}function w(D,ct,Y){Y===void 0&&(K===null?Y=s.TEXTURE0+Z-1:Y=K);let Q=it[Y];Q===void 0&&(Q={type:void 0,texture:void 0},it[Y]=Q),(Q.type!==D||Q.texture!==ct)&&(K!==Y&&(s.activeTexture(Y),K=Y),s.bindTexture(D,ct||xt[D]),Q.type=D,Q.texture=ct)}function z(){let D=it[K];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(D){gt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),gt.copy(D))}function yt(D){q.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function ee(D,ct){let Y=l.get(ct);Y===void 0&&(Y=new WeakMap,l.set(ct,Y));let Q=Y.get(D);Q===void 0&&(Q=s.getUniformBlockIndex(ct,D.name),Y.set(D,Q))}function Yt(D,ct){let Q=l.get(ct).get(D);c.get(ct)!==Q&&(s.uniformBlockBinding(ct,Q,D.__bindingPointIndex),c.set(ct,Q))}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,it={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,v=null,_=null,E=null,S=null,A=new lt(0,0,0),R=0,b=!1,M=null,P=null,B=null,L=null,H=null,gt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:vt,bindFramebuffer:Ot,drawBuffers:Ft,useProgram:se,setBlending:O,setMaterial:Dn,setFlipSided:Qt,setCullFace:te,setLineWidth:Pt,setPolygonOffset:we,setScissorTest:It,activeTexture:C,bindTexture:w,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:_t,texImage3D:Lt,updateUBOMapping:ee,uniformBlockBinding:Yt,texStorage2D:ie,texStorage3D:st,texSubImage2D:$,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Bt,viewport:yt,reset:_e}}function Dp(s,t,e,n){let i=t1(n);switch(e){case rm:return s*t;case am:return s*t;case cm:return s*t*2;case ju:return s*t/i.components*i.byteLength;case Qu:return s*t/i.components*i.byteLength;case lm:return s*t*2/i.components*i.byteLength;case tf:return s*t*2/i.components*i.byteLength;case om:return s*t*3/i.components*i.byteLength;case On:return s*t*4/i.components*i.byteLength;case ef:return s*t*4/i.components*i.byteLength;case Qa:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ec:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xh:case Yh:return Math.max(s,16)*Math.max(t,8)/4;case Wh:case qh:return Math.max(s,8)*Math.max(t,8)/2;case Zh:case $h:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tu:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case eu:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nu:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case iu:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case su:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ru:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ou:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case au:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case cu:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case lu:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hu:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ic:case uu:case fu:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hm:case du:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pu:case mu:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(s){switch(s){case Bi:case nm:return{byteLength:1,components:1};case Do:case im:case Ho:return{byteLength:2,components:1};case Ku:case Ju:return{byteLength:2,components:4};case Ns:case $u:case Qn:return{byteLength:4,components:1};case sm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function e1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return d?new OffscreenCanvas(C,w):No("canvas")}function x(C,w,z){let j=1,nt=It(C);if((nt.width>z||nt.height>z)&&(j=z/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let $=Math.floor(j*nt.width),Et=Math.floor(j*nt.height);u===void 0&&(u=g($,Et));let ht=w?g($,Et):u;return ht.width=$,ht.height=Et,ht.getContext("2d").drawImage(C,0,0,$,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+Et+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function p(C){return C.generateMipmaps}function m(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,w,z,j,nt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),w===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),w===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),w===s.RGBA){let Et=nt?Fc:Jt.getTransfer(j);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=Et===de?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,w){let z;return C?w===null||w===Ns||w===Dr?z=s.DEPTH24_STENCIL8:w===Qn?z=s.DEPTH32F_STENCIL8:w===Do&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ns||w===Dr?z=s.DEPTH_COMPONENT24:w===Qn?z=s.DEPTH_COMPONENT32F:w===Do&&(z=s.DEPTH_COMPONENT16),z}function E(C,w){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qe&&C.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){let w=C.target;w.removeEventListener("dispose",S),R(w),w.isVideoTexture&&h.delete(w)}function A(C){let w=C.target;w.removeEventListener("dispose",A),M(w)}function R(C){let w=n.get(C);if(w.__webglInit===void 0)return;let z=C.source,j=f.get(z);if(j){let nt=j[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(C),Object.keys(j).length===0&&f.delete(z)}n.remove(C)}function b(C){let w=n.get(C);s.deleteTexture(w.__webglTexture);let z=C.source,j=f.get(z);delete j[w.__cacheKey],o.memory.textures--}function M(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let nt=0;nt<w.__webglFramebuffer[j].length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[j][nt]);else s.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)s.deleteFramebuffer(w.__webglFramebuffer[j]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=C.textures;for(let j=0,nt=z.length;j<nt;j++){let $=n.get(z[j]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(z[j])}n.remove(C)}let P=0;function B(){P=0}function L(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function H(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Z(C,w){let z=n.get(C);if(C.isVideoTexture&&Pt(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,C,w);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}function V(C,w){let z=n.get(C);if(C.version>0&&z.__version!==C.version){q(z,C,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)}function et(C,w){let z=n.get(C);if(C.version>0&&z.__version!==C.version){q(z,C,w);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)}function k(C,w){let z=n.get(C);if(C.version>0&&z.__version!==C.version){tt(z,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)}let K={[Fi]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[Lo]:s.MIRRORED_REPEAT},it={[Qe]:s.NEAREST,[Zu]:s.NEAREST_MIPMAP_NEAREST,[wr]:s.NEAREST_MIPMAP_LINEAR,[hn]:s.LINEAR,[Ro]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},pt={[Gg]:s.NEVER,[$g]:s.ALWAYS,[Wg]:s.LESS,[pm]:s.LEQUAL,[Xg]:s.EQUAL,[Zg]:s.GEQUAL,[qg]:s.GREATER,[Yg]:s.NOTEQUAL};function Ct(C,w){if(w.type===Qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===hn||w.magFilter===Ro||w.magFilter===wr||w.magFilter===ui||w.minFilter===hn||w.minFilter===Ro||w.minFilter===wr||w.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,K[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,K[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,K[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,it[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qe||w.minFilter!==wr&&w.minFilter!==ui||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function gt(C,w){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));let j=w.source,nt=f.get(j);nt===void 0&&(nt={},f.set(j,nt));let $=H(w);if($!==C.__cacheKey){nt[$]===void 0&&(nt[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),nt[$].usedTimes++;let Et=nt[C.__cacheKey];Et!==void 0&&(nt[C.__cacheKey].usedTimes--,Et.usedTimes===0&&b(w)),C.__cacheKey=$,C.__webglTexture=nt[$].texture}return z}function q(C,w,z){let j=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=s.TEXTURE_3D);let nt=gt(C,w),$=w.source;e.bindTexture(j,C.__webglTexture,s.TEXTURE0+z);let Et=n.get($);if($.version!==Et.__version||nt===!0){e.activeTexture(s.TEXTURE0+z);let ht=Jt.getPrimaries(Jt.workingColorSpace),mt=w.colorSpace===is?null:Jt.getPrimaries(w.colorSpace),ie=w.colorSpace===is||ht===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let st=x(w.image,!1,i.maxTextureSize);st=we(w,st);let _t=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),Bt=v(w.internalFormat,_t,Lt,w.colorSpace,w.isVideoTexture);Ct(j,w);let yt,ee=w.mipmaps,Yt=w.isVideoTexture!==!0,_e=Et.__version===void 0||nt===!0,D=$.dataReady,ct=E(w,st);if(w.isDepthTexture)Bt=_(w.format===Nr,w.type),_e&&(Yt?e.texStorage2D(s.TEXTURE_2D,1,Bt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Bt,st.width,st.height,0,_t,Lt,null));else if(w.isDataTexture)if(ee.length>0){Yt&&_e&&e.texStorage2D(s.TEXTURE_2D,ct,Bt,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)yt=ee[Y],Yt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,Y,Bt,yt.width,yt.height,0,_t,Lt,yt.data);w.generateMipmaps=!1}else Yt?(_e&&e.texStorage2D(s.TEXTURE_2D,ct,Bt,st.width,st.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,_t,Lt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,st.width,st.height,0,_t,Lt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Bt,ee[0].width,ee[0].height,st.depth);for(let Y=0,Q=ee.length;Y<Q;Y++)if(yt=ee[Y],w.format!==On)if(_t!==null)if(Yt){if(D)if(w.layerUpdates.size>0){let dt=Dp(yt.width,yt.height,w.format,w.type);for(let ut of w.layerUpdates){let Gt=yt.data.subarray(ut*dt/yt.data.BYTES_PER_ELEMENT,(ut+1)*dt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,ut,yt.width,yt.height,1,_t,Gt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,st.depth,_t,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Bt,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,st.depth,_t,Lt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,Bt,yt.width,yt.height,st.depth,0,_t,Lt,yt.data)}else{Yt&&_e&&e.texStorage2D(s.TEXTURE_2D,ct,Bt,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)yt=ee[Y],w.format!==On?_t!==null?Yt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,Bt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,Y,Bt,yt.width,yt.height,0,_t,Lt,yt.data)}else if(w.isDataArrayTexture)if(Yt){if(_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Bt,st.width,st.height,st.depth),D)if(w.layerUpdates.size>0){let Y=Dp(st.width,st.height,w.format,w.type);for(let Q of w.layerUpdates){let dt=st.data.subarray(Q*Y/st.data.BYTES_PER_ELEMENT,(Q+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,_t,Lt,dt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(w.isData3DTexture)Yt?(_e&&e.texStorage3D(s.TEXTURE_3D,ct,Bt,st.width,st.height,st.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Lt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,st.width,st.height,st.depth,0,_t,Lt,st.data);else if(w.isFramebufferTexture){if(_e)if(Yt)e.texStorage2D(s.TEXTURE_2D,ct,Bt,st.width,st.height);else{let Y=st.width,Q=st.height;for(let dt=0;dt<ct;dt++)e.texImage2D(s.TEXTURE_2D,dt,Bt,Y,Q,0,_t,Lt,null),Y>>=1,Q>>=1}}else if(ee.length>0){if(Yt&&_e){let Y=It(ee[0]);e.texStorage2D(s.TEXTURE_2D,ct,Bt,Y.width,Y.height)}for(let Y=0,Q=ee.length;Y<Q;Y++)yt=ee[Y],Yt?D&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,_t,Lt,yt):e.texImage2D(s.TEXTURE_2D,Y,Bt,_t,Lt,yt);w.generateMipmaps=!1}else if(Yt){if(_e){let Y=It(st);e.texStorage2D(s.TEXTURE_2D,ct,Bt,Y.width,Y.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Lt,st)}else e.texImage2D(s.TEXTURE_2D,0,Bt,_t,Lt,st);p(w)&&m(j),Et.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function tt(C,w,z){if(w.image.length!==6)return;let j=gt(C,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+z);let $=n.get(nt);if(nt.version!==$.__version||j===!0){e.activeTexture(s.TEXTURE0+z);let Et=Jt.getPrimaries(Jt.workingColorSpace),ht=w.colorSpace===is?null:Jt.getPrimaries(w.colorSpace),mt=w.colorSpace===is||Et===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let ie=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!ie&&!st?_t[Q]=x(w.image[Q],!0,i.maxCubemapSize):_t[Q]=st?w.image[Q].image:w.image[Q],_t[Q]=we(w,_t[Q]);let Lt=_t[0],Bt=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),ee=v(w.internalFormat,Bt,yt,w.colorSpace),Yt=w.isVideoTexture!==!0,_e=$.__version===void 0||j===!0,D=nt.dataReady,ct=E(w,Lt);Ct(s.TEXTURE_CUBE_MAP,w);let Y;if(ie){Yt&&_e&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,ee,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){Y=_t[Q].mipmaps;for(let dt=0;dt<Y.length;dt++){let ut=Y[dt];w.format!==On?Bt!==null?Yt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ut.width,ut.height,Bt,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,ee,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ut.width,ut.height,Bt,yt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,ee,ut.width,ut.height,0,Bt,yt,ut.data)}}}else{if(Y=w.mipmaps,Yt&&_e){Y.length>0&&ct++;let Q=It(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){Yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Bt,yt,_t[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,_t[Q].width,_t[Q].height,0,Bt,yt,_t[Q].data);for(let dt=0;dt<Y.length;dt++){let Gt=Y[dt].image[Q].image;Yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Gt.width,Gt.height,Bt,yt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,ee,Gt.width,Gt.height,0,Bt,yt,Gt.data)}}else{Yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Bt,yt,_t[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Bt,yt,_t[Q]);for(let dt=0;dt<Y.length;dt++){let ut=Y[dt];Yt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Bt,yt,ut.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,ee,Bt,yt,ut.image[Q])}}}p(w)&&m(s.TEXTURE_CUBE_MAP),$.__version=nt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function xt(C,w,z,j,nt,$){let Et=r.convert(z.format,z.colorSpace),ht=r.convert(z.type),mt=v(z.internalFormat,Et,ht,z.colorSpace),ie=n.get(w),st=n.get(z);if(st.__renderTarget=w,!ie.__hasExternalTextures){let _t=Math.max(1,w.width>>$),Lt=Math.max(1,w.height>>$);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,mt,_t,Lt,w.depth,0,Et,ht,null):e.texImage2D(nt,$,mt,_t,Lt,0,Et,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),te(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,nt,st.__webglTexture,0,Qt(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,nt,st.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(C,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let j=w.depthTexture,nt=j&&j.isDepthTexture?j.type:null,$=_(w.stencilBuffer,nt),Et=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=Qt(w);te(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,$,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,C)}else{let j=w.textures;for(let nt=0;nt<j.length;nt++){let $=j[nt],Et=r.convert($.format,$.colorSpace),ht=r.convert($.type),mt=v($.internalFormat,Et,ht,$.colorSpace),ie=Qt(w);z&&te(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,mt,w.width,w.height):te(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,mt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,mt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let nt=j.__webglTexture,$=Qt(w);if(w.depthTexture.format===Ar)te(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(w.depthTexture.format===Nr)te(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ot(C){let w=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=j}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");vt(w.__webglFramebuffer,C)}else if(z){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=s.createRenderbuffer(),ot(w.__webglDepthbuffer[j],C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ot(w.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(C,w,z){let j=n.get(C);w!==void 0&&xt(j.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ot(C)}function se(C){let w=C.texture,z=n.get(C),j=n.get(w);C.addEventListener("dispose",A);let nt=C.textures,$=C.isWebGLCubeRenderTarget===!0,Et=nt.length>1;if(Et||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=w.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[ht]=[];for(let mt=0;mt<w.mipmaps.length;mt++)z.__webglFramebuffer[ht][mt]=s.createFramebuffer()}else z.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)z.__webglFramebuffer[ht]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Et)for(let ht=0,mt=nt.length;ht<mt;ht++){let ie=n.get(nt[ht]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&te(C)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ht=0;ht<nt.length;ht++){let mt=nt[ht];z.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ht]);let ie=r.convert(mt.format,mt.colorSpace),st=r.convert(mt.type),_t=v(mt.internalFormat,ie,st,mt.colorSpace,C.isXRRenderTarget===!0),Lt=Qt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,_t,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,z.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)xt(z.__webglFramebuffer[ht][mt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else xt(z.__webglFramebuffer[ht],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(w)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ht=0,mt=nt.length;ht<mt;ht++){let ie=nt[ht],st=n.get(ie);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),Ct(s.TEXTURE_2D,ie),xt(z.__webglFramebuffer,C,ie,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),p(ie)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),Ct(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)xt(z.__webglFramebuffer[mt],C,w,s.COLOR_ATTACHMENT0,ht,mt);else xt(z.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,ht,0);p(w)&&m(ht),e.unbindTexture()}C.depthBuffer&&Ot(C)}function ne(C){let w=C.textures;for(let z=0,j=w.length;z<j;z++){let nt=w[z];if(p(nt)){let $=y(C),Et=n.get(nt).__webglTexture;e.bindTexture($,Et),m($),e.unbindTexture()}}}let Fe=[],O=[];function Dn(C){if(C.samples>0){if(te(C)===!1){let w=C.textures,z=C.width,j=C.height,nt=s.COLOR_BUFFER_BIT,$=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(C),ht=w.length>1;if(ht)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[mt]);let ie=n.get(w[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,z,j,0,0,z,j,nt,s.NEAREST),c===!0&&(Fe.length=0,O.length=0,Fe.push(s.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Fe.push($),O.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[mt]);let ie=n.get(w[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,ie,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Qt(C){return Math.min(i.maxSamples,C.samples)}function te(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pt(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function we(C,w){let z=C.colorSpace,j=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==fn&&z!==is&&(Jt.getTransfer(z)===de?(j!==On||nt!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=et,this.setTextureCube=k,this.rebindTextures=Ft,this.setupRenderTarget=se,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Dn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=te}function n1(s,t){function e(n,i=is){let r,o=Jt.getTransfer(i);if(n===Bi)return s.UNSIGNED_BYTE;if(n===Ku)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ju)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sm)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nm)return s.BYTE;if(n===im)return s.SHORT;if(n===Do)return s.UNSIGNED_SHORT;if(n===$u)return s.INT;if(n===Ns)return s.UNSIGNED_INT;if(n===Qn)return s.FLOAT;if(n===Ho)return s.HALF_FLOAT;if(n===rm)return s.ALPHA;if(n===om)return s.RGB;if(n===On)return s.RGBA;if(n===am)return s.LUMINANCE;if(n===cm)return s.LUMINANCE_ALPHA;if(n===Ar)return s.DEPTH_COMPONENT;if(n===Nr)return s.DEPTH_STENCIL;if(n===ju)return s.RED;if(n===Qu)return s.RED_INTEGER;if(n===lm)return s.RG;if(n===tf)return s.RG_INTEGER;if(n===ef)return s.RGBA_INTEGER;if(n===Qa||n===tc||n===ec||n===nc)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wh||n===Xh||n===qh||n===Yh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zh||n===$h||n===Kh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zh||n===$h)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jh||n===jh||n===Qh||n===tu||n===eu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===cu||n===lu||n===hu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===iu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===su)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ru)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ou)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===au)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===uu||n===fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hm||n===du||n===pu||n===mu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Iu=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},i1={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ve,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends as{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new Pu,p=e.getContextAttributes(),m=null,y=null,v=[],_=[],E=new At,S=null,A=new He;A.viewport=new oe;let R=new He;R.viewport=new oe;let b=[A,R],M=new Iu,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=v[q];return tt===void 0&&(tt=new Po,v[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=v[q];return tt===void 0&&(tt=new Po,v[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=v[q];return tt===void 0&&(tt=new Po,v[q]=tt),tt.getHandSpace()};function L(q){let tt=_.indexOf(q.inputSource);if(tt===-1)return;let xt=v[tt];xt!==void 0&&(xt.update(q.inputSource,q.frame,l||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let q=0;q<v.length;q++){let tt=_[q];tt!==null&&(_[q]=null,v[q].disconnect(tt))}P=null,B=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,y=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ei(d.framebufferWidth,d.framebufferHeight,{format:On,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,xt=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?Nr:Ar,xt=p.stencil?Dr:Ns);let vt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(vt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ei(f.textureWidth,f.textureHeight,{format:On,type:Bi,depthTexture:new uc(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(q){for(let tt=0;tt<q.removed.length;tt++){let xt=q.removed[tt],ot=_.indexOf(xt);ot>=0&&(_[ot]=null,v[ot].disconnect(xt))}for(let tt=0;tt<q.added.length;tt++){let xt=q.added[tt],ot=_.indexOf(xt);if(ot===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=_.length){_.push(xt),ot=Ot;break}else if(_[Ot]===null){_[Ot]=xt,ot=Ot;break}if(ot===-1)break}let vt=v[ot];vt&&vt.connect(xt)}}let V=new I,et=new I;function k(q,tt,xt){V.setFromMatrixPosition(tt.matrixWorld),et.setFromMatrixPosition(xt.matrixWorld);let ot=V.distanceTo(et),vt=tt.projectionMatrix.elements,Ot=xt.projectionMatrix.elements,Ft=vt[14]/(vt[10]-1),se=vt[14]/(vt[10]+1),ne=(vt[9]+1)/vt[5],Fe=(vt[9]-1)/vt[5],O=(vt[8]-1)/vt[0],Dn=(Ot[8]+1)/Ot[0],Qt=Ft*O,te=Ft*Dn,Pt=ot/(-O+Dn),we=Pt*-O;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(we),q.translateZ(Pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),vt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let It=Ft+Pt,C=se+Pt,w=Qt-we,z=te+(ot-we),j=ne*se/C*It,nt=Fe*se/C*It;q.projectionMatrix.makePerspective(w,z,j,nt,It,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,xt=q.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),M.near=R.near=A.near=tt,M.far=R.far=A.far=xt,(P!==M.near||B!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,B=M.far),A.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;let ot=q.parent,vt=M.cameras;K(M,ot);for(let Ot=0;Ot<vt.length;Ot++)K(vt[Ot],ot);vt.length===2?k(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),it(q,M,ot)};function it(q,tt,xt){xt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let pt=null;function Ct(q,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){let xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ot=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let Ot=0;Ot<xt.length;Ot++){let Ft=xt[Ot],se=null;if(d!==null)se=d.getViewport(Ft);else{let Fe=u.getViewSubImage(f,Ft);se=Fe.viewport,Ot===0&&(t.setRenderTargetTextures(y,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),t.setRenderTarget(y))}let ne=b[Ot];ne===void 0&&(ne=new He,ne.layers.enable(Ot),ne.viewport=new oe,b[Ot]=ne),ne.matrix.fromArray(Ft.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ft.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(se.x,se.y,se.width,se.height),Ot===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(ne)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let Ot=u.getDepthInformation(xt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,i.renderState)}}for(let xt=0;xt<v.length;xt++){let ot=_[xt],vt=v[xt];ot!==null&&vt!==void 0&&vt.update(ot,tt,l||o)}pt&&pt(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let gt=new _m;gt.setAnimationLoop(Ct),this.setAnimationLoop=function(q){pt=q},this.dispose=function(){}}},Is=new en,o1=new wt;function a1(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xm(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,Is.copy(_),Is.x*=-1,Is.y*=-1,Is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),p.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(Is)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c1(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let v=u();y.__bindingPointIndex=v;let _=s.createBuffer(),E=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],_=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,A=_.length;S<A;S++){let R=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=R.length;b<M;b++){let P=R[b];if(d(P,S,b,E)===!0){let B=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],H=0;for(let Z=0;Z<L.length;Z++){let V=L[Z],et=x(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,B+H,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,H),H+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,_,E){let S=y.value,A=v+"_"+_;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let R=E[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(y){let v=y.uniforms,_=0,E=16;for(let A=0,R=v.length;A<R;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=b.length;M<P;M++){let B=b[M],L=Array.isArray(B.value)?B.value:[B.value];for(let H=0,Z=L.length;H<Z;H++){let V=L[H],et=x(V),k=_%E,K=k%et.boundary,it=k+K;_+=K,it!==0&&E-it<et.storage&&(_+=E-it),B.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=et.storage}}}let S=_%E;return S>0&&(_+=E-S),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var fc=class{constructor(t={}){let{canvas:e=fx(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this.toneMapping=fi,this.toneMappingExposure=1;let _=this,E=!1,S=0,A=0,R=null,b=-1,M=null,P=new oe,B=new oe,L=null,H=new lt(0),Z=0,V=e.width,et=e.height,k=1,K=null,it=null,pt=new oe(0,0,V,et),Ct=new oe(0,0,V,et),gt=!1,q=new Uo,tt=!1,xt=!1,ot=new wt,vt=new wt,Ot=new I,Ft=new oe,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Fe(){return R===null?k:1}let O=n;function Dn(T,N){return e.getContext(T,N)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),O===null){let N="webgl2";if(O=Dn(N,T),O===null)throw Dn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Qt,te,Pt,we,It,C,w,z,j,nt,$,Et,ht,mt,ie,st,_t,Lt,Bt,yt,ee,Yt,_e,D;function ct(){Qt=new wv(O),Qt.init(),Yt=new n1(O,Qt),te=new _v(O,Qt,t,Yt),Pt=new QM(O,Qt),te.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),we=new Av(O),It=new zM,C=new e1(O,Qt,Pt,It,te,Yt,we),w=new vv(_),z=new Sv(_),j=new Nx(O),_e=new gv(O,j),nt=new Ev(O,j,we,_e),$=new Cv(O,nt,j,we),Bt=new Rv(O,te,C),st=new yv(It),Et=new kM(_,w,z,Qt,te,_e,st),ht=new a1(_,It),mt=new VM,ie=new ZM(Qt),Lt=new mv(_,w,z,Pt,$,d,c),_t=new JM(_,$,te),D=new c1(O,we,te,Pt),yt=new xv(O,Qt,we),ee=new Tv(O,Qt,we),we.programs=Et.programs,_.capabilities=te,_.extensions=Qt,_.properties=It,_.renderLists=mt,_.shadowMap=_t,_.state=Pt,_.info=we}ct();let Y=new Lu(_,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Qt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(V,et,!1))},this.getSize=function(T){return T.set(V,et)},this.setSize=function(T,N,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,et=N,e.width=Math.floor(T*k),e.height=Math.floor(N*k),G===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(V*k,et*k).floor()},this.setDrawingBufferSize=function(T,N,G){V=T,et=N,k=G,e.width=Math.floor(T*G),e.height=Math.floor(N*G),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,N,G,W){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,N,G,W),Pt.viewport(P.copy(pt).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,N,G,W){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,N,G,W),Pt.scissor(B.copy(Ct).multiplyScalar(k).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(T){Pt.setScissorTest(gt=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(T=!0,N=!0,G=!0){let W=0;if(T){let U=!1;if(R!==null){let rt=R.texture.format;U=rt===ef||rt===tf||rt===Qu}if(U){let rt=R.texture.type,ft=rt===Bi||rt===Ns||rt===Do||rt===Dr||rt===Ku||rt===Ju,Mt=Lt.getClearColor(),bt=Lt.getClearAlpha(),zt=Mt.r,Wt=Mt.g,St=Mt.b;ft?(g[0]=zt,g[1]=Wt,g[2]=St,g[3]=bt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=zt,x[1]=Wt,x[2]=St,x[3]=bt,O.clearBufferiv(O.COLOR,0,x))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT),G&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),ie.dispose(),It.dispose(),w.dispose(),z.dispose(),$.dispose(),_e.dispose(),D.dispose(),Et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Td),Y.removeEventListener("sessionend",Ad),ws.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=we.autoReset,N=_t.enabled,G=_t.autoUpdate,W=_t.needsUpdate,U=_t.type;ct(),we.autoReset=T,_t.enabled=N,_t.autoUpdate=G,_t.needsUpdate=W,_t.type=U}function ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Gt(T){let N=T.target;N.removeEventListener("dispose",Gt),Pe(N)}function Pe(T){an(T),It.remove(T)}function an(T){let N=It.get(T).programs;N!==void 0&&(N.forEach(function(G){Et.releaseProgram(G)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,G,W,U,rt){N===null&&(N=se);let ft=U.isMesh&&U.matrixWorld.determinant()<0,Mt=rg(T,N,G,W,U);Pt.setMaterial(W,ft);let bt=G.index,zt=1;if(W.wireframe===!0){if(bt=nt.getWireframeAttribute(G),bt===void 0)return;zt=2}let Wt=G.drawRange,St=G.attributes.position,re=Wt.start*zt,ye=(Wt.start+Wt.count)*zt;rt!==null&&(re=Math.max(re,rt.start*zt),ye=Math.min(ye,(rt.start+rt.count)*zt)),bt!==null?(re=Math.max(re,0),ye=Math.min(ye,bt.count)):St!=null&&(re=Math.max(re,0),ye=Math.min(ye,St.count));let Ee=ye-re;if(Ee<0||Ee===1/0)return;_e.setup(U,W,Mt,G,bt);let bn,ae=yt;if(bt!==null&&(bn=j.get(bt),ae=ee,ae.setIndex(bn)),U.isMesh)W.wireframe===!0?(Pt.setLineWidth(W.wireframeLinewidth*Fe()),ae.setMode(O.LINES)):ae.setMode(O.TRIANGLES);else if(U.isLine){let Tt=W.linewidth;Tt===void 0&&(Tt=1),Pt.setLineWidth(Tt*Fe()),U.isLineSegments?ae.setMode(O.LINES):U.isLineLoop?ae.setMode(O.LINE_LOOP):ae.setMode(O.LINE_STRIP)}else U.isPoints?ae.setMode(O.POINTS):U.isSprite&&ae.setMode(O.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ae.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ae.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Tt=U._multiDrawStarts,Ei=U._multiDrawCounts,ce=U._multiDrawCount,Zn=bt?j.get(bt).bytesPerElement:1,sr=It.get(W).currentProgram.getUniforms();for(let An=0;An<ce;An++)sr.setValue(O,"_gl_DrawID",An),ae.render(Tt[An]/Zn,Ei[An])}else if(U.isInstancedMesh)ae.renderInstances(re,Ee,U.count);else if(G.isInstancedBufferGeometry){let Tt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ei=Math.min(G.instanceCount,Tt);ae.renderInstances(re,Ee,Ei)}else ae.render(re,Ee)};function he(T,N,G){T.transparent===!0&&T.side===pe&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,Ma(T,N,G),T.side=di,T.needsUpdate=!0,Ma(T,N,G),T.side=pe):Ma(T,N,G)}this.compile=function(T,N,G=null){G===null&&(G=T),m=ie.get(G),m.init(N),v.push(m),G.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),T!==G&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let W=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let rt=U.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){let Mt=rt[ft];he(Mt,G,U),W.add(Mt)}else he(rt,G,U),W.add(rt)}),v.pop(),m=null,W},this.compileAsync=function(T,N,G=null){let W=this.compile(T,N,G);return new Promise(U=>{function rt(){if(W.forEach(function(ft){It.get(ft).currentProgram.isReady()&&W.delete(ft)}),W.size===0){U(T);return}setTimeout(rt,10)}Qt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Yn=null;function wi(T){Yn&&Yn(T)}function Td(){ws.stop()}function Ad(){ws.start()}let ws=new _m;ws.setAnimationLoop(wi),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(T){Yn=T,Y.setAnimationLoop(T),T===null?ws.stop():ws.start()},Y.addEventListener("sessionstart",Td),Y.addEventListener("sessionend",Ad),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,N,R),m=ie.get(T,v.length),m.init(N),v.push(m),vt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(vt),xt=this.localClippingEnabled,tt=st.init(this.clippingPlanes,xt),p=mt.get(T,y.length),p.init(),y.push(p),Y.enabled===!0&&Y.isPresenting===!0){let rt=_.xr.getDepthSensingMesh();rt!==null&&Kl(rt,N,-1/0,_.sortObjects)}Kl(T,N,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(K,it),ne=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ne&&Lt.addToRenderList(p,T),this.info.render.frame++,tt===!0&&st.beginShadows();let G=m.state.shadowsArray;_t.render(G,T,N),tt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=p.opaque,U=p.transmissive;if(m.setupLights(),N.isArrayCamera){let rt=N.cameras;if(U.length>0)for(let ft=0,Mt=rt.length;ft<Mt;ft++){let bt=rt[ft];Cd(W,U,T,bt)}ne&&Lt.render(T);for(let ft=0,Mt=rt.length;ft<Mt;ft++){let bt=rt[ft];Rd(p,T,bt,bt.viewport)}}else U.length>0&&Cd(W,U,T,N),ne&&Lt.render(T),Rd(p,T,N);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,N),_e.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],tt===!0&&st.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Kl(T,N,G,W){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){W&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let ft=$.update(T),Mt=T.material;Mt.visible&&p.push(T,ft,Mt,G,Ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){let ft=$.update(T),Mt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ft.copy(ft.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Mt)){let bt=ft.groups;for(let zt=0,Wt=bt.length;zt<Wt;zt++){let St=bt[zt],re=Mt[St.materialIndex];re&&re.visible&&p.push(T,ft,re,G,Ft.z,St)}}else Mt.visible&&p.push(T,ft,Mt,G,Ft.z,null)}}let rt=T.children;for(let ft=0,Mt=rt.length;ft<Mt;ft++)Kl(rt[ft],N,G,W)}function Rd(T,N,G,W){let U=T.opaque,rt=T.transmissive,ft=T.transparent;m.setupLightsView(G),tt===!0&&st.setGlobalState(_.clippingPlanes,G),W&&Pt.viewport(P.copy(W)),U.length>0&&va(U,N,G),rt.length>0&&va(rt,N,G),ft.length>0&&va(ft,N,G),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Cd(T,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new ei(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Ho:Bi,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let rt=m.state.transmissionRenderTarget[W.id],ft=W.viewport||P;rt.setSize(ft.z,ft.w);let Mt=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(H),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),ne&&Lt.render(G);let bt=_.toneMapping;_.toneMapping=fi;let zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),tt===!0&&st.setGlobalState(_.clippingPlanes,W),va(T,G,W),C.updateMultisampleRenderTarget(rt),C.updateRenderTargetMipmap(rt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let St=0,re=N.length;St<re;St++){let ye=N[St],Ee=ye.object,bn=ye.geometry,ae=ye.material,Tt=ye.group;if(ae.side===pe&&Ee.layers.test(W.layers)){let Ei=ae.side;ae.side=je,ae.needsUpdate=!0,Id(Ee,G,W,bn,ae,Tt),ae.side=Ei,ae.needsUpdate=!0,Wt=!0}}Wt===!0&&(C.updateMultisampleRenderTarget(rt),C.updateRenderTargetMipmap(rt))}_.setRenderTarget(Mt),_.setClearColor(H,Z),zt!==void 0&&(W.viewport=zt),_.toneMapping=bt}function va(T,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let U=0,rt=T.length;U<rt;U++){let ft=T[U],Mt=ft.object,bt=ft.geometry,zt=W===null?ft.material:W,Wt=ft.group;Mt.layers.test(G.layers)&&Id(Mt,N,G,bt,zt,Wt)}}function Id(T,N,G,W,U,rt){T.onBeforeRender(_,N,G,W,U,rt),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(_,N,G,W,T,rt),U.transparent===!0&&U.side===pe&&U.forceSinglePass===!1?(U.side=je,U.needsUpdate=!0,_.renderBufferDirect(G,N,W,U,T,rt),U.side=di,U.needsUpdate=!0,_.renderBufferDirect(G,N,W,U,T,rt),U.side=pe):_.renderBufferDirect(G,N,W,U,T,rt),T.onAfterRender(_,N,G,W,U,rt)}function Ma(T,N,G){N.isScene!==!0&&(N=se);let W=It.get(T),U=m.state.lights,rt=m.state.shadowsArray,ft=U.state.version,Mt=Et.getParameters(T,U.state,rt,N,G),bt=Et.getProgramCacheKey(Mt),zt=W.programs;W.environment=T.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(T.isMeshStandardMaterial?z:w).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",Gt),zt=new Map,W.programs=zt);let Wt=zt.get(bt);if(Wt!==void 0){if(W.currentProgram===Wt&&W.lightsStateVersion===ft)return Ld(T,Mt),Wt}else Mt.uniforms=Et.getUniforms(T),T.onBeforeCompile(Mt,_),Wt=Et.acquireProgram(Mt,bt),zt.set(bt,Wt),W.uniforms=Mt.uniforms;let St=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=st.uniform),Ld(T,Mt),W.needsLights=ag(T),W.lightsStateVersion=ft,W.needsLights&&(St.ambientLightColor.value=U.state.ambient,St.lightProbe.value=U.state.probe,St.directionalLights.value=U.state.directional,St.directionalLightShadows.value=U.state.directionalShadow,St.spotLights.value=U.state.spot,St.spotLightShadows.value=U.state.spotShadow,St.rectAreaLights.value=U.state.rectArea,St.ltc_1.value=U.state.rectAreaLTC1,St.ltc_2.value=U.state.rectAreaLTC2,St.pointLights.value=U.state.point,St.pointLightShadows.value=U.state.pointShadow,St.hemisphereLights.value=U.state.hemi,St.directionalShadowMap.value=U.state.directionalShadowMap,St.directionalShadowMatrix.value=U.state.directionalShadowMatrix,St.spotShadowMap.value=U.state.spotShadowMap,St.spotLightMatrix.value=U.state.spotLightMatrix,St.spotLightMap.value=U.state.spotLightMap,St.pointShadowMap.value=U.state.pointShadowMap,St.pointShadowMatrix.value=U.state.pointShadowMatrix),W.currentProgram=Wt,W.uniformsList=null,Wt}function Pd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Cr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Ld(T,N){let G=It.get(T);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function rg(T,N,G,W,U){N.isScene!==!0&&(N=se),C.resetTextureUnits();let rt=N.fog,ft=W.isMeshStandardMaterial?N.environment:null,Mt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fn,bt=(W.isMeshStandardMaterial?z:w).get(W.envMap||ft),zt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Wt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!G.morphAttributes.position,re=!!G.morphAttributes.normal,ye=!!G.morphAttributes.color,Ee=fi;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ee=_.toneMapping);let bn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=bn!==void 0?bn.length:0,Tt=It.get(W),Ei=m.state.lights;if(tt===!0&&(xt===!0||T!==M)){let Nn=T===M&&W.id===b;st.setState(W,T,Nn)}let ce=!1;W.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Ei.state.version||Tt.outputColorSpace!==Mt||U.isBatchedMesh&&Tt.batching===!1||!U.isBatchedMesh&&Tt.batching===!0||U.isBatchedMesh&&Tt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Tt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Tt.instancing===!1||!U.isInstancedMesh&&Tt.instancing===!0||U.isSkinnedMesh&&Tt.skinning===!1||!U.isSkinnedMesh&&Tt.skinning===!0||U.isInstancedMesh&&Tt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Tt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Tt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Tt.instancingMorph===!1&&U.morphTexture!==null||Tt.envMap!==bt||W.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==zt||Tt.vertexTangents!==Wt||Tt.morphTargets!==St||Tt.morphNormals!==re||Tt.morphColors!==ye||Tt.toneMapping!==Ee||Tt.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,Tt.__version=W.version);let Zn=Tt.currentProgram;ce===!0&&(Zn=Ma(W,N,U));let sr=!1,An=!1,fo=!1,Te=Zn.getUniforms(),li=Tt.uniforms;if(Pt.useProgram(Zn.program)&&(sr=!0,An=!0,fo=!0),W.id!==b&&(b=W.id,An=!0),sr||M!==T){Pt.buffers.depth.getReversed()?(ot.copy(T.projectionMatrix),px(ot),mx(ot),Te.setValue(O,"projectionMatrix",ot)):Te.setValue(O,"projectionMatrix",T.projectionMatrix),Te.setValue(O,"viewMatrix",T.matrixWorldInverse);let $i=Te.map.cameraPosition;$i!==void 0&&$i.setValue(O,Ot.setFromMatrixPosition(T.matrixWorld)),te.logarithmicDepthBuffer&&Te.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Te.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,An=!0,fo=!0)}if(U.isSkinnedMesh){Te.setOptional(O,U,"bindMatrix"),Te.setOptional(O,U,"bindMatrixInverse");let Nn=U.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Te.setValue(O,"boneTexture",Nn.boneTexture,C))}U.isBatchedMesh&&(Te.setOptional(O,U,"batchingTexture"),Te.setValue(O,"batchingTexture",U._matricesTexture,C),Te.setOptional(O,U,"batchingIdTexture"),Te.setValue(O,"batchingIdTexture",U._indirectTexture,C),Te.setOptional(O,U,"batchingColorTexture"),U._colorsTexture!==null&&Te.setValue(O,"batchingColorTexture",U._colorsTexture,C));let po=G.morphAttributes;if((po.position!==void 0||po.normal!==void 0||po.color!==void 0)&&Bt.update(U,G,Zn),(An||Tt.receiveShadow!==U.receiveShadow)&&(Tt.receiveShadow=U.receiveShadow,Te.setValue(O,"receiveShadow",U.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(li.envMap.value=bt,li.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(li.envMapIntensity.value=N.environmentIntensity),An&&(Te.setValue(O,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&og(li,fo),rt&&W.fog===!0&&ht.refreshFogUniforms(li,rt),ht.refreshMaterialUniforms(li,W,k,et,m.state.transmissionRenderTarget[T.id]),Cr.upload(O,Pd(Tt),li,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cr.upload(O,Pd(Tt),li,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Te.setValue(O,"center",U.center),Te.setValue(O,"modelViewMatrix",U.modelViewMatrix),Te.setValue(O,"normalMatrix",U.normalMatrix),Te.setValue(O,"modelMatrix",U.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Nn=W.uniformsGroups;for(let $i=0,Ki=Nn.length;$i<Ki;$i++){let Dd=Nn[$i];D.update(Dd,Zn),D.bind(Dd,Zn)}}return Zn}function og(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function ag(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,N,G){It.get(T.texture).__webglTexture=N,It.get(T.depthTexture).__webglTexture=G;let W=It.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let G=It.get(T);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,G=0){R=T,S=N,A=G;let W=!0,U=null,rt=!1,ft=!1;if(T){let bt=It.get(T);if(bt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(bt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(bt.__hasExternalTextures)C.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let St=T.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&It.has(St)&&(T.width!==St.image.width||T.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ft=!0);let Wt=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?U=Wt[N][G]:U=Wt[N],rt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?U=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?U=Wt[G]:U=Wt,P.copy(T.viewport),B.copy(T.scissor),L=T.scissorTest}else P.copy(pt).multiplyScalar(k).floor(),B.copy(Ct).multiplyScalar(k).floor(),L=gt;if(Pt.bindFramebuffer(O.FRAMEBUFFER,U)&&W&&Pt.drawBuffers(T,U),Pt.viewport(P),Pt.scissor(B),Pt.setScissorTest(L),rt){let bt=It.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,G)}else if(ft){let bt=It.get(T.texture),zt=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.__webglTexture,G||0,zt)}b=-1},this.readRenderTargetPixels=function(T,N,G,W,U,rt,ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){Pt.bindFramebuffer(O.FRAMEBUFFER,Mt);try{let bt=T.texture,zt=bt.format,Wt=bt.type;if(!te.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-W&&G>=0&&G<=T.height-U&&O.readPixels(N,G,W,U,Yt.convert(zt),Yt.convert(Wt),rt)}finally{let bt=R!==null?It.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(O.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(T,N,G,W,U,rt,ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){let bt=T.texture,zt=bt.format,Wt=bt.type;if(!te.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-W&&G>=0&&G<=T.height-U){Pt.bindFramebuffer(O.FRAMEBUFFER,Mt);let St=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.bufferData(O.PIXEL_PACK_BUFFER,rt.byteLength,O.STREAM_READ),O.readPixels(N,G,W,U,Yt.convert(zt),Yt.convert(Wt),0);let re=R!==null?It.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(O.FRAMEBUFFER,re);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await dx(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,rt),O.deleteBuffer(St),O.deleteSync(ye),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,G=0){T.isTexture!==!0&&(To("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-G),U=Math.floor(T.image.width*W),rt=Math.floor(T.image.height*W),ft=N!==null?N.x:0,Mt=N!==null?N.y:0;C.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,ft,Mt,U,rt),Pt.unbindTexture()},this.copyTextureToTexture=function(T,N,G=null,W=null,U=0){T.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],N=arguments[2],U=arguments[3]||0,G=null);let rt,ft,Mt,bt,zt,Wt,St,re,ye,Ee=T.isCompressedTexture?T.mipmaps[U]:T.image;G!==null?(rt=G.max.x-G.min.x,ft=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,bt=G.min.x,zt=G.min.y,Wt=G.isBox3?G.min.z:0):(rt=Ee.width,ft=Ee.height,Mt=Ee.depth||1,bt=0,zt=0,Wt=0),W!==null?(St=W.x,re=W.y,ye=W.z):(St=0,re=0,ye=0);let bn=Yt.convert(N.format),ae=Yt.convert(N.type),Tt;N.isData3DTexture?(C.setTexture3D(N,0),Tt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Tt=O.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Tt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Ei=O.getParameter(O.UNPACK_ROW_LENGTH),ce=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Zn=O.getParameter(O.UNPACK_SKIP_PIXELS),sr=O.getParameter(O.UNPACK_SKIP_ROWS),An=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ee.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ee.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt);let fo=T.isDataArrayTexture||T.isData3DTexture,Te=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let li=It.get(T),po=It.get(N),Nn=It.get(li.__renderTarget),$i=It.get(po.__renderTarget);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,$i.__webglFramebuffer);for(let Ki=0;Ki<Mt;Ki++)fo&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(T).__webglTexture,U,Wt+Ki),T.isDepthTexture?(Te&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(N).__webglTexture,U,ye+Ki),O.blitFramebuffer(bt,zt,rt,ft,St,re,rt,ft,O.DEPTH_BUFFER_BIT,O.NEAREST)):Te?O.copyTexSubImage3D(Tt,U,St,re,ye+Ki,bt,zt,rt,ft):O.copyTexSubImage2D(Tt,U,St,re,ye+Ki,bt,zt,rt,ft);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Te?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Tt,U,St,re,ye,rt,ft,Mt,bn,ae,Ee.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,U,St,re,ye,rt,ft,Mt,bn,Ee.data):O.texSubImage3D(Tt,U,St,re,ye,rt,ft,Mt,bn,ae,Ee):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,U,St,re,rt,ft,bn,ae,Ee.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,U,St,re,Ee.width,Ee.height,bn,Ee.data):O.texSubImage2D(O.TEXTURE_2D,U,St,re,rt,ft,bn,ae,Ee);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ei),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ce),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Zn),O.pixelStorei(O.UNPACK_SKIP_ROWS,sr),O.pixelStorei(O.UNPACK_SKIP_IMAGES,An),U===0&&N.generateMipmaps&&O.generateMipmap(Tt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(T,N,G=null,W=null,U=0){return T.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,T=arguments[2],N=arguments[3],U=arguments[4]||0),To('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,G,W,U)},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Pt.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,Pt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var dc=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new I,Us=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oo=class extends gn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yr,yo=new I,vr=new I,Mr=new I,br=new At,vo=new At,Sm=new wt,Va=new I,Mo=new I,Ga=new I,Np=new At,wh=new At,Up=new At,pc=class extends Ce{constructor(t=new Oo){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gr(e,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new Us(n,3,0,!1)),yr.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=yr,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),Sm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-Mr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Wa(Va.set(-.5,-.5,0),Mr,o,vr,i,r),Wa(Mo.set(.5,-.5,0),Mr,o,vr,i,r),Wa(Ga.set(.5,.5,0),Mr,o,vr,i,r),Np.set(0,0),wh.set(1,0),Up.set(1,1);let a=t.ray.intersectTriangle(Va,Mo,Ga,!1,yo);if(a===null&&(Wa(Mo.set(-.5,.5,0),Mr,o,vr,i,r),wh.set(0,1),a=t.ray.intersectTriangle(Va,Ga,Mo,!1,yo),a===null))return;let c=t.ray.origin.distanceTo(yo);c<t.near||c>t.far||e.push({distance:c,point:yo.clone(),uv:ss.getInterpolation(yo,Va,Mo,Ga,Np,wh,Up,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wa(s,t,e,n,i,r){br.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(vo.x=r*br.x-i*br.y,vo.y=i*br.x+r*br.y):vo.copy(br),s.copy(t),s.x+=vo.x,s.y+=vo.y,s.applyMatrix4(Sm)}var Op=new I,Fp=new oe,Bp=new oe,l1=new I,kp=new wt,Xa=new I,Eh=new In,zp=new wt,Th=new Br,mc=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fd,this.bindMatrix=new wt,this.bindMatrixInverse=new wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(i),t.ray.intersectsSphere(Eh)!==!1&&(zp.copy(i).invert(),Th.copy(t.ray).applyMatrix4(zp),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Th)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Fp.fromBufferAttribute(i.attributes.skinIndex,t),Bp.fromBufferAttribute(i.attributes.skinWeight,t),Op.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Bp.getComponent(r);if(o!==0){let a=Fp.getComponent(r);kp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(l1.copy(Op).applyMatrix4(kp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Fo=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},gc=class extends Ve{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Qe,h=Qe,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hp=new wt,h1=new wt,xc=class s{constructor(t=[],e=[]){this.uuid=ti(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:h1;Hp.multiplyMatrices(a,e[r]),Hp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new gc(e,t,t,On,Qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fo),this.bones.push(o),this.boneInverses.push(new wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Sn=class extends Me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new wt,Vp=new wt,qa=[],Gp=new Bn,u1=new wt,bo=new Ht,So=new In,qe=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,u1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Gp.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),So.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Sr),Vp.multiplyMatrices(n,Sr),bo.matrixWorld=Vp,bo.raycast(t,qa);for(let o=0,a=qa.length;o<a;o++){let c=qa[o];c.instanceId=r,c.object=this,e.push(c)}qa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gc(new Float32Array(i*this.count),i,this.count,ju,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Os=class extends gn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_c=new I,yc=new I,Wp=new wt,wo=new Br,Ya=new In,Ah=new I,Xp=new I,Wr=class extends Ce{constructor(t=new jt,e=new Os){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)_c.fromBufferAttribute(e,i-1),yc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=_c.distanceTo(yc);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(i),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;Wp.copy(i).invert(),wo.copy(t.ray).applyMatrix4(Wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=h.getX(x),y=h.getX(x+1),v=Za(this,t,wo,c,m,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=Za(this,t,wo,c,x,p);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=l){let m=Za(this,t,wo,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Za(this,t,wo,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Za(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(_c.fromBufferAttribute(o,i),yc.fromBufferAttribute(o,r),e.distanceSqToSegment(_c,yc,Ah,Xp)>n)return;Ah.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ah);if(!(c<t.near||c>t.far))return{distance:c,point:Xp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var qp=new I,Yp=new I,Xr=class extends Wr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)qp.fromBufferAttribute(e,i),Yp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qp.distanceTo(Yp);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vc=class extends Wr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Bo=class extends gn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zp=new wt,Du=new Br,$a=new In,Ka=new I,Mc=class extends Ce{constructor(t=new jt,e=new Bo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(i),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;Zp.copy(i).invert(),Du.copy(t.ray).applyMatrix4(Zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=l.getX(g);Ka.fromBufferAttribute(u,p),$p(Ka,p,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ka.fromBufferAttribute(u,g),$p(Ka,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $p(s,t,e,n,i,r,o){let a=Du.distanceSqToPoint(s);if(a<e){let c=new I;Du.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var bc=class extends Ve{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Qe,this.minFilter=Qe,this.generateMipmaps=!1,this.needsUpdate=!0}};var kn=class extends Ve{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new At:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],r=[],o=[],a=new I,c=new wt;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Je(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function of(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ja=new I,Rh=new of,Ch=new of,Ih=new of,Sc=class extends Nu{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Ja.subVectors(i[0],i[1]).add(i[0]),l=Ja);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ja.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Rh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),Ch.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),Ih.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ch.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ih.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Rh.calc(c),Ch.calc(c),Ih.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ls=class s extends jt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},un=class s extends jt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function y(){let _=new I,E=new I,S=0,A=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,P=M*(e-t)+t;for(let B=0;B<=i;B++){let L=B/i,H=L*c+a,Z=Math.sin(H),V=Math.cos(H);E.x=P*Z,E.y=-M*n+p,E.z=P*V,u.push(E.x,E.y,E.z),_.set(Z,A,V).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-M),b.push(g++)}x.push(b)}for(let R=0;R<i;R++)for(let b=0;b<r;b++){let M=x[b][R],P=x[b+1][R],B=x[b+1][R+1],L=x[b][R+1];(t>0||b!==0)&&(h.push(M,P,L),S+=3),(e>0||b!==r-1)&&(h.push(P,B,L),S+=3)}l.addGroup(m,S,0),m+=S}function v(_){let E=g,S=new At,A=new I,R=0,b=_===!0?t:e,M=_===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let B=0;B<=i;B++){let H=B/i*c+a,Z=Math.cos(H),V=Math.sin(H);A.x=b*V,A.y=p*M,A.z=b*Z,u.push(A.x,A.y,A.z),f.push(0,M,0),S.x=Z*.5+.5,S.y=V*.5*M+.5,d.push(S.x,S.y),g++}for(let B=0;B<i;B++){let L=E+B,H=P+B;_===!0?h.push(H,H+1,L):h.push(H+1,H,L),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class s extends un{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uu=class s extends jt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new I,_=new I,E=new I;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],_),d(e[S+2],E),c(v,_,E,y)}function c(y,v,_,E){let S=E+1,A=[];for(let R=0;R<=S;R++){A[R]=[];let b=y.clone().lerp(_,R/S),M=v.clone().lerp(_,R/S),P=S-R;for(let B=0;B<=P;B++)B===0&&R===S?A[R][B]=b:A[R][B]=b.clone().lerp(M,B/P)}for(let R=0;R<S;R++)for(let b=0;b<2*(S-R)-1;b++){let M=Math.floor(b/2);b%2===0?(f(A[R][M+1]),f(A[R+1][M]),f(A[R][M])):(f(A[R][M+1]),f(A[R+1][M+1]),f(A[R+1][M]))}}function l(y){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new I;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=p(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(_,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],E=o[y+4],S=Math.max(v,_,E),A=Math.min(v,_,E);S>.9&&A<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new I,v=new I,_=new I,E=new I,S=new At,A=new At,R=new At;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),E.copy(y).add(v).add(_).divideScalar(3);let P=p(E);x(S,M+0,y,P),x(A,M+2,v,P),x(R,M+4,_,P)}}function x(y,v,_,E){E<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Fs=class s extends Uu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Bs=class s extends jt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/i,d=new I,g=new At;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,v=y,_=y+n+1,E=y+n+2,S=y+1;a.push(v,_,S),a.push(_,E,S)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var pi=class s extends jt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,f=new I,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],v=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let S=E/e;u.x=-t*Math.cos(i+S*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+S*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+_,1-v),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let v=h[m][y+1],_=h[m][y],E=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&d.push(v,_,S),(m!==n-1||c<Math.PI)&&d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ec=class s extends jt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(x,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ze=class extends gn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pn=class extends ze{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zn=class extends gn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ja(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function f1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function d1(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Kp(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function wm(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var hs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ou=class extends hs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bd,endingEnd:Bd}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case kd:r=t,a=2*e-n;break;case zd:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kd:o=t,c=2*n-e;break;case zd:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*p+(1.5+d)*x+.5*g,_=d*p-d*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+y*o[l+E]+v*o[c+E]+_*o[u+E];return r}},Fu=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Bu=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ou(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Jl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&f1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Or;var us=class extends Hn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ur;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Hn{};Tc.prototype.ValueTypeName="color";var ki=class extends Hn{};ki.prototype.ValueTypeName="number";var ku=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ge.slerpFlat(r,0,o,l-a,o,l,c);return r}},zi=class extends Hn{InterpolantFactoryMethodLinear(t){return new ku(this.times,this.values,this.getValueSize(),t)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Hn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ur;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Hn{};Hi.prototype.ValueTypeName="vector";var Ac=class{constructor(t="",e=-1,n=[],i=kg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ti(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(m1(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=d1(c);c=Kp(c,1,h),l=Kp(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ki(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let p=[],m=[];wm(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let y=0;y!==f[g].morphTargets.length;++y){let v=f[g];p.push(v.time),m.push(v.morphTarget===x?1:0)}i.push(new ki(".morphTargetInfluence["+x+"]",p,m))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Hi,d+".position",f,"pos",i),n(zi,d+".quaternion",f,"rot",i),n(Hi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function p1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return Tc;case"quaternion":return zi;case"bool":case"boolean":return us;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function m1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=p1(s.type);if(s.times===void 0){let e=[],n=[];wm(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var rs={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},zu=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},g1=new zu,Vi=class{constructor(t){this.manager=t!==void 0?t:g1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Hu=class extends Error{constructor(t,e){super(t),this.response=e}},ko=class extends Vi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=rs.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Pi[t]!==void 0){Pi[t].push({onLoad:e,onProgress:n,onError:i});return}Pi[t]=[],Pi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Pi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:_})=>{if(v)m.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,A=h.length;S<A;S++){let R=h[S];R.onProgress&&R.onProgress(E)}m.enqueue(_),y()}},v=>{m.error(v)})}}});return new Response(p)}else throw new Hu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{rs.add(t,l);let h=Pi[t];delete Pi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Pi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Pi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Vu=class extends Vi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=rs.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=No("img");function c(){h(),rs.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Rc=class extends Vi{constructor(t){super(t)}load(t,e,n,i){let r=new Ve,o=new Vu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},qr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Cc=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ph=new wt,Jp=new I,jp=new I,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jp),jp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jp),e.updateMatrixWorld(),Ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gu=class extends zo{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Fr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ic=class extends qr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Qp=new wt,Eo=new I,Lh=new I,Wu=class extends zo{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Eo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Eo),Lh.copy(n.position),Lh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Lh),n.updateMatrixWorld(),i.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Qp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qp)}},Yr=class extends qr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Xu=class extends zo{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Xu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ds=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Pc=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lc=class extends Vi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=rs.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return rs.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),rs.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});rs.add(t,c),r.manager.itemStart(t)}};var Dc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=tm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function tm(){return performance.now()}var af="\\[\\]\\.:\\/",x1=new RegExp("["+af+"]","g"),cf="[^"+af+"]",_1="[^"+af.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",cf),v1=/(WCOD+)?/.source.replace("WCOD",_1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),b1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),S1=new RegExp("^"+y1+v1+M1+b1+"$"),w1=["material","materials","bones","map"],qu=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(t){let e=S1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);w1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=qu;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ub=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Be=8,ii=1.6,Rt=15;var zc=s=>s==="day"||s==="city"?s:"day",E1=[[-130,0,-205],[0,0,-207],[120,0,-203],[215,2,-185],[272,6,-115],[282,9,-10],[258,8,85],[185,3,128],[95,0,108],[40,0,40],[-32,0,18],[-82,0,78],[-92,0,170],[-150,0,232],[-240,0,222],[-296,0,150],[-306,0,40],[-306,0,-80],[-270,0,-175],[-205,0,-204]],T1=[[-200,0,-150],[0,2,-175],[200,6,-150],[285,10,-60],[265,13,60],[180,9,125],[100,4,95],[35,2,150],[60,6,240],[-40,11,285],[-185,8,235],[-265,4,120],[-235,1,10],[-285,0,-85]];function Vn(s,t,e){let n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)}var kc=class{constructor(t="day"){this.load(t)}load(t){this.map=t,this.botLine=null;let e=(t==="city"?E1:T1).map(([h,u,f])=>new I(h,u,f));this.curve=new Sc(e,!0,"centripetal"),this.length=this.curve.getLength();let n=this.N=Math.round(this.length/1.5);this.seg=this.length/n,this.pts=this.curve.getSpacedPoints(n).slice(0,n),this.tan=[],this.side=[];for(let h=0;h<n;h++){let u=this.pts[(h-1+n)%n],f=this.pts[(h+1)%n],d=new I(f.x-u.x,0,f.z-u.z).normalize();this.tan.push(d),this.side.push(new I(d.z,0,-d.x))}let i=h=>Math.atan2(h.x,h.z);this.curv=[];for(let h=0;h<n;h++){let u=i(this.tan[(h+3)%n])-i(this.tan[(h-3+n)%n]);this.curv.push(Math.atan2(Math.sin(u),Math.cos(u))/(6*this.seg))}this.corner=this.curv.map((h,u)=>{let f=0;for(let d=-14;d<=14;d++)f=Math.max(f,Math.abs(this.curv[(u+d+n)%n]));return Vn(1/110,1/55,f)});let r=1/0,o=-1/0,a=1/0,c=-1/0,l=1/0;for(let h of this.pts)r=Math.min(r,h.x),o=Math.max(o,h.x),a=Math.min(a,h.z),c=Math.max(c,h.z),l=Math.min(l,h.y);this.bounds={minX:r,maxX:o,minZ:a,maxZ:c},this.cx=(r+o)/2,this.cz=(a+c)/2,this.groundY=l-.6}at(t,e,n=0){let i=this.pts[t],r=this.side[t];return new I(i.x+r.x*e,i.y+n,i.z+r.z*e)}isCurb(t){return this.corner[t]>.3}project(t,e,n=-1){let i=this.N,r=0,o=1/0;if(n>=0)for(let m=-30;m<=30;m++){let y=(n+m+i)%i,v=this.pts[y],_=(v.x-t)**2+(v.z-e)**2;_<o&&(o=_,r=y)}(n<0||o>900)&&({best:r,bd:o}=this.nearestGlobal(t,e));let a=this.pts[r],c=this.tan[r],l=this.side[r],h=t-a.x,u=e-a.z,f=h*c.x+u*c.z,d=h*l.x+u*l.z,g=this.pts[(r+1)%i],x=this.pts[(r-1+i)%i],p=(g.y-x.y)/(2*this.seg);return{i:r,off:d,along:f,y:a.y+p*f,slope:p,t:c,s:l}}nearestGlobal(t,e){let n=this.N,i=0,r=1/0;for(let a=0;a<n;a+=4){let c=this.pts[a],l=(c.x-t)**2+(c.z-e)**2;l<r&&(r=l,i=a)}let o=i;for(let a=-4;a<=4;a++){let c=(o+a+n)%n,l=this.pts[c],h=(l.x-t)**2+(l.z-e)**2;h<r&&(r=h,i=c)}return{best:i,bd:r}}gridPose(t){let e=Math.floor(t/2),n=t%2,i=8+e*9,r=(-Math.round(i/this.seg)%this.N+this.N)%this.N,o=this.tan[r];return{pos:this.at(r,n?3.4:-3.4,0),yaw:Math.atan2(o.x,o.z),i:r}}ranges(t){let e=this.N,n=[],i=-1;for(let r=0;r<=e;r++){let o=r<e&&t(r);o&&i<0&&(i=r),!o&&i>=0&&(n.push([i,r-i]),i=-1)}return n}};var J={skyTop:684e3,skyMid:3120372,skyLow:11132152,cloud:16777215,road:6053734,roadDark:5461597,shoulder:8092798,apron:8685452,pave:13882059,paveDark:12763837,line:16777215,center:16762394,ink:1843760,red:14689838,white:16250092,rail:13226198,railDark:9279392,grass:7320124,grassDark:5215794,grassDry:10730828,verge:8700743,sand:15126419,rock:9667183,rockDark:7562840,snow:16514559,water:1688518,waterDeep:826804,poplar:4165423,poplarLight:6073141,trunk:8016435,pine:2914885,bush:5742902,wallA:15979914,wallB:15774860,wallC:16181968,wallD:15044460,roof:11883066,window:2785175,frame:4481164,door:9065008,dome:1484725,tile:1929144,green:3116878};function A1(s){return()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function wn(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ks(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return(wn(e,n)*(1-o)+wn(e+1,n)*o)*(1-a)+(wn(e,n+1)*(1-o)+wn(e+1,n+1)*o)*a}var Em=new Map;function Hc(s){let t=Em.get(s);return t||Em.set(s,t=new lt(s)),t}var ps=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,i,r=1){let o=Hc(i);this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let a=0;a<3;a++)this.c.push(o.r*r,o.g*r,o.b*r)}quad(t,e,n,i,r,o=1){this.tri(t,e,n,r,o),this.tri(t,n,i,r,o)}box(t,e,n,i,r,o,a,c,l=c){let h=t(e,i,o),u=t(n,i,o),f=t(n,i,a),d=t(e,i,a),g=t(e,r,o),x=t(n,r,o),p=t(n,r,a),m=t(e,r,a);this.quad(d,f,p,m,c),this.quad(u,h,g,x,c),this.quad(f,u,x,p,c),this.quad(h,d,m,g,c),this.quad(m,p,x,g,l)}lathe(t,e,n,i,r=0){let o=(a,c)=>{let[l,h]=n[a],u=(c+a%2*r)/e*Math.PI*2;return t(Math.cos(u)*l,h,Math.sin(u)*l)};for(let a=0;a<n.length-1;a++)for(let c=0;c<e;c++){let l=o(a,c),h=o(a,c+1),u=o(a+1,c+1),f=o(a+1,c),d=typeof i=="function"?i(a,c):i;n[a][0]>.001&&this.tri(l,f,h,d),n[a+1][0]>.001&&this.tri(h,f,u,d)}}mesh(t){let e=new jt;e.setAttribute("position",new kt(this.p,3)),e.setAttribute("color",new kt(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere();let n=new Ht(e,t);return n.matrixAutoUpdate=!1,n}},Tm=14,Kr=2,Vc=class{constructor(t,e,n){this.track=t,this.sunDir=n,this.rnd=A1(20261218),this.mat=new zn({vertexColors:!0}),this.chunks=Array.from({length:Tm},()=>new ps),this.shade=new ps,this.groundY=Math.min(...t.pts.map(o=>o.y))-.6,this.lake={x:-72,z:2,r:92,y:this.groundY-1.2},this.taken=[],this.road(),this.rails(),this.signs(),this.start(),this.lamps(),this.skidArt(),this.bazaar(),this.village(),this.madrasa(),this.rocks(),this.trees();let i=[...this.chunks.map(o=>o.mesh(this.mat)),this.ground()];for(let o of i)o.receiveShadow=!0;e.add(...i,this.water(),this.mountains(),this.sky(),this.clouds());let r=this.shade.mesh(new Dt({color:1318972,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,stencilWrite:!0,stencilFunc:dm,stencilRef:0,stencilZPass:fm}));r.renderOrder=1,e.add(r),this.chunks=this.shade=null}chunk(t){let e=this.track.N;return this.chunks[Math.floor((t%e+e)%e/e*Tm)]}v(t,e,n=0){let i=this.track.N,r=(t%i+i)%i,o=this.track.pts[r],a=this.track.side[r];return[o.x+a.x*e,o.y+n,o.z+a.z*e]}frame(t,e,n=0,i=0){let r=this.track.N,o=(t%r+r)%r,a=this.v(o,e,n),c=this.track.side[o],l=-Math.sign(e)||1,h=Math.cos(i),u=Math.sin(i),f=c.x*l,d=c.z*l,g=f*h+d*u,x=d*h-f*u;return(p,m,y)=>[a[0]+x*p+g*y,a[1]+m,a[2]-g*p+x*y]}free(t,e,n,i=Rt+3){return Math.sqrt(this.track.nearestGlobal(t,e).bd)<i+n?!1:this.taken.every(([r,o,a])=>(r-t)**2+(o-e)**2>(a+n)**2)}paved(t){let e=this.track,n=e.N,i=(t%n+n)%n;if(i<196||i>n-34)return!0;for(let r=-24;r<=24;r+=8)if(e.corner[(i+r+n)%n]>.3)return!0;return!1}curb(t){let e=this.track.N;return this.track.isCurb((t%e+e)%e)}road(){let{N:t}=this.track,e=Be,n=Be+ii,i=[-27,-19.5,-Rt-.6,-12.2,-n,-e,-e+.35,-e+.7,-4.25,-4,-.42,-.16,.16,.42,4,4.25,e-.7,e-.35,e,n,12.2,Rt+.6,19.5,27],r=(c,l)=>{let h=Math.abs(c);return h===n&&this.curb(l)?.1:h>26?-5.5:h>19?-.5:h>Rt?-.3:h>n-.01?-.02:0},o=(c,l,h)=>{let u=Math.abs(c);return u>Rt?[u>19.5?J.grassDark:J.grass,.94+wn(l,Math.sign(c)*3)*.12]:u>n&&this.paved(h)?u<12.2?[J.apron,1]:[l%2?J.pave:J.paveDark,1]:u>n?[J.verge,.95+wn(l,Math.sign(c))*.1]:u>e?this.curb(h)?[l%2?J.red:J.white,1]:[J.shoulder,1]:u>e-.7&&u<e-.35?[J.line,1]:u>4&&u<4.25?[l%4<2?J.line:J.road,1]:u>.16&&u<.42?[J.center,1]:[u>1&&u<3.9?J.road:J.roadDark,1]},a=Math.floor(t/Kr);for(let c=0;c<a;c++){let l=c*Kr,h=c===a-1?t:l+Kr,u=this.chunk(l);for(let f=0;f<i.length-1;f++){let d=i[f],g=i[f+1],[x,p]=o((d+g)/2,c,l);u.quad(this.v(l,d,r(d,l)),this.v(h,d,r(d,h)),this.v(h,g,r(g,h)),this.v(l,g,r(g,l)),x,p)}}}rails(){let{N:t}=this.track,e=[[.14,.42],[-.04,.6],[.06,.72],[-.04,.84],[.14,1.02]];for(let n of[-1,1])for(let i=0;i<t;i+=Kr*2){let r=Math.min(t,i+Kr*2),o=this.chunk(i),a=n*Rt,c=this.curb(i)?i/(Kr*2)%2?J.red:J.white:J.rail,l=(h,u,f,d,g,x,p)=>{let m=this.v(i,a+n*h,u),y=this.v(r,a+n*h,u),v=this.v(r,a+n*f,d),_=this.v(i,a+n*f,d);n>0===g?o.quad(m,y,v,_,x,p):o.quad(m,_,v,y,x,p)};for(let h=0;h<e.length-1;h++)l(...e[h],...e[h+1],!0,c,h%2?.8:1);l(.15,.4,.15,1.03,!1,J.railDark,1),o.box(this.frame(i,a+n*.25),-.08,.08,-.6,.95,-.08,.08,J.railDark)}}signs(){let t=this.track;for(let[e,n]of t.ranges(i=>t.corner[i]>.3)){let i=0;for(let a=e;a<e+n;a++)Math.abs(t.curv[a])>Math.abs(i)&&(i=t.curv[a]);let r=i>0,o=r?-1:1;for(let a=0;a<5;a++)this.arrow(e-2+a*8,o*(Rt+2.6),r);for(let a of[-1,1])this.arrow(e-34,a*(Rt+2.2),r);for(let a=0;a<4;a++){let c=this.frame(e-14+a*2,o*(Rt+1.1),-.3);this.chunk(e).lathe(c,8,[[.55,0],[.6,.45],[.6,.85],[.55,1.3],[0,1.32]],l=>l===1?J.white:J.center)}}}arrow(t,e,n){let i=this.track.N,r=(t%i+i)%i,o=this.track.tan[r],a=this.track.side[r],c=this.v(r,e,-.3),l=this.chunk(t),h=-o.x-a.x*Math.sign(e)*.35,u=-o.z-a.z*Math.sign(e)*.35,f=Math.hypot(h,u);h/=f,u/=f;let d=(L,H,Z)=>[c[0]+u*L+h*Z,c[1]+H,c[2]-h*L+u*Z],g=2.1,x=1.7,p=5;this.taken.push([c[0],c[2],2.2]);for(let L of[-g*.72,g*.72])l.box(d,L-.11,L+.11,-.8,p-.2,-.32,-.12,J.railDark);l.box(d,-g,g,x,p,-.1,.06,10134701),l.quad(d(-g+.1,x+.1,.09),d(g-.1,x+.1,.09),d(g-.1,p-.1,.09),d(-g+.1,p-.1,.09),J.white,2);let m=n?-1:1,y=x+.45,v=(L,H)=>d(L*m,y+H,.14),_=(L,H,Z,V)=>m>0?l.quad(L,H,Z,V,J.red,1.4):l.quad(V,Z,H,L,J.red,1.4);_(v(-1.4,0),v(-.75,0),v(-.75,.7),v(-1.4,.7));let E=.05,S=.7,A=1.45,R=.8;for(let L=0;L<4;L++){let H=Math.PI-L*Math.PI/8,Z=Math.PI-(L+1)*Math.PI/8,V=Math.cos(H),et=Math.sin(H),k=Math.cos(Z),K=Math.sin(Z);_(v(E+A*V,S+A*et),v(E+R*V,S+R*et),v(E+R*k,S+R*K),v(E+A*k,S+A*K))}_(v(E,S+R),v(E+.45,S+R),v(E+.45,S+A),v(E,S+A));let b=v(E+.45,S+R-.4),M=v(E+1.4,S+(R+A)/2),P=v(E+.45,S+A+.4);m>0?l.tri(b,M,P,J.red,1.4):l.tri(P,M,b,J.red,1.4);let B=(L,H)=>this.drop(c[0]+u*L,c[2]-h*L,H);this.shadowPoly([B(-g,x),B(g,x),B(g,p),B(-g,p)])}lamps(){for(let e=8,n=0;e<this.track.N-6;e+=22,n++){let i=n%2?1:-1,r=this.chunk(e),o=this.frame(e,i*(Rt+.9),-.3),a=o(0,0,0);this.taken.push([a[0],a[2],.5]),r.lathe(o,5,[[.16,-.6],[.09,8.4]],J.railDark),r.box(o,-.07,.07,8.4-.12,8.4,0,2.6,J.railDark),r.box(o,-.16,.16,8.4-.3,8.4-.1,2,3.1,J.white)}}skidArt(){let t=this.track,e=this.rnd,n=t.N,i=(r,o,a)=>{for(let c of[-.82,.82])for(let l=0;l<o;l+=2){let h=r+l,u=r+l+2,f=p=>.14*Math.min(1,p/8,(o-p)/8)+.02,d=(p,m)=>this.v(p,m,.05),g=a(l/o)+c,x=a((l+2)/o)+c;this.shadowPoly([d(h,g-f(l)),d(u,x-f(l+2)),d(u,x+f(l+2)),d(h,g+f(l))])}};for(let[r,o]of t.ranges(a=>t.corner[a]>.3)){let a=0;for(let l=r;l<r+o;l++)Math.abs(t.curv[l])>Math.abs(a)&&(a=t.curv[l]);let c=Math.sign(a);for(let l=0;l<3;l++){let h=-c*(2+e()*4.5),u=c*(1+e()*5),f=-c*(1+e()*5),d=Math.floor(e()*26);i(r-22+d,44+Math.floor(e()*26),g=>g<.5?h+(u-h)*Vn(0,.5,g):u+(f-u)*Vn(.5,1,g))}}for(let r=0;r<6;r++)i(n-34+r*6,14+Math.floor(e()*10),()=>r%2?3.4:-3.4)}start(){let t=this.chunk(0),e=14,n=(Be*2-1.4)/e,i=this.track.tan[0],r=(l,h)=>{let u=this.v(0,h,.03);return[u[0]+i.x*l*n,u[1],u[2]+i.z*l*n]};for(let l=0;l<3;l++)for(let h=0;h<e;h++){let u=-Be+.7+h*n;t.quad(r(l,u),r(l+1,u),r(l+1,u+n),r(l,u+n),(l+h)%2?J.ink:J.white)}let o=this.frame(1,1e-4),a=7.4,c=Rt+1.4;for(let l of[-1,1])t.box(o,-.9,.9,-.5,a+2,l*c-.7,l*c+.7,J.red),t.box(o,-1.2,1.2,-.5,1.2,l*c-1,l*c+1,J.white);t.box(o,-.7,.7,a,a+2,-c,c,J.red);for(let l of[-.75,.75])for(let h=0;h<20;h++)for(let u=0;u<2;u++){let f=-7+h*.7,d=a+.3+u*.7,g=(h+u)%2?J.ink:J.white,x=[o(l,d,f),o(l,d,f+.7),o(l,d+.7,f+.7),o(l,d+.7,f)];l>0&&x.reverse(),t.quad(...x,g)}for(let l of[-1,1])this.flag(t,o,0,a+2,l*(c-.2),l>0?J.center:J.dome);for(let l of[-9,-5,5,9])this.flag(t,o,0,a+2,l,J.white);this.startPos=new I(...this.v(0,0))}flag(t,e,n,i,r,o){t.box(e,n-.06,n+.06,i,i+2.6,r-.06,r+.06,J.railDark);let a=e(n,i+2.6,r),c=e(n,i+1.5,r),l=e(n-.4,i+2.1,r+1.9);t.tri(a,c,l,o),t.tri(l,c,a,o)}house(t,e,n,i,r,o,a={}){let c=this.chunk(t),l=this.frame(t,e,-.5,a.turn||0),h=l(0,0,0),u=3.1,f=r*u+.5,d=n/2,g=i/2;if(!this.free(h[0],h[2],Math.max(d,g)*.9,Rt+1))return;if(this.taken.push([h[0],h[2],Math.hypot(d,g)*.8]),c.box(l,-d,d,-4,f,-g,g,o),c.box(l,-d-.08,d+.08,-4,.9,-g-.08,g+.08,12167829),a.gable){let y=f+i*.28,v=f-.05,_=l(-d-.5,v,g+.5),E=l(d+.5,v,g+.5),S=l(d+.5,v,-g-.5),A=l(-d-.5,v,-g-.5),R=l(-d-.5,y,0),b=l(d+.5,y,0);c.quad(_,E,b,R,a.roof||J.roof),c.quad(S,A,R,b,a.roof||J.roof),c.tri(E,S,b,o),c.tri(A,_,R,o),c.quad(E,_,A,S,9071184)}else c.box(l,-d-.35,d+.35,f,f+.45,-g-.35,g+.35,a.roof||J.frame,13616820);let x=(m,y,v,_,E,S)=>{let A=(R,b,M)=>c.quad(m(y-_/2-R,v-R,b),m(y+_/2+R,v-R,b),m(y+_/2+R,v+E+R,b),m(y-_/2-R,v+E+R,b),M);A(.16,.06,J.frame),A(0,.12,S)};[[(m,y,v)=>l(m,y,g+v),n],[(m,y,v)=>l(d+v,y,-m),i],[(m,y,v)=>l(-d-v,y,m),i]].forEach(([m,y],v)=>{let _=Math.max(1,Math.floor(y/3));for(let E=0;E<_;E++)for(let S=0;S<r;S++){let A=(E-(_-1)/2)*(y/_);v===0&&S===0&&E===_>>1?x(m,A,.95,1.4,1.9,J.door):x(m,A,1.35+S*u,1.2,1.4,wn(E+t,S)>.8?9426656:J.window)}}),this.shadowBox(l,d,g,f)}stall(t,e,n){let i=this.chunk(t),r=this.frame(t,e,-.4),o=r(0,0,0);if(!this.free(o[0],o[2],1.2,Rt+.6))return;this.taken.push([o[0],o[2],2.6]);let a=2.6,c=1.6;for(let f of[-a,a])for(let d of[-c,c])i.box(r,f-.07,f+.07,-1,d>0?2.5:3.2,d-.07,d+.07,J.trunk);let l=8,h=(a*2+.6)/l;for(let f=0;f<l;f++){let d=-a-.3+f*h,g=f%2?J.white:n,x=r(d,2.45,c+.6),p=r(d+h,2.45,c+.6),m=r(d+h,3.3,-c-.2),y=r(d,3.3,-c-.2);i.quad(x,p,m,y,g),i.quad(y,m,p,x,g,.6),i.quad(r(d,2.1,c+.62),r(d+h,2.1,c+.62),p,x,g)}i.box(r,-a,a,-1,1,.3,c,12157512,9067568);let u=[15763996,J.red,16043807,7058734,8138618];for(let f=0;f<5;f++){let d=-a+.55+f*1.02;i.lathe((g,x,p)=>r(d+g,1+x,.95+p),6,[[.46,0],[.34,.25],[0,.42]],u[(f+t)%5])}this.shadowBox(r,a,c,2.9)}bazaar(){let t=[J.wallA,J.wallB,J.wallC,J.wallD],e=[J.red,J.dome,J.center,J.green],n=this.rnd;this.taken.push([...this.madrasaAt(),27]);for(let r of[-1,1]){let o=r>0?1:0;for(let a=14,c=0;a<190;a+=9,c++)this.house(a,r*(Rt+12),11+n()*2,9,1+Math.floor(n()*3),t[(c+o*2)%4],{gable:n()>.6,roof:n()>.5?J.roof:J.frame});for(let a=20,c=0;a<180;a+=6,c++)c%4!==3&&this.stall(a,r*(Rt+3.2),e[(c+o)%4])}let i=[J.red,J.center,J.white,J.dome,J.green];for(let r of[34,62,90,118,146]){let o=this.chunk(r),a=22,c=Rt+1,l=this.frame(r,1e-4);for(let u of[-1,1])o.box(l,-.12,.12,-.8,8,u*c-.12,u*c+.12,J.trunk);let h=u=>{let f=u/a*2-1;return[f*c,6.3+f*f*1.6]};for(let u=0;u<a;u++){let[f,d]=h(u),[g,x]=h(u+1),p=l(0,d,f),m=l(0,x,g),y=l(0,(d+x)/2-1,(f+g)/2);o.tri(p,y,m,i[u%5]),o.tri(m,y,p,i[u%5])}}}village(){let t=[J.wallC,J.wallA,J.wallD,J.wallB],e=this.rnd;for(let[n,i,r]of[[405,490,15],[520,600,16],[700,800,19],[980,1060,18]])for(let o=n,a=0;o<i;o+=r,a++)for(let c of[-1,1])e()>.78||this.house(o+Math.floor(e()*5),c*(Rt+11+e()*7),8+e()*4,7+e()*2,e()>.45?2:1,t[(a+(c>0?1:0))%4],{gable:e()>.3,turn:(e()-.5)*.3})}madrasaAt(){let t=this.v(150,-(Rt+34));return[t[0],t[2]]}madrasa(){let t=this.chunk(150),e=this.frame(150,-(Rt+34),-1.2),n=15784358,i=14270604,r=1200254;t.box(e,-21,21,-5,9,-9,7,n,i),t.box(e,-21.3,21.3,8.6,9.8,-9.3,7.3,J.tile,i),t.box(e,-8,8,-5,18,-5,8.5,n,i),t.box(e,-8.3,8.3,17,18.6,-5.3,8.8,J.tile,i);let o=(c,l,h,u,f)=>{let d=[[-l,0],[l,0],[l,h*.55],[l*.8,h*.76],[l*.4,h*.92],[0,h],[-l*.4,h*.92],[-l*.8,h*.76],[-l,h*.55]].map(([g,x])=>e(c+g,x,u));for(let g=1;g<d.length-1;g++)t.tri(d[0],d[g],d[g+1],f)};t.quad(e(-6.8,0,8.6),e(6.8,0,8.6),e(6.8,16,8.6),e(-6.8,16,8.6),J.tile),o(0,5.6,14.6,8.72,J.center),o(0,5.1,14,8.84,r),o(0,2,5,8.96,J.door);for(let c of[-17,-12.5,12.5,17])o(c,1.75,6.8,7.12,J.tile),o(c,1.4,6.2,7.24,r);let a=(c,l,h,u)=>{let f=(d,g,x)=>e(c+d,h+g,l+x);t.lathe(f,12,[[u*.92,-2],[u*.92,1.4]],(d,g)=>g%2?J.tile:n),t.lathe(f,12,[[u,1.4],[u*1.08,3],[u*.98,u*.75+1],[u*.66,u*1.1+1],[u*.25,u*1.36+1],[0,u*1.5+1]],(d,g)=>g%2?J.dome:2079172),t.lathe(f,4,[[.16,u*1.45+1],[.05,u*1.5+4]],J.center)};a(0,-3,19.5,6.4),a(-15,-1,10.5,3.6),a(15,-1,10.5,3.6);for(let c of[-24,24]){let l=(h,u,f)=>e(c+h,u,4+f);t.lathe(l,8,[[2.1,-5],[1.7,10],[1.5,23]],(h,u)=>(h+u)%2?n:14926984),t.lathe(l,8,[[1.5,23],[2.2,24],[2.2,25],[1.4,25.2],[1.4,27.4]],h=>h<3?J.tile:n),t.lathe(l,8,[[1.7,27.4],[1.3,29.2],[0,31]],J.dome)}}rocks(){let t=this.track,e=this.rnd,n=(i,r,o)=>{let a=this.v(i,r),c=a[0],l=a[2];if(!this.free(c,l,o*1.15,Rt+1.5))return;this.taken.push([c,l,o*.8]);let h=a[1]-1.5-o*.15,u=e()*9,f=o*(.9+e()*.9),d=(g,x,p)=>{let m=.82+ks(g*.9+u,p*.9+x)*.4;return[c+g*m,h+x,l+p*m]};this.chunk(i).lathe(d,7,[[o,-3],[o*.95,f*.35],[o*.7,f*.75],[o*.3,f],[0,f*1.02]],(g,x)=>g>1?J.grass:(g+x)%2?J.rock:J.rockDark,.5)};for(let[i,r]of[[215,390],[600,700],[820,960],[1070,1150]])for(let o=i;o<r;o+=5)e()>.25&&n(o,Rt+8+e()*5,4+e()*5);for(let i=0;i<t.N;i+=23)n(i,(e()>.5?1:-1)*(Rt+8+e()*14),1.6+e()*2)}trees(){let t=this.rnd;for(let[e,n,i]of[[195,400,[-1]],[400,490,[1,-1]],[560,660,[1]],[700,960,[-1,1]],[1070,1185,[1,-1]]])for(let r=e;r<n;r+=7)for(let o of i)t()>.12&&this.tree(r,o*(Rt+3.6+t()*1.2),"poplar",9+t()*5);for(let e=0;e<this.track.N;e+=5)for(let n of[-1,1]){if(t()>.55)continue;let i=t();this.tree(e,n*(Rt+5+t()*t()*70),i<.35?"pine":i<.6?"poplar":i<.8?"round":"bush",5+t()*5)}}tree(t,e,n,i){let[r,,o]=this.v(t,e),a=this.rnd,c=this.lake;if(!this.free(r,o,n==="bush"?.8:1.1,Rt+1.2)||Math.hypot(r-c.x,o-c.z)<c.r+14)return;this.taken.push([r,o,1]);let l=this.height(r,o),h=this.chunk(t),u=a()*6.28,f=Math.cos(u),d=Math.sin(u),g=(p,m,y)=>[r+p*f-y*d,l+m,o+p*d+y*f];if(n==="bush"){let p=.9+a()*.9;h.lathe(g,6,[[p,-.3],[p*1.15,p*.55],[p*.6,p*1.25],[0,p*1.4]],(m,y)=>y%2?J.bush:J.grassDark,.5);return}h.lathe(g,5,[[.34,-1],[.26,i*.3]],J.trunk);let x;if(n==="poplar"){let p=a()>.5?J.poplar:J.poplarLight;x=i*.1,h.lathe(g,6,[[x*.45,i*.12],[x,i*.3],[x*1.02,i*.52],[x*.7,i*.78],[0,i]],(m,y)=>(m+y)%3?p:J.poplar,.5)}else if(n==="pine"){x=i*.24;for(let p=0;p<3;p++)h.lathe(g,6,[[.1,i*(.24+p*.23)],[x*(1-p*.26),i*(.2+p*.23)],[0,i*(.56+p*.22)]],p%2?3443280:J.pine)}else x=i*.34,h.lathe(g,7,[[x*.55,i*.28],[x,i*.5],[x*.85,i*.78],[x*.4,i*.97],[0,i]],(p,m)=>(p+m)%2?J.bush:J.poplarLight,.5);this.shadowTree(r,o,x,i)}drop(t,e,n){let i=this.sunDir,r=n/i.y,o=t-i.x*r,a=e-i.z*r,c=this.track.project(o,a),l=Math.abs(c.off);if(l>19)return null;let h=l>Be+ii?Math.min(.3,(l-Be-ii)/6*.28):0;return[o,c.y-h+.07,a]}shadowPoly(t){if(t.some(n=>!n))return;let e=[0,0,0];for(let n of t)n.forEach((i,r)=>e[r]+=i/t.length);for(let n=0;n<t.length;n++){let i=t[n],r=t[(n+1)%t.length];(i[2]-e[2])*(r[0]-e[0])-(i[0]-e[0])*(r[2]-e[2])>0?this.shade.tri(e,i,r,16777215):this.shade.tri(e,r,i,16777215)}}shadowTree(t,e,n,i){let r=this.sunDir,o=Math.hypot(r.x,r.z),a=-r.z/o*n,c=r.x/o*n,l=[[.12,.45],[.3,1],[.52,1.02],[.78,.7],[1,.05]],h=([u,f],d)=>this.drop(t+a*f*d,e+c*f*d,i*u);for(let u=0;u<l.length-1;u++)this.shadowPoly([h(l[u],1),h(l[u+1],1),h(l[u+1],-1),h(l[u],-1)])}shadowBox(t,e,n,i){for(let[r,o]of[[[-e,n],[e,n]],[[e,n],[e,-n]],[[-e,-n],[-e,n]]])for(let a=0;a<5;a++)for(let c=0;c<3;c++){let l=(g,x)=>{let p=t(r[0]+(o[0]-r[0])*g,0,r[1]+(o[1]-r[1])*g);return this.drop(p[0],p[2],x)},h=c/3,u=(c+1)/3,f=i*a/5,d=i*(a+1)/5;this.shadowPoly([l(h,f),l(u,f),l(u,d),l(h,d)])}}inside(t,e){let n=this.track.pts,i=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r],c=n[o];a.z>e!=c.z>e&&t<(c.x-a.x)*(e-a.z)/(c.z-a.z)+a.x&&(i=!i)}return i}terrain(t,e){let{best:n,bd:i}=this.track.nearestGlobal(t,e),r=Math.sqrt(i),o=this.lake,a=this.groundY+ks(t*.02,e*.02)*5;this.inside(t,e)||(a+=Vn(50,330,r)*(46+ks(t*.011+5,e*.011)*60));let c=Math.hypot(t-o.x,e-o.z)-(o.r+(ks(t*.03,e*.03)-.5)*34),l=Vn(-6,45,c);a=a*l+(o.y+1.6)*(1-l)-(1-Vn(-14,8,c))*6;let h=Vn(Rt+14,Rt+62,r);return(this.track.pts[n].y-3.2)*(1-h)+a*h}height(t,e){let n=this.track.project(t,e),i=Math.abs(n.off),r=i>27?-99:n.y-(i<19.5?.45:.5+(i-19.5)/7.5*5);return Math.max(r,this.terrain(t,e)-.5)}ground(){let t=new ps,e=18,n=48,i=this.track.cx-n*e/2,r=this.track.cz-n*e/2,o=[],a=this.lake;for(let l=0;l<=n;l++)for(let h=0;h<=n;h++){let u=i+h*e+(wn(h,l)-.5)*e*.5,f=r+l*e+(wn(l,h+7)-.5)*e*.5;o.push([u,this.terrain(u,f),f])}let c=(l,h,u)=>{let f=(l[1]+h[1]+u[1])/3,d=(l[0]+h[0]+u[0])/3,g=(l[2]+h[2]+u[2])/3,x=Math.max(l[1],h[1],u[1])-Math.min(l[1],h[1],u[1]),p=ks(d*.025+3,g*.025),m=p>.66?J.grassDry:p>.42?J.grass:J.grassDark;Math.hypot(d-a.x,g-a.z)<a.r+40&&f<a.y+2?m=J.sand:x>13&&(m=wn(d,g)>.5?J.rock:J.rockDark),t.tri(l,h,u,m)};for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=l*(n+1)+h,f=o[u],d=o[u+1],g=o[u+n+2],x=o[u+n+1];(h+l)%2?(c(f,x,d),c(d,x,g)):(c(f,x,g),c(f,g,d))}return t.mesh(this.mat)}water(){let t=new ps,e=this.lake,n=26,i=[0,.35,.62,.84,1],r=(o,a)=>{let c=a%n/n*6.2832+o%2*.12,l=i[o]*(e.r+26);return[e.x+Math.cos(c)*l,e.y+(o&&o<4?(wn(a%n,o)-.5)*.5:0),e.z+Math.sin(c)*l]};for(let o=0;o<i.length-1;o++)for(let a=0;a<n;a++){let c=l=>wn(a+l*31,o)>.5?J.water:o<2?J.waterDeep:2872015;t.tri(r(o,a),r(o+1,a+1),r(o+1,a),c(0)),o&&t.tri(r(o,a),r(o,a+1),r(o+1,a+1),c(1))}return t.mesh(this.mat)}mountains(){let t=new ps,e=84,{cx:n,cz:i}=this.track,r=[372,450,550,670,820,1e3],o=[-60,66,132,176,96,-20],a=[0,.22,.62,1,.3,0],c=[[-.1,.24,290],[.9,.12,120],[1.75,.16,190],[2.6,.13,130],[3.6,.17,210],[4.5,.12,120],[5.4,.14,160]],l=(u,f)=>{let d=f%e,g=(d+u%2*.5)/e*6.2832,x=r[u]*(.96+wn(d,u)*.08),p=o[u]*(.45+ks(d*.55,u*.9+2)*1.05);for(let[m,y,v]of c)p+=v*a[u]*Math.max(0,1-Math.abs(Math.atan2(Math.sin(g-m),Math.cos(g-m)))/y);return[n+Math.cos(g)*x,this.groundY+p,i+Math.sin(g)*x]},h=(u,f,d)=>{let g=(u[1]+f[1]+d[1])/3+(wn(u[0],f[2])-.5)*44;t.tri(u,f,d,g>205?J.snow:g>150?9410477:g>92?J.rock:g>62?8231498:J.grassDark)};for(let u=0;u<r.length-1;u++)for(let f=0;f<e;f++){let d=l(u,f),g=l(u,f+1),x=l(u+1,f+1),p=l(u+1,f);u%2?(h(d,g,x),h(d,x,p)):(h(d,g,p),h(g,x,p))}return t.mesh(this.mat)}sky(){let t=new pi(2400,24,14),e=t.attributes.position,n=[],i=new lt,r=Hc(J.skyTop),o=Hc(J.skyMid),a=Hc(J.skyLow);for(let l=0;l<e.count;l++){let h=e.getY(l)/2400;h<.25?i.copy(a).lerp(o,Vn(0,.25,h)):i.copy(o).lerp(r,Vn(.25,.75,h)),n.push(i.r,i.g,i.b)}t.setAttribute("color",new kt(n,3));let c=new Ht(t,new Dt({vertexColors:!0,side:je,fog:!1,depthWrite:!1}));return c.position.set(this.track.cx,0,this.track.cz),c.renderOrder=-10,c.frustumCulled=!1,c}clouds(){let t=new ps,e=this.rnd,{cx:n,cz:i}=this.track;for(let r=0;r<15;r++){let o=r/15*6.2832+e()*.3,a=900+e()*500,c=n+Math.cos(o)*a,l=i+Math.sin(o)*a,h=330+e()*260,u=50+e()*60;for(let f=-1;f<=1;f++){let d=u*(f?.62:1),g=-Math.sin(o)*f*u*1.05,x=Math.cos(o)*f*u*1.05,p=e()*9,m=(y,v,_)=>{let E=.8+ks(y*.05+p,_*.05)*.5;return[c+g+y*E,h+v,l+x+_*E]};t.lathe(m,7,[[0,-d*.16],[d*.85,-d*.12],[d,d*.12],[d*.6,d*.46],[0,d*.58]],J.cloud,.5)}}return t.mesh(new zn({vertexColors:!0,fog:!1,emissive:12570848,emissiveIntensity:.75}))}};var lf=8,Am=16757850,R1=10473727,C1=2285823;var Gc=16722486,hf=16753178,Rm=["NITRO","\u0427\u041E\u0419\u0425\u041E\u041D\u0410","\u041C\u041E\u0422\u041E\u0420","\u0425\u041E\u0422\u0415\u041B","\u0414\u0420\u0418\u0424\u0422","\u041A\u0410\u0424\u0415 24","\u0422\u0423\u0420\u0411\u041E","\u0421\u041E\u0417","\u041A\u0418\u041D\u041E","\u041F\u0410\u041C\u0418\u0420","SPEED","\u0414\u0423\u0428\u0410\u041D\u0411\u0415","\u0410\u0420\u041A\u0410\u0414\u0410","RUSH"],Wc=["#ff3d8b","#ffb02e","#2fe3ff","#ff4b3a","#8dff5a","#ffd84a","#3aa8ff"];function I1(s){return()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function si(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new kn(i);return r.redraw=()=>{e(i.getContext("2d"),s,t),r.needsUpdate=!0},n.data||(r.colorSpace=me),n.repeat!==!1&&(r.wrapS=r.wrapT=Fi),r.anisotropy=n.aniso||4,r}var mi=class{constructor(){this.p=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,i,r,o=[1,1,1],a=o){let c=this.p.length/3;this.p.push(...t,...e,...n,...i),this.u.push(r[0],r[1],r[2],r[1],r[2],r[3],r[0],r[3]),this.c.push(...o,...o,...a,...a),this.i.push(c,c+1,c+2,c,c+2,c+3)}mesh(t){let e=new jt;e.setAttribute("position",new kt(this.p,3)),e.setAttribute("uv",new kt(this.u,2)),e.setAttribute("color",new kt(this.c,3)),e.setIndex(this.i),e.computeVertexNormals(),e.computeBoundingSphere();let n=new Ht(e,t);return n.matrixAutoUpdate=!1,n}},Le=(s,t=1)=>{let e=new lt(s);return[e.r*t,e.g*t,e.b*t]},Xc=class{constructor(t,e){Object.assign(this,{track:t,group:e}),this.rnd=I1(77120),this.lamps=[],this.taken=[],this.startPos=t.at(0,0);let n=t.N;this.zone=i=>{let r=t.pts[(Math.floor(i)%n+n)%n];return r.x<-302&&r.z>-95&&r.z<62?"tunnel":r.x>208?"bridge":""},this.road(),this.walls(),this.tunnel(),this.bridge(),this.streetLamps(),this.buildings(),this.gantries(),this.ground(),this.sky(),this.glows()}paved(){return!0}v(t,e,n=0){let i=this.track.N,r=Math.floor(t),o=(r%i+i)%i,a=(o+1)%i,c=t-r,l=this.track.pts[o],h=this.track.pts[a],u=this.track.side[o],f=this.track.side[a],d=(g,x)=>g+(x-g)*c;return[d(l.x,h.x)+d(u.x,f.x)*e,d(l.y,h.y)+n,d(l.z,h.z)+d(u.z,f.z)*e]}chunkOf(t){let e=this.track.N;return Math.floor((t%e+e)%e/e*lf)}add(t,e,n=!1){for(let i of new Set(t)){if(!i.p.length)continue;let r=i.mesh(e);r.receiveShadow=n,this.group.add(r)}}chunks(){return Array.from({length:lf},()=>new mi)}single(){let t=new mi;return Array.from({length:lf},()=>t)}road(){let t=this.rnd,e=Rt+.4,n=(Be+ii)/e,i=Be/e,r=(x,p)=>(p+1)/2*x,o=Array.from({length:15},()=>[.1+t()*.8,t(),.02+t()*.06,.04+t()*.09,(t()-.5)*.5]),a=(x,p,m,y)=>{for(let[v,_,E,S,A]of o)for(let R of[-1,0,1])x.beginPath(),x.ellipse(v*p,(_+R)*m,E*p*y,S*m*y,A,0,7),x.fill()},c=si(1024,1024,(x,p,m)=>{x.fillStyle="#23262d",x.fillRect(0,0,p,m);for(let v=0;v<26e3;v++){let _=22+t()*34;x.fillStyle=`rgba(${_},${_+2},${_+8},.55)`,x.fillRect(t()*p,t()*m,1+t()*2,1+t()*2)}for(let v of[-6.9,-5,-2.9,-1.1,1.1,2.9,5,6.9])x.fillStyle="rgba(8,9,13,.28)",x.fillRect(r(p,v/e)-14,0,28,m);for(let v=0;v<7;v++)x.fillStyle="rgba(12,13,17,.5)",x.fillRect(r(p,(t()-.5)*i*1.7),t()*m,40+t()*90,30+t()*120);x.strokeStyle="rgba(5,5,8,.7)",x.lineWidth=2;for(let v=0;v<9;v++){let _=r(p,(t()-.5)*i*1.8),E=t()*m;x.beginPath(),x.moveTo(_,E);for(let S=0;S<9;S++)x.lineTo(_+=(t()-.5)*40,E+=12+t()*20);x.stroke()}x.filter="blur(16px)",x.fillStyle="rgba(6,8,14,.4)",a(x,p,m,1.1),x.filter="none";let y=(v,_,E,S,A)=>{x.fillStyle=A,x.fillRect(r(p,v/e)-S/2,_*m,S,(E-_)*m)};for(let v of[-1,1])y(v*(Be-.4),0,1,9,"#cfd5df");for(let v of[-.2,.2])y(v,0,1,5,"#d9962a");for(let v of[-1,1])for(let _ of[.05,.55])y(v*4.1,_,_+.24,7,"#b9c0cc");for(let v=0;v<1500;v++)x.fillStyle="rgba(32,35,42,.8)",x.fillRect(t()*p,t()*m,2+t()*3,2+t()*2);for(let v of[0,1]){let _=v?r(p,n):0,E=v?p:r(p,-n);x.fillStyle="#343842",x.fillRect(_,0,E-_,m);for(let S=0;S<16;S++)for(let A=0;A<4;A++){let R=46+t()*16;x.fillStyle=`rgb(${R},${R+3},${R+10})`,x.fillRect(_+(E-_)*A/4+1.5,S*m/16+1.5,(E-_)/4-3,m/16-3)}x.fillStyle="#8f97a6",x.fillRect(v?_-4:E-6,0,10,m)}},{aniso:8}),l=si(512,512,(x,p,m)=>{x.fillStyle="rgb(0,118,0)",x.fillRect(0,0,p,m);for(let y=0;y<6e3;y++)x.fillStyle=`rgba(0,${90+t()*80},0,.6)`,x.fillRect(t()*p,t()*m,3,3);x.filter="blur(9px)",x.fillStyle="rgb(0,52,0)",a(x,p,m,1),x.filter="none"},{data:1});this.roadMat=new ze({map:c,roughnessMap:l,roughness:1,metalness:0,envMapIntensity:1.1});let h=this.track.N,u=this.chunks(),f=Math.round(this.track.length/24)/h;for(let x=0;x<h;x+=2){let p=Math.min(h,x+2),m=u[this.chunkOf(x)],y=x*f,v=p*f;for(let _=0;_<4;_++){let E=-e+_*e/2,S=E+e/2;m.quad(this.v(x,E),this.v(p,E),this.v(p,S),this.v(x,S),[0,0,1,1]);let A=_/4,R=(_+1)/4;m.u.splice(-8,8,A,y,A,v,R,v,R,y)}}this.add(u,this.roadMat,!0);let d=si(256,64,x=>{for(let p=0;p<3;p++)for(let m=0;m<12;m++)x.fillStyle=(m+p)%2?"#0b0c10":"#e8ecf4",x.fillRect(m*21.4,p*21.4,22,22)}),g=new mi;g.quad(this.v(0,-Be,.03),this.v(2.2,-Be,.03),this.v(2.2,Be,.03),this.v(0,Be,.03),[0,0,1,1]),g.u=[0,0,0,1,1,1,1,0],this.add([g],new ze({map:d,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!0)}walls(){let t=this.track.N,e=this.chunks(),n=this.single(),i=3;for(let c of[-1,1])for(let l=0;l<t;l+=i){let h=Math.min(t,l+i),u=this.chunkOf(l),f=this.track.corner[l]>.3,d=(m,y,v,_,E,S,A=S)=>{let R=this.v(l,c*m,y),b=this.v(h,c*m,y),M=this.v(h,c*v,_),P=this.v(l,c*v,_);c>0?E[u].quad(R,b,M,P,[0,0,1,1],S,A):E[u].quad(b,R,P,M,[0,0,1,1],S,A)},g=Le(1711915),x=Le(3753052);d(Rt,0,Rt+.12,.82,e,g,x),d(Rt+.12,.96,Rt+.5,.96,e,x),d(Rt+.5,.96,Rt+.5,-.6,e,g);let p=f?l/i%2<1:!0;d(Rt+.1,.8,Rt+.11,.95,n,p?Le(f?Gc:C1,f?1:.75):Le(16777215,.9))}this.add(e,new zn({vertexColors:!0}),!0);let r=new mi,o=this.track;for(let[c,l]of o.ranges(h=>o.corner[h]>.3)){let h=0;for(let d=c;d<c+l;d++)Math.abs(o.curv[d])>Math.abs(h)&&(h=o.curv[d]);let u=h>0,f=u?-1:1;for(let d=c-6;d<c+l;d+=6){let g=this.v(d,f*(Rt+.4),1.15),x=this.v(d+3.4,f*(Rt+.4),1.15),p=[g[0],g[1]+1.5,g[2]],m=[x[0],x[1]+1.5,x[2]];f>0?r.quad(g,x,m,p,[0,0,1,1]):r.quad(x,g,p,m,[1,0,0,1])}}let a=si(128,64,(c,l,h)=>{c.fillStyle="#12060a",c.fillRect(0,0,l,h),c.strokeStyle="#ff3344",c.lineWidth=13;for(let u of[26,70])c.beginPath(),c.moveTo(u,8),c.lineTo(u+26,32),c.lineTo(u,56),c.stroke()});this.add([r],new Dt({map:a,side:pe})),this.neon=n}tunnel(){let t=this.track.N,e=new mi,n=Rt+.5,i=7.2,r=-1,o=-1;for(let l=0;l<t;l++)this.zone(l)==="tunnel"&&(r=r<0?l:r,o=l);if(this.tun=[r,o],r<0)return;for(let l=r;l<o;l+=4){let h=Math.min(o,l+4),u=Le(1777968),f=Le(6123410),d=Le(1382950),g=(p,m,y,v,_,E)=>e.quad(this.v(h,p,m),this.v(l,p,m),this.v(l,y,v),this.v(h,y,v),[0,0,1,1],_,E);g(n,-.2,n,i-1.8,f,u),g(n,i-1.8,n-3,i,u,d),g(n-3,i,-n+3,i,d,d),g(-n+3,i,-n,i-1.8,d,u),g(-n,i-1.8,-n,-.2,u,f);let x=this.neon[this.chunkOf(l)];for(let p of[-6,6])(l-r)/4%2<1&&x.quad(this.v(h,p+.35,i-.06),this.v(l,p+.35,i-.06),this.v(l,p-.35,i-.06),this.v(h,p-.35,i-.06),[0,0,1,1],Le(16769712));if((l-r)/4%4<1)for(let p of[-6,6]){let m=this.v(l,p,0);this.lamps.push({x:m[0],y:m[1],z:m[2],h:i,c:Am,r:1.4,in:1})}}for(let[l,h]of[[r,1],[o,-1]]){let u=(m,y)=>this.v(l,m,y),f=Le(2765640),d=Le(4609402),g=this.neon[this.chunkOf(l)],x=(m,y,v,_)=>h>0?e.quad(m,y,v,_,[0,0,1,1],d,f):e.quad(y,m,_,v,[0,0,1,1],d,f);x(u(n,-.3),u(n+9,-.3),u(n+9,i+4),u(n,i+4)),x(u(-n-9,-.3),u(-n,-.3),u(-n,i+4),u(-n-9,i+4)),x(u(-n,i),u(n,i),u(n,i+4),u(-n,i+4));let p=(m,y,v,_)=>{let E=h>0?-.15:.15,S=A=>[A[0]+this.track.tan[l].x*E,A[1],A[2]+this.track.tan[l].z*E];h>0?g.quad(S(m),S(y),S(v),S(_),[0,0,1,1],Le(hf)):g.quad(S(y),S(m),S(_),S(v),[0,0,1,1],Le(hf))};p(u(-n,i),u(n,i),u(n,i+.25),u(-n,i+.25));for(let m of[-n-.25,n])p(u(m,0),u(m+.25,0),u(m+.25,i),u(m,i))}let a=new Dt({vertexColors:!0,side:pe});this.add([e],a);let c=this.track.pts[Math.round((r+o)/2)];this.taken.push([c.x,c.z,4])}bridge(){let t=this.track.N,e=new mi,n=Rt+.5,i=Le(1317416),r=Le(3359071),o=[];for(let l=0;l<t;l++)this.zone(l)==="bridge"&&o.push(l);for(let l=0;l<o.length;l+=4){let h=o[l],u=h+4;for(let f of[-1,1]){let d=this.v(h,f*n,.2),g=this.v(u,f*n,.2),x=this.v(u,f*(n-2),-1.8),p=this.v(h,f*(n-2),-1.8);e.quad(d,g,x,p,[0,0,1,1],r,i)}if(l%28===0)for(let f of[-8,8]){let d=this.v(h,f,0),g=1.3;for(let[x,p,m,y]of[[-g,-g,g,-g],[g,-g,g,g],[g,g,-g,g],[-g,g,-g,-g]])e.quad([d[0]+x,-6,d[2]+p],[d[0]+m,-6,d[2]+y],[d[0]+m,d[1]-1,d[2]+y],[d[0]+x,d[1]-1,d[2]+p],[0,0,1,1],i,r)}}let a=[];for(let l of[.3,.62]){let h=o[Math.floor(o.length*l)],u=this.neon[this.chunkOf(h)],f=34;for(let d of[-1,1]){let x=d*(n+1.4),p=this.track.tan[h],m=this.track.side[h],y=this.v(h,x,-6),v=(_,E,S)=>[y[0]+p.x*_+m.x*E,y[1]+S,y[2]+p.z*_+m.z*E];for(let[_,E,S,A]of[[-1.1,-1.1,1.1,-1.1],[1.1,-1.1,1.1,1.1],[1.1,1.1,-1.1,1.1],[-1.1,1.1,-1.1,-1.1]])e.quad(v(_,E,0),v(S,A,0),v(S*.6,A*.6,f),v(_*.6,E*.6,f),[0,0,1,1],r,Le(8361929)),u.quad(v(_*.7,E*.7,f-.6),v(S*.7,A*.7,f-.6),v(S*.7,A*.7,f),v(_*.7,E*.7,f),[0,0,1,1],Le(Gc));for(let _=-7;_<=7;_++)_&&a.push(...v(0,0,f-1-Math.abs(_)*.8),...this.v(h+_*7,d*(n+.2),.9));this.lamps.push({x:y[0],y:y[1],z:y[2],h:f,c:Gc,r:1.6,far:1})}}this.add([e],new Dt({vertexColors:!0,side:pe}));let c=new jt;c.setAttribute("position",new kt(a,3)),this.group.add(new Xr(c,new Os({color:9417983,transparent:!0,opacity:.55})))}streetLamps(){let t=this.single(),e=this.track.N,n=8.6;for(let i=5,r=0;i<e-4;i+=17,r++){let o=this.zone(i);if(o==="tunnel")continue;let a=r%2?1:-1,c=o==="bridge"?R1:Am,l=t[this.chunkOf(i)],h=Le(2831174),u=this.track.tan[i],f=(x,p,m)=>{let y=this.v(i,a*x,p);return[y[0]+u.x*m,y[1],y[2]+u.z*m]},d=Rt+.9;for(let[x,p]of[[[-.1,0],[.1,0]],[[0,-.1],[0,.1]]])l.quad(f(d+x[1],-.4,x[0]),f(d+p[1],-.4,p[0]),f(d+p[1],n,p[0]),f(d+x[1],n,x[0]),[0,0,1,1],h);l.quad(f(d,n-.1,0),f(d-4.2,n+.25,0),f(d-4.2,n+.4,0),f(d,n+.12,0),[0,0,1,1],h),this.neon[this.chunkOf(i)].quad(f(d-4.4,n+.2,-.28),f(d-4.4,n+.2,.28),f(d-2.9,n+.1,.28),f(d-2.9,n+.1,-.28),[0,0,1,1],Le(c,1.2));let g=this.v(i,a*(d-3.7),0);this.lamps.push({x:g[0],y:g[1],z:g[2],h:n,c,r:1.5,pool:1})}this.add(t,new Dt({vertexColors:!0,side:pe}))}buildings(){let t=this.rnd,e=this.track,n=e.N,i=(d,g,x,p,m)=>si(512,512,(y,v,_)=>{y.fillStyle=d,y.fillRect(0,0,v,_);let E=v/p,S=_/8;for(let A=0;A<8;A++){for(let R=0;R<p;R++){let b=t()<m,M=E*.16,P=S*.2;y.fillStyle=g,y.fillRect(R*E+M-2,A*S+P-2,E-M*2+4,S-P*1.7+4),y.fillStyle=b?x[Math.floor(t()*x.length)]:`rgb(${12+t()*10},${18+t()*12},${34+t()*16})`,y.fillRect(R*E+M,A*S+P,E-M*2,S-P*1.7),b&&t()<.6&&(y.fillStyle="rgba(20,12,10,.45)",y.fillRect(R*E+M,A*S+P,(E-M*2)*(.2+t()*.35),S-P*1.7))}y.fillStyle="rgba(255,255,255,.05)",y.fillRect(0,A*S,v,3)}}),r=[i("#262a3a","#3b4258",["#ffd08a","#ffb765","#ffe6bd","#e79a4d"],8,.42),i("#101828","#1d2c48",["#a8d4ff","#d7ecff","#78b4f2","#ffdca0"],6,.5),i("#35262c","#533a41",["#ffc27a","#ffdfa8","#ff9f5a"],7,.38)].map(d=>new Dt({map:d,vertexColors:!0,side:pe})),o=new Dt({vertexColors:!0,side:pe,map:si(1024,256,(d,g,x)=>{for(let p=0;p<6;p++){let m=p*g/6,y=g/6,v=[34,200,320,42,170,12][p];d.fillStyle="#0d1018",d.fillRect(m,0,y,x);let _=d.createLinearGradient(0,70,0,x);_.addColorStop(0,`hsl(${v},85%,78%)`),_.addColorStop(1,`hsl(${v},70%,32%)`),d.fillStyle=_,d.fillRect(m+8,74,y-16,x-88);for(let E=0;E<7;E++)d.fillStyle=`hsla(${v+t()*60},60%,${15+t()*30}%,.8)`,d.fillRect(m+14+t()*(y-50),130+t()*60,10+t()*22,100);d.fillStyle="#0d1018",d.fillRect(m+y/2-3,74,6,x),d.fillStyle=`hsl(${v},95%,60%)`,d.fillRect(m+6,52,y-12,12)}})}),a=si(1024,1024,d=>{d.clearRect(0,0,1024,1024),d.textAlign="center",d.textBaseline="middle",Rm.forEach((g,x)=>{let p=x%2*512,m=Math.floor(x/2)*128,y=Wc[x%Wc.length];d.fillStyle="#080a12",d.fillRect(p,m,512,128),d.strokeStyle=y,d.lineWidth=7,d.strokeRect(p+10,m+10,492,108),d.font='italic 800 78px "NR", "Arial Black", sans-serif',d.shadowColor=y,d.shadowBlur=18,d.fillStyle="#ffffff",d.fillText(g,p+256,m+68,450),d.shadowBlur=0,d.globalAlpha=.55,d.fillStyle=y,d.fillText(g,p+256,m+68,450),d.globalAlpha=1})}),c=r.map(()=>this.chunks()),l=this.chunks(),h=this.single(),u=this.single(),f=(d,g,x,p,m,y,v,_)=>{let E=e.tan[(d%n+n)%n],S=this.v(d,g*(Rt+x),0),A=e.side[(d%n+n)%n],R=A.x*g,b=A.z*g,M=(gt,q,tt)=>[S[0]+E.x*gt*g+R*q,-.4+tt,S[2]+E.z*gt*g+b*q],P=M(0,m/2,0),B=Math.hypot(p,m)/2;if(P[0]-B*.7>196)return!1;for(let[gt,q]of[[-p/2,.5],[p/2,.5],[-p/2,m],[p/2,m],[0,m],[0,m/2]]){let tt=M(gt,q,0);if(Math.sqrt(e.nearestGlobal(tt[0],tt[2]).bd)<Rt+Math.min(x,4)-.6)return!1}if(this.taken.some(([gt,q,tt])=>(gt-P[0])**2+(q-P[2])**2<((tt+B)*.82)**2))return!1;this.taken.push([P[0],P[2],B]);let L=this.chunkOf(d),H=c[v][L],Z=_?4.4:0,V=Math.floor(t()*8)/8,et=Math.floor(t()*8)/8,k=(gt,q,tt)=>{H.quad([gt[0],gt[1]+Z,gt[2]],[q[0],q[1]+Z,q[2]],[q[0],q[1]+Math.min(y,14),q[2]],[gt[0],gt[1]+Math.min(y,14),gt[2]],[V,et+Z/24,V+Math.max(1,Math.round(tt/3))/8,et+Math.min(y,14)/24],[1.35,1.15,1.05],[.95,.95,1]),y>14&&H.quad([gt[0],gt[1]+14,gt[2]],[q[0],q[1]+14,q[2]],[q[0],q[1]+y,q[2]],[gt[0],gt[1]+y,gt[2]],[V,et+14/24,V+Math.max(1,Math.round(tt/3))/8,et+y/24],[.95,.95,1],[.7,.75,.95])},K=M(-p/2,0,0),it=M(p/2,0,0),pt=M(p/2,m,0),Ct=M(-p/2,m,0);if(k(it,K,p),k(K,Ct,m),k(pt,it,m),u[L].quad(M(-p/2,0,y),M(p/2,0,y),M(p/2,m,y),M(-p/2,m,y),[0,0,1,1],Le(1712435)),_){let gt=Math.max(1,Math.round(p/6)),q=Math.floor(t()*6)/6,tt=-.06;if(l[L].quad(M(p/2,tt,0),M(-p/2,tt,0),M(-p/2,tt,4.4),M(p/2,tt,4.4),[q,0,q+gt/6,1]),l[L].quad(M(-p/2,0,0),M(-p/2,m,0),M(-p/2,m,4.4),M(-p/2,0,4.4),[0,.9,.01,.95]),l[L].quad(M(p/2,m,0),M(p/2,0,0),M(p/2,0,4.4),M(p/2,m,4.4),[0,.9,.01,.95]),t()<.75){let xt=Math.floor(t()*Rm.length),ot=[xt%2/2,1-(Math.floor(xt/2)+1)/8,xt%2/2+.5,1-Math.floor(xt/2)/8],vt=5.2+t()*2.4;if(t()<.5){let se=(t()-.5)*p*.6;h[L].quad(M(se,-.2,vt),M(se,-.2-5,vt),M(se,-.2-5,vt+1.5),M(se,-.2,vt+1.5),ot),h[L].quad(M(se+.15,-.2-5,vt),M(se+.15,-.2,vt),M(se+.15,-.2,vt+1.5),M(se+.15,-.2-5,vt+1.5),ot)}else{let Ft=Math.min(p*.8,11);h[L].quad(M(-Ft/2,-.3,vt),M(Ft/2,-.3,vt),M(Ft/2,-.3,vt+Ft/4),M(-Ft/2,-.3,vt+Ft/4),ot)}let Ot=M(0,-1.5,.4);this.lamps.push({x:Ot[0],y:this.v(d,0)[1],z:Ot[2],h:vt+.8,c:new lt(Wc[xt%Wc.length]).getHex(),r:2.2})}}else if(y>50){let gt=M(0,m/2,y+1);this.lamps.push({x:gt[0],y:0,z:gt[2],h:y+1,c:Gc,r:1.5,far:1})}return!0};for(let d of[-1,1]){for(let g=0;g<n;){let x=14+Math.round(t()*5)*3,p=x/e.seg;this.zone(g+p/2)||f(Math.round(g+p/2),d,3.4,x,14+t()*6,13+Math.round(t()*t()*9)*3,Math.floor(t()*3),!0),g+=p+1}for(let g=0;g<n;g+=14)this.zone(g)!=="bridge"&&f(g,d,30+t()*34,18+t()*14,18+t()*12,36+t()*62,t()<.6?1:Math.floor(t()*3),!1)}c.forEach((d,g)=>this.add(d,r[g])),this.add(l,o),this.add(h,new Dt({map:a,side:pe})),this.add(u,new Dt({vertexColors:!0,side:pe})),this.signTex=a}gantries(){let t=this.track.N,e=new mi,n=new mi,i=Rt+.7,r=si(1024,256,(a,c)=>{a.fillStyle="#05070d",a.fillRect(0,0,c,256),a.textAlign="center",a.textBaseline="middle",a.font='italic 800 92px "NR", "Arial Black", sans-serif',a.fillStyle="#ffc61a",a.fillText("NITRO RUSH",c/2,68);for(let l of[0,1])for(let h=0;h<4;h++)for(let u=0;u<6;u++)a.fillStyle=(u+h)%2?"#e9eef8":"#0a0d14",a.fillRect(l*(c-144)+u*24,16+h*24,24,24);a.fillStyle="#0b3b8c",a.fillRect(0,128,c,128),a.font='800 60px "NR", "Arial Black", sans-serif',a.fillStyle="#fff",a.fillText("\u25B2 \u041C\u0410\u0420\u041A\u0410\u0417   \xB7   \u0411\u0410\u041D\u0414\u0410\u0420 \u25B2",c/2,196)});for(let[a,c]of[[1,0],[Math.round(t*.2),1],[Math.round(t*.47),1],[Math.round(t*.66),1]]){if(this.zone(a)==="tunnel")continue;let l=this.track.tan[a%t],h=c?7:7.6,u=c?2:2.6,f=Le(2897488),d=Le(5992350),g=(y,v,_)=>{let E=this.v(a,y,v);return[E[0]+l.x*_,E[1],E[2]+l.z*_]};for(let y of[-1,1]){let v=y*i,_=.45;e.quad(g(v-_,-.4,-_),g(v+_,-.4,-_),g(v+_,h+u,-_),g(v-_,h+u,-_),[0,0,1,1],f,d),e.quad(g(v+_,-.4,_),g(v-_,-.4,_),g(v-_,h+u,_),g(v+_,h+u,_),[0,0,1,1],f,d);for(let E of[-_,_])e.quad(g(v+E,-.4,-_),g(v+E,-.4,_),g(v+E,h+u,_),g(v+E,h+u,-_),[0,0,1,1],f,d)}let x=c?9:i,p=c?[0,0,1,.5]:[0,.5,1,1];e.quad(g(-i,h+u*.4,-.2),g(i,h+u*.4,-.2),g(i,h+u*.6,-.2),g(-i,h+u*.6,-.2),[0,0,1,1],d),n.quad(g(x,h,-.4),g(-x,h,-.4),g(-x,h+u,-.4),g(x,h+u,-.4),p);let m=this.v(a,0);this.lamps.push({x:m[0],y:m[1],z:m[2],h:h+1,c:c?3832063:hf,r:3.4})}this.redraw=()=>[r,this.signTex].forEach(a=>a.redraw());let o={side:pe};this.add([e],new Dt({vertexColors:!0,...o})),this.add([n],new Dt({map:r,...o})),this.add(this.neon,new Dt({vertexColors:!0,...o}))}ground(){let t=new Ht(new tn(1e3,1400).rotateX(-Math.PI/2).translate(-294,-.45,0),new zn({color:1514537})),e=new Ht(new tn(1400,6).rotateY(Math.PI/2).translate(206,-3.4,0),new Dt({color:2305090})),n=si(256,256,(r,o,a)=>{r.fillStyle="rgb(128,128,255)",r.fillRect(0,0,o,a);for(let c=0;c<500;c++)r.fillStyle=`rgba(${100+this.rnd()*56},${90+this.rnd()*76},255,.35)`,r.beginPath(),r.ellipse(this.rnd()*o,this.rnd()*a,8+this.rnd()*22,2+this.rnd()*4,0,0,7),r.fill()},{data:1});n.repeat.set(60,60),this.waves=n;let i=new Ht(new tn(1800,2400).rotateX(-Math.PI/2).translate(1106,-6,0),new ze({color:1717344,roughness:.4,metalness:0,normalMap:n,envMapIntensity:.5}));for(let r of[t,e,i])r.matrixAutoUpdate=!1,this.group.add(r)}sky(){let t=this.rnd,e=si(2048,512,(r,o,a)=>{let c=r.createLinearGradient(0,0,0,a);c.addColorStop(0,"#050a1c"),c.addColorStop(.45,"#0d1b3f"),c.addColorStop(.72,"#2a3268"),c.addColorStop(.86,"#6a4478"),c.addColorStop(.93,"#b5624f"),c.addColorStop(1,"#2a2440"),r.fillStyle=c,r.fillRect(0,0,o,a);for(let h=0;h<700;h++){r.fillStyle=`rgba(255,255,255,${.15+t()*.7})`;let u=t()<.08?2.4:1.3;r.fillRect(t()*o,t()*t()*a*.75,u,u)}let l=r.createRadialGradient(1500,150,10,1500,150,120);l.addColorStop(0,"rgba(220,232,255,.8)"),l.addColorStop(.2,"rgba(160,190,255,.25)"),l.addColorStop(1,"rgba(120,160,255,0)"),r.fillStyle=l,r.fillRect(1380,30,240,240),r.fillStyle="#f3f6ff",r.beginPath(),r.arc(1500,150,17,0,7),r.fill();for(let[h,u,f]of[["#1d2348",46,.35],["#0d1226",70,.5]])for(let d=0;d<o;){let g=12+t()*30,x=12+t()*t()*u+(t()<.05?34:0);r.fillStyle=h,r.fillRect(d,a-22-x,g,x+22);for(let p=a-20-x+4;p<a-12;p+=5)for(let m=d+2;m<d+g-3;m+=4)t()<f*.5&&(r.fillStyle=t()<.7?"rgba(255,200,120,.75)":"rgba(150,200,255,.75)",r.fillRect(m,p,1.7,2.2));d+=g+t()*3}},{aniso:1}),n=new Ht(new un(1500,1500,900,40,1,!0).translate(0,420,0),new Dt({map:e,side:je,fog:!1,depthWrite:!1}));e.repeat.set(2,1),n.renderOrder=-2;let i=new Ht(new ls(1520,24).rotateX(Math.PI/2).translate(0,868,0),new Dt({color:330268,fog:!1}));this.dome=new Ae,this.dome.add(n,i),this.group.add(this.dome)}glows(){let t=si(128,128,i=>{let r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,255,255,.42)"),r.addColorStop(.6,"rgba(255,255,255,.1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)},{repeat:!1});this.soft=t;let e=(i,r,o,a={})=>{let c=new Pc;c.setAttribute("position",new kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]);let l=[],h=[];for(let d of i)l.push(d.x,d.y,d.z,d.h),h.push(...Le(d.c),d.r);c.setAttribute("lamp",new Sn(new Float32Array(l),4)),c.setAttribute("tint",new Sn(new Float32Array(h),4)),c.instanceCount=i.length;let u=new xn({transparent:!0,depthWrite:!1,blending:Fn,uniforms:{map:{value:t},road:{value:0},k:{value:o}},vertexShader:`attribute vec4 lamp, tint; uniform float road; varying vec2 u; varying vec3 c; varying float f; void main() { u = position.xy * 0.5 + 0.5; c = tint.rgb; f = 1.0; vec3 p; ${r} gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:"uniform sampler2D map; uniform float k; varying vec2 u; varying vec3 c; varying float f; void main() { gl_FragColor = vec4(c * texture2D(map, u).a * f * k, 1.0); }",...a}),f=new Ht(c,u);return f.frustumCulled=!1,f.renderOrder=3,this.group.add(f),f},n={polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4};this.pool=e(this.lamps.filter(i=>i.pool),"p = vec3(lamp.x + position.x * 10.0, lamp.y + 0.06, lamp.z + position.y * 10.0);",.3,n),this.streak=e(this.lamps.filter(i=>!i.far),`
      vec2 d = lamp.xz - cameraPosition.xz; float L = max(length(d), 0.1); vec2 n = d / L;
      float ch = max(cameraPosition.y - road, 0.6), m = L * ch / (ch + lamp.w);
      float along = m + position.y * min(L * 0.42, 15.0), w = tint.a * (0.35 + L * 0.006);
      float y = mix(road, lamp.y, clamp(along / L, 0.0, 1.0)) + 0.07;
      p = vec3(cameraPosition.x + n.x * along - n.y * position.x * w, y, cameraPosition.z + n.y * along + n.x * position.x * w);
      f = smoothstep(150.0, 60.0, L) * smoothstep(4.0, 20.0, L);`,.6,n),this.halo=e(this.lamps.filter(i=>!i.in),`
      vec4 q = viewMatrix * vec4(lamp.x, lamp.y + lamp.w, lamp.z, 1.0); float s = tint.a * (1.0 + min(-q.z, 400.0) * 0.004);
      q.xy += position.xy * s; p = (inverse(viewMatrix) * q).xyz; f = smoothstep(5.0, 22.0, -q.z);`,.42)}update(t,e,n,i){this.dome.position.set(e.position.x,0,e.position.z),this.streak.material.uniforms.road.value=n,this.streak.visible=i,this.waves.offset.set(t*.01,t*.016)}};function Cm(s,t){let e=new cs,n=(o,a,c,l,h,u,f,d)=>{let g=new Ht(new nn(c,l,h),new Dt({color:new lt(o).multiplyScalar(a),side:pe}));g.position.set(u,f,d),e.add(g)};if(t){e.background=new lt(726064),n(329484,1,60,.2,60,0,-4,0);for(let o of[-14,-7,0,7,14])n(16767392,9,1.4,.2,2.4,5,8,o),n(13624575,7,1.2,.2,2,-5,8.5,o+3);n(16742988,1.1,.4,3,12,17,1.5,4),n(2795775,2.6,.4,5,12,-17,2,-5),n(16756848,.9,30,2,.4,0,.6,19),n(9067775,1.2,24,2.6,.4,0,1,-19)}else e.background=new lt(8372725),n(6257226,1,60,.2,60,0,-4,0),n(16777215,5,16,.2,10,4,14,-4),n(14676223,1.4,50,6,.4,0,4,22),n(14676223,1.4,50,6,.4,0,4,-22);let i=new Vr(s),r=i.fromScene(e,.03);return i.dispose(),e.traverse(o=>o.isMesh&&(o.geometry.dispose(),o.material.dispose())),r.texture}var En={boost:{name:"\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435",color:3538810},bolt:{name:"\u0423\u0434\u0430\u0440",color:16730938},wave:{name:"\u0412\u043E\u043B\u043D\u0430",color:3844351},mine:{name:"\u041C\u0438\u043D\u0430",color:16727536},shield:{name:"\u0429\u0438\u0442",color:16762394},repair:{name:"\u0420\u0435\u043C\u043E\u043D\u0442",color:16777215}},Wo=Object.keys(En),Im=2;function Pm(s){let t=[],e=Math.floor(s.length/150),n=s.N;for(let i=0;i<e;i++){let r=Math.round((i+.75)/e*n)%n;r<30||r>n-45||[-4.6,0,4.6].forEach((o,a)=>{let c=s.at(r,o,0);t.push({id:t.length,i:r,x:c.x,y:c.y,z:c.z,type:Wo[(i*2+a*(i%2?1:5))%Wo.length]})})}return t}var Xo={boost:"M4 3l9 9-9 9V15l3-3-3-3zM12 3l9 9-9 9v-6l3-3-3-3z",bolt:"M14 1.5 4 13.600h7L9.500 22.500 20 10h-7z",wave:"M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 1a11 11 0 0 0-9.500 16.500l2.400-1.400a8.200 8.200 0 0 1 0-8.200A8.200 8.200 0 0 1 12 3.800zM12 23a11 11 0 0 0 9.500-16.500l-2.400 1.400a8.200 8.200 0 0 1 0 8.200 8.200 8.200 0 0 1-7.100 4.100z",mine:"M10.500 1h3v3.200a8 8 0 0 1 3.100 1.300l2.300-2.300 2.100 2.100-2.300 2.300A8 8 0 0 1 20 10.500h3v3h-3a8 8 0 0 1-1.300 3l2.300 2.300-2.100 2.100-2.300-2.300a8 8 0 0 1-3.100 1.300V23h-3v-3.100a8 8 0 0 1-3.100-1.300l-2.300 2.300L3 18.800l2.300-2.300a8 8 0 0 1-1.300-3H1v-3h3a8 8 0 0 1 1.300-2.900L3 5.300l2.100-2.100 2.300 2.300a8 8 0 0 1 3.100-1.300z",shield:"M12 1.500 21 5v6.500c0 5.500-3.800 9.200-9 11-5.200-1.800-9-5.500-9-11V5z",repair:"M9.500 2h5v7.500H22v5h-7.500V22h-5v-7.500H2v-5h7.500z"},P1=new lt(16777215),Lm=new wt().makeScale(0,0,0);function L1(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new kn(s)}var qc=class{constructor(t,e,n){Object.assign(this,{track:t,sparks:n}),this.group=new Ae,this.group.visible=!1,e.add(this.group),this.t=0,this.m=new wt,this.q=new Ge,this.v=new I,this.s=new I,this.up=new I(0,1,0),this.tmp=new lt,this.mines=new Map,this.shots=[],this.rings=[],this.flashes=[],this.shields=new Map;let i=document.createElement("canvas");i.width=768,i.height=128;let r=i.getContext("2d");Wo.forEach((h,u)=>{let f="#"+En[h].color.toString(16).padStart(6,"0");r.save(),r.translate(u*128+64,64),r.beginPath();for(let d=0;d<6;d++)r.lineTo(Math.sin(d*Math.PI/3)*56,Math.cos(d*Math.PI/3)*56);r.closePath(),r.fillStyle="rgba(8,12,24,.82)",r.fill(),r.lineWidth=9,r.strokeStyle=f,r.stroke(),r.scale(2.7,2.7),r.translate(-12,-12),r.fillStyle=f,r.fill(new Path2D(Xo[h]),"evenodd"),r.globalAlpha=.55,r.fillStyle="#fff",r.fill(new Path2D(Xo[h]),"evenodd"),r.restore()});let o=new kn(i);o.colorSpace=me;let a=new tn(2.1,2.1),c=48;this.cell=new Sn(new Float32Array(c),1),a.setAttribute("cell",this.cell);let l=new Dt({map:o,transparent:!0,side:pe,depthWrite:!1});l.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float cell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv.x = (vMapUv.x + cell) / 6.0;`)},this.icons=new qe(a,l,c),this.discs=new qe(new Bs(1.05,1.3,24).rotateX(-Math.PI/2),new Dt({transparent:!0,opacity:.8,blending:Fn,depthWrite:!1}),c),this.mineMesh=new qe(new Fs(.62,0),new Dt({color:En.mine.color}),16),this.shotMesh=new qe(new pi(.5,10,6),new Dt({color:16756874}),8),this.ringMesh=new qe(new un(1,1,1,28,1,!0),new Dt({transparent:!0,opacity:.5,blending:Fn,depthWrite:!1,side:pe}),8),this.flashMesh=new qe(new tn(3,3),new Dt({map:L1(),transparent:!0,depthTest:!1,blending:Fn,depthWrite:!1}),12),this.shieldMesh=new qe(new Fs(1,2),new Dt({color:En.shield.color,transparent:!0,opacity:.14,blending:Fn,depthWrite:!1}),8);for(let h of[this.icons,this.discs,this.mineMesh,this.shotMesh,this.ringMesh,this.flashMesh,this.shieldMesh]){h.frustumCulled=!1,h.renderOrder=4;for(let u=0;u<h.count;u++)h.setMatrixAt(u,Lm);for(let u of[this.discs,this.ringMesh,this.flashMesh])if(u===h)for(let f=0;f<h.count;f++)h.setColorAt(f,P1);this.group.add(h)}this.load()}load(){this.pads=Pm(this.track).slice(0,48).map(e=>({...e,back:0,grow:1}));let t=new lt;this.pads.forEach((e,n)=>{this.cell.array[n]=Wo.indexOf(e.type),this.discs.setColorAt(n,t.set(En[e.type].color))}),this.cell.needsUpdate=!0,this.discs.instanceColor.needsUpdate=!0,this.reset()}reset(){this.mines.clear(),this.shields.clear(),this.shots.length=this.rings.length=this.flashes.length=0;for(let t of this.pads)t.back=0}flash(t,e,n=3){this.flashes.length<12&&this.flashes.push({x:t.x,y:t.y+.7,z:t.z,t:0,size:n,color:e})}event(t,e){let n=e(t.id);if(t.k==="pick"){let i=this.pads[t.pad];i&&(i.back=this.t+t.ms/1e3,this.flash(i,En[t.power].color,1.6))}else if(t.k==="use")t.power==="bolt"&&t.to!==void 0&&n&&this.shots.push({from:{...n},to:t.to,t:0,T:t.ms/1e3}),t.power==="wave"&&n&&this.rings.length<8&&this.rings.push({id:t.id,t:0}),t.power==="mine"&&t.mine&&this.mines.set(t.mine.id,t.mine),t.power==="shield"&&this.shields.set(t.id,this.t+t.ms/1e3),t.power==="repair"&&n&&this.flash(n,En.repair.color,2.4);else if(t.k==="mineoff"){let i=this.mines.get(t.mine);i&&!t.quiet&&this.flash(i,En.mine.color,4),this.mines.delete(t.mine)}else if(t.k==="block")this.shields.delete(t.id),n&&this.flash(n,En.shield.color,3.4);else if(t.k==="hit"&&n){this.flash(n,t.wreck?16747050:En[t.kind].color,t.wreck?6.5:3.6);for(let i=0;i<(t.wreck?5:2);i++)this.sparks.emit(n.x,n.y+.6,n.z,(Math.random()-.5)*20,(Math.random()-.5)*20,12)}}update(t,e,n){if(!this.group.visible)return;this.t+=t;let{m:i,q:r,v:o,s:a,up:c,tmp:l}=this;this.pads.forEach((f,d)=>{let g=this.t>=f.back;f.grow+=((g?1:0)-f.grow)*Math.min(1,t*8);let x=f.grow;r.setFromAxisAngle(c,Math.atan2(n.position.x-f.x,n.position.z-f.z)),this.icons.setMatrixAt(d,i.compose(o.set(f.x,f.y+1.45+Math.sin(this.t*2.4+f.x)*.14,f.z),r,a.set(x,x,x))),r.identity(),this.discs.setMatrixAt(d,i.compose(o.set(f.x,f.y+.06,f.z),r,a.set(x,x,x)))});let h=(f,d,g)=>{let x=0;for(let p of d){if(x>=f.count)break;g(p,x),f.setMatrixAt(x++,i.compose(o,r,a))}for(f.visible=x>0;x<f.count;x++)f.setMatrixAt(x,Lm);f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)};this.icons.instanceMatrix.needsUpdate=this.discs.instanceMatrix.needsUpdate=!0;let u=1+Math.sin(this.t*9)*.16;h(this.mineMesh,this.mines.values(),f=>(o.set(f.x,f.y+.6,f.z),r.setFromAxisAngle(c,this.t*2),a.setScalar(u))),this.shots=this.shots.filter(f=>(f.t+=t)<f.T&&e(f.to)),h(this.shotMesh,this.shots,f=>{let d=f.t/f.T,g=e(f.to),x=this.track.project(f.from.x+(g.x-f.from.x)*d,f.from.z+(g.z-f.from.z)*d),p=Math.min(1,Math.max(0,(d-.7)/.3)),m=this.track.pts[x.i];o.set(f.from.x+(g.x-f.from.x)*d,0,f.from.z+(g.z-f.from.z)*d);let y=Math.abs(x.off)>12?1-p:0;o.x+=(m.x-o.x)*y,o.z+=(m.z-o.z)*y,o.y=x.y+.8,f.px=o.x,r.identity(),a.set(1,.8,1).multiplyScalar(u),this.sparks.emit(o.x,o.y,o.z,0,0,1)}),this.rings=this.rings.filter(f=>(f.t+=t)<.55&&e(f.id)),h(this.ringMesh,this.rings,(f,d)=>{let g=e(f.id),x=f.t/.55;o.set(g.x,g.y+.7,g.z),r.identity(),a.set(2+x*14,1.6*(1-x)+.1,2+x*14),this.ringMesh.setColorAt(d,l.set(En.wave.color).multiplyScalar(1.5*(1-x)))}),this.flashes=this.flashes.filter(f=>(f.t+=t)<.45),h(this.flashMesh,this.flashes,(f,d)=>{let g=f.t/.45;o.set(f.x,f.y,f.z),r.copy(n.quaternion),a.setScalar(f.size*(.25+Math.sqrt(g))),this.flashMesh.setColorAt(d,l.set(f.color).multiplyScalar(1.3*(1-g)))});for(let[f,d]of this.shields)(this.t>d||!e(f))&&this.shields.delete(f);h(this.shieldMesh,this.shields.keys(),f=>{let d=e(f);o.set(d.x,d.y+.7,d.z),r.setFromAxisAngle(c,this.t*1.5),a.set(2.7,1.5,2.7).multiplyScalar(u*.5+.5)})}},Yc=class{constructor(t,e=8,n=13){Object.assign(this,{cars:e,len:n,map:new Map});let i=e*2*n*2,r=[];this.pos=new Float32Array(i*3),this.col=new Float32Array(i*3);for(let a=0;a<e*2;a++)for(let c=0;c<n-1;c++){let l=(a*n+c)*2;r.push(l,l+1,l+2,l+1,l+3,l+2)}let o=new jt;o.setAttribute("position",new Me(this.pos,3)),o.setAttribute("color",new Me(this.col,3)),o.setIndex(r),this.mesh=new Ht(o,new Dt({vertexColors:!0,transparent:!0,blending:Fn,depthWrite:!1,side:pe})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1,t.add(this.mesh),this.acc=0}update(t,e){this.acc+=t;let n=this.acc>.028;n&&(this.acc=0),this.pos.fill(0),this.col.fill(0),e.slice(0,this.cars).forEach((i,r)=>{let o=this.map.get(i.id);o||this.map.set(i.id,o=[]);let a=Math.sin(i.yaw),c=Math.cos(i.yaw),l=[];for(let u of[-.72,.72])l.push(i.x-a*2.35+c*u,i.y+.78,i.z-c*2.35-a*u);o.length&&Math.hypot(o[0][0]-l[0],o[0][2]-l[2])>12&&(o.length=0),n||!o.length?o.unshift(l):o[0]=l,o.length>this.len&&(o.length=this.len);let h=Math.min(1,Math.max(0,(Math.abs(i.v)-14)/34))*.55;for(let u=0;u<2;u++)for(let f=0;f<this.len;f++){let d=o[Math.min(f,o.length-1)],g=((r*2+u)*this.len+f)*2,x=h*(1-f/(this.len-1))**2;for(let p=0;p<2;p++)this.pos.set([d[u*3],d[u*3+1]+(p?.022:-.022),d[u*3+2]],(g+p)*3),this.col.set([x,x*.06,x*.1],(g+p)*3)}}),this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.color.needsUpdate=!0,this.map.size>30&&this.map.clear()}};function qo(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new jt,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Dm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Dm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Dm(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Me(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function uf(s,t){if(t===um)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Vo||t===Oc){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Vo)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var Zc=class extends Vi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new _f(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new Lf(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ds.extractUrlBase(t);o=ds.resolveURL(l,this.path)}else o=ds.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new ko(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Bm){try{o[$t.KHR_BINARY_GLTF]=new Df(t)}catch(u){i&&i(u);return}r=JSON.parse(o[$t.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case $t.KHR_MATERIALS_UNLIT:o[u]=new gf;break;case $t.KHR_DRACO_MESH_COMPRESSION:o[u]=new Nf(r,this.dracoLoader);break;case $t.KHR_TEXTURE_TRANSFORM:o[u]=new Uf;break;case $t.KHR_MESH_QUANTIZATION:o[u]=new Of;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function D1(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var $t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mf=class{constructor(t){this.parser=t,this.name=$t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new lt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yr(h),l.distance=u;break;case"spot":l=new Ic(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},gf=class{constructor(){this.name=$t.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(t,e,n){let i=[];t.color=new lt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],fn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,me))}return Promise.all(i)}},xf=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},_f=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new At(a,a)}return Promise.all(r)}},yf=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},vf=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mf=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new lt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,me)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bf=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sf=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new lt().setRGB(a[0],a[1],a[2],fn),Promise.all(r)}},wf=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ef=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new lt().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,me)),Promise.all(r)}},Tf=class{constructor(t){this.parser=t,this.name=$t.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Af=class{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Rf=class{constructor(t){this.parser=t,this.name=$t.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Cf=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},If=class{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Pf=class{constructor(t){this.name=$t.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Lf=class{constructor(t){this.name=$t.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Gn.TRIANGLES&&l.mode!==Gn.TRIANGLE_STRIP&&l.mode!==Gn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new wt,p=new I,m=new Ge,y=new I(1,1,1),v=new qe(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(p,m,y));for(let _ in c)if(_==="_COLOR_0"){let E=c[_];v.instanceColor=new Sn(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Ce.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Bm="glTF",Yo=12,Nm={JSON:1313821514,BIN:5130562},Df=class{constructor(t){this.name=$t.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yo,r=new DataView(t,Yo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Nm.JSON){let l=new Uint8Array(t,Yo+o,a);this.content=n.decode(l)}else if(c===Nm.BIN){let l=Yo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$t.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Bf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Bf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Jr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}u(d)},a,l,fn,f)})})}},Uf=class{constructor(){this.name=$t.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Of=class{constructor(){this.name=$t.KHR_MESH_QUANTIZATION}},$c=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*l,x=g-l,p=-2*d+3*f,m=d-f,y=1-p,v=m-f+u;for(let _=0;_!==a;_++){let E=o[x+_+a],S=o[x+_+c]*h,A=o[g+_+a],R=o[g+_]*h;r[_]=y*E+v*S+p*A+m*R}return r}},N1=new Ge,Ff=class extends $c{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return N1.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Um={9728:Qe,9729:hn,9984:Zu,9985:Ro,9986:wr,9987:ui},Om={33071:Ni,33648:Lo,10497:Fi},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},U1={CUBICSPLINE:void 0,LINEAR:Or,STEP:Ur},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function O1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ze({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function zs(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Gi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function F1(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function B1(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k1(s){let t,e=s.extensions&&s.extensions[$t.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+pf(e.attributes):t=s.indices+":"+pf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+pf(s.targets[n]);return t}function pf(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function kf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function z1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var H1=new wt,zf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new D1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Rc(this.options.manager):this.textureLoader=new Lc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ko(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return zs(r,a,i),Gi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[$t.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ds.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=ff[i.type],a=Jr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Me(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ff[i.type],l=Jr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,v=e.cache.get(y);v||(x=new l(a,m*d,i.count*d/h),v=new Gr(x,d/h),e.cache.add(y,v)),p=new Us(v,c,f%d/h,g)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),p=new Me(x,c,g);if(i.sparse!==void 0){let m=ff.SCALAR,y=Jr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new y(o[1],v,i.sparse.count*m),S=new l(o[2],_,i.sparse.count*c);a!==null&&(p=new Me(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,R=E.length;A<R;A++){let b=E[A];if(p.setX(b,S[A*c]),c>=2&&p.setY(b,S[A*c+1]),c>=3&&p.setZ(b,S[A*c+2]),c>=4&&p.setW(b,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Um[f.magFilter]||hn,h.minFilter=Um[f.minFilter]||ui,h.wrapS=Om[f.wrapS]||Fi,h.wrapT=Om[f.wrapT]||Fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qe&&h.minFilter!==hn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let p=new Ve(x);p.needsUpdate=!0,f(p)}),e.load(ds.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Gi(u,o),u.userData.mimeType=o.mimeType||z1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Bo,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Os,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ze}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[$t.KHR_MATERIALS_UNLIT]){let u=i[$t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new lt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],fn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,me)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=pe);let h=r.alphaMode||df.OPAQUE;if(h===df.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===df.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new At(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Dt&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let u=r.emissiveFactor;a.emissive=new lt().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&o!==Dt&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,me)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Gi(u,r),e.associations.set(u,{materials:t}),r.extensions&&zs(i,u,r),u})}createUniqueName(t){let e=ve.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[$t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Fm(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=k1(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[$t.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Fm(new jt,l,e),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?O1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=o[d],m,y=l[d];if(p.mode===Gn.TRIANGLES||p.mode===Gn.TRIANGLE_STRIP||p.mode===Gn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new mc(x,y):new Ht(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Gn.TRIANGLE_STRIP?m.geometry=uf(m.geometry,Oc):p.mode===Gn.TRIANGLE_FAN&&(m.geometry=uf(m.geometry,Vo));else if(p.mode===Gn.LINES)m=new Xr(x,y);else if(p.mode===Gn.LINE_STRIP)m=new Wr(x,y);else if(p.mode===Gn.LINE_LOOP)m=new vc(x,y);else if(p.mode===Gn.POINTS)m=new Mc(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&B1(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Gi(m,r),p.extensions&&zs(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&zs(i,u[0],r),u[0];let f=new Ae;r.extensions&&zs(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new He(_n.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Hr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Gi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new wt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new xc(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let y=0,v=f.length;y<v;y++){let _=f[y],E=d[y],S=g[y],A=x[y],R=p[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let b=n._createAnimationTracks(_,E,S,A,R);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new Ac(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,H1)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Fo:l.length>1?h=new Ae:l.length===1?h=l[0]:h=new Ce,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Gi(h,r),r.extensions&&zs(n,h,r),r.matrix!==void 0){let u=new wt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new Ae;n.name&&(r.name=i.createUniqueName(n.name)),Gi(r,n),n.extensions&&zs(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof gn||f instanceof Ve)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,c=[];ms[r.path]===ms.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ms[r.path]){case ms.weights:l=ki;break;case ms.rotation:l=zi;break;case ms.position:case ms.scale:l=Hi;break;default:n.itemSize===1?l=ki:l=Hi;break}let h=i.interpolation!==void 0?U1[i.interpolation]:Or,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ms[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=kf(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof zi?Ff:$c;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function V1(s,t,e){let n=t.attributes,i=new Bn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=kf(Jr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=kf(Jr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new In;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fm(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Bf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return Jt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Jt.workingColorSpace}" not supported.`),Gi(s,t),V1(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?F1(s,t.targets,e):s})}var G1={step:.065,segs:40,nTop:4.2,nBot:7,tumble:.07,frontCorner:[.26,.36],rearCorner:[.17,.16],flareFront:.04,flareRear:.06,cabinWidth:.82,cabinTumble:.2,roofPhi:.95};function Kc(s,t){if(t>=s[0][0])return s[0][1];for(let e=1;e<s.length;e++){let[n,i]=s[e];if(t>=n){let[r,o]=s[e-1],a=(r-t)/(r-n||1);return o+(i-o)*(.45*a+.55*a*a*(3-2*a))}}return s[s.length-1][1]}function W1(s,t,e){let n=Math.cos(t),i=Math.sin(t),r=2/(i>=0?s.nT:s.nB),o=Math.sign(n)*Math.abs(n)**r,a=Math.sign(i)*Math.abs(i)**r,c=(s.yb+s.yt)/2,l=(s.yt-s.yb)/2,h=s.hw*o*(1-s.tum*Math.max(0,a)),u=c+l*a;s.yArch&&Math.abs(h)>s.xIn&&u<s.yArch&&(u=s.yArch),e[0]=h,e[1]=u}function Jc(s,t){let e=(s.yb+s.yt)/2,n=(s.yt-s.yb)/2,i=_n.clamp((t-e)/n,-1,1),r=i>=0?s.nT:s.nB,o=Math.abs(i)**(r/2),a=Math.sqrt(Math.max(0,1-o*o));return s.hw*a**(2/r)*(1-s.tum*Math.max(0,i))}function jr(s,t,{segs:e=48,phi0:n=-Math.PI/2,phi1:i=Math.PI*1.5,closed:r=!0}={}){let o=r?e:e+1,a=[],c=[],l=[0,0];for(let u of s){let f=t(u);for(let d=0;d<o;d++)W1(f,n+(i-n)*d/e,l),a.push(l[0],l[1],u)}for(let u=0;u<s.length-1;u++)for(let f=0;f<e;f++){let d=u*o+f,g=u*o+(f+1)%o,x=d+o,p=g+o;c.push(d,x,g,g,x,p)}if(r)for(let[u,f]of[[0,!0],[s.length-1,!1]]){let d=a.length/3,g=0,x=0;for(let m=0;m<o;m++){let y=(u*o+m)*3;a.push(a[y],a[y+1],a[y+2]),g+=a[y],x+=a[y+1]}a.push(g/o,x/o,s[u]);let p=d+o;for(let m=0;m<o;m++){let y=d+m,v=d+(m+1)%o;f?c.push(p,y,v):c.push(p,v,y)}}let h=new jt;return h.setAttribute("position",new kt(a,3)),h.setIndex(c),h.computeVertexNormals(),h}function gs(s,t,e){let n=Math.max(2,Math.ceil((s-t)/e)),i=[];for(let r=0;r<=n;r++)i.push(s+(t-s)*r/n);return i}var Hf=new Map;function km(s,t){if(Hf.has(s))return Hf.get(s);let e=G1,{L:n,W:i,wb:r}=t,o=n/2,a=r/2+.02,c=-r/2,l=t.cab!=="sedan",h=t.top||[[o,.66],[o-.08,.76],[o-.26,.84],[o*.42,.95],[-o*.55,1],[-o*.8,1.03],[-o*.95,1],[-o,.88]],u=[[o,.31],[o-.28,.26],[-o+.32,.27],[-o,.33]],f=[{z:a,y:.36,r:.45,flare:e.flareFront},{z:c,y:.36,r:.45,flare:e.flareRear}],d=i/2-.06,[g,x]=e.frontCorner,[p,m]=e.rearCorner,y=k=>{let K=d,it=k-(o-x),pt=-o+m-k;it>0&&(K=d-g+g*Math.sqrt(Math.max(0,1-(it/x)**2))),pt>0&&(K=d-p+p*Math.sqrt(Math.max(0,1-(pt/m)**2)));for(let Ct of f){let gt=(k-Ct.z)/(Ct.r+.3);Math.abs(gt)<1&&(K+=Ct.flare*(1-gt*gt)**2)}return K},v=i/2-.39,_=k=>{let K=0;for(let it of f){let pt=k-it.z;Math.abs(pt)<it.r&&(K=Math.max(K,it.y+Math.sqrt(it.r*it.r-pt*pt)))}return{hw:y(k),yb:Kc(u,k),yt:Kc(h,k),nT:e.nTop,nB:e.nBot,tum:e.tumble,xIn:v,yArch:K}},E=t.cabin||{sedan:[[o*.42,.95],[-o*.02,1.4],[-o*.36,1.43],[-o*.8,1.03]],coupe:[[o*.4,.95],[-o*.06,1.34],[-o*.32,1.36],[-o*.84,1.02]],gran:[[o*.42,.95],[-o*.03,1.35],[-o*.34,1.37],[-o*.86,1.02]]}[t.cab],S=(k,K=0)=>{let it=_(k);return{hw:y(k)*(t.cabW||e.cabinWidth)+K,yb:it.yt-.14,yt:Kc(E,k)+K,nT:2.8,nB:6,tum:t.cabTum||e.cabinTumble,xIn:0,yArch:0}},[A,R,b,M]=E,P=jr(gs(o,-o,e.step),_,{segs:e.segs}),B=jr(gs(A[0],M[0],e.step),k=>S(k),{segs:24}),L=e.roofPhi,H=(k,K,it,pt,Ct)=>jr(gs(k,K,e.step),gt=>S(gt,.006),{segs:Ct,phi0:it,phi1:pt,closed:!1}),Z=H(R[0]+.1,b[0]-.12,L,Math.PI-L,24),V=[];for(let k of[1,-1]){let K=k>0?L:Math.PI-L;V.push(H(A[0]-.02,R[0]+.1,K-.07,K+.07,3)),V.push(H(b[0]-.08,M[0]+.05,Math.min(K-(l?.16:.24)*k,K+.05*k),Math.max(K-(l?.16:.24)*k,K+.05*k),4))}let et={h:o,zf:a,zr:c,arches:f,top:h,cabin:E,bodySec:_,cabSec:S,body:P,glassGeo:B,roofGeo:Z,pillars:V,topY:k=>Kc(h,k)};return Hf.set(s,et),et}function Zo(s,t,e,n,i,r,o=.004){let a=gs(e,n,.05),c=[],l=[];for(let u of a){let f=s.bodySec(u);for(let d of[i,r])c.push(t*(Jc(f,d)+o),d,u)}for(let u=0;u<a.length-1;u++){let f=u*2;t<0?l.push(f,f+1,f+2,f+1,f+3,f+2):l.push(f,f+2,f+1,f+1,f+2,f+3)}let h=new jt;return h.setAttribute("position",new kt(c,3)),h.setIndex(l),h.computeVertexNormals(),h}var zm=(s,t)=>t.map(([e,n])=>[e*s,n]),Gm={phantom:{L:4.6,W:2.04,wb:2.72,wing:"big",lamps:"slit",tail:"bar",roof:1,top:[[1,.54],[.95,.68],[.8,.84],[.6,.9],[.4,.91],[-.2,.94],[-.6,.98],[-.95,.94],[-1,.8]],cabin:[[.48,.88],[.02,1.17],[-.22,1.18],[-.86,.94]]},gepard:{L:4.45,W:2,wb:2.64,wing:"lip",lamps:"round",tail:"round",roof:0,top:[[1,.55],[.95,.7],[.8,.86],[.6,.9],[.4,.91],[-.3,.95],[-.6,.99],[-.94,.92],[-1,.76]],cabin:[[.42,.89],[0,1.25],[-.2,1.26],[-.95,.9]]},buran:{L:4.85,W:2.02,wb:2.84,wing:"lip",lamps:"block",tail:"triple",roof:0,stripe:1,top:[[1,.7],[.97,.82],[.85,.9],[.3,.98],[-.5,1],[-.8,1.04],[-.96,1.02],[-1,.86]],cabin:[[.26,.96],[-.12,1.36],[-.38,1.37],[-.82,1.02]]},molniya:{L:4.95,W:1.98,wb:2.96,wing:"lip",lamps:"slit",tail:"bar",roof:1,cab:"gran"},shahin:{L:4.7,W:1.98,wb:2.8,wing:"big",lamps:"block",tail:"round",roof:1,cab:"coupe"},police:{L:4.95,W:1.98,wb:2.96,wing:"none",lamps:"block",tail:"bar",roof:0,cab:"sedan",police:1}},Gf=Object.keys(Gm),dn=724242,Hm=857118,Vm=6120558,$o=15923455,Ko=16716838;function Nt(s,t,e,n=0,i=null){let r=t.index?t.toNonIndexed():t.clone();i&&r.applyMatrix4(i);for(let h of Object.keys(r.attributes))h!=="position"&&h!=="normal"&&r.deleteAttribute(h);let o=r.attributes.position.count,a=new lt(e),c=new Float32Array(o*3),l=new Float32Array(o).fill(n);for(let h=0;h<o;h++)c.set([a.r,a.g,a.b],h*3);r.setAttribute("color",new Me(c,3)),r.setAttribute("_paint",new Me(l,1)),s.push(r)}var le=(s,t,e,n=0,i=0,r=0)=>new wt().makeRotationFromEuler(new en(n,i,r)).setPosition(s,t,e),Ie=(s,t,e)=>new nn(s,t,e),gi=.37;function X1(){let s=[],t=e=>e.rotateZ(Math.PI/2);Nt(s,t(new un(gi,gi,.27,22,1,!0)),789518),Nt(s,new Bs(.28,gi,22).rotateY(Math.PI/2).translate(.135,0,0),1250070),Nt(s,new ls(.28,18).rotateY(Math.PI/2).translate(.05,0,0),526603),Nt(s,new Bs(.245,.285,22).rotateY(Math.PI/2).translate(.137,0,0),12173514),Nt(s,t(new un(.06,.06,.05,8)).translate(.115,0,0),12173514);for(let e=0;e<10;e++){let n=e/10*Math.PI*2+(e%2?.13:-.13);Nt(s,Ie(.03,.21,.032),10792120,0,new wt().makeRotationX(n).multiply(le(.12,.155,0)))}return Nt(s,Ie(.05,.13,.07),13770540,0,le(.07,.17,.07)),qo(s)}var Vf=null;function Wm(s){let t={cab:"coupe",...Gm[s]},e=t.L/2,n=t.W;t.top&&(t.top=zm(e,t.top)),Array.isArray(t.cabin)&&(t.cabin=zm(e,t.cabin));let i=km(s,t),r=[],o=[],a=(p,m)=>Jc(i.bodySec(p),m),[c,l,h,u]=i.cabin;Nt(r,i.body,16777215,1),Nt(r,i.glassGeo,Hm),Nt(r,i.roofGeo,t.roof?dn:16777215,t.roof?0:1);for(let p of i.pillars)Nt(r,p,t.roof?dn:16777215,t.roof?0:1);for(let p of i.arches)Nt(r,new un(p.r-.01,p.r-.01,n-.25,12,1,!0,0,Math.PI).rotateZ(Math.PI/2).scale(1,1,1),328966,0,le(0,p.y,p.z));for(let p of[-1,1]){Nt(r,Zo(i,p,i.zf-.52,i.zr+.52,.27,.4,.008),dn);let m=c[0]-.62,y=i.topY(m)+.1,v=Jc(i.cabSec(m),y);Nt(r,Ie(.16,.025,.05),dn,0,le(p*(v+.05),y-.02,m)),Nt(r,new pi(.1,10,6).scale(1.1,.55,.7),16777215,1,le(p*(v+.17),y,m)),Nt(r,Zo(i,p,i.zr+1,i.zr+.58,.55,.78,.006),dn),Nt(r,Ie(.3,.16,.1),dn,0,le(p*.62,.42,e-.06,0,p*.28));let _=e-.2,E=i.topY(_)-.1,S=p*.63;if(Nt(r,Ie(.44,.13,.12),dn,0,le(S,E,_+.02,-.2,p*.42)),t.lamps==="round")for(let R of[-.1,.1])Nt(o,new ls(.055,12),$o,0,le(S+R*p,E,_+.1-R*.45,-.2,p*.42));else if(t.lamps==="slit")Nt(o,Ie(.42,.035,.05),$o,0,le(S,E+.03,_+.07,-.2,p*.42));else for(let R of[-.11,.11])Nt(o,Ie(.14,.07,.05),$o,0,le(S+R*p,E,_+.07-R*.45,-.2,p*.42));t.lamps!=="slit"&&Nt(o,Ie(.4,.018,.05),$o,0,le(S,E-.065,_+.07,-.2,p*.42));let A=i.topY(-e*.97)-.16;if(Nt(r,Ie(.66,.17,.05),dn,0,le(p*.5,A,-e-.005)),t.tail==="round")for(let R of[.36,.62])Nt(o,new Ec(.055,.016,6,16),Ko,0,le(p*R,A,-e-.04));else if(t.tail==="triple")for(let R of[.28,.46,.64])Nt(o,Ie(.1,.1,.03),Ko,0,le(p*R,A,-e-.035));else Nt(o,Ie(.62,.03,.03),Ko,0,le(p*.48,A+.03,-e-.035));Nt(r,new un(.06,.06,.14,10,1,!0).rotateX(Math.PI/2),Vm,0,le(p*.4,.34,-e-.02)),Nt(r,new ls(.055,10).rotateY(Math.PI),131587,0,le(p*.4,.34,-e-.03))}t.tail==="bar"&&Nt(o,Ie(.4,.022,.03),Ko,0,le(0,i.topY(-e*.97)-.13,-e-.03)),Nt(r,Ie(.82,.17,.08),dn,0,le(0,.42,e-.015)),Nt(r,Ie(n*.66,.03,.16),dn,0,le(0,.28,e-.05)),Nt(r,Ie(n*.74,.17,.24),dn,0,le(0,.34,-e+.08));for(let p of[-.22,0,.22])Nt(r,Ie(.022,.12,.3),Vm,0,le(p,.29,-e+.02));if(t.wing==="big"){let p=-e*.9,m=i.topY(p);for(let y of[-1,1])Nt(r,Ie(.035,.24,.16),dn,0,le(y*.55,m+.1,p)),Nt(r,Ie(.03,.17,.36),dn,0,le(y*(n/2-.1),m+.22,p-.04));Nt(r,Ie(n-.2,.035,.32),dn,0,le(0,m+.23,p-.04,.1))}else t.wing==="lip"&&Nt(r,Ie(n*.7,.035,.16),t.roof?dn:16777215,t.roof?0:1,le(0,i.topY(-e*.95)+.03,-e*.94,.2));if(t.stripe){let p=[],m=[],y=(S,A,R,b)=>{let M=gs(A,R,.12),P=p.length/3;for(let B of M)p.push(S-.11,b(B,S-.11),B,S+.11,b(B,S+.11),B);for(let B=0;B<M.length-1;B++){let L=P+B*2;m.push(L,L+1,L+2,L+1,L+3,L+2)}},v=(S,A)=>{let R=i.bodySec(S),b=(R.yt-R.yb)/2;return(R.yt+R.yb)/2+b*(1-(Math.abs(A)/R.hw)**R.nT)**(1/R.nT)+.008},_=(S,A)=>{let R=i.cabSec(S,.012),b=(R.yt-R.yb)/2;return(R.yt+R.yb)/2+b*Math.max(0,1-(Math.abs(A)/R.hw)**R.nT)**(1/R.nT)+.004};for(let S of[-.17,.17])y(S,e-.1,c[0]-.02,v),y(S,l[0]+.08,h[0]-.1,_),y(S,u[0]+.02,-e+.06,v);let E=new jt;E.setAttribute("position",new kt(p,3)),E.setIndex(m),E.computeVertexNormals(),Nt(r,E,15921906)}if(t.police){for(let p of[-1,1])Nt(r,Zo(i,p,e-.35,-e+.3,.52,.72,.005),733119),Nt(r,Zo(i,p,e-.35,-e+.3,.47,.51,.005),16765952);Nt(r,Ie(1.15,.05,.3),dn,0,le(0,(l[1]+h[1])/2+.03,(l[0]+h[0])/2))}Vf=Vf||X1();let f=n/2-.17,d=[[f,gi,i.zf],[-f,gi,i.zf],[f,gi,i.zr],[-f,gi,i.zr]],g=[];Nt(g,jr(gs(e,-e,.42),i.bodySec,{segs:12}),16777215,1),Nt(g,jr(gs(c[0],u[0],.45),p=>i.cabSec(p),{segs:10}),Hm);for(let[p,m,y]of d)Nt(g,new un(gi,gi,.26,8).rotateZ(Math.PI/2),789518,0,le(p,m,y));for(let p of[-1,1])Nt(g,Ie(.5,.06,.04),Ko,0,le(p*.5,i.topY(-e*.97)-.15,-e-.03)),Nt(g,Ie(.36,.06,.04),$o,0,le(p*.6,i.topY(e-.16)-.07,e-.02));let x={body:qo(r),glow:qo(o),wheel:Vf,far:qo(g),R:gi,wheels:d,smooth:!0,flag:[-n/2+.42,i.topY(-e*.93)-.02,-e*.93],roofY:(l[1]+h[1])/2+.08,roofZ:(l[0]+h[0])/2};for(let p of[x.body,x.glow,x.far,x.wheel])p.computeBoundingBox();return x}var qm=.52,Ym=.112,Qc=.5,Xm=.25,tl=.5,nl=["01","02","03","04","05","06","07","08","09"],q1="#f8c300",jc='"Bahnschrift", "DIN Alternate", "Arial Narrow", Arial, sans-serif',Y1=/[^A-Z]/g;function Jo(s){if(s=s&&typeof s=="object"?s:{},s.style==="custom")return{style:"custom",text:String(s.text??"").toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").replace(/\s+/g," ").trim().slice(0,9)||"NITRO"};let t=String(s.num??"").replace(/\D/g,"").slice(0,4).padStart(4,"0"),e=String(s.ser??"").toUpperCase().replace(Y1,"").slice(0,2).padEnd(2,"A"),n=nl.includes(s.reg)?s.reg:"01";return{style:"tj",num:t,ser:e,reg:n}}function jo(){let s="ABCEHKMOPTXY",t=e=>Math.floor(Math.random()*e);return{style:"tj",num:String(1e3+t(9e3)),ser:s[t(s.length)]+s[t(s.length)],reg:nl[t(5)]}}function il(s){return["wave","emblem","none"].includes(s)?s:"wave"}function Z1(s,t,e,n){s.beginPath();for(let i=0;i<10;i++){let r=-Math.PI/2+i*Math.PI/5,o=i%2?n*.42:n;s.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}s.closePath(),s.fill()}function Zm(s,t,e,n,i){let r=i*2/7,o=i*3/7;s.fillStyle="#cc0000",s.fillRect(t,e,n,r),s.fillStyle="#ffffff",s.fillRect(t,e+r,n,o),s.fillStyle="#006600",s.fillRect(t,e+r+o,n,i-r-o);let a=t+n/2,c=o,l=c*.36,h=e+r+c*.78;s.fillStyle=q1,s.fillRect(a-l/2,h-c*.07,l,c*.07);for(let[d,g]of[[0,.11],[-.12,.075],[.12,.075]])s.beginPath(),s.arc(a+d*c,h-c*.08,g*c,Math.PI,0),s.fill(),s.beginPath(),s.arc(a+d*c,h-c*.08-g*c-c*.025,c*.022,0,Math.PI*2),s.fill();let u=h+c*.02,f=c*.5;for(let d=0;d<7;d++){let g=-Math.PI/2+(d-3)*.33;Z1(s,a+Math.cos(g)*f,u+Math.sin(g)*f,c*.062)}}function sl(s,t){let e=Jo(t),n=s.getContext("2d"),i=s.width,r=s.height;return n.clearRect(0,0,i,r),n.fillStyle="#f7f7f4",n.beginPath(),n.roundRect(3,3,i-6,r-6,12),n.fill(),n.lineWidth=5,n.strokeStyle="#111",n.stroke(),n.fillStyle="#111",n.textBaseline="middle",n.textAlign="center",e.style==="custom"?(n.font=`700 74px ${jc}`,n.fillText(e.text,i/2,r/2+3,i-40),e):(Zm(n,14,14,70,40),n.strokeStyle="#333",n.lineWidth=1.5,n.strokeRect(14,14,70,40),n.fillStyle="#0a2a7a",n.font=`700 32px ${jc}`,n.fillText("TJ",49,80),n.fillStyle="#111",n.font=`700 80px ${jc}`,n.fillText(`${e.num} ${e.ser}`,252,r/2+4,300),n.fillRect(410,12,3,r-24),n.font=`700 64px ${jc}`,n.fillText(e.reg,462,r/2+4),e)}var $m=new tn(qm,Ym),Km=new nn(qm+.02,Ym+.02,.012),Jm=new ze({color:723723,roughness:.6,metalness:0});function $1(s){let t=document.createElement("canvas");t.width=512,t.height=112;let e=new kn(t);e.colorSpace=me,e.anisotropy=4;let n=new ze({map:e,roughness:.38,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),i=()=>{let o=new Ae,a=new Ht(Km,Jm);a.position.z=-.008;let c=new Ht($m,n);return o.add(a,c),o},r={front:i(),rear:i(),set(o){r.value=sl(t,o),e.needsUpdate=!0}};return r.set(s),r}var Hs=null;function jm(){if(Hs)return Hs;let s=document.createElement("canvas");return s.width=512,s.height=256,Zm(s.getContext("2d"),0,0,512,256),Hs=new kn(s),Hs.colorSpace=me,Hs.anisotropy=4,Hs.userData.shared=!0,Hs}var Qm=new tn(Qc,Xm,20,6).translate(Qc/2,-Xm/2,0),t0=new un(.011,.013,tl,8).translate(0,tl/2,0),e0=new pi(.022,10,8),n0=new un(.035,.045,.04,12),el=new ze({color:13225686,metalness:0,roughness:.5}),i0=new ze({color:16302848,metalness:0,roughness:.5}),s0=new tn(.3,.15),r0=new nn(.32,.17,.014),o0=[$m,Km,Jm,Qm,t0,e0,n0,el,i0,s0,r0];function K1(s){let t={uTime:{value:0},uAmp:{value:.02},uStretch:{value:0},uFreq:{value:4}},e=new ze({map:jm(),side:pe,roughness:.62,metalness:0});e.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uAmp, uStretch, uFreq;`).replace("#include <beginnormal_vertex>",`float fk = position.x / ${Qc.toFixed(3)};
         float ph = position.x * 13.0 - uTime * uFreq + position.y * 3.0;
         float dz = cos(ph) * 13.0 * uAmp * fk + sin(ph) * uAmp / ${Qc.toFixed(3)};
         vec3 objectNormal = normalize(vec3(-dz, 0.0, 1.0));
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`).replace("#include <begin_vertex>",`vec3 transformed = position;
         transformed.z += sin(ph) * uAmp * fk;
         // \u0431\u0435\u0437 \u0432\u0435\u0442\u0440\u0430 \u043F\u043E\u043B\u043E\u0442\u043D\u043E \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442 \u0432\u043D\u0438\u0437, \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0430\u0434
         float hang = 1.0 - uStretch;
         transformed.y -= position.x * hang * 0.85;
         transformed.x *= mix(0.55, 1.0, uStretch);`)};let n=new Ae,i=new Ht(t0,el),r=new Ht(e0,i0);r.position.y=tl+.015;let o=new Ht(n0,el),a=new Ht(Qm,e);a.position.set(.012,tl-.01,0),a.rotation.y=Math.PI/2,a.castShadow=!s,i.castShadow=!0,n.add(o,i,r,a);let c=0;return{object:n,update(l,h){let u=Math.abs(h);c+=(Math.min(1,u/18)-c)*Math.min(1,l*2.5),t.uStretch.value=c,t.uAmp.value=.012+c*.045,t.uFreq.value=3+u*.32,t.uTime.value+=l},dispose(){e.dispose()}}}function J1(){let s=new Ae,t=new Ht(r0,el);t.position.z=-.004;let e=new Ht(s0,new ze({map:jm(),roughness:.25,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.position.z=.0045,s.add(t,e),{object:s,update(){},dispose(){e.material.dispose()}}}function a0(s,t,e){let n=$1(t.plate),i=(a,c,l)=>{a.position.copy(c.pos),a.rotation.set(c.rotX||0,l?Math.PI:0,0),s.body.add(a)};e.plateF&&i(n.front,e.plateF,!1),e.plateR&&i(n.rear,e.plateR,!0),s.plates=n,s.setPlate=a=>n.set(a);let r=il(t.flag),o=null;if(r==="wave"&&e.flagWave)o=K1(t.lowQuality),o.object.position.copy(e.flagWave);else if(r==="emblem"&&e.emblem){o=J1();let{pos:a,normal:c}=e.emblem;o.object.position.copy(a),o.object.lookAt(a.clone().add(c))}return o&&s.body.add(o.object),s.flag=o,s}function c0(s){let t=s.getCenter(new I),e=s.max.y-s.min.y;return{plateF:{pos:new I(t.x,s.min.y+e*.28,s.max.z+.02)},plateR:{pos:new I(t.x,s.min.y+e*.32,s.min.z-.02)},flagWave:new I(s.min.x+.3,s.max.y-.02,s.min.z+.45),emblem:{pos:new I(t.x,s.min.y+e*.55,s.min.z-.02),normal:new I(0,0,-1)}}}var Qr=62,l0=80,no={phantom:"\u0424\u0430\u043D\u0442\u043E\u043C",gepard:"\u0413\u0435\u043F\u0430\u0440\u0434",buran:"\u0411\u0443\u0440\u0430\u043D",molniya:"\u041C\u043E\u043B\u043D\u0438\u044F",shahin:"\u0428\u0430\u04B3\u0438\u043D",police:"\u041F\u0430\u0442\u0440\u0443\u043B\u044C",sport:"\u041A\u043E\u043C\u0435\u0442\u0430",coupe:"\u0421\u0442\u0440\u0435\u043B\u0430",hatch:"\u0418\u0441\u043A\u0440\u0430",sedan:"\u0411\u0430\u0440\u0441",jeep:"\u041F\u0430\u043C\u0438\u0440",bus:"\u041A\u0430\u0440\u0430\u0432\u0430\u043D"},f0={phantom:"\u0413\u0438\u043F\u0435\u0440\u043A\u0430\u0440 \u0441 \u0430\u043D\u0442\u0438\u043A\u0440\u044B\u043B\u043E\u043C",gepard:"\u0411\u044B\u0441\u0442\u0440\u043E\u0435 \u043A\u0443\u043F\u0435",buran:"\u041C\u043E\u0449\u043D\u044B\u0439 \u043C\u0430\u0441\u043B\u043A\u0430\u0440",molniya:"\u0413\u0440\u0430\u043D\u0434-\u0442\u0443\u0440\u0435\u0440",shahin:"\u0417\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u043E\u0435 \u043A\u0443\u043F\u0435",sport:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430",coupe:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u043E\u0435 \u043A\u0443\u043F\u0435",hatch:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",sedan:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",jeep:"\u0413\u043E\u0440\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",bus:"\u0412\u0435\u0441\u0451\u043B\u044B\u0439 \u0444\u0443\u0440\u0433\u043E\u043D",police:"\u041F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0434\u0430\u043D \u0441 \u043C\u0438\u0433\u0430\u043B\u043A\u043E\u0439"},d0=["police"],qf="phantom",xi={red:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439",hex:14886446},orange:{name:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439",hex:16747038},yellow:{name:"\u0416\u0451\u043B\u0442\u044B\u0439",hex:16763167},green:{name:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",hex:3123279},teal:{name:"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439",hex:1226173},blue:{name:"\u0421\u0438\u043D\u0438\u0439",hex:2385120},white:{name:"\u0411\u0435\u043B\u044B\u0439",hex:16053488},black:{name:"\u0427\u0451\u0440\u043D\u044B\u0439",hex:2961981}},ea="red",al=s=>"#"+(xi[s]||xi[ea]).hex.toString(16).padStart(6,"0"),ol=new zn({vertexColors:!0,flatShading:!0}),Wf=new ze({vertexColors:!0,metalness:.42,roughness:.2,envMapIntensity:1.25}),p0=new ze({vertexColors:!0,metalness:.2,roughness:.6}),m0=new Dt({vertexColors:!0}),g0=new Dt({color:16722460}),x0=new Dt({color:16758062}),Xf=new nn(1,1,1),_0=new wc(.15,.95,5).rotateX(-Math.PI/2).translate(0,0,-.45),ta=new Set([ol,Wf,p0,m0,g0,x0,Xf,_0,...o0]),to={},j1=0;async function y0(s){let t=new Zc,e=Object.keys(no).filter(n=>!Gf.includes(n));for(let n of Gf){let i=to[n]=Wm(n);for(let r of["body","glow","wheel","far"])ta.add(i[r])}await Promise.all(e.map(async n=>{let i=await t.loadAsync(`/models/${n}.glb`),r={};for(let o of["body","wheel","far"]){let a=i.scene.getObjectByName(o);r[o]=a.geometry,o==="body"&&Object.assign(r,a.userData),a.geometry.computeBoundingBox(),ta.add(a.geometry)}to[n]=r,s&&s(++j1/e.length)}))}var h0=new Map;function rl(s,t,e){let n=s+t+e,i=h0.get(n);if(i)return i;let r=to[s][t],o=r.attributes.color.clone(),a=r.attributes._paint,c=new lt((xi[e]||xi[ea]).hex);for(let l=0;l<a.count;l++){let h=a.getX(l);h>0&&o.setXYZ(l,c.r*h,c.g*h,c.b*h)}return i=new jt,r.index&&i.setIndex(r.index),i.setAttribute("position",r.attributes.position),i.setAttribute("color",o),r.attributes.normal&&to[s].smooth&&i.setAttribute("normal",r.attributes.normal),i.boundingBox=r.boundingBox,i.computeBoundingSphere(),h0.set(n,i),ta.add(i),i}function Vs(s,t){t&&t.flag&&t.flag.dispose(),s.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!ta.has(e.geometry)&&e.geometry.dispose();for(let n of[].concat(e.material||[]))ta.has(n)||(n.map&&!n.map.userData.shared&&n.map.dispose(),n.dispose())})}function Gs(s,t,e={}){let n=t==="police",i=to[t]?t:qf,r=to[i],o=new Ae,a=new Ae,c=new Ae;o.add(a);let l=n?"white":xi[e.paint]?e.paint:ea,h=(A,R,b)=>{let M=new Ht(A,R);return M.castShadow=b,M},u=!!r.smooth,f=h(rl(i,"body",l),u?Wf:ol,!0),d=h(rl(i,"far",l),u?Wf:ol,!1);r.glow&&a.add(h(r.glow,m0,!1)),d.visible=!1,a.add(f,c),o.add(d);let g=new qe(r.wheel,u?p0:ol,4);g.castShadow=!0,g.frustumCulled=!1,o.add(g);let x=r.body.boundingBox,p=x.max.x-x.min.x,m=x.max.y-x.min.y,y=new Ae;for(let A of[-1,1]){let R=h(Xf,g0,!1);R.scale.set(p*(u?.13:.17),u?.05:.08,.05),R.position.set(A*p*.29,u?.72:x.min.y+m*.5,x.min.z+(u?.02:-.01)),y.add(R)}y.visible=!1;let v=[-1,1].map(A=>{let R=h(_0,x0,!1);return R.position.set(A*.4,x.min.y+.18,x.min.z),R.visible=!1,R});a.add(y,...v);let _={group:o,body:a,shell:f,far:d,detail:c,wheels:g,brake:y,flames:v,wheelR:r.R,hubs:r.wheels,spin:0,steerA:0},E=c0(x);r.flag&&E.flagWave.set(...r.flag);let S=a0({body:c},e,E);if(_.flag=S.flag,_.setPlate=S.setPlate,_.setPaint=A=>{n||!xi[A]||(l=A,f.geometry=rl(i,"body",A),d.geometry=rl(i,"far",A))},n){let A=r.body.attributes.position,R=0,b=0;for(let M=0;M<A.count;M++)A.getY(M)>x.max.y-.04&&(R+=A.getZ(M),b++);R=r.smooth?r.roofZ:R/(b||1),_.siren=[16722474,2780159].map((M,P)=>{let B=h(Xf,new Dt({color:M}),!1);return B.scale.set(.46,.15,.34),B.position.set(P?.25:-.25,(r.smooth?r.roofY:x.max.y)-.03,R),B.userData={on:new lt(M),off:new lt(M).multiplyScalar(.25)},a.add(B),B})}return M0(_),_}function v0(s,t){let e=t>55;s.far.visible=e,s.body.visible=s.wheels.visible=!e,s.detail.visible=t<13,s.shell.castShadow=s.wheels.castShadow=t<35}var Q1=new wt,tb=new Ge,u0=new en(0,0,0,"YXZ"),eb=new I,nb=new I(1,1,1);function M0(s){for(let t=0;t<4;t++){let e=s.hubs[t],n=t%2===1;u0.set(n?-s.spin:s.spin,(t<2?s.steerA:0)+(n?Math.PI:0),0),s.wheels.setMatrixAt(t,Q1.compose(eb.set(e[0],e[1],e[2]),tb.setFromEuler(u0),nb))}s.wheels.instanceMatrix.needsUpdate=!0}function io(s,t,e,n,i,r){if(s.body.visible){s.spin=(s.spin+e/s.wheelR*t)%(Math.PI*2);let o=Math.max(-.56,Math.min(.56,n));s.steerA+=(o-s.steerA)*Math.min(1,t*14),M0(s),s.flag&&s.detail.visible&&s.flag.update(t,e);for(let a of s.flames)a.visible=i,i&&a.scale.set(1,1,.7+Math.random()*.7);s.brake.visible=!!r}if(sb(s,t,e),s.siren){let o=performance.now()/1e3%.5<.25?0:1;s.siren.forEach((a,c)=>a.material.color.copy(c===o?a.userData.on:a.userData.off))}}var ib={stiffness:95,damping:13,pitchPerAcc:.0042,rollPerAcc:.0065,maxPitch:.055,maxRoll:.075};function sb(s,t,e){let n=ib,i=s._susp??(s._susp={spd:e,yaw:s.group.rotation.y,acc:0,lat:0,p:0,pv:0,r:0,rv:0});if(t<=0)return;let r=s.group.rotation.y-i.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));let o=(e-i.spd)/t,a=e*(r/t);i.spd=e,i.yaw=s.group.rotation.y;let c=Math.min(1,t*8);i.acc+=(_n.clamp(o,-60,60)-i.acc)*c,i.lat+=(_n.clamp(a,-40,40)-i.lat)*c;let l=_n.clamp(-i.acc*n.pitchPerAcc,-n.maxPitch*.7,n.maxPitch),h=_n.clamp(i.lat*n.rollPerAcc,-n.maxRoll,n.maxRoll),u=Math.min(t,.1);for(;u>0;){let f=Math.min(u,.008333333333333333);i.pv+=(n.stiffness*(l-i.p)-n.damping*i.pv)*f,i.rv+=(n.stiffness*(h-i.r)-n.damping*i.rv)*f,i.p+=i.pv*f,i.r+=i.rv*f,u-=f}s.body.rotation.x=i.p,s.body.rotation.z=i.r,s.body.position.y=-Math.abs(i.p)*.6}function cl(s,t){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.font='bold 56px "Segoe UI", Arial, sans-serif';let i=Math.min(500,n.measureText(s).width+70),r=(512-i)/2;n.fillStyle="rgba(8,10,16,0.72)",n.beginPath(),n.roundRect(r,20,i,88,22),n.fill(),n.fillStyle=t,n.fillRect(r+16,44,12,40),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(s,r+42,66,i-56);let o=new kn(e);o.colorSpace=me;let a=new pc(new Oo({map:o,transparent:!0,fog:!1,depthWrite:!1}));return a.scale.set(4.4,1.1,1),a.position.y=2.9,a}var Qo={boostAfter:.55,minSpeed:9,powerSpeed:18,grip:7,gripOff:3.5,gripHandbrake:.9,gripDrift:1.9,gripDriftLift:4.2,counterGrip:1.4,maxSlip:.95,exitSlip:.1,handbrakeYaw:1.5,angle:.36,angleSteer:.24,angleGas:.08,angleHold:3.2,keepYaw:.75,carry:.32,regain:3.2},eo=class{constructor(){this.pos=new I,this.yaw=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.nitro=1,this.nitroLock=!1,this.hint=-1,this.pitch=0,this.onRoad=!0,this.boosting=!1,this.braking=!1,this.drifting=!1,this.wallHit=0,this.proj=null,this.driftMode=!1,this.driftT=0,this.charge=0,this.miniT=0,this.grip=Qo.grip}reset(t,e){this.pos.copy(t),this.yaw=e,this.vx=this.vz=this.fwd=this.lat=this.steer=0,this.hint=-1,this.driftMode=!1,this.charge=this.miniT=this.rushT=0,this.grip=Qo.grip}update(t,e,n){let i=Math.sin(this.yaw),r=Math.cos(this.yaw),o=Math.cos(this.yaw),a=-Math.sin(this.yaw),c=this.vx*i+this.vz*r,l=this.vx*o+this.vz*a,h=n.project(this.pos.x,this.pos.z,this.hint);this.hint=h.i,this.onRoad=Math.abs(h.off)<Be+ii,this.nitro<=.001?this.nitroLock=!0:this.nitro>=.15&&(this.nitroLock=!1);let u=!!(e.nitro&&e.up&&!this.nitroLock&&c>2);this.miniT=e.down?0:Math.max(0,this.miniT-t),this.rushT=Math.max(0,(this.rushT||0)-t),this.boosting=u||this.miniT>0||this.rushT>0,u?this.nitro=Math.max(0,this.nitro-.33*t):this.nitro=Math.min(1,this.nitro+(this.drifting?.14:.05)*t);let f=Math.abs(h.off);this.onCurb=f>Be&&f<Be+ii&&n.isCurb(h.i);let d=e.draft||0,g=((this.rushT>0?l0+4:u?l0:this.miniT>0?Qr+9:Qr)+d*7)*(this.onRoad?1:.6),x=0;e.up&&(x+=((this.boosting?38:24)+d*6)*Math.max(.08,1-Math.max(0,c)/g)),this.miniT>0&&c<g&&(x+=13),this.rushT>0&&e.up&&c<g&&(x+=24),this.onCurb&&(c-=c*.12*t),e.down&&(x-=c>1?45:c>-14?15:0),this.braking=!!(e.down&&c>1),c+=x*t;let p=(this.onRoad?.015:.3)+(e.up||e.down?0:.3)+(e.handbrake?.8:0);c-=c*p*t,c>g&&(c-=(c-g)*1.5*t);let m=e.steer!==void 0?e.steer:(e.left?1:0)-(e.right?1:0);this.steer+=(m-this.steer)*Math.min(1,t*8);let y=Math.min(1,Math.abs(c)/8),v=1-.5*Math.min(1,Math.abs(c)/Qr),_=this.steer*2.3*y*v*(c<0?-1:1),E=Qo,S=Math.abs(c),A=Math.atan2(Math.abs(l),Math.max(1,S));e.down&&Math.abs(this.steer)>.6&&S>E.powerSpeed?this.feint=.5:this.feint=Math.max(0,(this.feint||0)-t);let R=Math.atan2(-l,Math.max(1,S));!this.driftMode&&S>E.minSpeed&&(e.handbrake||this.feint>0&&e.up&&!e.down)&&(this.driftMode=!0,this.driftDir=Math.sign(R||this.steer)||1),this.driftMode&&e.handbrake&&Math.abs(R)>.05&&(this.driftDir=Math.sign(R)),this.driftMode&&(S<E.minSpeed-2||R*this.driftDir<E.exitSlip&&!e.handbrake&&this.driftT>.3)&&(this.driftMode=!1),this.driftT=this.driftMode?this.driftT+t:0;let b=Math.sign(l)||1,M=this.driftMode&&this.steer*b>.15;if(e.handbrake)_*=E.handbrakeYaw;else if(this.driftMode){let V=this.driftDir,et=Math.atan2(-l,Math.max(1,Math.abs(c))),k=V*Math.max(0,E.angle+E.angleSteer*this.steer*V+(e.up?E.angleGas:-E.angleGas));_=_*E.keepYaw+(k-et)*E.angleHold}let P=this.onRoad?E.grip:E.gripOff;e.handbrake?P=E.gripHandbrake:this.driftMode&&(P=e.up?E.gripDrift:E.gripDriftLift),M&&(P+=E.counterGrip),A>E.maxSlip&&(P+=(A-E.maxSlip)*14),this.grip+=(P-this.grip)*Math.min(1,t*(P>this.grip?E.regain:12));let B=Math.abs(l);l*=Math.exp(-this.grip*t),this.driftMode&&e.up&&c>0&&!e.handbrake&&(c+=(B-Math.abs(l))*E.carry),this.vx=i*c+o*l,this.vz=r*c+a*l,this.yaw+=_*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.fwd=c,this.lat=l,this.drifting=this.driftMode&&Math.abs(l)>3&&Math.abs(c)>9,this.drifting&&this.onRoad&&(this.charge=Math.min(2,this.charge+t)),this.charge>0&&!e.handbrake&&(this.heldBrake&&this.charge>=Qo.boostAfter||!this.driftMode)&&(this.charge>=Qo.boostAfter&&e.up&&(this.miniT=.6+this.charge*.4),this.charge=0),this.heldBrake=!!e.handbrake;let L=n.project(this.pos.x,this.pos.z,this.hint);this.hint=L.i;let H=Rt-1.1;if(this.wallHit=0,this.scrape=null,Math.abs(L.off)>H){this.scrape={x:this.pos.x+L.s.x*Math.sign(L.off)*1,z:this.pos.z+L.s.z*Math.sign(L.off)*1,y:L.y};let V=Math.sign(L.off),et=Math.abs(L.off)-H,k=L.s.x*V,K=L.s.z*V;this.pos.x-=k*et,this.pos.z-=K*et;let it=this.vx*k+this.vz*K;it>0&&(this.vx-=k*it*1.3,this.vz-=K*it*1.3,this.vx*=.93,this.vz*=.93,this.wallHit=it)}for(let V of[1.6,-1.6]){let et=this.pos.x+Math.sin(this.yaw)*V,k=this.pos.z+Math.cos(this.yaw)*V,K=n.project(et,k,this.hint),it=Rt-.55;if(Math.abs(K.off)<=it)continue;let pt=Math.sign(K.off),Ct=K.s.x*pt,gt=K.s.z*pt,q=Math.abs(K.off)-it;this.pos.x-=Ct*q,this.pos.z-=gt*q;let tt=this.vx*Ct+this.vz*gt;tt>0&&(this.vx-=Ct*tt*1.2,this.vz-=gt*tt*1.2,this.wallHit=Math.max(this.wallHit,tt)),this.scrape||(this.scrape={x:et+Ct*.4,z:k+gt*.4,y:K.y})}this.wallHit>3&&(this.charge=this.miniT=0),this.pos.y=L.y-.3*Vn(Be+ii,Be+ii+1.5,Math.abs(L.off));let Z=Math.sin(this.yaw)*L.t.x+Math.cos(this.yaw)*L.t.z;this.pitch=-Math.atan(L.slope*Z),this.proj=L}};var ll=class{constructor(){this.ws=null,this.open=!1,this.handlers={},this.heard=0}connect(t=15e3){return new Promise((e,n)=>{let i=location.protocol==="https:"?"wss":"ws",r=this.ws=new WebSocket(`${i}://${location.host}`),o=setTimeout(()=>{if(!this.open){n(new Error("timeout"));try{r.close()}catch{}}},t);r.onopen=()=>{if(clearTimeout(o),r!==this.ws)return r.close();this.open=!0,this.heard=Date.now(),e()},r.onerror=a=>{this.open||n(a)},r.onclose=a=>{if(r!==this.ws)return n(new Error("replaced"));let c=this.open;this.open=!1,c?this.emit("close",{reason:a.reason}):n(new Error(a.reason||"closed"))},r.onmessage=a=>{if(r!==this.ws)return;this.heard=Date.now();let c;try{c=JSON.parse(a.data)}catch{return}c&&typeof c.type=="string"&&this.emit(c.type,c)}})}quiet(){let t=this.ws;this.ws=null,this.open=!1,t&&t.close()}drop(){let t=this.ws;if(this.open){this.ws=null,this.open=!1;try{t.close()}catch{}this.emit("close",{})}}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}send(t){this.open&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}};var sn=s=>document.getElementById(s);function xs(s){if(!Number.isFinite(s)||s<0)return"\u2014";let t=Math.floor(s/6e4),e=Math.floor(s%6e4/1e3),n=Math.floor(s%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}var b0="#ffc61a",hl="#101b34",rb='"NR", "Arial Black", sans-serif',ul=class{constructor(){this.el={hud:sn("hud"),posNum:sn("posNum"),posOf:sn("posOf"),lapNum:sn("lapNum"),lapTotal:sn("lapTotal"),timer:sn("timer"),speed:sn("speed"),nitroFill:sn("nitroFill"),nitroBar:sn("nitroBar"),center:sn("center"),msg:sn("msg"),raceInfo:sn("raceInfo"),help:sn("help"),nitroBtn:document.querySelector("#touch .n")},this.map=sn("minimap"),this.mctx=this.map.getContext("2d"),this.centerTimer=0,this.msgTimer=0,this.lastGauge=0,this.lastMap=0,this.last={}}show(t){this.el.hud.classList.toggle("hidden",!t),t&&this.resize()}resize(){let t=Math.min(devicePixelRatio||1,2),e=!1;for(let n of[this.map]){let i=n.getBoundingClientRect();if(!i.width)continue;let r=Math.round(i.width*t),o=Math.round(i.height*t);(n.width!==r||n.height!==o)&&(n.width=r,n.height=o,e=!0)}e&&this.track&&this.initMap(this.track),this.lastGauge=this.lastMap=0}initMap(t){this.track=t;let{minX:e,maxX:n,minZ:i,maxZ:r}=t.bounds,o=this.map.width,a=o*.09,c=(o-a*2)/Math.max(n-e,r-i),l=(o-(n-e)*c)/2,h=(o-(r-i)*c)/2;this.mscale=o/220,this.tx=v=>l+(v-e)*c,this.tz=v=>h+(v-i)*c;let u=document.createElement("canvas");u.width=u.height=o;let f=u.getContext("2d");f.lineJoin="round";let d=()=>{f.beginPath(),t.pts.forEach((v,_)=>_?f.lineTo(this.tx(v.x),this.tz(v.z)):f.moveTo(this.tx(v.x),this.tz(v.z))),f.closePath()},g=this.mscale;f.strokeStyle=hl,f.lineWidth=15*g,d(),f.stroke(),f.strokeStyle="#ffffff",f.lineWidth=7*g,d(),f.stroke();let x=t.pts[0],p=this.tx(x.x),m=this.tz(x.z),y=3*g;for(let v=0;v<2;v++)for(let _=0;_<2;_++)f.fillStyle=(v+_)%2?"#111":"#fff",f.fillRect(p-y+v*y,m-y+_*y,y,y);this.mapBg=u,this.lastMap=0}drawMap(t){let e=performance.now();if(e-this.lastMap<66)return;this.lastMap=e;let n=this.mctx,i=this.mscale;n.clearRect(0,0,this.map.width,this.map.height),n.drawImage(this.mapBg,0,0);for(let a of t){let c=this.tx(a.x),l=this.tz(a.z);a.me?(n.save(),n.translate(c,l),n.rotate(Math.PI-a.yaw),n.beginPath(),n.moveTo(0,-14*i),n.lineTo(10*i,10*i),n.lineTo(0,5*i),n.lineTo(-10*i,10*i),n.closePath(),n.fillStyle=b0,n.fill(),n.lineWidth=3*i,n.lineJoin="round",n.strokeStyle=hl,n.stroke(),n.restore()):(n.beginPath(),n.arc(c,l,7*i,0,Math.PI*2),n.fillStyle=a.color,n.fill(),n.lineWidth=2.5*i,n.strokeStyle=hl,n.stroke())}let r=Math.round(12*this.map.width/(this.map.clientWidth||220));n.font=`800 ${r}px ${rb}`,n.textAlign="center",n.textBaseline="bottom",n.lineJoin="round";let o=[];for(let a of[...t].sort((c,l)=>(l.me?1:0)-(c.me?1:0))){if(!a.name)continue;let c=a.name.length>11?a.name.slice(0,10)+"\u2026":a.name,l=this.map.width,h=this.map.height,u=n.measureText(c).width/2+3*i,f=this.tz(a.z)-(a.me?14:9)*i,d=Math.sqrt(Math.max(0,(h*.46)**2-u*u));f=Math.max(h/2-d+r,Math.min(h/2+d,f));let g=Math.max(Math.abs(f-h/2),Math.abs(f-r-h/2)),x=Math.sqrt(Math.max(0,(h/2)**2-g*g))*.92,p=Math.max(l/2-x+u,Math.min(l/2+x-u,this.tx(a.x))),m=y=>o.some(v=>Math.abs(v.x-p)<v.half+u&&Math.abs(v.z-y)<r*1.05);m(f)&&(f=Math.min(h/2+d,this.tz(a.z)+9*i+r),m(f))||(o.push({x:p,z:f,half:u}),n.lineWidth=r*.32,n.strokeStyle=hl,n.strokeText(c,p,f),n.fillStyle=a.me?b0:"#ffffff",n.fillText(c,p,f))}}setStartLights(t,e){let n=this.lights??(this.lights=sn("lights"));n.classList.toggle("hidden",t<0),n.classList.toggle("go",!!e),[...n.children].forEach((i,r)=>i.classList.toggle("on",!e&&r<t))}setDrift(t,e){let n=this.driftEl??(this.driftEl=sn("drift"));n.classList.toggle("hidden",t<1),n.classList.toggle("ready",!!e),t>=1&&((this.driftPts??(this.driftPts=sn("driftPts"))).textContent=`+${Math.round(t)}`)}setSpeed(t,e,n,i){let r=this.last,o=this.el,a=Math.round(t);r.sp!==a&&(o.speed.textContent=r.sp=a);let c=Math.round(e*100);r.n!==c&&(o.nitroFill.style.width=`${c}%`,o.nitroBtn&&o.nitroBtn.style.setProperty("--n",String(c/100)),r.n=c),r.boost!==n&&(o.nitroBar.classList.toggle("on",n),r.boost=n),r.lock!==!!i&&(o.nitroBar.classList.toggle("lock",!!i),o.nitroBtn&&o.nitroBtn.classList.toggle("lock",!!i),r.lock=!!i)}setRace(t,e,n,i,r,o){this.el.raceInfo.classList.toggle("hidden",!t),t&&(this.el.posNum.textContent=e,this.el.posOf.textContent=`/${n}`,this.el.lapNum.textContent=i,this.el.lapTotal.textContent=r,this.el.timer.textContent=xs(o))}center(t,e=0,n=""){let i=this.el.center,r=i.textContent;i.textContent=t,i.className=n,i.classList.toggle("hidden",!t),t&&t!==r&&(i.style.animation="none",i.offsetWidth,i.style.animation=""),clearTimeout(this.centerTimer),t&&e&&(this.centerTimer=setTimeout(()=>i.classList.add("hidden"),e))}message(t,e=3500){let n=this.el.msg;n.textContent=t,n.classList.add("show"),clearTimeout(this.msgTimer),this.msgTimer=setTimeout(()=>n.classList.remove("show"),e)}helpHint(){let t=!localStorage.getItem("nr_hint");document.body.classList.toggle("hints",t),this.el.help.classList.toggle("hidden",!t),clearTimeout(this.helpTimer),this.helpTimer=setTimeout(()=>this.el.help.classList.add("hidden"),15e3)}hintsDone(){localStorage.setItem("nr_hint","1"),this.helpHint()}};var fl=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("nr_mute")==="1",this.lastGear=1,this.lastThrottle=0,this.popCd=0,this.lastT=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=4,n.attack.value=.005,n.release.value=.2,this.slowLp=e.createBiquadFilter(),this.slowLp.type="lowpass",this.slowLp.frequency.value=2e4,this.master.connect(this.slowLp).connect(n).connect(e.destination),this.bus=e.createGain(),this.bus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.4,2.6),this.verbSend=e.createGain(),this.verbSend.gain.value=.18,this.verbSend.connect(this.verb).connect(this.master);let i=e.sampleRate*2,r=e.createBuffer(1,i,e.sampleRate),o=r.getChannelData(0);for(let L=0;L<i;L++)o[L]=Math.random()*2-1;this.noiseBuf=r;let a=e.createBuffer(1,i,e.sampleRate),c=a.getChannelData(0),l=0;for(let L=0;L<i;L++)l=(l+.02*(Math.random()*2-1))/1.02,c[L]=l*3.5;this.brownBuf=a;let h=this.eng={};h.out=e.createGain(),h.out.gain.value=0,h.out.connect(this.bus),h.out.connect(this.verbSend),h.lp=e.createBiquadFilter(),h.lp.type="lowpass",h.lp.Q.value=.9,h.lp.frequency.value=600,h.drive=e.createWaveShaper(),h.drive.curve=this.satCurve(2.2),h.drive.oversample="2x",h.am=e.createGain(),h.am.gain.value=.75,h.mix=e.createGain(),h.mix.gain.value=.5,h.mix.connect(h.drive).connect(h.am).connect(h.lp).connect(h.out),h.o1=e.createOscillator(),h.o1.type="sawtooth",h.o2=e.createOscillator(),h.o2.type="sawtooth",h.o2.detune.value=9,h.sub=e.createOscillator(),h.sub.type="triangle";let u=e.createGain(),f=e.createGain(),d=e.createGain();u.gain.value=.55,f.gain.value=.25,d.gain.value=.7,h.o1.connect(u).connect(h.mix),h.o2.connect(f).connect(h.mix),h.sub.connect(d).connect(h.mix),h.lfo=e.createOscillator(),h.lfo.type="sine",h.lfoDepth=e.createGain(),h.lfoDepth.gain.value=.25,h.lfo.connect(h.lfoDepth).connect(h.am.gain),h.exh=this.noise(this.brownBuf),h.exhBp=e.createBiquadFilter(),h.exhBp.type="bandpass",h.exhBp.Q.value=1.2,h.exhG=e.createGain(),h.exhG.gain.value=0,h.exh.connect(h.exhBp).connect(h.exhG).connect(h.lp);for(let L of[h.o1,h.o2,h.sub,h.lfo])L.start();this.turbo=e.createOscillator(),this.turbo.type="sine",this.turboG=e.createGain(),this.turboG.gain.value=0,this.turbo.connect(this.turboG).connect(this.bus),this.turbo.start(),this.sq=e.createGain(),this.sq.gain.value=0,this.sq.connect(this.bus),this.sq.connect(this.verbSend);let g=this.noise(this.noiseBuf),x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=1150,x.Q.value=10;let p=e.createGain();p.gain.value=1.6,g.connect(x).connect(p).connect(this.sq),this.sqTone=e.createOscillator(),this.sqTone.type="triangle",this.sqTone.frequency.value=950;let m=e.createOscillator();m.frequency.value=9;let y=e.createGain();y.gain.value=35,m.connect(y).connect(this.sqTone.frequency);let v=e.createGain();v.gain.value=.06,this.sqTone.connect(v).connect(this.sq),this.sqTone.start(),m.start();let _=this.noise(this.noiseBuf);this.windLp=e.createBiquadFilter(),this.windLp.type="lowpass",this.windLp.frequency.value=300,this.windG=e.createGain(),this.windG.gain.value=0,_.connect(this.windLp).connect(this.windG).connect(this.bus);let E=this.noise(this.brownBuf);this.roadLp=e.createBiquadFilter(),this.roadLp.type="lowpass",this.roadLp.frequency.value=160,this.roadG=e.createGain(),this.roadG.gain.value=0,E.connect(this.roadLp).connect(this.roadG).connect(this.bus);let S=this.noise(this.noiseBuf),A=e.createBiquadFilter();A.type="bandpass",A.frequency.value=700,A.Q.value=.8,this.gravG=e.createGain(),this.gravG.gain.value=0,S.connect(A).connect(this.gravG).connect(this.bus);let R=this.noise(this.brownBuf),b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=220,this.curbGate=e.createGain(),this.curbGate.gain.value=.5,this.curbLfo=e.createOscillator(),this.curbLfo.type="square",this.curbLfo.frequency.value=10;let M=e.createGain();M.gain.value=.5,this.curbLfo.connect(M).connect(this.curbGate.gain),this.curbG=e.createGain(),this.curbG.gain.value=0,R.connect(b).connect(this.curbGate).connect(this.curbG).connect(this.bus),this.curbLfo.start();let P=this.noise(this.noiseBuf),B=e.createBiquadFilter();B.type="highpass",B.frequency.value=2600,this.nitG=e.createGain(),this.nitG.gain.value=0,P.connect(B).connect(this.nitG).connect(this.bus)}siren(t){if(!this.ctx)return;let e=this.ctx,n=e.currentTime;if(!this.sir){if(t<=0)return;let i=e.createOscillator();i.type="sawtooth",i.frequency.value=900;let r=e.createOscillator();r.type="triangle",r.frequency.value=.32;let o=e.createGain();o.gain.value=330,r.connect(o).connect(i.frequency);let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1100,a.Q.value=.8;let c=e.createGain();c.gain.value=0,i.connect(a).connect(c),c.connect(this.bus),c.connect(this.verbSend),i.start(),r.start(),this.sir={o:i,lfo:r,g:c}}this.sir.g.gain.setTargetAtTime(Math.max(0,t)*.07,n,.2)}slowmo(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.slowLp.frequency.cancelScheduledValues(e),this.slowLp.frequency.setTargetAtTime(t?520:2e4,e,t?.12:.3),t&&this.burst(.8)}noise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*1.5),e}satCurve(t){let n=new Float32Array(1024);for(let i=0;i<1024;i++){let r=i/1023*2-1;n[i]=Math.tanh(t*r)/Math.tanh(t)}return n}impulse(t,e){let n=this.ctx,i=Math.floor(n.sampleRate*t),r=n.createBuffer(2,i,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<i;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/i,e)}return r}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=Math.min(.1,Math.max(0,e-this.lastT));this.lastT=e;let i=t.speed>.6,r=i?(t.rpm-.25)/.75:0,o=i?1200+r*6300:850+t.throttle*1800,a=o/30,c=t.throttle,l=.035,h=this.eng;h.o1.frequency.setTargetAtTime(a,e,l),h.o2.frequency.setTargetAtTime(a*2,e,l),h.sub.frequency.setTargetAtTime(a*.5,e,l),h.lfo.frequency.setTargetAtTime(a*.5,e,l),h.lfoDepth.gain.setTargetAtTime(.32-r*.18,e,.1),h.exhBp.frequency.setTargetAtTime(a*3,e,l),h.exhG.gain.setTargetAtTime(.25+c*.55,e,.06),h.lp.frequency.setTargetAtTime(180+o*.16+c*(600+r*1600),e,.06),h.mix.gain.setTargetAtTime(.35+c*.45,e,.05);let u=.13+c*.1+r*.05;t.gear>this.lastGear&&c>.5&&t.speed>8&&(h.out.gain.cancelScheduledValues(e),h.out.gain.setValueAtTime(h.out.gain.value,e),h.out.gain.linearRampToValueAtTime(u*.3,e+.05),h.out.gain.linearRampToValueAtTime(u,e+.16),this.hiss(.22,.35),this.shiftUntil=e+.16),this.lastGear=t.gear,this.shiftUntil>e||h.out.gain.setTargetAtTime(u,e,.05),this.popCd-=n,c<.5&&r>.45&&this.popCd<=0&&Math.random()<n*9&&(this.pop(.25+Math.random()*.35),this.popCd=.06+Math.random()*.12),this.lastThrottle>.5&&c<.5&&r>.6&&(this.popCd=.05),this.lastThrottle=c,this.turbo.frequency.setTargetAtTime(1800+r*2600,e,.15),this.turboG.gain.setTargetAtTime(c*r*r*.012,e,.25);let f=t.skid||0;this.sq.gain.setTargetAtTime(f*.22,e,f>.05?.04:.09),this.sqTone.frequency.setTargetAtTime(820+f*260+(t.speed||0)*2,e,.1);let d=Math.min(1,t.speed/80);this.windLp.frequency.setTargetAtTime(300+d*1300,e,.2),this.windG.gain.setTargetAtTime(d*d*.12,e,.2),this.roadLp.frequency.setTargetAtTime(110+d*220,e,.2),this.roadG.gain.setTargetAtTime(Math.min(1,t.speed/25)*(t.offroad?.45:.16),e,.12),this.gravG.gain.setTargetAtTime(t.offroad?Math.min(1,t.speed/20)*.1:0,e,.08),this.curbLfo.frequency.setTargetAtTime(Math.max(2,t.speed/2),e,.05),this.curbG.gain.setTargetAtTime(t.curb?.55:0,e,.03),this.nitG.gain.setTargetAtTime(t.boost?.05:0,e,t.boost?.05:.15)}pop(t){let e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=180+Math.random()*260,r.Q.value=1.5;let o=e.createGain();o.gain.setValueAtTime(t*1.4,n),o.gain.exponentialRampToValueAtTime(.001,n+.07),i.connect(r).connect(o),o.connect(this.bus),o.connect(this.verbSend),i.start(n,Math.random()*1.5),i.stop(n+.08)}hiss(t,e){let n=this.ctx,i=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuf;let o=n.createBiquadFilter();o.type="bandpass",o.Q.value=2,o.frequency.setValueAtTime(4200,i),o.frequency.exponentialRampToValueAtTime(1600,i+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(t*.25,i+.02),a.gain.exponentialRampToValueAtTime(.001,i+e),r.connect(o).connect(a).connect(this.bus),r.start(i,Math.random()*1.5),r.stop(i+e)}beep(t=440,e=.18){if(!this.ctx)return;let n=this.ctx.currentTime,i=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.value=t,r.type="sine",r.frequency.value=t*2;let a=this.ctx.createGain();a.gain.value=.25,o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.22,n+.01),o.gain.setValueAtTime(.22,n+e*.7),o.gain.exponentialRampToValueAtTime(.001,n+e),i.connect(o),r.connect(a).connect(o),o.connect(this.bus),o.connect(this.verbSend),i.start(n),r.start(n),i.stop(n+e),r.stop(n+e)}burst(t,e="crash"){if(!this.ctx)return;let n=this.ctx,i=n.currentTime,r=Math.min(1,Math.max(.05,t));if(e!=="crash"){this.hiss(.9,.5);return}let o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(110+r*40,i),o.frequency.exponentialRampToValueAtTime(38,i+.25);let a=n.createGain();a.gain.setValueAtTime(.9*r,i),a.gain.exponentialRampToValueAtTime(.001,i+.3),o.connect(a).connect(this.bus),o.start(i),o.stop(i+.32);let c=n.createBufferSource();c.buffer=this.noiseBuf;let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900+r*1500;let h=n.createGain();h.gain.setValueAtTime(.7*r,i),h.gain.exponentialRampToValueAtTime(.001,i+.18),c.connect(l).connect(h).connect(this.bus),c.start(i,Math.random()*1.5),c.stop(i+.2);let u=n.createBufferSource();u.buffer=this.noiseBuf;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=2200+Math.random()*1400,f.Q.value=14;let d=n.createGain();d.gain.setValueAtTime(1.4*r,i),d.gain.exponentialRampToValueAtTime(.001,i+.45),u.connect(f).connect(d),d.connect(this.bus),d.connect(this.verbSend),u.start(i,Math.random()*1.5),u.stop(i+.5)}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[this.eng.out.gain,this.sq.gain,this.windG.gain,this.roadG.gain,this.gravG.gain,this.curbG.gain,this.nitG.gain,this.turboG.gain])e.setTargetAtTime(0,t,.1);this.siren(0)}toggleMute(){return this.muted=!this.muted,localStorage.setItem("nr_mute",this.muted?"1":"0"),this.master&&(this.master.gain.value=this.muted?0:.55),this.muted}};var Yf=new wt().makeScale(0,0,0),dl=class{constructor(t,e=1200){let n=new tn(.3,.72).rotateX(-Math.PI/2),i=new Dt({color:2369068,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.mesh=new qe(n,i,e),this.mesh.instanceMatrix.setUsage(Go),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0,this.max=e,this.next=0,this.m=new wt,this.q=new Ge,this.p=new I,this.s=new I(1,1,1),this.up=new I(0,1,0),t.add(this.mesh)}add(t,e,n,i){this.m.compose(this.p.set(t,e+.03,n),this.q.setFromAxisAngle(this.up,i),this.s),this.mesh.setMatrixAt(this.next,this.m),this.next=(this.next+1)%this.max,this.mesh.count=Math.max(this.mesh.count,this.next),this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.mesh.count=this.next=0}},pl=class{constructor(t,e=60){this.mesh=new qe(new nn(.06,.06,.34),new Dt({color:16763194}),e),this.mesh.instanceMatrix.setUsage(Go),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},()=>({p:new I,v:new I,life:1,max:1})),this.next=0,this.m=new wt,this.q=new Ge,this.s=new I,this.fwd=new I(0,0,1),this.dir=new I,t.add(this.mesh)}emit(t,e,n,i,r,o=6){for(let a=0;a<o;a++){let c=this.parts[this.next++%this.parts.length];c.p.set(t,e+.5,n),c.v.set(i*.4+(Math.random()-.5)*8,2+Math.random()*5,r*.4+(Math.random()-.5)*8),c.life=0,c.max=.3+Math.random()*.4}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1;for(let n=0;n<this.parts.length;n++){let i=this.parts[n];if(i.life+=t,i.life<i.max){e=!0,i.v.y-=18*t,i.p.addScaledVector(i.v,t),this.q.setFromUnitVectors(this.fwd,this.dir.copy(i.v).normalize());let r=1-i.life/i.max;this.mesh.setMatrixAt(n,this.m.compose(i.p,this.q,this.s.set(r,r,r)))}else this.mesh.setMatrixAt(n,Yf)}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0}},ml=class{constructor(t,e=40){let n=new Fs(1,1);this.fade=new Sn(new Float32Array(e),1),this.fade.setUsage(Go),n.setAttribute("aFade",this.fade);let i=new zn({flatShading:!0,transparent:!0,opacity:.62,depthWrite:!1,emissive:16777215,emissiveIntensity:.34});i.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},this.mesh=new qe(n,i,e),this.mesh.instanceMatrix.setUsage(Go),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new I,v:new I,life:9,max:1,size:1,q:new Ge().setFromEuler(new en(o*1.7,o*2.3,o))})),this.col=new lt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.col.set(16777215)),this.mesh.setMatrixAt(r,Yf);this.next=0,this.skip=0,this.every=2,this.m=new wt,this.s=new I,t.add(this.mesh)}emit(t,e,n,i,r,o=16777215){if(this.skip++%this.every)return;let a=this.next++%this.parts.length,c=this.parts[a];c.p.set(t+(Math.random()-.5)*.5,e+.35,n+(Math.random()-.5)*.5),c.v.set(i*.12+(Math.random()-.5)*2,.9+Math.random()*1.1,r*.12+(Math.random()-.5)*2),c.life=0,c.max=.9+Math.random()*.5,c.size=.75+Math.random()*.55,this.mesh.setColorAt(a,this.col.set(o)),this.mesh.instanceColor.needsUpdate=!0,this.mesh.visible=!0}clear(){for(let t of this.parts)t.life=9;this.mesh.visible=!1}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*1.8);for(let i=0;i<this.parts.length;i++){let r=this.parts[i];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(i,Yf);continue}e=!0,r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n);let o=r.life/r.max,a=r.size*(.4+o*1.5);this.fade.array[i]=Math.min(1,o*8)*(1-o),this.mesh.setMatrixAt(i,this.m.compose(r.p,r.q,this.s.set(a,a*.85,a)))}this.mesh.visible=e,this.fade.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0}},gl=class{constructor(t,e=22){let n=new nn(.02,.02,1);this.mat=new Dt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.mesh=new qe(n,this.mat,e),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.parts=Array.from({length:e},(i,r)=>({a:r/e*6.283+Math.random()*.2,r:3.6+Math.random()*3,z:-Math.random()*34,len:1.5+Math.random()*3})),this.m=new wt,t.add(this.mesh)}update(t,e,n){let i=Math.min(1,Math.max(0,(e-34)/26))*.4+(n?.3:0);if(this.mat.opacity+=(i-this.mat.opacity)*Math.min(1,t*4),this.mesh.visible=this.mat.opacity>.02,!!this.mesh.visible){for(let r=0;r<this.parts.length;r++){let o=this.parts[r];o.z+=(e*.9+12)*t,o.z>-2&&(o.z-=34),this.m.makeScale(1,1,o.len).setPosition(Math.cos(o.a)*o.r,Math.sin(o.a)*o.r*.62,o.z),this.mesh.setMatrixAt(r,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}}},xl=class{constructor(){this.k=0,this.size=new At,this.tex=null,this.mat=new xn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null},k:{value:0},c:{value:new At(.5,.5)}},vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`});let t=new Ht(new tn(2,2),this.mat);t.frustumCulled=!1,this.scene=new cs,this.scene.add(t),this.cam=new zr;let e=(n,i={})=>new xn({depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:this.mat.vertexShader,fragmentShader:n,uniforms:{map:{value:null},d:{value:new At},k:{value:1}},...i});this.bright=e("uniform sampler2D map; uniform vec2 d; varying vec2 u; void main() { vec3 c = (texture2D(map, u + d).rgb + texture2D(map, u - d).rgb + texture2D(map, u + vec2(d.x, -d.y)).rgb + texture2D(map, u + vec2(-d.x, d.y)).rgb) * 0.25; float m = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.62, 1.0, m), 1.0); }"),this.soft=e("uniform sampler2D map; uniform vec2 d; varying vec2 u; void main() { vec3 c = texture2D(map, u).rgb * 0.2; for (int i = 1; i < 5; i++) { float w = 0.2 - float(i) * 0.04 + 0.02; vec2 o = d * (float(i) * 1.7); c += (texture2D(map, u + o).rgb + texture2D(map, u - o).rgb) * w * 0.8; } gl_FragColor = vec4(c, 1.0); }"),this.plus=e("uniform sampler2D map; uniform float k; varying vec2 u; void main() { gl_FragColor = vec4(texture2D(map, u).rgb * k, 1.0); }",{transparent:!0,blending:Fn}),this.quad=t}draw(t,e,n,i){this.quad.material=e,e.uniforms.map.value=n,t.setRenderTarget(i),t.render(this.scene,this.cam)}render(t,e,n,i=0){if(this.k+=(n-this.k)*Math.min(1,e*5),this.k<.03&&!i)return;t.getDrawingBufferSize(this.size),(!this.tex||this.tex.image.width!==this.size.x||this.tex.image.height!==this.size.y)&&(this.tex&&this.tex.dispose(),this.tex=new bc(this.size.x,this.size.y),this.tex.minFilter=this.tex.magFilter=hn,this.mat.uniforms.map.value=this.tex),t.copyFramebufferToTexture(this.tex),this.mat.uniforms.k.value=this.k;let r=t.autoClear;if(t.autoClear=!1,i){let o=Math.max(2,this.size.x>>2),a=Math.max(2,this.size.y>>2);this.a||(this.a=new ei(o,a,{depthBuffer:!1}),this.b=this.a.clone()),(this.a.width!==o||this.a.height!==a)&&(this.a.setSize(o,a),this.b.setSize(o,a)),this.bright.uniforms.d.value.set(.25/o,.25/a),this.draw(t,this.bright,this.tex,this.a);for(let c of[1,2.2])this.soft.uniforms.d.value.set(c/o,0),this.draw(t,this.soft,this.a.texture,this.b),this.soft.uniforms.d.value.set(0,c/a),this.draw(t,this.soft,this.b.texture,this.a);t.setRenderTarget(null)}this.k>=.03&&this.draw(t,this.mat,this.tex,null),i&&(this.plus.uniforms.k.value=i,this.draw(t,this.plus,this.a.texture,null)),t.autoClear=r}};var Zf=1/120,$f=150,S0=180,Ws=(s,t,e)=>Math.max(t,Math.min(e,s)),w0=s=>Math.atan2(Math.sin(s),Math.cos(s)),so=s=>document.getElementById(s),_l=class{constructor({scene:t,track:e,hud:n,engine:i,smoke:r,skids:o,onHit:a,onRestart:c}){Object.assign(this,{scene:t,track:e,hud:n,engine:i,smoke:r,skids:o,onHit:a,onRestart:c}),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el={box:so("chaseHud"),role:so("chRole"),time:so("chTime"),dist:so("chDist"),meter:so("chMeter"),meterBox:so("chMeterBox")}}start(t,e,n){this.stop();let{track:i}=this;Object.assign(this,{role:t,active:!0,state:"go",t:0,meter:0,result:null,stuck:0,rev:0,side:0,blockT:0,slowT:0,endT:0,timeScale:1,cine:null,lockPlayer:!1,acc:0,smokeAcc:0,skidAcc:0,weave:Math.random()*10,mistakeT:void 0,impact:0,hitCd:0,lastInp:{},lowT:0,shown:!1,hinted:!1});let r=i.N,o=e.proj?e.proj.i:i.project(e.pos.x,e.pos.z).i,a=t==="runner"?-Math.round(75/i.seg):Math.round(45/i.seg),c=((o+a)%r+r)%r,l=i.tan[c];this.phys=new eo,this.phys.reset(i.at(c,t==="runner"?3.5:-3.5,0),Math.atan2(l.x,l.z)),this.phys.proj=i.project(this.phys.pos.x,this.phys.pos.z);let h=["black","white","red","blue","green","orange"];this.car=Gs(t==="runner"?"#2a5bff":"#ff2a4d",n,{plate:jo(),flag:"wave",paint:h[Math.floor(Math.random()*h.length)]}),this.car.group.add(cl(t==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446",t==="runner"?"#2a5bff":"#ff2a4d")),this.scene.add(this.car.group),this.place();let u=this.el;u.box.classList.remove("hidden"),u.box.classList.toggle("cop",t==="cop"),u.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",u.meterBox.classList.toggle("hidden",t!=="cop"),this.hud.center(t==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435! \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round($f/60*10)/10} \u043C\u0438\u043D \u2014 \u043D\u0435 \u0434\u0430\u0439 \u0441\u0435\u0431\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",5e3)}startOnline(t,e,n){this.stop(),Object.assign(this,{role:t,online:!0,active:!0,state:"go",t:0,meter:0,result:null,timeScale:1,cine:null,lockPlayer:!1,shown:!1,hinted:!1,endT:0,slowT:0,startAt:e,limit:n/1e3,oppPos:new I,caughtCd:0});let i=this.el;i.box.classList.remove("hidden"),i.box.classList.toggle("cop",t==="cop"),i.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",i.meterBox.classList.remove("hidden"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u0442\u0430\u0440\u0442\u0443\u0435\u0442 \u043F\u043E\u0437\u0430\u0434\u0438 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(this.limit/60*10)/10} \u043C\u0438\u043D \u0438 \u043D\u0435 \u0434\u0430\u0439 \u043F\u0440\u0438\u0436\u0430\u0442\u044C \u0441\u0435\u0431\u044F!`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",6e3)}updateOnline(t,e){let n=t*this.timeScale,i=this.now();this.state==="go"&&i>=this.startAt&&(this.state="run",this.hud.center(this.role==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small")),this.state!=="done"&&(this.t=Math.max(0,(i-this.startAt)/1e3));let r=this.getOpp?this.getOpp():null,o=1/0;if(r&&(this.oppPos.set(r.x,r.y,r.z),o=Math.hypot(e.pos.x-r.x,e.pos.z-r.z)),this.state==="run")if(this.role==="runner"){let a=Math.hypot(e.vx,e.vz);o<10?this.meter=Math.min(1,this.meter+n/(a<10?1.4:3)):this.meter=Math.max(0,this.meter-n/4),this.caughtCd-=n,this.meter>=1&&this.caughtCd<=0&&(this.caughtCd=1,this.onCaught())}else this.meter=r&&r.m||0;this.engine.siren(this.role==="cop"?.45:r&&this.state!=="done"?Ws(1.1-o/260,.12,1):0),this.state==="done"&&this.finishLogic(t,n,e,o),this.updateHud(o)}endOnline(t){!this.online||this.state==="done"||(this.state="done",this.result=t,this.lockPlayer=!0,this.endT=0,this.shown=!1,t==="caught"||t==="arrested"?(this.slowT=0,this.cine={a:Math.random()*Math.PI*2,pos:new I},this.engine.slowmo(!0)):(this.slowT=99,this.hud.center(t==="escaped"?"\u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small")))}stop(){this.online=!1,this.car&&(this.scene.remove(this.car.group),Vs(this.car.group,this.car),this.car=null),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el.box.classList.add("hidden"),this.engine.siren(0),this.engine.slowmo(!1)}gapAlong(t,e){let n=this.track.length,i=(t.proj.i-e.proj.i)*this.track.seg;return i-=Math.round(i/n)*n,i}aim(t,e,n){let i=this.phys,r=this.track,o=r.N,a=i.proj,c=Math.max(0,i.fwd),l=Math.round((7+c*.42)/r.seg),h=r.at((a.i+l)%o,Ws(t,-6.2,6.2)),u=w0(Math.atan2(h.x-i.pos.x,h.z-i.pos.z)-i.yaw),f=0,d=Math.round((18+c*1.7)/r.seg);for(let p=0;p<d;p+=3)f=Math.max(f,Math.abs(r.curv[(a.i+p)%o]));let g=Math.min(85,2.3/(f+.0186)*.86*e),x={steer:Ws(u*2.6,-1,1)};return Math.abs(u)>1.6&&c>8?x.down=!0:c<g?x.up=!0:c>g+2.5&&(x.down=!0),x.nitro=n&&x.up&&Math.abs(u)<.25,this.ang=u,x}update(t,e){if(!this.active)return;if(this.online)return this.updateOnline(t,e);let n=t*this.timeScale,i=this.phys;if(this.t+=n,this.hitCd-=n,!e.proj)return;let r=Math.hypot(e.pos.x-i.pos.x,e.pos.z-i.pos.z),o=Math.hypot(e.vx,e.vz),a;this.role==="runner"?a=this.copBrain(n,e,r,o):a=this.runnerBrain(n,e,r);let c=["pursue","overtake","flee"].includes(this.state);c&&Math.abs(i.fwd)<2&&a.up?this.stuck+=n:this.rev<=0&&(this.stuck=0),this.stuck>1.2&&this.rev<=0&&(this.rev=1.1),this.rev>0&&(this.rev-=n,a={down:!0,steer:-Math.sign(this.ang||1)},this.rev<=0&&(this.stuck=0)),this.lowT=c&&Math.abs(i.fwd)<3?this.lowT+n:0,this.lowT>6&&r>90&&!this.inView(e)&&(this.respawnBot(),this.lowT=0),this.acc+=n;let l=0;for(;this.acc>=Zf&&l<30;)i.update(Zf,a,this.track),this.acc-=Zf,l++;l===30&&(this.acc=0),this.lastInp=a,this.collide(e),this.place(n,a),this.effects(n,a);let h=this.role==="runner"?this.state!=="done"||this.result==="caught":!0;this.engine.siren(this.role==="cop"?.45:h?Ws(1.1-r/260,.12,1):0),this.finishLogic(t,n,e,r),this.updateHud(r)}copBrain(t,e,n,i){let r=this.phys,o=this.gapAlong(e,r);switch(this.state){case"go":return this.t>2.5&&(this.state="pursue",this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0435\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435!",2e3)),{handbrake:!0};case"pursue":{let a=this.aim(e.proj.off*.8,1.04,o>30);return o>30&&(r.nitro=1),o<22&&o>-6&&(this.state="overtake",this.side=e.proj.off>0?-1:1),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"overtake":{r.nitro=Math.max(r.nitro,.5);let a=this.aim(e.proj.off+this.side*4.6,1.12,!0);return o<-9&&r.fwd>12&&(this.state="block",this.blockT=0,this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0434\u043E\u0440\u043E\u0433\u0443!",1600)),o>50&&(this.state="pursue"),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"block":{this.blockT+=t;let a=r.proj.t,c=Math.abs(w0(r.yaw-Math.atan2(a.x,a.z))),l;return this.blockT<1.1&&c<1.25?l={handbrake:!0,steer:this.side,up:this.blockT<.2}:l={down:!0,handbrake:!0,steer:0},n<8&&i<9&&this.arrest(),this.blockT>2&&n<22&&i<2.5&&this.arrest(),(o>14&&this.blockT>1.2||this.blockT>8)&&(this.state="pursue",this.hud.message("\u0423\u0448\u043B\u0438 \u043E\u0442 \u043A\u043E\u0440\u0434\u043E\u043D\u0430! \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F",1600)),l}default:return{down:!0,handbrake:!0}}}nearArrest(t,e,n){e<7&&n<6?this.meter+=t/1.2:this.meter=Math.max(0,this.meter-t),this.meter>=1&&this.arrest()}runnerBrain(t,e,n){let i=this.phys,r=this.gapAlong(i,e);if(this.state==="go"&&(this.state="flee"),this.state!=="flee")return{down:!0,handbrake:Math.abs(i.fwd)>3};let o=r>150?.68:r>90?.8:r>30?.9:.86;this.mistakeT=(this.mistakeT??12+Math.random()*10)-t,this.mistakeT<0&&(o*=.45,this.mistakeT<-1.3&&(this.mistakeT=12+Math.random()*12));let a=Math.sin(this.t*.33+this.weave)*4.2,c=this.aim(a,o,r<45);return n<11?this.meter+=t/2.6:this.meter=Math.max(0,this.meter-t/6),this.meter>=1&&this.arrest(),c}inView(t){let e=this.phys,n=e.pos.x-t.pos.x,i=e.pos.z-t.pos.z,r=Math.hypot(n,i)||1;return(n*Math.sin(t.yaw)+i*Math.cos(t.yaw))/r>.34&&r<220}respawnBot(){let t=this.phys,e=this.track,n=t.proj.i,i=e.tan[n];t.reset(e.at(n,0,0),Math.atan2(i.x,i.z)),t.proj=e.project(t.pos.x,t.pos.z),this.stuck=0,this.rev=0}collide(t){let e=this.phys,n=1.05,i=n*2,r=[Math.sin(t.yaw),Math.cos(t.yaw)],o=[Math.sin(e.yaw),Math.cos(e.yaw)],a=0;for(let c of[1.3,-1.3])for(let l of[1.3,-1.3]){let h=t.pos.x+r[0]*c,u=t.pos.z+r[1]*c,f=e.pos.x+o[0]*l,d=e.pos.z+o[1]*l,g=h-f,x=u-d,p=g*g+x*x;if(p>=i*i||p<1e-6)continue;let m=Math.sqrt(p),y=g/m,v=x/m,_=(i-m)/2;t.pos.x+=y*_,t.pos.z+=v*_,e.pos.x-=y*_,e.pos.z-=v*_;let E=(t.vx-e.vx)*y+(t.vz-e.vz)*v;if(E<0){let S=-1.3*E/2;t.vx+=y*S,t.vz+=v*S,e.vx-=y*S,e.vz-=v*S,a=Math.max(a,-E)}}a>3&&this.hitCd<=0&&(this.hitCd=.35,this.onHit(a),this.state==="block"&&a>3&&this.arrest(),this.role==="cop"&&this.state==="flee"&&(this.meter+=Math.min(.35,a/25)))}place(t=0,e={}){let n=this.phys,i=this.car;i.group.position.copy(n.pos),i.group.rotation.set(n.pitch,n.yaw,0,"YXZ");let r=Ws(n.lat*.012+n.steer*Math.abs(n.fwd)*.0018,-.09,.09);i.body.rotation.z+=(r-i.body.rotation.z)*Math.min(1,t*6),io(i,t,n.fwd,n.steer*.45,n.boosting,n.braking||e.handbrake&&Math.abs(n.fwd)<2)}effects(t,e){let n=this.phys;if(!(n.drifting||e.handbrake&&Math.abs(n.fwd)>6)){this.smokeAcc=0,this.skidAcc=0;return}let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);for(this.smokeAcc+=t*30;this.smokeAcc>=1;){this.smokeAcc-=1;for(let h of[-1,1])this.smoke.emit(n.pos.x-r*1.4+a*h*.9,n.pos.y,n.pos.z-o*1.4+c*h*.9,n.vx,n.vz)}this.skidAcc+=Math.hypot(n.vx,n.vz)*t;let l=Math.atan2(n.vx,n.vz);for(;this.skidAcc>=.5;){this.skidAcc-=.5;for(let h of[-1,1])this.skids.add(n.pos.x-r*1.45+a*h*.8,n.pos.y,n.pos.z-o*1.45+c*h*.8,l)}}arrest(){this.state!=="done"&&(this.state="done",this.result=this.role==="runner"?"caught":"arrested",this.slowT=0,this.endT=0,this.lockPlayer=!0,this.cine={a:Math.random()*Math.PI*2,pos:new I},this.engine.slowmo(!0))}finishLogic(t,e,n,i){if(this.state!=="done"){let r=this.role==="runner"?$f:S0;this.t>=r&&(this.state="done",this.result=this.role==="runner"?"escaped":"lost",this.lockPlayer=!0,this.endT=0,this.slowT=99,this.hud.center(this.role==="runner"?"\u041F\u041E\u0411\u0415\u0413 \u0423\u0414\u0410\u041B\u0421\u042F: \u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small"));return}if(this.cine){this.slowT+=t;let r=this.online?this.oppPos:this.phys.pos,o=this.cine.pos.copy(n.pos).add(r).multiplyScalar(.5);o.y=Math.max(n.pos.y,r.y),this.cine.a+=t*.55,this.cine.r=Ws(Number.isFinite(i)?i*.6+7:18,8,18);let a=this.slowT<2.4?.18:1;this.timeScale+=(a-this.timeScale)*Math.min(1,t*6),this.slowT>=2.4&&!this.shown&&(this.shown=!0,this.engine.slowmo(!1),this.hud.center(this.result==="caught"?"\u0422\u0415\u0411\u042F \u041F\u041E\u0419\u041C\u0410\u041B\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0417\u0410\u0414\u0415\u0420\u0416\u0410\u041D!",0,this.result==="caught"?"warn big":"small")),this.slowT>4.5&&(this.cine=null)}this.endT+=t,this.endT>2.5&&!this.hinted&&(this.hinted=!0,this.hud.message(this.online?"\u0421\u043A\u043E\u0440\u043E \u0441\u043D\u043E\u0432\u0430 \u043B\u043E\u0431\u0431\u0438 \u2014 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u043F\u043E\u0433\u043E\u043D\u0438":"Enter \u2014 \u0435\u0449\u0451 \u0440\u0430\u0437, Esc \u2014 \u0432 \u043C\u0435\u043D\u044E",6e3)),this.endT>8&&!this.online&&this.restart()}restart(){this.shown=!1,this.hinted=!1,this.hud.center(""),this.onRestart()}updateHud(t){let e=this.el,n=this.online?this.limit:this.role==="runner"?$f:S0,i=Math.max(0,n-this.t),r=Math.floor(i/60),o=Math.floor(i%60);e.time.textContent=`${r}:${String(o).padStart(2,"0")}`;let a=this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446";e.dist.textContent=Number.isFinite(t)?`${a}: ${Math.round(t)} \u043C`:`${a}: \u2014`,e.dist.classList.toggle("near",t<40),(this.role==="cop"||this.online)&&(e.meter.style.width=`${Math.round(Ws(this.meter,0,1)*100)}%`)}mapDot(){return!this.active||this.online?null:{x:this.phys.pos.x,z:this.phys.pos.z,color:this.role==="runner"?"#2a5bff":"#ff2a4d",name:this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446"}}};var X=s=>document.getElementById(s),Qs=X("game"),Xn=new fc({canvas:Qs,antialias:!0,stencil:!0,powerPreference:"high-performance"});Xn.setPixelRatio(Math.min(devicePixelRatio,1.5));Xn.setSize(innerWidth,innerHeight);Xn.toneMapping=fi;Xn.shadowMap.enabled=!0;Xn.shadowMap.type=Nc;var xe=new cs;xe.fog=new dc(11132152,260,1500);var fe=new He(70,innerWidth/innerHeight,.3,3200),md=new I().setFromSphericalCoords(1,_n.degToRad(48),_n.degToRad(215)),Cl=new Cc(14478591,11578260,1.8);xe.add(Cl);var ro=new Yr(16757850,0,30,1.2);xe.add(ro);var qn=new Zr(16773330,2.8);qn.castShadow=!0;var ra=34,sd=1024;qn.shadow.mapSize.set(sd,sd);Object.assign(qn.shadow.camera,{left:-ra,right:ra,top:ra,bottom:-ra,near:1,far:260});qn.shadow.bias=-6e-4;qn.shadow.normalBias=.04;xe.add(qn,qn.target);var Mi=["low","high"].includes(localStorage.getItem("nr_gfx"))?localStorage.getItem("nr_gfx"):"auto",Zs=!1,_s=Mi!=="low",ri=1;function oo(){_s=Mi!=="low"&&!(Mi==="auto"&&Zs),Si&&(Si.every=_s?2:5),qn.castShadow=_s;let s=(Mi==="low"?1:Math.min(devicePixelRatio,1.5))*ri;Xn.setPixelRatio(s),gd()}function gd(){Xn.setSize(innerWidth,innerHeight),fe.aspect=innerWidth/innerHeight,fe.updateProjectionMatrix(),Ut&&Ut.resize()}addEventListener("resize",gd);var uo=localStorage.getItem("nr_map")?zc(localStorage.getItem("nr_map")):"city",Kt=new kc(uo),qs={},co=null,ha="",Ut=new ul,Si=new ml(xe),xa=new dl(xe),Ll=new pl(xe),lo=new qc(Kt,xe,Ll),yl=new Yc(xe);xe.add(fe);var ob=new gl(fe),ab=new xl,xd=(localStorage.getItem("nr_blur")||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on"))==="on",_i=0,Kf=0,oa=0,E0=!1,na=0,vl=0,Ml=0,L0={city:{fog:[1317432,70,620],hemi:[8361688,2761267,1.5],sun:[10467071,1.1],smoke:.1,bloom:.85},day:{fog:[11132152,260,1500],hemi:[14478591,11578260,1.8],sun:[16773330,2.8],smoke:.34,bloom:0}};function Gl(s){if(s===ha)return;if(ha=s,Kt.map!==s&&Kt.load(s),!qs[s]){let e=new Ae;qs[s]={group:e,env:Cm(Xn,s==="city"),world:s==="city"?new Xc(Kt,e):new Vc(Kt,e,md)},xe.add(e)}for(let e in qs)qs[e].group.visible=e===s;co=qs[s].world,xe.environment=qs[s].env;let t=L0[s];xe.fog.color.set(t.fog[0]),xe.fog.near=t.fog[1],xe.fog.far=t.fog[2],Cl.color.set(t.hemi[0]),Cl.groundColor.set(t.hemi[1]),Cl.intensity=t.hemi[2],qn.color.set(t.sun[0]),qn.intensity=t.sun[1],Si.mesh.material.emissiveIntensity=t.smoke,ro.intensity=0,Ut.initMap(Kt),lo.load(),lo.group.visible=!1,ao=null,ys=[],document.body.dataset.map=s}var ys=[],ao=null,yn=null,Jf=0;function cb(){yn&&xe.remove(yn.group),yn=Gs("#ffffff",Tn,{plate:be.plate,flag:"none"}),yn.group.traverse(s=>{s.isMesh&&(s.castShadow=!1,s.material=s.material.clone(),s.material.transparent=!0,s.material.opacity=.3,s.material.depthWrite=!1)}),yn.group.visible=!1,xe.add(yn.group)}function lb(s,t){let e=De&&!Ze&&on>=1&&t>=oi;if(e&&(Jf+=s,Jf>=.05&&(Jf=0,ys.push([t-Dl,F.pos.x,F.pos.y,F.pos.z,F.yaw,F.pitch]))),!yn||(yn.group.visible=!!(e&&ao),!yn.group.visible))return;let n=t-Dl,i=ao.findIndex(l=>l[0]>n);if(i<0){yn.group.visible=!1;return}let r=ao[i],o=ao[Math.max(0,i-1)],a=r[0]>o[0]?(n-o[0])/(r[0]-o[0]):0,c=r[4]-o[4];c=Math.atan2(Math.sin(c),Math.cos(c)),yn.group.position.set(o[1]+(r[1]-o[1])*a,o[2]+(r[2]-o[2])*a,o[3]+(r[3]-o[3])*a),yn.group.rotation.set(o[5]+(r[5]-o[5])*a,o[4]+c*a,0,"YXZ")}function hb(s){s>0&&s<=fa&&ys.length>20&&(ao=ys,yn||cb(),Ut.message(`\u041B\u0443\u0447\u0448\u0438\u0439 \u043A\u0440\u0443\u0433 ${xs(s)} \u2014 \u0442\u0435\u043F\u0435\u0440\u044C \u0441 \u0442\u043E\u0431\u043E\u0439 \u0435\u0434\u0435\u0442 \u043F\u0440\u0438\u0437\u0440\u0430\u043A`,2500)),ys=[]}Gl(uo);document.fonts.load("800 20px NR","\u0414a").then(()=>Object.values(qs).forEach(s=>s.world.redraw&&s.world.redraw()),()=>{});var $e=new fl,qt=new ll,vs="race",Vt=new _l({scene:xe,track:Kt,hud:Ut,engine:$e,smoke:Si,skids:xa,onHit:s=>{Wn=Math.max(Wn,Math.min(.9,s/20)),$e.burst(s/30)},onRestart:()=>D0()});Vt.onCaught=()=>qt.send({type:"caught"});Vt.now=()=>ql();Vt.getOpp=()=>{let s=null,t=1/0;for(let[e,n]of Oe){let i=yi[e];if(!n.shown||!i||i===Vt.role||tr.has(e))continue;let r=Math.hypot(n.x-F.pos.x,n.z-F.pos.z);r<t&&(t=r,s={x:n.x,y:n.car.group.position.y,z:n.z,m:n.m||0})}return s};var Ln="race",bl="race",yi={},tr=new Set;function ub(){if(!Se||vs==="race"||De||Mn!=="lobby")return;let s=da.length<=1;s&&!Vt.active?D0():!s&&Vt.active&&!Vt.online&&(Vt.stop(),Ut.center(""),Ut.message("\u0414\u0440\u0443\u0433 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435! \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043E\u0431\u0430 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u2014 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u043F\u043E\u0433\u043E\u043D\u044F \u0434\u0440\u0443\u0433 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C",6e3))}function D0(){let s=Kt.gridPose(0);F.reset(s.pos,s.yaw),F.nitro=1,F.proj=Kt.project(s.pos.x,s.pos.z),er=s.i,qi=s.yaw,xa.clear(),Si.clear(),Ut.center("");let t=["phantom","gepard","buran","molniya","shahin"].filter(e=>e!==Tn);Vt.start(vs,F,vs==="runner"?"police":t[Math.floor(Math.random()*t.length)])}var N0=s=>String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),Ne=N0(new URLSearchParams(location.search).get("room"));Ne.length<3&&(Ne="MAIN");var Wl=Ne!=="MAIN",fb=()=>Math.random().toString(36).slice(2,7).toUpperCase().replace(/[^A-Z0-9]/g,"X").padEnd(5,"7"),db="https://online-car.onrender.com";async function U0(){let s=location.origin;if(/^(localhost|127\.0\.0\.1|\[::1\]|(\d+\.){3}\d+)$/.test(location.hostname))try{let t=await(await fetch("/api/lan")).json();t.public?s=t.public:/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)&&t.ips&&t.ips.length&&(s=`${location.protocol}//${t.ips[0]}:${location.port||t.port}`)}catch{}return`${s}/?room=${Ne}`}oo();var Se=!1,Ue=null,ua=0,Xi=3,Mn="lobby",Ms="",ci="#e3262e",De=!1,oi=0,on=0,er=0,Ks=!1,Ze=!1,Xl=0,Dl=0,fa=1/0,Nl=0,rd=0,aa=!1,da=[],T0=0,Sl=0,Ul=0,qi=0,Wn=0,ia=0,jf=0,Qf=0,Wi="",Oe=new Map,F=new eo,vn=null,ql=()=>Date.now()+ua,Ye={};addEventListener("keydown",s=>{s.target.tagName!=="INPUT"&&(Ye[s.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),!(s.repeat||!Se)&&(s.code==="Enter"&&Vt.active&&!Vt.online&&Vt.state==="done"&&Vt.restart(),s.code==="Escape"&&ya(X("settings").classList.contains("hidden")),s.code==="KeyE"&&tg(),s.code==="KeyR"&&Fl(),s.code==="KeyC"&&(Ul^=1),s.code==="KeyF"&&vd(),s.code==="KeyM"&&Ut.message($e.toggleMute()?"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D":"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D",1500),s.code==="KeyQ"&&(k0(Mi==="low"?"high":"low"),Ut.message(Mi!=="low"?"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u0432\u044B\u0441\u043E\u043A\u0430\u044F":"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u043D\u0438\u0437\u043A\u0430\u044F (\u0431\u044B\u0441\u0442\u0440\u0435\u0435)",1500))))});addEventListener("keyup",s=>Ye[s.code]=!1);var _a=()=>{for(let s in Ye)Ye[s]=!1;for(let s of Ol)s();for(let s of document.querySelectorAll("#touch b.on"))s.classList.remove("on")};addEventListener("blur",_a);document.addEventListener("visibilitychange",()=>{_a(),ig.getDelta()});var od=!1,pb=()=>{let s={up:Ye.KeyW||Ye.ArrowUp,down:Ye.KeyS||Ye.ArrowDown,left:Ye.KeyA||Ye.ArrowLeft,right:Ye.KeyD||Ye.ArrowRight,handbrake:Ye.Space,nitro:Ye.KeyT||Ye.ShiftLeft||Ye.ShiftRight};return(s.left||s.right||s.handbrake||Il)&&(od=!0),Re.ctl!=="keys"&&Re.gas==="auto"&&!s.down&&!Ze&&(od||De||Vt.active)&&(s.up=!0),!s.left&&!s.right&&Il!==0&&(s.steer=Il),s},Ol=[],mb="ontouchstart"in window||navigator.maxTouchPoints>0,js=mb&&matchMedia("(pointer: coarse)").matches;{for(let t of document.querySelectorAll("#touch b")){let e=t.dataset.k,n=new Set,i=o=>{o.preventDefault(),n.add(o.pointerId),Ye[e]=!0,t.classList.add("on"),e==="KeyE"&&Se&&tg(),e==="KeyR"&&Se&&Fl(),e==="KeyC"&&Se&&(Ul^=1)},r=o=>{o.preventDefault(),n.delete(o.pointerId),!n.size&&(Ye[e]=!1,t.classList.remove("on"))};t.addEventListener("pointerdown",i),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),Ol.push(()=>{n.clear(),Ye[e]=!1,t.classList.remove("on")})}let s=t=>{if(!t.touches||t.touches.length===0)for(let e of Ol)e()};document.addEventListener("touchend",s,{passive:!0}),document.addEventListener("touchcancel",s,{passive:!0}),X("touch").addEventListener("contextmenu",t=>t.preventDefault())}document.addEventListener("gesturestart",s=>s.preventDefault());document.addEventListener("dblclick",s=>s.preventDefault());var Re={ctl:localStorage.getItem("nr_ctl"),side:localStorage.getItem("nr_side")==="right"?"right":"left",sens:Number(localStorage.getItem("nr_sens"))||1,gas:localStorage.getItem("nr_gas")==="manual"?"manual":"auto"};js?["buttons","wheel"].includes(Re.ctl)||(Re.ctl="buttons"):Re.ctl="keys";Re.sens=Math.min(2,Math.max(.5,Re.sens));var ad=2.4,bi=X("wheel"),Il=0,$s=0,vi=null,O0=s=>{let t=bi.getBoundingClientRect();return Math.atan2(s.clientY-(t.top+t.height/2),s.clientX-(t.left+t.width/2))};bi.addEventListener("pointerdown",s=>{s.preventDefault();try{bi.setPointerCapture(s.pointerId)}catch{}vi={id:s.pointerId,last:O0(s)},bi.classList.add("on")});bi.addEventListener("pointermove",s=>{if(!vi||s.pointerId!==vi.id)return;s.preventDefault();let t=O0(s),e=t-vi.last;e=Math.atan2(Math.sin(e),Math.cos(e)),vi.last=t,$s=Math.max(-ad,Math.min(ad,$s+e))});var gb=s=>{!vi||s.pointerId!==vi.id||(vi=null,bi.classList.remove("on"))};for(let s of["pointerup","pointercancel","lostpointercapture"])bi.addEventListener(s,gb);Ol.push(()=>{vi=null,bi.classList.remove("on")});function xb(s){vi||($s*=Math.exp(-s*9)),Math.abs($s)<.002&&($s=0);let t=-$s/ad*Re.sens;Il=Re.ctl==="wheel"&&Math.abs(t)>.03?Math.max(-1,Math.min(1,t)):0,bi.firstElementChild.style.transform=`rotate(${$s}rad)`}var ca=document.documentElement,_d=!!(ca.requestFullscreen||ca.webkitRequestFullscreen),yd=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0,_b=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||yd;async function vd(s){var t,e;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):_d?(ca.requestFullscreen?await ca.requestFullscreen({navigationUI:"hide"}):ca.webkitRequestFullscreen(),js&&await((e=(t=screen.orientation)==null?void 0:t.lock)==null?void 0:e.call(t,"landscape").catch(()=>{}))):!s&&!yd&&ya(!0)}catch{}}X("fsHint").textContent=yd?"\u0418\u0433\u0440\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D.":_d?js?"":"\u041A\u043B\u0430\u0432\u0438\u0448\u0430 F \u2014 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.":"\u041D\u0430 iPhone: \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB \u2192 \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0414\u043E\u043C\u043E\u0439\xBB. \u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439 \u0438\u0433\u0440\u0443 \u0441 \u044D\u0442\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438 \u2014 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D, \u043A\u0430\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.";X("fsBtn2").classList.toggle("hidden",!_d);function Zi(){let s=Re.ctl!=="keys";document.body.classList.toggle("touch",s),document.body.classList.toggle("autogas",s&&Re.gas==="auto"),X("gasRow").classList.toggle("hidden",!js);for(let t of X("gasSeg").children)t.classList.toggle("on",t.dataset.v===Re.gas);document.body.classList.toggle("wheelmode",Re.ctl==="wheel"),document.body.classList.toggle("swapped",s&&Re.side==="right"),X("ctlRow").classList.toggle("hidden",!js),X("sideRow").classList.toggle("hidden",!js);for(let t of X("sideSeg").children)t.classList.toggle("on",t.dataset.v===Re.side);X("touch").classList.toggle("hidden",!s),bi.classList.toggle("hidden",Re.ctl!=="wheel");for(let t of X("ctlSeg").children)t.classList.toggle("on",t.dataset.v===Re.ctl);X("sensRow").classList.toggle("hidden",Re.ctl!=="wheel"),X("sens").value=Re.sens,X("sensVal").textContent="\xD7"+Re.sens.toFixed(1);for(let t of X("blurSeg").children)t.classList.toggle("on",t.dataset.v==="on"===xd);for(let t of X("gfxSeg").children)t.classList.toggle("on",t.dataset.v===Mi);for(let t of X("sndSeg").children)t.classList.toggle("on",t.dataset.v==="off"==!!$e.muted)}function ya(s){X("settings").classList.toggle("hidden",!s),X("exitBtn").classList.toggle("hidden",!Se),s&&Zi()}X("setBtn").onclick=s=>{s.currentTarget.blur(),ya(X("settings").classList.contains("hidden"))};X("fsBtn2").onclick=s=>{s.currentTarget.blur(),vd()};X("homeSet").onclick=()=>ya(!0);var F0=!1,B0=()=>{F0=!0,sessionStorage.removeItem("nr_back"),location.reload()};X("exitBtn").onclick=B0;X("setClose").onclick=s=>{s.currentTarget.blur(),ya(!1)};X("ctlSeg").onclick=s=>{let t=s.target.dataset&&s.target.dataset.v;!t||s.target.disabled||(s.target.blur(),Re.ctl=t,localStorage.setItem("nr_ctl",t),_a(),Zi(),gd())};X("sideSeg").onclick=s=>{let t=s.target.dataset&&s.target.dataset.v;t&&(s.target.blur(),Re.side=t,localStorage.setItem("nr_side",t),_a(),Zi())};X("gasSeg").onclick=s=>{let t=s.target.dataset&&s.target.dataset.v;t&&(s.target.blur(),Re.gas=t,localStorage.setItem("nr_gas",t),_a(),Zi())};X("sens").oninput=s=>{Re.sens=Number(s.target.value),localStorage.setItem("nr_sens",String(Re.sens)),Zi()};function k0(s){Mi=s,Zs=!1,localStorage.setItem("nr_gfx",s),oo(),Zi()}X("blurSeg").onclick=s=>{let t=s.target.dataset&&s.target.dataset.v;t&&(s.target.blur(),xd=t==="on",localStorage.setItem("nr_blur",t),Zi())};X("gfxSeg").onclick=s=>{let t=s.target.dataset&&s.target.dataset.v;t&&(s.target.blur(),k0(t))};X("sndSeg").onclick=s=>{let t=s.target.dataset&&s.target.dataset.v;t&&(s.target.blur(),t==="off"!=!!$e.muted&&$e.toggleMute(),Zi())};Zi();function Fl(){if(De&&ql()<oi)return;let s=F.proj||Kt.project(F.pos.x,F.pos.z),t=Kt.N,e=s.i;for(let r=0;r<20;r++){let o=Kt.pts[e],a=!1;for(let c of Oe.values())c.shown&&Math.hypot(c.x-o.x,c.z-o.z)<7&&(a=!0);if(!a)break;e=(e-4+t)%t}let n=Kt.tan[e],i=F.nitro;F.reset(Kt.at(e,0,0),Math.atan2(n.x,n.z)),F.nitro=i,qi=F.yaw,_i=0}var bs=X("nameInput");bs.value=localStorage.getItem("nr_name")||"";var Md=s=>String(s??"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,16),be=(()=>{try{return JSON.parse(localStorage.getItem("nr_look"))||{}}catch{return{}}})();be={paint:xi[be.paint]?be.paint:ea,plate:be.plate?Jo(be.plate):jo(),flag:il(be.flag)};ci=al(be.paint);var Yl=()=>localStorage.setItem("nr_look",JSON.stringify(be)),z0="home";function Zl(s){z0=s;for(let t of document.querySelectorAll("#menu .screen"))t.hidden=t.dataset.screen!==s;X("mapPick").classList.toggle("hidden",s!=="home"||Wl),s==="friends"&&(Sd(Ne)&&(Ne=fb()),X("codeInput").value=Ne),ge&&ir()}for(let s of document.querySelectorAll("#menu .back"))s.onclick=()=>Zl("home");X("friendsBtn").onclick=()=>Zl("friends");X("garageBtn").onclick=()=>Zl("garage");qt.offline&&X("friendsBtn").classList.add("hidden");Wl&&(X("playTxt").textContent="\u041A \u0434\u0440\u0443\u0437\u044C\u044F\u043C");var H0="\u0413\u043E\u043D\u0449\u0438\u043A "+(10+Math.floor(Math.random()*90));bs.placeholder=H0;bs.addEventListener("input",()=>localStorage.setItem("nr_name",Md(bs.value)));bs.addEventListener("keydown",s=>s.key==="Enter"&&bs.blur());X("codeInput").addEventListener("input",()=>{X("codeInput").value=Ne=N0(X("codeInput").value),X("friendsGo").disabled=Ne.length<3});var cd=X("paints");for(let[s,t]of Object.entries(xi)){let e=document.createElement("button");e.type="button",e.className="swatch"+(s===be.paint?" sel":""),e.dataset.id=s,e.style.background=al(s),e.title=t.name,e.setAttribute("aria-label",t.name),e.onclick=()=>{be.paint=s,ci=al(s),Yl();for(let n of cd.children)n.classList.toggle("sel",n===e);ge&&ge.setPaint&&ge.setPaint(s),V0()},cd.append(e)}function V0(){let s=d0.includes(q0());for(let t of cd.children)t.disabled=s;X("paintName").textContent=s?"\u2014 \u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0430\u044F \u0440\u0430\u0441\u043A\u0440\u0430\u0441\u043A\u0430":xi[be.paint].name}for(let s of nl)X("plReg").append(new Option(s,s));var G0=X("platePreview");function W0(){let s=be.plate;for(let t of X("plateStyle").children)t.classList.toggle("on",t.dataset.v===s.style);X("plateTj").hidden=s.style!=="tj",X("plateCustom").hidden=s.style!=="custom",s.style==="tj"?(X("plNum").value=s.num,X("plSer").value=s.ser,X("plReg").value=s.reg):X("plText").value=s.text,sl(G0,s)}function bd(){var t;let s=((t=X("plateStyle").querySelector(".on"))==null?void 0:t.dataset.v)||"tj";X("plNum").value=X("plNum").value.replace(/\D/g,"").slice(0,4),X("plSer").value=X("plSer").value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,2),X("plText").value=X("plText").value.toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9),be.plate=Jo(s==="tj"?{style:s,num:X("plNum").value,ser:X("plSer").value,reg:X("plReg").value}:{style:s,text:X("plText").value}),Yl(),sl(G0,be.plate),ge&&ge.setPlate&&ge.setPlate(be.plate)}for(let s of["plNum","plSer","plText"])X(s).addEventListener("input",bd);X("plReg").onchange=bd;X("plateStyle").onclick=s=>{let t=s.target.closest("button");t&&t.dataset.v!==be.plate.style&&(be.plate=t.dataset.v==="tj"?jo():{style:"custom",text:Md(bs.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9)||"NITRO"},be.plate=Jo(be.plate),W0(),bd())};W0();function X0(){for(let s of X("flagSel").children)s.classList.toggle("on",s.dataset.v===be.flag)}X("flagSel").onclick=s=>{let t=s.target.closest("button");t&&(be.flag=il(t.dataset.v),Yl(),X0(),ir())};X0();var wl=Object.keys(no),Tn=no[localStorage.getItem("nr_model")]?localStorage.getItem("nr_model"):qf,ho=["race","runner","cop"].includes(localStorage.getItem("nr_mode"))?localStorage.getItem("nr_mode"):"race",q0=()=>z0==="friends"&&ho==="cop"?"police":Tn;function yb(){for(let s of X("modeSeg").children)s.classList.toggle("on",s.dataset.v===ho);X("modeHint").textContent={race:"3 \u043A\u0440\u0443\u0433\u0430. \u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB.",runner:"\u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C 2,5 \u043C\u0438\u043D\u0443\u0442\u044B. \u0415\u0441\u043B\u0438 \u0434\u0440\u0443\u0433\u0430 \u043D\u0435\u0442 \u2014 \u0437\u0430 \u0442\u043E\u0431\u043E\u0439 \u0435\u0434\u0435\u0442 \u0431\u043E\u0442.",cop:"\u0414\u0435\u0440\u0436\u0438\u0441\u044C \u0440\u044F\u0434\u043E\u043C \u0441 \u0431\u0435\u0433\u043B\u0435\u0446\u043E\u043C. \u0415\u0441\u043B\u0438 \u0434\u0440\u0443\u0433\u0430 \u043D\u0435\u0442 \u2014 \u0443\u0431\u0435\u0433\u0430\u0435\u0442 \u0431\u043E\u0442."}[ho]}var ge=null;function ir(){ge&&(xe.remove(ge.group),Vs(ge.group,ge)),ge=Gs(ci,q0(),be);let s=Kt.gridPose(0);ge.group.position.copy(s.pos),ge.group.rotation.y=s.yaw,xe.add(ge.group),X("carName").textContent=no[Tn],X("carSpec").textContent=f0[Tn]||"",V0(),yb()}var Y0=s=>{Tn=wl[(wl.indexOf(Tn)+s+wl.length)%wl.length],localStorage.setItem("nr_model",Tn),ir()};X("carPrev").onclick=()=>Y0(-1);X("carNext").onclick=()=>Y0(1);X("modeSeg").onclick=s=>{let t=s.target.dataset.v;t&&(ho=t,localStorage.setItem("nr_mode",t),ir())};X("copyBtn").onclick=async()=>{let s=await U0(),t=X("copyBtn").querySelector("span");try{await navigator.clipboard.writeText(s),t.textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430"}catch{prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0441\u0441\u044B\u043B\u043A\u0443:",s)}setTimeout(()=>t.textContent="\u0421\u0441\u044B\u043B\u043A\u0430",2500)};var Ss=s=>{for(let t of["playBtn","friendsGo"])X(t).disabled=s};Ss(!0);X("menuErr").textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 0%";y0(s=>X("menuErr").textContent=`\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${Math.round(s*100)}%`).then(()=>{Ss(!1),X("menuErr").textContent="",ir(),bb()},()=>{X("menuErr").textContent="\u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."});Zl("home");var ai={yaw:.7,pitch:.16,dist:6.2,idle:99,drag:null};Qs.addEventListener("pointerdown",s=>{Se||(ai.drag={x:s.clientX,y:s.clientY,id:s.pointerId},Qs.setPointerCapture(s.pointerId))});Qs.addEventListener("pointermove",s=>{let t=ai.drag;!t||t.id!==s.pointerId||(ai.yaw-=(s.clientX-t.x)*.008,ai.pitch=Math.max(.04,Math.min(1.1,ai.pitch+(s.clientY-t.y)*.005)),t.x=s.clientX,t.y=s.clientY,ai.idle=0)});var Z0=()=>ai.drag=null;Qs.addEventListener("pointerup",Z0);Qs.addEventListener("pointercancel",Z0);Qs.addEventListener("wheel",s=>{Se||(s.preventDefault(),ai.dist=Math.max(4.2,Math.min(13,ai.dist*(1+Math.sign(s.deltaY)*.1))),ai.idle=0)},{passive:!1});var Bl=!1;async function ld(s,t,e){Ss(!0),Ne=s,vs=t,Bl=e,t==="cop"&&(Tn="police"),Ms=Md(bs.value)||H0,localStorage.setItem("nr_color",ci),Yl(),$e.start(),js&&!_b()&&await Promise.race([vd(!0),new Promise(r=>setTimeout(r,800))]);let n=Date.now(),i=setInterval(()=>{let r=Math.round((Date.now()-n)/1e3);X("menuErr").textContent=r<4?"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026":`\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F: ${r} \u0441 (\u0431\u044B\u0432\u0430\u0435\u0442 \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B)`},250);try{await qt.connect()}catch{X("menuErr").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.",Ss(!1);return}finally{clearInterval(i)}history.replaceState(null,"",Sd(Ne)?location.pathname:`?room=${Ne}`),qt.send({type:"join",name:Ms,color:ci,model:Tn,look:be,room:Ne,role:vs,map:uo})}X("playBtn").onclick=()=>Wl?ld(Ne,ho,!1):ld(uo==="city"?"MAIN":"DAY","race",!0);function vb(s){uo=s,localStorage.setItem("nr_map",s),Gl(s),ge&&ir();for(let t of document.querySelectorAll("[data-map-id]"))t.classList.toggle("on",t.dataset.mapId===s)}for(let s of document.querySelectorAll("[data-map-id]"))s.onclick=()=>vb(s.dataset.mapId);for(let s of document.querySelectorAll("[data-map-id]"))s.classList.toggle("on",s.dataset.mapId===uo);Wl&&X("mapPick").classList.add("hidden");X("friendsGo").onclick=()=>ld(Ne,ho,!1);X("lostBtn").onclick=X("menuBtn").onclick=B0;X("againBtn").onclick=()=>{Bl=!0,X("againBtn").disabled=!0,Mn==="lobby"&&$0()};function $0(){!Bl||Mn!=="lobby"||aa||!Se||(Bl=!1,qt.send({type:"ready",value:!0}))}X("readyBtn").onclick=s=>{qt.send({type:"ready",value:!aa}),s.currentTarget.blur()};var Sd=s=>/^(MAIN|DAY)\d*$/.test(s),Yi="",Ys=0,pa=!1,kl=!1,hd=()=>Vt.active&&!Vt.online;qt.on("welcome",s=>{if(s.map&&Gl(zc(s.map)),Ue=s.id,Yi=s.token||"",wd(),kl){kl=!1,s.room&&(Ne=s.room),ua=s.serverTime-Date.now();return}vn&&(xe.remove(vn.group),Vs(vn.group,vn)),s.room&&(Ne=s.room),od=!1,ua=s.serverTime-Date.now(),qt.send({type:"ping",c:Date.now()}),Xi=s.laps,Se=!0,ge&&(xe.remove(ge.group),Vs(ge.group,ge),ge=null),vn=Gs(ci,Tn,be),xe.add(vn.group);let t=Kt.gridPose(Math.floor(Math.random()*8));F.reset(t.pos,t.yaw),er=t.i,qi=t.yaw,X("menuErr").textContent="",X("menu").classList.add("hidden"),document.body.classList.add("ingame"),Ut.show(!0),Ut.helpHint()});var td=1/0;setInterval(()=>Se&&qt.send({type:"ping",c:Date.now()}),2e3);setInterval(()=>Se&&!qt.offline&&qt.open&&Date.now()-qt.heard>6e3&&qt.drop(),1e3);qt.on("pong",s=>{let t=Date.now(),e=t-s.c;if(e<0||e>5e3)return;let n=s.s+e/2-t;e<=td*1.5&&(ua+=(n-ua)*.3),td=Math.min(td*1.05,e)});var zl=0;qt.on("lobby",s=>{s.map&&Gl(zc(s.map));let t=Mn;Mn=s.phase,Xi=s.laps,oi=s.startAt,s.game&&(Ln=s.game),da=s.players,Sb(s.players),Mn==="lobby"&&(X("results").classList.add("hidden"),t!=="lobby"&&(De=!1,Ze=!1,Vt.online&&Vt.stop(),tr.clear(),Ut.center(""))),zl=s.goAt||0,ub(),K0(),$0()});qt.on("countdown",s=>{oi=s.startAt,Mn="countdown",Ln=s.game||"race",yi=s.roles||{},tr.clear();let t=s.slots[Ue];if(t===void 0)return;De=!0,bl=yi[Ue]||"race",Ze=!1,on=0,Ks=!1,fa=1/0,Xl=0;let e=Kt.gridPose(t);if(Ln==="chase"){let n=Object.keys(yi).filter(r=>yi[r]===bl).map(Number).sort((r,o)=>r-o),i=Math.max(0,n.indexOf(Ue));if(e=Kt.gridPose(i),bl==="cop"){let r=Kt.N,o=((e.i-Math.round(52/Kt.seg))%r+r)%r,a=Kt.tan[o];e={pos:Kt.at(o,i%2?3.4:-3.4,0),yaw:Math.atan2(a.x,a.z),i:o}}Vt.startOnline(bl,s.startAt,s.chaseMs||15e4)}else Vt.active&&Vt.stop();Q0(!!s.powers),pa=!1,F.reset(e.pos,e.yaw),F.nitro=1,er=e.i,qi=e.yaw,Wi="",xa.clear(),Si.clear(),_i=0,Wn=0,K0()});qt.on("snap",s=>{for(let t of s.players){if(t.id===Ue)continue;let e=Oe.get(t.id);if(!e)continue;t.t=s.t,e.seen=s.t,e.prog=t.prog,e.m=t.m||0;let n=e.buf[e.buf.length-1];if(!(n&&n.p[0]===t.p[0]&&n.p[2]===t.p[2]&&n.r===t.r&&s.t-n.t<1500)){if(n){let i=Math.min(700,s.t-n.t);e.late=e.late===void 0||i>e.late?i:e.late+(i-e.late)*.03}e.buf.push(t),e.buf.length>40&&e.buf.shift(),e.prog=t.prog,e.m=t.m||0}}});qt.on("caught",s=>{if(tr.add(s.id),s.id===Ue)Vt.endOnline("caught");else{let t=Oe.get(s.id);Ut.message(`${t?t.name:"\u0411\u0435\u0433\u043B\u0435\u0446"} \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D!`,3e3)}});qt.on("chaseEnd",s=>{let t=Object.keys(yi).map(Number),e=s.result==="caught"?t.filter(r=>yi[r]==="cop"):t.filter(r=>yi[r]==="runner"&&!tr.has(r)),n=e.map(nr).join(", "),i=s.result==="caught"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442: ${n}`:`${n} ${e.length>1?"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u044E\u0442 \u2014 \u0443\u0448\u043B\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!":"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u2014 \u0443\u0448\u0451\u043B \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!"}`;Vt.online&&(Vt.role==="cop"?Vt.endOnline(s.result==="caught"?"arrested":"lost"):Vt.endOnline(s.result==="escaped"?"escaped":"caught")),setTimeout(()=>{Mn==="results"&&(X("resTitle").textContent="\u0418\u0442\u043E\u0433\u0438 \u043F\u043E\u0433\u043E\u043D\u0438",X("resMe").classList.add("hidden"),X("againBtn").disabled=!1,X("resWinner").textContent=n?i:"",X("resTable").replaceChildren(...t.map(r=>{let o=document.createElement("tr");r===Ue&&(o.className="me");let a=document.createElement("td");a.textContent=e.includes(r)?"1":"";let c=document.createElement("td");c.textContent=nr(r);let l=document.createElement("td");return l.textContent=yi[r]==="cop"?"\u043F\u043E\u043B\u0438\u0446\u0438\u044F":tr.has(r)?"\u043F\u043E\u0439\u043C\u0430\u043D":"\u0443\u0448\u0451\u043B",o.append(a,c,l),o})),X("results").classList.remove("hidden"))},4600)});function nr(s){if(s===Ue)return Ms;let t=Oe.get(s);if(t)return t.name;let e=da.find(n=>n.id===s);return e?e.name:"\u0418\u0433\u0440\u043E\u043A"}qt.on("noFinish",s=>{!De||Ln!=="race"||(Ze=!1,on=s.prog>=Kt.N?Math.min(Xi,Math.floor(s.prog/Kt.N)):0,Ks=(s.prog%Kt.N+Kt.N)%Kt.N>Kt.N*.4,pa=!0,Ut.center(`\u041A\u0420\u0423\u0413 ${Math.max(1,on)} \u0418\u0417 ${Xi}`,2e3,"small"))});qt.on("finished",s=>{if(s.id===Ue)Ze||(Nl=s.time),Ze=!0,Xl=s.place,Ut.center(s.place===1?"\u041F\u041E\u0411\u0415\u0414\u0410!":`\u0424\u0418\u041D\u0418\u0428! ${s.place} \u041C\u0415\u0421\u0422\u041E`,5e3,"small");else{let t=Oe.get(s.id);t&&(t.finished=!0,t.place=s.place),s.place===1&&Ut.center(`${nr(s.id).toUpperCase()} \u041F\u041E\u0411\u0415\u0416\u0414\u0410\u0415\u0422!`,3500,"small"),Ut.message(`${nr(s.id)} \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B ${s.place}-\u043C \u2014 ${xs(s.time)}`)}});qt.on("results",s=>{X("resTable").replaceChildren(...s.list.map(i=>{let r=document.createElement("tr");i.id===Ue&&(r.className="me");let o=document.createElement("td");o.textContent=i.place??"\u2014";let a=document.createElement("td"),c=document.createElement("span");c.className="dot",c.style.background=i.color,a.append(c,document.createTextNode(i.name));let l=document.createElement("td");return l.textContent=i.place?xs(i.time):"\u043D\u0435 \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B",r.append(o,a,l),r}));let e=s.list.find(i=>i.place===1),n=s.list.find(i=>i.id===Ue);X("resTitle").textContent="\u0424\u0438\u043D\u0438\u0448",X("resMe").classList.toggle("hidden",!n),X("resPos").textContent=n&&n.place||"\u2014",X("resTime").textContent=n&&n.place?xs(n.time):"\u2014",X("resBest").textContent=xs(fa),X("againBtn").disabled=!1,Ut.hintsDone(),X("resWinner").textContent=e?`${e.name} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442!`:"\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0434\u043E\u0435\u0445\u0430\u043B \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430",X("results").classList.remove("hidden"),Ut.center("")});qt.on("left",s=>$l(s.id));qt.on("full",()=>{X("menuErr").textContent="\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 12 \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E: \xAB\u0418\u0433\u0440\u0430\u0442\u044C \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438\xBB.",Ss(!1)});X("inviteBtn").onclick=async s=>{s.currentTarget.blur();let t=await U0(),e=!1;try{await navigator.clipboard.writeText(t),e=!0}catch{}let n=/^(\d+\.){3}\d+$/.test(new URL(t).hostname);Ut.message((e?"\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430: ":"\u0421\u0441\u044B\u043B\u043A\u0430: ")+t+(n?" \u2014 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0442\u043E\u0439 \u0436\u0435 Wi-Fi \u0441\u0435\u0442\u0438. \u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0447\u0435\u0440\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u043E\u0442\u043A\u0440\u043E\u0439 "+db:""),9e3)};qt.offline&&X("inviteBtn").classList.add("hidden");var Pl=15e3,Mb=s=>new Promise(t=>setTimeout(t,s)),ud=null;function wd(){Ys=0,clearInterval(ud),X("rejoin").classList.add("hidden")}qt.on("close",async()=>{if(!Se||!Yi)return R0();if(!Ys){Ys=Date.now();let t=()=>{X("rejoin").classList.toggle("hidden",hd());let e=Math.max(0,Math.ceil((Ys+Pl-Date.now())/1e3));X("rejoinTxt").textContent=`\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C ${De?"\u0432 \u0433\u043E\u043D\u043A\u0443":"\u0432 \u0438\u0433\u0440\u0443"}: ${e} \u0441`};t(),clearInterval(ud),ud=setInterval(t,250)}let s=Ys;for(;Ys===s&&(hd()||Date.now()-s<Pl);){try{return await qt.connect(4e3),qt.send({type:"resume",token:Yi})}catch{}await Mb(Date.now()-s<Pl?600:3e3)}Ys===s&&R0()});qt.on("resumed",s=>{Se||(qt.emit("welcome",{...s,token:Yi}),s.racing&&(qt.emit("countdown",{...s,slots:{[s.id]:0}}),Ze=!0)),wd();for(let t of Oe.values())t.buf.length=0;for(let t of s.caught||[])tr.add(t);De&&s.racing&&Ln==="race"?s.finished?(Ze=!0,Nl=s.time,Xl=s.place):s.state&&A0(s.state):De&&s.racing&&s.state&&A0(s.state),Ut.message("\u0421\u0432\u044F\u0437\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C",1500)});setInterval(()=>{F0||!Se||(De&&!Ze&&Yi?sessionStorage.setItem("nr_back",JSON.stringify({token:Yi,room:Ne,name:Ms,model:Tn,color:ci,mode:vs,t:Date.now()})):sessionStorage.removeItem("nr_back"))},1e3);async function bb(){let s=null;try{s=JSON.parse(sessionStorage.getItem("nr_back"))}catch{}if(!(!s||!s.token||Date.now()-s.t>Pl)){Ss(!0),X("menuErr").textContent="\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C \u0432 \u0433\u043E\u043D\u043A\u0443\u2026",{token:Yi,room:Ne,name:Ms,color:ci,mode:vs}=s,no[s.model]&&(Tn=s.model);try{await qt.connect(8e3),qt.send({type:"resume",token:Yi})}catch{X("menuErr").textContent="",Ss(!1)}for(let t of["pointerdown","keydown"])addEventListener(t,()=>$e.start(),{once:!0})}}function A0(s){if(!Ze&&Math.hypot(s.p[0]-F.pos.x,s.p[2]-F.pos.z)<60)return;let t=Kt.N,e=F.nitro;F.reset(new I(...s.p),s.r),F.nitro=e,F.vx=Math.sin(s.r)*s.s,F.vz=Math.cos(s.r)*s.s,F.proj=Kt.project(s.p[0],s.p[2]),er=F.proj.i,qi=s.r,Ze=!1,Ln==="race"&&(on=s.prog>=t?Math.min(Xi,Math.floor(s.prog/t)):0,Ks=er>t*.4,pa=!0,ys=[])}qt.on("resumeFail",()=>{if(Yi="",!Se)return sessionStorage.removeItem("nr_back"),X("menuErr").textContent="",Ss(!1),qt.quiet();kl=hd();for(let s of[...Oe.keys()])$l(s);De=Ze=!1,Vt.active&&!kl&&Vt.stop(),Ut.setStartLights(-1),Ut.center(""),Mn="lobby",qt.send({type:"join",name:Ms,color:ci,model:Tn,look:be,room:Ne,role:vs,map:ha})});qt.on("away",s=>{s.id!==Ue&&Ut.message(s.on?`${nr(s.id)}: \u043F\u0440\u043E\u043F\u0430\u043B\u0430 \u0441\u0432\u044F\u0437\u044C, \u0435\u0434\u0435\u0442 \u0431\u043E\u0442`:`${nr(s.id)} \u0441\u043D\u043E\u0432\u0430 \u0432 \u0438\u0433\u0440\u0435`,2500)});function R0(){wd(),Se=!1,document.body.classList.remove("ingame"),$e.silence(),Ut.show(!1),X("lobbyPanel").classList.add("hidden"),X("results").classList.add("hidden"),Q0(!1);for(let s of[...Oe.keys()])$l(s);vn&&(xe.remove(vn.group),vn=null),De=!1,Vt.stop(),yn&&(yn.group.visible=!1),Ut.setStartLights(-1),Ut.center(""),xa.clear(),Si.clear(),ir(),X("menu").classList.remove("hidden"),X("lost").classList.remove("hidden")}function Sb(s){let t=new Set;for(let e of s){if(e.id===Ue)continue;t.add(e.id);let n=Oe.get(e.id);if(!n){let i=Gs(e.color,e.model,e.look||{});i.group.add(cl(e.name,e.color)),i.group.visible=!1,xe.add(i.group),n={car:i,buf:[],hint:-1,name:e.name,color:e.color,prog:-1e9,x:0,z:0,yaw:0,shown:!1},Oe.set(e.id,n)}n.racing=e.racing,n.finished=e.finished,n.place=e.place}for(let e of[...Oe.keys()])t.has(e)||$l(e)}function $l(s){let t=Oe.get(s);t&&(xe.remove(t.car.group),Vs(t.car.group,t.car),Oe.delete(s))}function K0(){X("lobbyList").replaceChildren(...da.map(r=>{let o=document.createElement("li");r.id===Ue&&(o.className="me");let a=document.createElement("span");a.className="dot",a.style.background=r.color;let c=document.createElement("span");c.className="lname",c.textContent=r.name+(r.id===Ue?" (\u0442\u044B)":"");let l=document.createElement("span");l.className="st";let h={cop:"\u043F\u043E\u043B\u0438\u0446\u0438\u044F",runner:"\u0443\u0431\u0435\u0433\u0430\u0435\u0442"};return Mn==="lobby"?(l.textContent=(r.ready?"\u0433\u043E\u0442\u043E\u0432":"\u0436\u0434\u0451\u0442")+(Ln==="chase"?` \xB7 ${h[r.role]||"\u043B\u044E\u0431\u0430\u044F \u0440\u043E\u043B\u044C"}`:""),r.ready&&l.classList.add("ok")):r.racing?l.textContent=Ln==="chase"?h[yi[r.id]]||"\u0432 \u043F\u043E\u0433\u043E\u043D\u0435":"\u0432 \u0433\u043E\u043D\u043A\u0435":l.textContent="\u0437\u0440\u0438\u0442\u0435\u043B\u044C",o.append(a,c,l),o}));let t=da.find(r=>r.id===Ue);aa=!!(t&&t.ready);let e=X("readyBtn");e.textContent=aa?"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C":"\u0413\u043E\u0442\u043E\u0432",X("lobbyTitle").textContent=Sd(Ne)?"\u041E\u0431\u0449\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430":`\u041A\u043E\u043C\u043D\u0430\u0442\u0430 ${Ne}`,e.classList.toggle("on",aa),e.disabled=Mn!=="lobby",J0();let n=Vt.active&&!Vt.online,i=Se&&!De&&Mn!=="results"&&!n;X("lobbyPanel").classList.toggle("hidden",!i),document.body.classList.toggle("lobbyOpen",i)}function J0(){let s=Math.ceil((zl-ql())/1e3);X("lobbyHint").textContent=Mn!=="lobby"?"\u0418\u0434\u0451\u0442 \u0437\u0430\u0435\u0437\u0434. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0433\u043E, \u043F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":zl&&s>0?`\u0421\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 ${s} \u0441`:"\u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u041F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F."}setInterval(()=>zl&&Mn==="lobby"&&J0(),250);var wb={handbrake:!0},ed=1/120,El=0,rn=new I;function Eb(s,t){let e=De&&t<oi||Vt.lockPlayer||performance.now()<ga,n=e?wb:{...pb(),draft:Tb()};El+=s;let i=0,r=0,o=null;for(;El>=ed&&i<30;)F.update(ed,n,Kt),r=Math.max(r,F.wallHit),o=F.scrape||o,El-=ed,i++;i===30&&(El=0),F.wallHit=r,F.scrape=o,F.proj||(F.proj=Kt.project(F.pos.x,F.pos.z)),Rb();let a=vn.group;a.position.copy(F.pos),a.rotation.set(F.pitch,F.yaw,0,"YXZ"),io(vn,s,F.fwd,F.steer*.45,F.boosting,F.braking||e),eg(vn,Ed),la&&performance.now()>la&&(la=0,Fl());let c=Math.sin(F.yaw),l=Math.cos(F.yaw),h=Math.cos(F.yaw),u=-Math.sin(F.yaw),f=F.drifting||n.handbrake&&Math.abs(F.fwd)>8,d=Math.hypot(F.vx,F.vz),g=!F.onRoad&&Math.abs(F.fwd)>8,x=(b,M=0)=>[F.pos.x-c*1.4+h*b*.95-F.vx/(d||1)*M,F.pos.z-l*1.4+u*b*.95-F.vz/(d||1)*M];if(f||g)for(vl+=s*(f?30:14);vl>=1;){vl-=1;for(let b of[-1,1]){let[M,P]=x(b);Si.emit(M,F.pos.y,P,F.vx,F.vz,F.onRoad||co.paved(F.proj.i)?16777215:14731402)}}else vl=0;if(f&&F.onRoad){na+=d*s;let b=Math.atan2(F.vx,F.vz);for(;na>=.5;){na-=.5;for(let M of[-1,1]){let[P,B]=x(M,na);xa.add(P,F.pos.y,B,b)}}}else na=0;if(oa-=s,F.wallHit>6&&(Wn=Math.max(Wn,Math.min(.8,(F.wallHit-5)/22)),oa<=0&&($e.burst(F.wallHit/30),F.scrape&&Ll.emit(F.scrape.x,F.scrape.y,F.scrape.z,F.vx,F.vz,16),oa=.3)),F.boosting&&!E0&&$e.burst(1,"nitro"),E0=F.boosting,lb(s,t),F.scrape&&Math.abs(F.fwd)>5){Ml+=s*50;let b=Math.floor(Ml);Ml-=b,b&&Ll.emit(F.scrape.x,F.scrape.y,F.scrape.z,F.vx,F.vz,b)}else Ml=0;vn.body.position.y=F.onCurb&&Math.abs(F.fwd)>5?(Math.random()-.5)*.06:0,F.drifting&&F.onRoad?(_i+=Math.abs(F.lat)*Math.abs(F.fwd)*s*.5,Kf=0):_i>0&&(Kf+=s,F.wallHit>3?(_i=0,Ut.message("\u0414\u0440\u0438\u0444\u0442 \u0441\u043E\u0440\u0432\u0430\u043D \u0443\u0434\u0430\u0440\u043E\u043C",1200)):Kf>.7&&(_i>50&&(F.nitro=Math.min(1,F.nitro+Math.min(.35,_i/3e3))),_i=0)),Ut.setDrift(_i>30?_i:0,F.charge>=.55||F.miniT>0);let p=Kt.N,m=F.proj.i;if(De&&Ln==="race"&&!Ze&&t>=oi){let b=m-er;if(b<-p/2){if(on===0||Ks){if(on++,Ks=!1,on>=2){let M=t-Dl;pa?ys=[]:(M<fa&&(fa=M),hb(M)),pa=!1}else ys=[];Dl=t,on>Xi?(Ze=!0,Nl=t-oi,qt.send({type:"finish"}),Ut.center("\u0424\u0418\u041D\u0418\u0428!",2500,"small")):on===Xi?Ut.center("\u041F\u041E\u0421\u041B\u0415\u0414\u041D\u0418\u0419 \u041A\u0420\u0423\u0413",2e3,"small"):on>1&&Ut.center(`\u041A\u0420\u0423\u0413 ${on}`,1500,"small")}}else b>p/2&&on>0&&(on--,Ks=!0);Math.abs(m-p/2)<p*.1&&(Ks=!0)}er=m,rd=on*p+(on===0&&m>p/2?m-p:m),ia=(c*F.proj.t.x+l*F.proj.t.z)*F.fwd<-5?ia+s:0,Sl=De&&Ln==="race"&&!Ze&&t>oi+1500&&n.up&&Math.abs(F.fwd)<2?Sl+s:0,De&&Ln==="race"&&!Ze&&(Sl>2||ia>2.5)&&(Sl=ia=0,Fl(),Ut.message("\u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",1500));let v=Math.abs(F.fwd),_=[0,12,22,32,43,54,82],E=1;for(;E<6&&v>_[E];)E++;let S=.25+.75*_n.clamp((v-_[E-1])/(_[E]-_[E-1]),0,1);$e.update({rpm:S,gear:E,speed:v,throttle:n.up&&!e?1:0,boost:F.boosting,brake:F.braking,skid:f&&F.onRoad?Math.min(1,v/20):0,curb:F.onCurb&&v>5,offroad:g}),Ut.setSpeed(v*3.6,F.nitro,F.boosting,F.nitroLock);let A=De&&Ln==="race",R=Ze?Nl:Math.max(0,t-oi);if(Qf+=s,Qf>.25){Qf=0;let b=Ab(),M=b.findIndex(P=>P.me)+1;Ut.setRace(A,M||1,b.length||1,Math.min(Math.max(on,1),Xi),Xi,R)}else A&&performance.now()-T0>60&&(T0=performance.now(),X("timer").textContent=xs(R));if(De&&t<oi+1e3){let b=oi-t,M=b>0?Math.min(5,Math.floor((4e3-b)/700)+1):5;Ut.setStartLights(M,b<=0);let P=b>0?`L${M}`:"GO!";P!==Wi&&(Wi=P,$e.beep(b>0?440:880,b>0?.18:.6),b<=0&&Ut.center("GO!",900))}else Wi==="GO!"?(Ut.setStartLights(-1),Wi=""):ia>1.2&&!Ze?(Wi!=="WRONG"&&Ut.center("\u041D\u0415\u0412\u0415\u0420\u041D\u041E\u0415 \u041D\u0410\u041F\u0420\u0410\u0412\u041B\u0415\u041D\u0418\u0415",0,"warn"),Wi="WRONG"):Wi==="WRONG"&&(Ut.center(""),Wi="");if(jf+=s,jf>=.05){jf=0;let b=M=>Math.round(M*100)/100;qt.send({type:"state",p:[b(F.pos.x),b(F.pos.y),b(F.pos.z)],r:Math.round(F.yaw*1e3)/1e3,s:b(F.fwd),prog:rd,n:F.boosting?1:0,b:F.braking?1:0,m:Vt.online&&Vt.role==="runner"&&Vt.meter>0?Math.round(Vt.meter*100)/100:void 0})}}function Tb(){let s=Math.sin(F.yaw),t=Math.cos(F.yaw),e=0;if(Math.abs(F.fwd)<20)return 0;for(let n of Oe.values()){if(!n.shown)continue;let i=n.x-F.pos.x,r=n.z-F.pos.z,o=Math.hypot(i,r);if(o<3||o>24)continue;let a=(i*s+r*t)/o,c=Math.cos(n.yaw-F.yaw);a>.96&&c>.9&&(e=Math.max(e,1-o/24))}return e}var fd=new Map;function Ab(){let s=[];De&&s.push({id:Ue,name:Ms,color:ci,prog:rd,place:Xl,me:!0});for(let[t,e]of Oe)e.racing&&s.push({id:t,name:e.name,color:e.color,prog:e.prog,place:e.place||0});return s.sort((t,e)=>t.place&&e.place?t.place-e.place:t.place?-1:e.place?1:e.prog-t.prog),fd=Ln==="race"&&(De||Mn==="race")?new Map(s.map((t,e)=>[t.id,e+1])):new Map,s}function Rb(){let e=Math.sin(F.yaw),n=Math.cos(F.yaw);for(let i of Oe.values()){if(!i.shown)continue;let r=Math.sin(i.yaw),o=Math.cos(i.yaw);for(let a of[1.25,-1.25])for(let c of[1.25,-1.25]){let l=F.pos.x+e*a,h=F.pos.z+n*a,u=i.x+r*c,f=i.z+o*c,d=l-u,g=h-f,x=d*d+g*g;if(x>=2.1*2.1||x<1e-6)continue;let p=Math.sqrt(x),m=d/p,y=g/p,v=2.1-p;F.pos.x+=m*v*.6,F.pos.z+=y*v*.6;let _=F.vx*m+F.vz*y,E=Math.min(.5,v*.4+Math.max(0,-_)*.02);i.bx=_n.clamp((i.bx||0)-m*E,-.7,.7),i.bz=_n.clamp((i.bz||0)-y*E,-.7,.7),_<0&&(F.vx-=m*_*1.2,F.vz-=y*_*1.2,-_>6&&(Wn=Math.min(1,-_/25),oa<=0&&($e.burst(-_/30),oa=.3)))}}}function Cb(s,t){let e=s.buf;if(!e.length)return null;for(;e.length>2&&e[1].t<=t;)e.shift();let n=e[0],i=e[1],r=c=>({x:c.p[0],y:c.p[1],z:c.p[2],r:c.r,s:c.s,n:c.n,b:c.b});if(!i||t<=n.t)return r(n);if(t>=i.t){let c=r(i),l=(i.t-n.t)/1e3,h=Math.min(.35,(t-i.t)/1e3);return l>.005&&(c.x+=(i.p[0]-n.p[0])/l*h,c.z+=(i.p[2]-n.p[2])/l*h),c}let o=(t-n.t)/(i.t-n.t),a=i.r-n.r;return a=Math.atan2(Math.sin(a),Math.cos(a)),{x:n.p[0]+(i.p[0]-n.p[0])*o,y:n.p[1]+(i.p[1]-n.p[1])*o,z:n.p[2]+(i.p[2]-n.p[2])*o,r:n.r+a*o,s:n.s+(i.s-n.s)*o,n:i.n,b:i.b}}function Ib(s,t){for(let e of Oe.values()){let n=e.buf[e.buf.length-1],i=t-Math.max(120,Math.min(700,(e.late||0)+60)),r=n&&t-(e.seen||n.t)<3e3?Cb(e,i):null,o=e.shown;if(e.shown=!!r,e.car.group.visible=e.shown,!r)continue;let a=Math.hypot(r.x-(e.x??r.x),r.z-(e.z??r.z));if(!o||e.x===void 0||a>30)e.x=r.x,e.z=r.z,e.yaw=r.r;else{let h=1-Math.exp(-s*14);e.x+=(r.x-e.x)*h,e.z+=(r.z-e.z)*h;let u=r.r-e.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),e.yaw+=u*h}e.spd=r.s,r.x=e.x,r.z=e.z,r.r=e.yaw;let c=Kt.project(r.x,r.z,e.hint);e.hint=c.i;let l=-Math.atan(c.slope*(Math.sin(r.r)*c.t.x+Math.cos(r.r)*c.t.z));if(e.bx=(e.bx||0)*Math.exp(-s*4),e.bz=(e.bz||0)*Math.exp(-s*4),e.car.group.position.set(r.x+e.bx,r.y,r.z+e.bz),e.car.group.rotation.set(l,r.r,0,"YXZ"),v0(e.car,Math.hypot(r.x-fe.position.x,r.z-fe.position.z)*(_s?1:2.2)),io(e.car,s,r.s,0,!!r.n,!!r.b),eg(e.car,e.hitAt||0),e.prevYaw!==void 0&&s>0){let h=r.r-e.prevYaw;if(h=Math.atan2(Math.sin(h),Math.cos(h)),Math.abs(h/s)>.9&&Math.abs(r.s)>12)for(e.smokeAcc=(e.smokeAcc||0)+s*24;e.smokeAcc>=1;)e.smokeAcc-=1,Si.emit(r.x-Math.sin(r.r)*1.4,r.y,r.z-Math.cos(r.r)*1.4,0,0)}e.prevYaw=r.r}}var C0=0;function Pb(s){if(Vt.cine){let c=Vt.cine;rn.set(c.pos.x+Math.sin(c.a)*c.r,c.pos.y+3.2,c.pos.z+Math.cos(c.a)*c.r);let l=Kt.project(rn.x,rn.z,F.hint),h=Rt+4;if(Math.abs(l.off)>h){let u=Math.sign(l.off)*(Math.abs(l.off)-h);rn.x-=l.s.x*u,rn.z-=l.s.z*u}fe.position.lerp(rn,1-Math.exp(-s*4)),fe.lookAt(c.pos.x,c.pos.y+.8,c.pos.z),fe.fov+=(55-fe.fov)*Math.min(1,s*3),fe.updateProjectionMatrix(),pd(c.pos);return}let t=F.pos,e=F.yaw-qi;e=Math.atan2(Math.sin(e),Math.cos(e)),qi+=e*(1-Math.exp(-s*5));let n=Math.min(1.3,Math.abs(F.fwd)/Qr),i=Math.sin(F.yaw),r=Math.cos(F.yaw);if(Ul===0){let c=5.7+n*1.2,l=1.95+n*.3;rn.set(t.x-Math.sin(qi)*c,t.y+l,t.z-Math.cos(qi)*c);let h=Kt.project(rn.x,rn.z,F.hint),u=Rt-.8;if(Math.abs(h.off)>u){let f=Math.sign(h.off)*(Math.abs(h.off)-u);rn.x-=h.s.x*f,rn.z-=h.s.z*f}rn.y=Math.max(rn.y,h.y+1.2),fe.position.lerp(rn,1-Math.exp(-s*12)),fe.lookAt(t.x+i*5,t.y+1.1,t.z+r*5)}else fe.position.set(t.x+i*.4,t.y+1.45,t.z+r*.4),fe.lookAt(t.x+i*20,t.y+1,t.z+r*20);if(Wn>.01){let c=performance.now()/1e3;fe.position.x+=Math.sin(c*47.3)*Math.sin(c*13.1)*Wn*.35,fe.position.y+=Math.sin(c*39.7+1.3)*Wn*.3,Wn*=Math.exp(-s*7)}else Wn=0;let o=C0+=((F.boosting?1:0)-C0)*Math.min(1,s*5),a=Ul?Math.min(80,72+n*6+o*4):65+n*10+o*7;fe.fov+=(a-fe.fov)*Math.min(1,s*4),fe.updateProjectionMatrix(),pd(t)}var Hl=md.clone().negate(),dd=new I(0,1,0).cross(Hl).normalize(),I0=Hl.clone().cross(dd),nd=new I;function pd(s){let t=ra*2/sd,e=Math.round(s.dot(dd)/t)*t,n=Math.round(s.dot(I0)/t)*t,i=s.dot(Hl);nd.copy(dd).multiplyScalar(e).addScaledVector(I0,n).addScaledVector(Hl,i),qn.target.position.copy(nd),qn.position.copy(nd).addScaledVector(md,120)}function Lb(s){let t=ai;t.idle+=s,t.idle>4&&!t.drag&&(t.yaw+=s*.22);let e=innerWidth<innerHeight,n=ge?ge.group.position:co.startPos,i=ge?ge.group.rotation.y:0,r=innerWidth/innerHeight,o=t.dist*(e?1.35:Math.max(1,1.75/r)),a=i+t.yaw,c=Math.cos(t.pitch)*o;fe.position.set(n.x+Math.sin(a)*c,n.y+.55+Math.sin(t.pitch)*o,n.z+Math.cos(a)*c);let l=document.querySelector("#menu .screen:not([hidden])"),u=(l&&!e?l.getBoundingClientRect().right/innerWidth:0)*Math.tan(fe.fov*Math.PI/360)*r*o;rn.set(Math.cos(a),0,-Math.sin(a)).multiplyScalar(-u),fe.lookAt(n.x+rn.x,n.y+.6-(e?o*.16:0),n.z+rn.z),fe.fov!==45&&(fe.fov=45,fe.updateProjectionMatrix()),ge&&io(ge,s,0,0,!1,!1),pd(n)}var Tl=0,Al=0,id=0,P0=0,sa=0;function Db(s){if(!Se||document.hidden||(Al+=s,id++,Al<2))return;let t=Al/id*1e3;if(Al=0,id=0,Tl){t>Tl*.9&&t<37&&(Zs=!1,sa=t,oo()),Tl=0;return}if(Mi==="auto"&&!Zs&&t>37){Zs=!0,oo();return}let e=ri;if(ri===1&&(P0=t),!(sa&&t<sa*1.4)){if(sa=0,ri<.85&&t>24&&t>P0*.92){if(Mi==="auto"&&!Zs){Zs=!0,Tl=t,ri=1,oo();return}sa=t,e=1}else t>24&&ri>.55?e=Math.max(.55,ri-.1):t<18&&ri<1&&(e=Math.min(1,ri+.05));e!==ri&&(ri=e,oo())}}var ma=!1,Js=[],Vl=100,ga=0,la=0,Ed=0;function j0(){X("powers").classList.toggle("hidden",!ma),document.body.classList.toggle("powersOn",ma);for(let t=0;t<Im;t++){let e=Js[t],n=X("powers").children[t];n.innerHTML=e?`<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${Xo[e]}"/></svg>`:"",n.style.color=e?"#"+En[e].color.toString(16).padStart(6,"0"):"",n.classList.toggle("full",!!e)}let s=document.querySelector("#touch .pw");s.firstElementChild.innerHTML=Js[0]?`<path fill-rule="evenodd" d="${Xo[Js[0]]}"/>`:"",s.style.color=X("powers").children[0].style.color,s.classList.toggle("lock",!Js[0]),X("hpFill").style.width=Vl+"%",X("hpBar").classList.toggle("low",Vl<=35)}function Q0(s){ma=s,Js=[],Vl=100,ga=la=Ed=0,lo.reset(),lo.group.visible=s,j0()}function tg(){ma&&Js.length&&performance.now()>ga&&qt.send({type:"use"})}function eg(s,t){let e=(performance.now()-t)/1e3;s.body.rotation.y=t&&e<1?Math.sin(e*13)*.55*(1-e):0}var ng=s=>{if(s===Ue)return{x:F.pos.x,y:F.pos.y,z:F.pos.z};let t=Oe.get(s);return t&&t.shown?{x:t.x,y:t.car.group.position.y,z:t.z}:null};qt.on("fx",s=>{if(!ma)return;lo.event(s,ng);let t=s.id===Ue,e=performance.now();if(s.k==="hit"){let n=Oe.get(s.id);n&&(n.hitAt=e),s.by===Ue&&!t&&Ut.message(`${nr(s.id)}: ${s.wreck?"\u0440\u0430\u0437\u0431\u0438\u0442!":"\u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435!"}`,1400)}if(s.k==="use"&&s.to===Ue&&(Ut.message("\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E: \u043B\u0435\u0442\u0438\u0442 \u0443\u0434\u0430\u0440! \u0421\u043F\u0430\u0441\u0451\u0442 \u0449\u0438\u0442",1200),$e.beep(980,.12)),!!t){if(s.items&&(Js=s.items),s.hp!==void 0&&(Vl=s.hp),s.k==="pick")$e.beep(720,.08);else if(s.k==="use")s.power==="boost"&&(F.rushT=2.2),$e.burst(.6,"nitro");else if(s.k==="block")Ut.message("\u0429\u0438\u0442 \u043E\u0442\u0431\u0438\u043B \u0443\u0434\u0430\u0440",1200),$e.beep(520,.15);else if(s.k==="hit"){Ed=e,Wn=1,$e.burst(.9);let n=Kt.side[F.proj?F.proj.i:0];s.kind==="wave"?(F.vx+=n.x*s.side*7,F.vz+=n.z*s.side*7):(F.vx*=.5,F.vz*=.5,ga=e+350),s.wreck&&(F.vx*=.2,F.vz*=.2,ga=la=e+s.ms,Ut.center("\u0420\u0410\u0417\u0411\u0418\u0422!",1500,"small"))}j0()}});var Xs=null,Rl=[];function Nb(s,t){if(ha!=="city"){yl.mesh.visible=!1;return}let e=Se?F.pos:co.startPos,n=F.proj&&Se?F.proj.y:e.y;co.update(t,fe,n,_s);let i=null,r=900;for(let o of co.lamps){if(!o.pool&&!o.in)continue;let a=(o.x-e.x)**2+(o.z-e.z)**2;a<r&&(r=a,i=o)}if(Xs=_s?i:null,Xs?(ro.position.set(Xs.x,Xs.y+Xs.h-1,Xs.z),ro.color.set(Xs.c),ro.intensity=42*Math.max(0,1-Math.sqrt(r)/26)):ro.intensity=0,yl.mesh.visible=_s&&Se,!!yl.mesh.visible){Rl.length=0,Rl.push({id:"me",x:F.pos.x,y:F.pos.y,z:F.pos.z,yaw:F.yaw,v:F.fwd});for(let[o,a]of Oe)a.shown&&Rl.push({id:o,x:a.x,y:a.car.group.position.y,z:a.z,yaw:a.yaw,v:a.spd||0});yl.update(s,Rl)}}var ig=new Dc;Xn.info.autoReset=!1;function sg(){requestAnimationFrame(sg);let s=Math.min(ig.getDelta(),1/15);Db(s),xb(s);let t=ql(),e=Vt.active?Vt.timeScale:1;if(Se&&vn?(Eb(s*e,t),Vt.update(s,F),Pb(s)):Lb(s),Ib(s,t),Si.update(s*e),Ll.update(s*e),ob.update(s,Se?Math.abs(F.fwd):0,F.boosting),Se){let i=[],r=(a,c)=>fd.has(a)?`${fd.get(a)} ${c}`:c;for(let[a,c]of Oe)c.shown&&i.push({x:c.x,z:c.z,color:c.color,name:r(a,c.name)});let o=Vt.mapDot();o&&i.push(o),vn&&i.push({x:F.pos.x,z:F.pos.z,color:ci,me:!0,yaw:F.yaw,name:r(Ue,Ms)}),Ut.drawMap(i)}lo.update(s*e,ng,fe),Nb(s,performance.now()/1e3),Xn.info.reset(),Xn.render(xe,fe);let n=Math.min(1,Math.max(0,(Math.abs(F.fwd)-34)/28));_s&&ab.render(Xn,s,xd&&Se&&!Vt.cine?n*.6+(F.boosting?.4:0):0,L0[ha].bloom)}sg();window.__nrReady=!0;})();
