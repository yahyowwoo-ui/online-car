(()=>{var Ng=0,md=1,Ug=2;var dc=1,Og=2,_i=3,ti=0,je=1,on=2,Qi=0,cr=1,gd=2,xd=3,_d=4,Fg=5,ys=100,Bg=101,kg=102,zg=103,Hg=104,Vg=200,Gg=201,Wg=202,Xg=203,hh=204,uh=205,qg=206,Yg=207,Zg=208,$g=209,Kg=210,Jg=211,jg=212,Qg=213,t0=214,fh=0,dh=1,ph=2,fr=3,mh=4,gh=5,xh=6,_h=7,wu=0,e0=1,n0=2,Qn=0,i0=1,s0=2,r0=3,o0=4,a0=5,c0=6,l0=7,yd="attached",h0="detached",Fp=300,dr=301,pr=302,yh=303,vh=304,pc=306,Ms=1e3,vi=1001,oo=1002,Ve=1003,Tu=1004;var or=1005;var Je=1006,no=1007;var jn=1008;var Si=1009,Bp=1010,kp=1011,ao=1012,Eu=1013,bs=1014,Vn=1015,xo=1016,Au=1017,Ru=1018,mr=1020,zp=35902,Hp=1021,Vp=1022,Cn=1023,Gp=1024,Wp=1025,lr=1026,gr=1027,Cu=1028,Iu=1029,Xp=1030,Pu=1031;var Lu=1033,Ia=33776,Pa=33777,La=33778,Da=33779,Mh=35840,bh=35841,Sh=35842,wh=35843,Th=36196,Eh=37492,Ah=37496,Rh=37808,Ch=37809,Ih=37810,Ph=37811,Lh=37812,Dh=37813,Nh=37814,Uh=37815,Oh=37816,Fh=37817,Bh=37818,kh=37819,zh=37820,Hh=37821,Na=36492,Vh=36494,Gh=36495,qp=36283,Wh=36284,Xh=36285,qh=36286;var xr=2300,_r=2301,Rl=2302,vd=2400,Md=2401,bd=2402,u0=2500;var Yp=0,mc=1,_o=2,f0=3200,d0=3201;var Du=0,p0=1,Ki="",Me="srgb",tn="srgb-linear",gc="linear",ce="srgb";var Hs=7680;var Zp=7682;var $p=514;var Sd=519,m0=512,g0=513,x0=514,Kp=515,_0=516,y0=517,v0=518,M0=519,Yh=35044,yo=35048;var wd="300 es",Mi=2e3,Ua=2001,ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,io=Math.PI/180,yr=180/Math.PI;function Gn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Nu(i,t){return(i%t+t)%t}function b0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function S0(i,t,e){return i!==t?(e-i)/(t-i):0}function so(i,t,e){return(1-e)*i+e*t}function w0(i,t,e,n){return so(i,t,1-Math.exp(-e*n))}function T0(i,t=1){return t-Math.abs(Nu(i,t*2)-t)}function E0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function A0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function R0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function C0(i,t){return i+Math.random()*(t-i)}function I0(i){return i*(.5-Math.random())}function P0(i){i!==void 0&&(Td=i);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function L0(i){return i*io}function D0(i){return i*yr}function N0(i){return(i&i-1)===0&&i!==0}function U0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function O0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function F0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge={DEG2RAD:io,RAD2DEG:yr,generateUUID:Gn,clamp:He,euclideanModulo:Nu,mapLinear:b0,inverseLerp:S0,lerp:so,damp:w0,pingpong:T0,smoothstep:E0,smootherstep:A0,randInt:R0,randFloat:C0,randFloatSpread:I0,seededRandom:P0,degToRad:L0,radToDeg:D0,isPowerOfTwo:N0,ceilPowerOfTwo:U0,floorPowerOfTwo:O0,setQuaternionFromProperEuler:F0,normalize:oe,denormalize:Hn},Rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],P=s[2],E=s[5],T=s[8];return r[0]=o*x+a*y+c*P,r[3]=o*g+a*v+c*E,r[6]=o*p+a*_+c*T,r[1]=l*x+h*y+u*P,r[4]=l*g+h*v+u*E,r[7]=l*p+h*_+u*T,r[2]=f*x+d*y+m*P,r[5]=f*g+d*v+m*E,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new zt;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B0(){let i=co("canvas");return i.style.display="block",i}var Ed={};function to(i){i in Ed||(Ed[i]=!0,console.warn(i))}function k0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function z0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function H0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qt={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?gc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ad=[.64,.33,.3,.6,.15,.06],Rd=[.2126,.7152,.0722],Cd=[.3127,.329],Id=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[tn]:{primaries:Ad,whitePoint:Cd,transfer:gc,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:Rd,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:Ad,whitePoint:Cd,transfer:ce,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:Rd,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var Vs,Zh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=co("canvas")),Vs.width=t.width,Vs.height=t.height;let n=Vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Il(s[o].image)):r.push(Il(s[o]))}else r=Il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G0=0,Ne=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Je,o=jn,a=Cn,c=Si,l=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Gn(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Fp;Ne.DEFAULT_ANISOTROPY=1;var ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,P=(p+1)/2,E=(h+f)/4,T=(u+x)/4,C=(m+g)/4;return v>_&&v>P?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=T/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$h=class extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends $h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fa=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kh=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),E=Math.atan2(P,p*y);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P}let _=a*y;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new R,Ld=new Ue,In=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),ta.subVectors(this.max,Gr),Gs.subVectors(t.a,Gr),Ws.subVectors(t.b,Gr),Xs.subVectors(t.c,Gr),Wi.subVectors(Ws,Gs),Xi.subVectors(Xs,Ws),fs.subVectors(Gs,Xs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-fs.z,fs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,fs.z,0,-fs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-fs.y,fs.x,0];return!Ll(e,Gs,Ws,Xs,ta)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,Gs,Ws,Xs,ta))?!1:(ea.crossVectors(Wi,Xi),e=[ea.x,ea.y,ea.z],Ll(e,Gs,Ws,Xs,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fi=[new R,new R,new R,new R,new R,new R,new R,new R],Bn=new R,Qo=new In,Gs=new R,Ws=new R,Xs=new R,Wi=new R,Xi=new R,fs=new R,Gr=new R,ta=new R,ea=new R,ds=new R;function Ll(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),l=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var W0=new In,Wr=new R,Dl=new R,vn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):W0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Dl)),this.expandByPoint(Wr.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new R,Nl=new R,na=new R,qi=new R,Ul=new R,ia=new R,Ol=new R,vr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=qi.dot(this.direction),c=-qi.dot(na),l=qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nl).addScaledVector(na,f),d}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Ul.subVectors(e,t),ia.subVectors(n,t),Ol.crossVectors(Ul,ia);let o=this.direction.dot(Ol),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,t);let c=a*this.direction.dot(ia.crossVectors(qi,ia));if(c<0)return null;let l=a*this.direction.dot(Ul.cross(qi));if(l<0||c+l>o)return null;let h=-a*qi.dot(Ol);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,q0)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Yi.crossVectors(n,_n),Yi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Yi.crossVectors(n,_n)),Yi.normalize(),sa.crossVectors(_n,Yi),s[0]=Yi.x,s[4]=sa.x,s[8]=_n.x,s[1]=Yi.y,s[5]=sa.y,s[9]=_n.y,s[2]=Yi.z,s[6]=sa.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],P=n[15],E=s[0],T=s[4],C=s[8],b=s[12],M=s[1],I=s[5],k=s[9],O=s[13],G=s[2],$=s[6],X=s[10],tt=s[14],W=s[3],ot=s[7],st=s[11],Mt=s[15];return r[0]=o*E+a*M+c*G+l*W,r[4]=o*T+a*I+c*$+l*ot,r[8]=o*C+a*k+c*X+l*st,r[12]=o*b+a*O+c*tt+l*Mt,r[1]=h*E+u*M+f*G+d*W,r[5]=h*T+u*I+f*$+d*ot,r[9]=h*C+u*k+f*X+d*st,r[13]=h*b+u*O+f*tt+d*Mt,r[2]=m*E+x*M+g*G+p*W,r[6]=m*T+x*I+g*$+p*ot,r[10]=m*C+x*k+g*X+p*st,r[14]=m*b+x*O+g*tt+p*Mt,r[3]=y*E+v*M+_*G+P*W,r[7]=y*T+v*I+_*$+P*ot,r[11]=y*C+v*k+_*X+P*st,r[15]=y*b+v*O+_*tt+P*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,v=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,P=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,E=e*y+n*v+s*_+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,t[4]=v*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=_*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=P*T,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,v=c*h,_=c*u,P=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*P,s[1]=(d+_)*P,s[2]=(m-v)*P,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+v)*T,s[9]=(g-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let l=1/r,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===Mi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ua)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,m,x;if(a===Mi)m=(o+r)*u,x=-2*u;else if(a===Ua)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new R,kn=new At,X0=new R(0,0,0),q0=new R(1,1,1),Yi=new R,sa=new R,_n=new R,Dd=new At,Nd=new Ue,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,Ud=new R,Ys=new Ue,pi=new At,ra=new R,Xr=new R,Z0=new R,$0=new Ue,Od=new R(1,0,0),Fd=new R(0,1,0),Bd=new R(0,0,1),kd={type:"added"},K0={type:"removed"},Zs={type:"childadded",child:null},Fl={type:"childremoved",child:null},ye=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Qe,n=new Ue,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new zt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Od,t)}rotateY(t){return this.rotateOnAxis(Fd,t)}rotateZ(t){return this.rotateOnAxis(Bd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Od,t)}translateY(t){return this.translateOnAxis(Fd,t)}translateZ(t){return this.translateOnAxis(Bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Xr,ra,this.up):pi.lookAt(ra,Xr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(pi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kd),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new R(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new R,mi=new R,Bl=new R,gi=new R,$s=new R,Ks=new R,zd=new R,kl=new R,zl=new R,Hl=new R,Vl=new ee,Gl=new ee,Wl=new ee,Ji=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),mi.subVectors(n,e),Bl.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(mi),c=zn.dot(Bl),l=mi.dot(mi),h=mi.dot(Bl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),mi.subVectors(t,e),zn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),Ks.subVectors(r,n),kl.subVectors(t,n);let c=$s.dot(kl),l=Ks.dot(kl);if(c<=0&&l<=0)return e.copy(n);zl.subVectors(t,s);let h=$s.dot(zl),u=Ks.dot(zl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector($s,o);Hl.subVectors(t,r);let d=$s.dot(Hl),m=Ks.dot(Hl);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ks,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return zd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(zd,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector($s,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Nu(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xl(o,r,t+1/3),this.g=Xl(o,r,t),this.b=Xl(o,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return qt.fromWorkingColorSpace(Ke.copy(this),t),Math.round(He(Ke.r*255,0,255))*65536+Math.round(He(Ke.g*255,0,255))*256+Math.round(He(Ke.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Me){qt.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(oa);let n=so(Zi.h,oa.h,e),s=so(Zi.s,oa.s,e),r=so(Zi.l,oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new xt;xt.NAMES=jp;var J0=0,an=class extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Gn(),this.name="",this.blending=cr,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hh&&(n.blendSrc=this.blendSrc),this.blendDst!==uh&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends an{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new R,aa=new Rt,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yh&&(t.usage=this.usage),t}};var ka=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var za=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},j0=0,Rn=new At,ql=new ye,Js=new R,yn=new In,qr=new In,ze=new R,Ce=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?za:ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(yn.min,qr.min),yn.expandByPoint(ze),ze.addVectors(yn.max,qr.max),yn.expandByPoint(ze)):(yn.expandByPoint(qr.min),yn.expandByPoint(qr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(Js.fromBufferAttribute(t,l),ze.add(Js)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new R,c[C]=new R;let l=new R,h=new R,u=new R,f=new Rt,d=new Rt,m=new Rt,x=new R,g=new R;function p(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[C].add(x),a[b].add(x),a[M].add(x),c[C].add(g),c[b].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,k=M.count;for(let O=I,G=I+k;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new R,_=new R,P=new R,E=new R;function T(C){P.fromBufferAttribute(s,C),E.copy(P);let b=a[C];v.copy(b),v.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(E,b);let I=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,k=M.count;for(let O=I,G=I+k;O<G;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new At,ps=new vr,ca=new vn,Vd=new R,la=new R,ha=new R,ua=new R,Yl=new R,fa=new R,Gd=new R,da=new R,Qt=class extends ye{constructor(t=new Ce,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Yl.fromBufferAttribute(u,t),o?fa.addScaledVector(Yl,h):fa.addScaledVector(Yl.sub(e),h))}e.add(fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(ca.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ca,Vd)===null||ps.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Hd.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,P=v;_<P;_+=3){let E=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);s=pa(this,p,t,n,l,h,u,E,T,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=pa(this,o,t,n,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,P=v;_<P;_+=3){let E=_,T=_+1,C=_+2;s=pa(this,p,t,n,l,h,u,E,T,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=pa(this,o,t,n,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Q0(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ti,a),c===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(da);return l<e.near||l>e.far?null:{distance:l,point:da.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,la),i.getVertexPosition(c,ha),i.getVertexPosition(l,ua);let h=Q0(i,t,e,n,la,ha,ua,Gd);if(h){let u=new R;Ji.getBarycoord(Gd,la,ha,ua,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,c,l,u,new Rt)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,c,l,u,new Rt)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new R,materialIndex:0};Ji.getNormal(la,ha,ua,f.normal),h.face=f,h.barycoord=u}return h}var Mn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function m(x,g,p,y,v,_,P,E,T,C,b){let M=_/T,I=P/C,k=_/2,O=P/2,G=E/2,$=T+1,X=C+1,tt=0,W=0,ot=new R;for(let st=0;st<X;st++){let Mt=st*I-O;for(let Gt=0;Gt<$;Gt++){let bt=Gt*M-k;ot[x]=bt*y,ot[g]=Mt*v,ot[p]=G,l.push(ot.x,ot.y,ot.z),ot[x]=0,ot[g]=0,ot[p]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Gt/T),u.push(1-st/C),tt+=1}}for(let st=0;st<C;st++)for(let Mt=0;Mt<T;Mt++){let Gt=f+Mt+$*st,bt=f+Mt+$*(st+1),Y=f+(Mt+1)+$*(st+1),et=f+(Mt+1)+$*st;c.push(Gt,bt,et),c.push(bt,Y,et),W+=6}a.addGroup(d,W,b),d+=W,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function tx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var ex={clone:Mr,merge:rn},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends an{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=tx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},br=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new R,Wd=new Rt,Xd=new Rt,Pe=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,Xd),e.subVectors(Xd,Wd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},js=-90,Qs=1,Jh=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Pe(js,Qs,t,e);r.layers=this.layers,this.add(r);let o=new Pe(js,Qs,t,e);o.layers=this.layers,this.add(o);let a=new Pe(js,Qs,t,e);a.layers=this.layers,this.add(a);let c=new Pe(js,Qs,t,e);c.layers=this.layers,this.add(c);let l=new Pe(js,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ha=class extends Ne{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:dr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jh=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Qi});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=Je),new Jh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Zl=new R,sx=new R,rx=new zt,yi=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zl.subVectors(n,e).cross(sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rx.getNormalMatrix(t),s=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new vn,ma=new R,lo=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,g-d,_-p).normalize(),n[1].setComponents(c+r,f+l,g+d,_+p).normalize(),n[2].setComponents(c+o,f+h,g+m,_+y).normalize(),n[3].setComponents(c-o,f-h,g-m,_-y).normalize(),n[4].setComponents(c-a,f-u,g-x,_-v).normalize(),e===Mi)n[5].setComponents(c+a,f+u,g+x,_+v).normalize();else if(e===Ua)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ox(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),P=y+1+l*(p+1),E=y+1+l*p;d.push(v,_,E),d.push(_,P,E)}this.setIndex(d),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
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
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,$x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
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
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,t_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s_=`PhysicalMaterial material;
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
#endif`,r_=`struct PhysicalMaterial {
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
}`,o_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,x_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`#ifdef USE_MORPHTARGETS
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
#endif`,S_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,Fy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:ax,alphahash_pars_fragment:cx,alphamap_fragment:lx,alphamap_pars_fragment:hx,alphatest_fragment:ux,alphatest_pars_fragment:fx,aomap_fragment:dx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:xx,beginnormal_vertex:_x,bsdfs:yx,iridescence_fragment:vx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Tx,color_fragment:Ex,color_pars_fragment:Ax,color_pars_vertex:Rx,color_vertex:Cx,common:Ix,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Nx,emissivemap_fragment:Ux,emissivemap_pars_fragment:Ox,colorspace_fragment:Fx,colorspace_pars_fragment:Bx,envmap_fragment:kx,envmap_common_pars_fragment:zx,envmap_pars_fragment:Hx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:Qx,envmap_vertex:Gx,fog_vertex:Wx,fog_pars_vertex:Xx,fog_fragment:qx,fog_pars_fragment:Yx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:$x,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Jx,lights_pars_begin:jx,lights_toon_fragment:t_,lights_toon_pars_fragment:e_,lights_phong_fragment:n_,lights_phong_pars_fragment:i_,lights_physical_fragment:s_,lights_physical_pars_fragment:r_,lights_fragment_begin:o_,lights_fragment_maps:a_,lights_fragment_end:c_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:f_,map_fragment:d_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:x_,metalnessmap_pars_fragment:__,morphinstance_vertex:y_,morphcolor_vertex:v_,morphnormal_vertex:M_,morphtarget_pars_vertex:b_,morphtarget_vertex:S_,normal_fragment_begin:w_,normal_fragment_maps:T_,normal_pars_fragment:E_,normal_pars_vertex:A_,normal_vertex:R_,normalmap_pars_fragment:C_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:D_,opaque_fragment:N_,packing:U_,premultiplied_alpha_fragment:O_,project_vertex:F_,dithering_fragment:B_,dithering_pars_fragment:k_,roughnessmap_fragment:z_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:V_,shadowmap_pars_vertex:G_,shadowmap_vertex:W_,shadowmask_pars_fragment:X_,skinbase_vertex:q_,skinning_pars_vertex:Y_,skinning_vertex:Z_,skinnormal_vertex:$_,specularmap_fragment:K_,specularmap_pars_fragment:J_,tonemapping_fragment:j_,tonemapping_pars_fragment:Q_,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:oy,background_frag:ay,backgroundCube_vert:cy,backgroundCube_frag:ly,cube_vert:hy,cube_frag:uy,depth_vert:fy,depth_frag:dy,distanceRGBA_vert:py,distanceRGBA_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:_y,linedashed_frag:yy,meshbasic_vert:vy,meshbasic_frag:My,meshlambert_vert:by,meshlambert_frag:Sy,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Ey,meshnormal_frag:Ay,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Iy,meshphysical_frag:Py,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Oy,shadow_frag:Fy,sprite_vert:By,sprite_frag:ky},at={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Jn={basic:{uniforms:rn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:rn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:rn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:rn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:rn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:rn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:rn([at.points,at.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:rn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:rn([at.common,at.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:rn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:rn([at.sprite,at.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:rn([at.common,at.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:rn([at.lights,at.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Jn.physical={uniforms:rn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var ga={r:0,b:0,g:0},gs=new Qe,zy=new At;function Hy(i,t,e,n,s,r,o){let a=new xt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===pc)?(h===void 0&&(h=new Qt(new Mn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Mr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gs.copy(v.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(gs)),h.material.toneMapped=qt.getTransfer(_.colorSpace)!==ce,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Qt(new bn(2,2),new Pn({name:"BackgroundMaterial",uniforms:Mr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qt.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(ga,Qp(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Vy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,I,k,O,G){let $=!1,X=u(O,k,I);r!==X&&(r=X,l(r.object)),$=d(M,O,k,G),$&&m(M,O,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(M,I,k,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,k){let O=k.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let $=G[I.id];$===void 0&&($={},G[I.id]=$);let X=$[O];return X===void 0&&(X=f(c()),$[O]=X),X}function f(M){let I=[],k=[],O=[];for(let G=0;G<e;G++)I[G]=0,k[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,I,k,O){let G=r.attributes,$=I.attributes,X=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let st=G[W],Mt=$[W];if(Mt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),st===void 0||st.attribute!==Mt||Mt&&st.data!==Mt.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function m(M,I,k,O){let G={},$=I.attributes,X=0,tt=k.getAttributes();for(let W in tt)if(tt[W].location>=0){let st=$[W];st===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));let Mt={};Mt.attribute=st,st&&st.data&&(Mt.data=st.data),G[W]=Mt,X++}r.attributes=G,r.attributesNum=X,r.index=O}function x(){let M=r.newAttributes;for(let I=0,k=M.length;I<k;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let k=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;k[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),G[M]!==I&&(i.vertexAttribDivisor(M,I),G[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==M[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function v(M,I,k,O,G,$,X){X===!0?i.vertexAttribIPointer(M,I,k,G,$):i.vertexAttribPointer(M,I,k,O,G,$)}function _(M,I,k,O){x();let G=O.attributes,$=k.getAttributes(),X=I.defaultAttributeValues;for(let tt in $){let W=$[tt];if(W.location>=0){let ot=G[tt];if(ot===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let st=ot.normalized,Mt=ot.itemSize,Gt=t.get(ot);if(Gt===void 0)continue;let bt=Gt.buffer,Y=Gt.type,et=Gt.bytesPerElement,ht=Y===i.INT||Y===i.UNSIGNED_INT||ot.gpuType===Eu;if(ot.isInterleavedBufferAttribute){let rt=ot.data,Et=rt.stride,Lt=ot.offset;if(rt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft,rt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)g(W.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Ft=0;Ft<W.locationSize;Ft++)v(W.location+Ft,Mt/W.locationSize,Y,st,Et*et,(Lt+Mt/W.locationSize*Ft)*et,ht)}else{if(ot.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)p(W.location+rt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<W.locationSize;rt++)g(W.location+rt);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let rt=0;rt<W.locationSize;rt++)v(W.location+rt,Mt/W.locationSize,Y,st,Mt*et,Mt/W.locationSize*rt*et,ht)}}else if(X!==void 0){let st=X[tt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(W.location,st);break;case 3:i.vertexAttrib3fv(W.location,st);break;case 4:i.vertexAttrib4fv(W.location,st);break;default:i.vertexAttrib1fv(W.location,st)}}}}y()}function P(){C();for(let M in n){let I=n[M];for(let k in I){let O=I[k];for(let G in O)h(O[G].object),delete O[G];delete I[k]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let k in I){let O=I[k];for(let G in O)h(O[G].object),delete O[G];delete I[k]}delete n[M.id]}function T(M){for(let I in n){let k=n[I];if(k[M.id]===void 0)continue;let O=k[M.id];for(let G in O)h(O[G].object),delete O[G];delete k[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Gy(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vn&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function Xy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yi,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=h(m,f,v,d);for(let P=0;P!==v;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function qy(i){let t=new WeakMap;function e(o,a){return a===yh?o.mapping=dr:a===vh&&(o.mapping=pr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yh||a===vh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Sr=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ar=4,qd=[.125,.215,.35,.446,.526,.582],vs=20,$l=new Sr,Yd=new xt,Kl=null,Jl=0,jl=0,Ql=!1,_s=(1+Math.sqrt(5))/2,tr=1/_s,Zd=[new R(-_s,tr,0),new R(_s,tr,0),new R(-tr,0,_s),new R(tr,0,_s),new R(0,_s,-tr),new R(0,_s,tr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Va=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kl,Jl,jl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dr||t.mapping===pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:xo,format:Cn,colorSpace:tn,depthBuffer:!1},s=$d(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$d(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yy(r)),this._blurMaterial=Zy(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,n,s){let a=new Pe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Yd),h.toneMapping=Qn,h.autoClear=!1;let d=new be({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Qt(new Mn,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Yd),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;xa(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===dr||t.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,$l)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zd[(s-r-1)%Zd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):vs;g>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);let p=[],y=0;for(let T=0;T<vs;++T){let C=T/x,b=Math.exp(-C*C/2);p.push(b),T===0?y+=b:T<g&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let _=this._sizeLods[s],P=3*_*(s>v-ar?s-v+ar:0),E=4*(this._cubeSize-_);xa(e,P,E,3*_,2*_),c.setRenderTarget(e),c.render(u,$l)}};function Yy(i){let t=[],e=[],n=[],s=i,r=i-ar+1+qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ar?c=qd[o-i+ar-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,C=E>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(b,x*m*E),v.set(f,g*m*E);let M=[E,E,E,E,E,E];_.set(M,p*m*E)}let P=new Ce;P.setAttribute("position",new De(y,x)),P.setAttribute("uv",new De(v,g)),P.setAttribute("faceIndex",new De(_,p)),t.push(P),s>ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $d(i,t,e){let n=new wi(i,t,e);return n.texture.mapping=pc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zy(i,t,e){let n=new Float32Array(vs),s=new R(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Kd(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Jd(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function $y(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===yh||c===vh,h=c===dr||c===pr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Va(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Va(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ky(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jy(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let P=y[v+0],E=y[v+1],T=y[v+2];f.push(P,E,E,T,T,P)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let P=v+0,E=v+1,T=v+2;f.push(P,E,E,T,T,P)}}else return;let g=new(Jp(f)?za:ka)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function jy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tv(i,t,e){let n=new WeakMap,s=new ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*P*4*u),T=new Fa(E,_,P,u);T.type=Vn,T.needsUpdate=!0;let C=v*4;for(let M=0;M<u;M++){let I=g[M],k=p[M],O=y[M],G=_*P*4*M;for(let $=0;$<I.count;$++){let X=$*C;d===!0&&(s.fromBufferAttribute(I,$),E[G+X+0]=s.x,E[G+X+1]=s.y,E[G+X+2]=s.z,E[G+X+3]=0),m===!0&&(s.fromBufferAttribute(k,$),E[G+X+4]=s.x,E[G+X+5]=s.y,E[G+X+6]=s.z,E[G+X+7]=0),x===!0&&(s.fromBufferAttribute(O,$),E[G+X+8]=s.x,E[G+X+9]=s.y,E[G+X+10]=s.z,E[G+X+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Rt(_,P)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ev(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ga=class extends Ne{constructor(t,e,n,s,r,o,a,c,l,h=lr){if(h!==lr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=bs),n===void 0&&h===gr&&(n=mr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},em=new Ne,jd=new Ga(1,1),nm=new Fa,im=new Kh,sm=new Ha,Qd=[],tp=[],ep=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function Pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=tp[t];e===void 0&&(e=new Int32Array(t),tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;ip.set(n),i.uniformMatrix2fv(this.addr,!1,ip),Fe(e,n)}}function av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;np.set(n),i.uniformMatrix3fv(this.addr,!1,np),Fe(e,n)}}function cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),Fe(e,n)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jd.compareFunction=Kp,r=jd):r=em,e.setTexture2D(t||r,s)}function _v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||im,s)}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sm,s)}function vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nm,s)}function Mv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return vv}}function bv(i,t){i.uniform1fv(this.addr,t)}function Sv(i,t){let e=Pr(t,this.size,2);i.uniform2fv(this.addr,e)}function wv(i,t){let e=Pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Tv(i,t){let e=Pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ev(i,t){let e=Pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Av(i,t){let e=Pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rv(i,t){let e=Pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cv(i,t){i.uniform1iv(this.addr,t)}function Iv(i,t){i.uniform2iv(this.addr,t)}function Pv(i,t){i.uniform3iv(this.addr,t)}function Lv(i,t){i.uniform4iv(this.addr,t)}function Dv(i,t){i.uniform1uiv(this.addr,t)}function Nv(i,t){i.uniform2uiv(this.addr,t)}function Uv(i,t){i.uniform3uiv(this.addr,t)}function Ov(i,t){i.uniform4uiv(this.addr,t)}function Fv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||em,r[o])}function Bv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||im,r[o])}function kv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sm,r[o])}function zv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nm,r[o])}function Hv(i){switch(i){case 5126:return bv;case 35664:return Sv;case 35665:return wv;case 35666:return Tv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return zv}}var Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hv(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function sp(i,t){i.seq.push(t),i.map[t.id]=t}function Vv(i,t,e){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),o=th.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sp(e,l===void 0?new Qh(a,i,t):new tu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new eu(a),sp(e,u)),e=u}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Vv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gv=37297,Wv=0;function Xv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var op=new zt;function qv(i){qt._getMatrix(op,qt.workingColorSpace,i);let t=`mat3( ${op.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case gc:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xv(i.getShaderSource(t),o)}else return s}function Yv(i,t){let e=qv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zv(i,t){let e;switch(t){case i0:e="Linear";break;case s0:e="Reinhard";break;case r0:e="Cineon";break;case o0:e="ACESFilmic";break;case c0:e="AgX";break;case l0:e="Neutral";break;case a0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new R;function $v(){qt.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function Jv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function eo(i){return i!==""}function cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(Qv,eM)}var tM=new Map;function eM(i,t){let e=Vt[t];if(e===void 0){let n=tM.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nu(e)}var nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(nM,iM)}function iM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Og?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function rM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case pr:t="ENVMAP_TYPE_CUBE";break;case pc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===pr&&(t="ENVMAP_MODE_REFRACTION"),t}function aM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wu:t="ENVMAP_BLENDING_MULTIPLY";break;case e0:t="ENVMAP_BLENDING_MIX";break;case n0:t="ENVMAP_BLENDING_ADD";break}return t}function cM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sM(e),l=rM(e),h=oM(e),u=aM(e),f=cM(e),d=Kv(e),m=Jv(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(eo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(eo).join(`
`),p.length>0&&(p+=`
`)):(g=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),p=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Yv("linearToOutputTexel",e.outputColorSpace),$v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=nu(o),o=cp(o,e),o=lp(o,e),a=nu(a),a=cp(a,e),a=lp(a,e),o=hp(o),a=hp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,P=rp(s,s.VERTEX_SHADER,v),E=rp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(E).trim(),$=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,E);else{let tt=ap(s,P,"vertex"),W=ap(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+tt+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||G==="")&&(X=!1);X&&(I.diagnostics={runnable:$,programLog:k,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(P),s.deleteShader(E),C=new ur(s,x),b=jv(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Gv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var hM=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=hM++,this.code=t,this.usedTimes=0}};function uM(i,t,e,n,s,r,o){let a=new Ba,c=new iu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,k,O){let G=k.fog,$=O.geometry,X=b.isMeshStandardMaterial?k.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),W=tt&&tt.mapping===pc?tt.image.height:null,ot=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let st=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=st!==void 0?st.length:0,Gt=0;$.morphAttributes.position!==void 0&&(Gt=1),$.morphAttributes.normal!==void 0&&(Gt=2),$.morphAttributes.color!==void 0&&(Gt=3);let bt,Y,et,ht;if(ot){let re=Jn[ot];bt=re.vertexShader,Y=re.fragmentShader}else bt=b.vertexShader,Y=b.fragmentShader,c.update(b),et=c.getVertexShaderID(b),ht=c.getFragmentShaderID(b);let rt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,he=!!b.map,Wt=!!b.matcap,Ee=!!tt,F=!!b.aoMap,En=!!b.lightMap,Zt=!!b.bumpMap,$t=!!b.normalMap,It=!!b.displacementMap,me=!!b.emissiveMap,Ct=!!b.metalnessMap,A=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,J=b.dispersion>0,Q=b.iridescence>0,Z=b.sheen>0,St=b.transmission>0,lt=S&&!!b.anisotropyMap,pt=z&&!!b.clearcoatMap,Jt=z&&!!b.clearcoatNormalMap,nt=z&&!!b.clearcoatRoughnessMap,mt=Q&&!!b.iridescenceMap,Pt=Q&&!!b.iridescenceThicknessMap,Nt=Z&&!!b.sheenColorMap,gt=Z&&!!b.sheenRoughnessMap,Kt=!!b.specularMap,Ht=!!b.specularColorMap,ue=!!b.specularIntensityMap,D=St&&!!b.transmissionMap,ct=St&&!!b.thicknessMap,q=!!b.gradientMap,j=!!b.alphaMap,dt=b.alphaTest>0,ut=!!b.alphaHash,Bt=!!b.extensions,Se=Qn;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Ze={shaderID:ot,shaderType:b.type,shaderName:b.name,vertexShader:bt,fragmentShader:Y,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:tn,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:Wt,envMap:Ee,envMapMode:Ee&&tt.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:En,bumpMap:Zt,normalMap:$t,displacementMap:f&&It,emissiveMap:me,normalMapObjectSpace:$t&&b.normalMapType===p0,normalMapTangentSpace:$t&&b.normalMapType===Du,metalnessMap:Ct,roughnessMap:A,anisotropy:S,anisotropyMap:lt,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:Z,sheenColorMap:Nt,sheenRoughnessMap:gt,specularMap:Kt,specularColorMap:Ht,specularIntensityMap:ue,transmission:St,transmissionMap:D,thicknessMap:ct,gradientMap:q,opaque:b.transparent===!1&&b.blending===cr&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:dt,alphaHash:ut,combine:b.combine,mapUv:he&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:En&&x(b.lightMap.channel),bumpMapUv:Zt&&x(b.bumpMap.channel),normalMapUv:$t&&x(b.normalMap.channel),displacementMapUv:It&&x(b.displacementMap.channel),emissiveMapUv:me&&x(b.emissiveMap.channel),metalnessMapUv:Ct&&x(b.metalnessMap.channel),roughnessMapUv:A&&x(b.roughnessMap.channel),anisotropyMapUv:lt&&x(b.anisotropyMap.channel),clearcoatMapUv:pt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(b.sheenRoughnessMap.channel),specularMapUv:Kt&&x(b.specularMap.channel),specularColorMapUv:Ht&&x(b.specularColorMap.channel),specularIntensityMapUv:ue&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:ct&&x(b.thicknessMap.channel),alphaMapUv:j&&x(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&($t||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(he||j),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&qt.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&qt.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===on,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=m[b.type],I;if(M){let k=Jn[M];I=ex.clone(k.uniforms)}else I=b.uniforms;return I}function P(b,M){let I;for(let k=0,O=h.length;k<O;k++){let G=h[k];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new lM(i,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function fM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||dM),n.length>1&&n.sort(f||fp),s.length>1&&s.sort(f||fp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function pM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dp,i.set(n,[o])):s>=r.length?(o=new dp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new xt};break;case"SpotLight":e={position:new R,direction:new R,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function gM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xM=0;function _M(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yM(i){let t=new mM,e=gM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new At,o=new At;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,P=0,E=0,T=0;l.sort(_M);for(let b=0,M=l.length;b<M;b++){let I=l[b],k=I.color,O=I.intensity,G=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*O,u+=k.g*O,f+=k.b*O;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],O);T++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,W=e.get(I);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=X,d++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(O),X.distance=G,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[x]=X;let tt=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,tt.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=tt.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=$,_++}x++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(k).multiplyScalar(O),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=X,g++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let tt=I.shadow,W=e.get(I);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=X,m++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(O),X.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==P||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=P,C.numLightProbes=T,n.version=xM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function pp(i){let t=new yM(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pp(i),t.set(s,[a])):r>=o.length?(a=new pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ru=class extends an{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ou=class extends an{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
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
}`;function SM(i,t,e){let n=new lo,s=new Rt,r=new Rt,o=new ee,a=new ru({depthPacking:d0}),c=new ou,l={},h=e.maxTextureSize,u={[ti]:je,[je]:ti,[on]:on},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:MM,fragmentShader:bM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(E,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Qi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=p!==_i&&this.type===_i,G=p===_i&&this.type!==_i;for(let $=0,X=E.length;$<X;$++){let tt=E[$],W=tt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();if(s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y)),W.map===null||O===!0||G===!0){let Mt=this.type!==_i?{minFilter:Ve,magFilter:Ve}:{};W.map!==null&&W.map.dispose(),W.map=new wi(s.x,s.y,Mt),W.map.texture.name=tt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let st=W.getViewportCount();for(let Mt=0;Mt<st;Mt++){let Gt=W.getViewport(Mt);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),k.viewport(o),W.updateMatrices(tt,Mt),n=W.getFrustum(),_(T,C,W.camera,tt,this.type)}W.isPointLightShadow!==!0&&this.type===_i&&y(W,C),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,I)};function y(E,T){let C=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new wi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,C,d,x,null)}function v(E,T,C,b){let M=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=M.uuid,O=T.uuid,G=l[k];G===void 0&&(G={},l[k]=G);let $=G[O];$===void 0&&($=M.clone(),G[O]=$,T.addEventListener("dispose",P)),M=$}if(M.visible=T.visible,M.wireframe=T.wireframe,b===_i?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=C}return M}function _(E,T,C,b,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===_i)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=t.update(E),G=E.material;if(Array.isArray(G)){let $=O.groups;for(let X=0,tt=$.length;X<tt;X++){let W=$[X],ot=G[W.materialIndex];if(ot&&ot.visible){let st=v(E,ot,b,M);E.onBeforeShadow(i,E,T,C,O,st,W),i.renderBufferDirect(C,null,O,st,E,W),E.onAfterShadow(i,E,T,C,O,st,W)}}}else if(G.visible){let $=v(E,G,b,M);E.onBeforeShadow(i,E,T,C,O,$,null),i.renderBufferDirect(C,null,O,$,E,null),E.onAfterShadow(i,E,T,C,O,$,null)}}let k=E.children;for(let O=0,G=k.length;O<G;O++)_(k[O],T,C,b,M)}function P(E){E.target.removeEventListener("dispose",P);for(let C in l){let b=l[C],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var wM={[fh]:dh,[ph]:xh,[mh]:_h,[fr]:gh,[dh]:fh,[xh]:ph,[_h]:mh,[gh]:fr};function TM(i,t){function e(){let D=!1,ct=new ee,q=null,j=new ee(0,0,0,0);return{setMask:function(dt){q!==dt&&!D&&(i.colorMask(dt,dt,dt,dt),q=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ut,Bt,Se,Ze){Ze===!0&&(dt*=Se,ut*=Se,Bt*=Se),ct.set(dt,ut,Bt,Se),j.equals(ct)===!1&&(i.clearColor(dt,ut,Bt,Se),j.copy(ct))},reset:function(){D=!1,q=null,j.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,q=null,j=null,dt=null;return{setReversed:function(ut){if(ct!==ut){let Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Se=dt;dt=null,this.setClear(Se)}ct=ut},getReversed:function(){return ct},setTest:function(ut){ut?rt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(ut){q!==ut&&!D&&(i.depthMask(ut),q=ut)},setFunc:function(ut){if(ct&&(ut=wM[ut]),j!==ut){switch(ut){case fh:i.depthFunc(i.NEVER);break;case dh:i.depthFunc(i.ALWAYS);break;case ph:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case mh:i.depthFunc(i.EQUAL);break;case gh:i.depthFunc(i.GEQUAL);break;case xh:i.depthFunc(i.GREATER);break;case _h:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ut}},setLocked:function(ut){D=ut},setClear:function(ut){dt!==ut&&(ct&&(ut=1-ut),i.clearDepth(ut),dt=ut)},reset:function(){D=!1,q=null,j=null,dt=null,ct=!1}}}function s(){let D=!1,ct=null,q=null,j=null,dt=null,ut=null,Bt=null,Se=null,Ze=null;return{setTest:function(re){D||(re?rt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(re){ct!==re&&!D&&(i.stencilMask(re),ct=re)},setFunc:function(re,On,hi){(q!==re||j!==On||dt!==hi)&&(i.stencilFunc(re,On,hi),q=re,j=On,dt=hi)},setOp:function(re,On,hi){(ut!==re||Bt!==On||Se!==hi)&&(i.stencilOp(re,On,hi),ut=re,Bt=On,Se=hi)},setLocked:function(re){D=re},setClear:function(re){Ze!==re&&(i.clearStencil(re),Ze=re)},reset:function(){D=!1,ct=null,q=null,j=null,dt=null,ut=null,Bt=null,Se=null,Ze=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,P=null,E=null,T=new xt(0,0,0),C=0,b=!1,M=null,I=null,k=null,O=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=tt>=2);let ot=null,st={},Mt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),bt=new ee().fromArray(Mt),Y=new ee().fromArray(Gt);function et(D,ct,q,j){let dt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(D,ut),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<q;Bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ut}let ht={};ht[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(fr),Zt(!1),$t(md),rt(i.CULL_FACE),F(Qi);function rt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Lt(D,ct){return u[D]!==ct?(i.bindFramebuffer(D,ct),u[D]=ct,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ft(D,ct){let q=d,j=!1;if(D){q=f.get(ct),q===void 0&&(q=[],f.set(ct,q));let dt=D.textures;if(q.length!==dt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Bt=dt.length;ut<Bt;ut++)q[ut]=i.COLOR_ATTACHMENT0+ut;q.length=dt.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function he(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Wt={[ys]:i.FUNC_ADD,[Bg]:i.FUNC_SUBTRACT,[kg]:i.FUNC_REVERSE_SUBTRACT};Wt[zg]=i.MIN,Wt[Hg]=i.MAX;let Ee={[Vg]:i.ZERO,[Gg]:i.ONE,[Wg]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[Kg]:i.SRC_ALPHA_SATURATE,[Zg]:i.DST_COLOR,[qg]:i.DST_ALPHA,[Xg]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[$g]:i.ONE_MINUS_DST_COLOR,[Yg]:i.ONE_MINUS_DST_ALPHA,[Jg]:i.CONSTANT_COLOR,[jg]:i.ONE_MINUS_CONSTANT_COLOR,[Qg]:i.CONSTANT_ALPHA,[t0]:i.ONE_MINUS_CONSTANT_ALPHA};function F(D,ct,q,j,dt,ut,Bt,Se,Ze,re){if(D===Qi){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),D!==Fg){if(D!==g||re!==b){if((p!==ys||_!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,_=ys),re)switch(D){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gd:i.blendFunc(i.ONE,i.ONE);break;case xd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _d:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,P=null,E=null,T.set(0,0,0),C=0,g=D,b=re}return}dt=dt||ct,ut=ut||q,Bt=Bt||j,(ct!==p||dt!==_)&&(i.blendEquationSeparate(Wt[ct],Wt[dt]),p=ct,_=dt),(q!==y||j!==v||ut!==P||Bt!==E)&&(i.blendFuncSeparate(Ee[q],Ee[j],Ee[ut],Ee[Bt]),y=q,v=j,P=ut,E=Bt),(Se.equals(T)===!1||Ze!==C)&&(i.blendColor(Se.r,Se.g,Se.b,Ze),T.copy(Se),C=Ze),g=D,b=!1}function En(D,ct){D.side===on?Et(i.CULL_FACE):rt(i.CULL_FACE);let q=D.side===je;ct&&(q=!q),Zt(q),D.blending===cr&&D.transparent===!1?F(Qi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),me(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function $t(D){D!==Ng?(rt(i.CULL_FACE),D!==I&&(D===md?i.cullFace(i.BACK):D===Ug?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),I=D}function It(D){D!==k&&(X&&i.lineWidth(D),k=D)}function me(D,ct,q){D?(rt(i.POLYGON_OFFSET_FILL),(O!==ct||G!==q)&&(i.polygonOffset(ct,q),O=ct,G=q)):Et(i.POLYGON_OFFSET_FILL)}function Ct(D){D?rt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function A(D){D===void 0&&(D=i.TEXTURE0+$-1),ot!==D&&(i.activeTexture(D),ot=D)}function S(D,ct,q){q===void 0&&(ot===null?q=i.TEXTURE0+$-1:q=ot);let j=st[q];j===void 0&&(j={type:void 0,texture:void 0},st[q]=j),(j.type!==D||j.texture!==ct)&&(ot!==q&&(i.activeTexture(q),ot=q),i.bindTexture(D,ct||ht[D]),j.type=D,j.texture=ct)}function z(){let D=st[ot];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(D){bt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),bt.copy(D))}function gt(D){Y.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Kt(D,ct){let q=l.get(ct);q===void 0&&(q=new WeakMap,l.set(ct,q));let j=q.get(D);j===void 0&&(j=i.getUniformBlockIndex(ct,D.name),q.set(D,j))}function Ht(D,ct){let j=l.get(ct).get(D);c.get(ct)!==j&&(i.uniformBlockBinding(ct,j,D.__bindingPointIndex),c.set(ct,j))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,st={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,P=null,E=null,T=new xt(0,0,0),C=0,b=!1,M=null,I=null,k=null,O=null,G=null,bt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Et,bindFramebuffer:Lt,drawBuffers:Ft,useProgram:he,setBlending:F,setMaterial:En,setFlipSided:Zt,setCullFace:$t,setLineWidth:It,setPolygonOffset:me,setScissorTest:Ct,activeTexture:A,bindTexture:S,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:mt,texImage3D:Pt,updateUBOMapping:Kt,uniformBlockBinding:Ht,texStorage2D:Jt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Nt,viewport:gt,reset:ue}}function mp(i,t,e,n){let s=EM(n);switch(e){case Hp:return i*t;case Gp:return i*t;case Wp:return i*t*2;case Cu:return i*t/s.components*s.byteLength;case Iu:return i*t/s.components*s.byteLength;case Xp:return i*t*2/s.components*s.byteLength;case Pu:return i*t*2/s.components*s.byteLength;case Vp:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Lu:return i*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:case wh:return Math.max(i,16)*Math.max(t,8)/4;case Mh:case Sh:return Math.max(i,8)*Math.max(t,8)/2;case Th:case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Vh:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qp:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function EM(i){switch(i){case Si:case Bp:return{byteLength:1,components:1};case ao:case kp:case xo:return{byteLength:2,components:1};case Au:case Ru:return{byteLength:2,components:4};case bs:case Eu:case Vn:return{byteLength:4,components:1};case zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function AM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return d?new OffscreenCanvas(A,S):co("canvas")}function x(A,S,z){let J=1,Q=Ct(A);if((Q.width>z||Q.height>z)&&(J=z/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(J*Q.width),St=Math.floor(J*Q.height);u===void 0&&(u=m(Z,St));let lt=S?m(Z,St):u;return lt.width=Z,lt.height=St,lt.getContext("2d").drawImage(A,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+St+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,S,z,J,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),S===i.RGBA){let St=Q?gc:qt.getTransfer(J);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=St===ce?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,S){let z;return A?S===null||S===bs||S===mr?z=i.DEPTH24_STENCIL8:S===Vn?z=i.DEPTH32F_STENCIL8:S===ao&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bs||S===mr?z=i.DEPTH_COMPONENT24:S===Vn?z=i.DEPTH_COMPONENT32F:S===ao&&(z=i.DEPTH_COMPONENT16),z}function P(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ve&&A.minFilter!==Je?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){let S=A.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&h.delete(S)}function T(A){let S=A.target;S.removeEventListener("dispose",T),M(S)}function C(A){let S=n.get(A);if(S.__webglInit===void 0)return;let z=A.source,J=f.get(z);if(J){let Q=J[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(A),Object.keys(J).length===0&&f.delete(z)}n.remove(A)}function b(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let z=A.source,J=f.get(z);delete J[S.__cacheKey],o.memory.textures--}function M(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Q=0;Q<S.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=A.textures;for(let J=0,Q=z.length;J<Q;J++){let Z=n.get(z[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(A)}let I=0;function k(){I=0}function O(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function G(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function $(A,S){let z=n.get(A);if(A.isVideoTexture&&It(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,A,S);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function X(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Y(z,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function tt(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){Y(z,A,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function W(A,S){let z=n.get(A);if(A.version>0&&z.__version!==A.version){et(z,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let ot={[Ms]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},st={[Ve]:i.NEAREST,[Tu]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Mt={[m0]:i.NEVER,[M0]:i.ALWAYS,[g0]:i.LESS,[Kp]:i.LEQUAL,[x0]:i.EQUAL,[v0]:i.GEQUAL,[_0]:i.GREATER,[y0]:i.NOTEQUAL};function Gt(A,S){if(S.type===Vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Je||S.magFilter===no||S.magFilter===or||S.magFilter===jn||S.minFilter===Je||S.minFilter===no||S.minFilter===or||S.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ot[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,st[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,st[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ve||S.minFilter!==or&&S.minFilter!==jn||S.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function bt(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));let J=S.source,Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));let Z=G(S);if(Z!==A.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[Z].usedTimes++;let St=Q[A.__cacheKey];St!==void 0&&(Q[A.__cacheKey].usedTimes--,St.usedTimes===0&&b(S)),A.__cacheKey=Z,A.__webglTexture=Q[Z].texture}return z}function Y(A,S,z){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let Q=bt(A,S),Z=S.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+z);let St=n.get(Z);if(Z.version!==St.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);let lt=qt.getPrimaries(qt.workingColorSpace),pt=S.colorSpace===Ki?null:qt.getPrimaries(S.colorSpace),Jt=S.colorSpace===Ki||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let nt=x(S.image,!1,s.maxTextureSize);nt=me(S,nt);let mt=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),Nt=v(S.internalFormat,mt,Pt,S.colorSpace,S.isVideoTexture);Gt(J,S);let gt,Kt=S.mipmaps,Ht=S.isVideoTexture!==!0,ue=St.__version===void 0||Q===!0,D=Z.dataReady,ct=P(S,nt);if(S.isDepthTexture)Nt=_(S.format===gr,S.type),ue&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,mt,Pt,null));else if(S.isDataTexture)if(Kt.length>0){Ht&&ue&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,Kt[0].width,Kt[0].height);for(let q=0,j=Kt.length;q<j;q++)gt=Kt[q],Ht?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,Pt,gt.data):e.texImage2D(i.TEXTURE_2D,q,Nt,gt.width,gt.height,0,mt,Pt,gt.data);S.generateMipmaps=!1}else Ht?(ue&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,nt.width,nt.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,mt,Pt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,mt,Pt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Nt,Kt[0].width,Kt[0].height,nt.depth);for(let q=0,j=Kt.length;q<j;q++)if(gt=Kt[q],S.format!==Cn)if(mt!==null)if(Ht){if(D)if(S.layerUpdates.size>0){let dt=mp(gt.width,gt.height,S.format,S.type);for(let ut of S.layerUpdates){let Bt=gt.data.subarray(ut*dt/gt.data.BYTES_PER_ELEMENT,(ut+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ut,gt.width,gt.height,1,mt,Bt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,nt.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Nt,gt.width,gt.height,nt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,nt.depth,mt,Pt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Nt,gt.width,gt.height,nt.depth,0,mt,Pt,gt.data)}else{Ht&&ue&&e.texStorage2D(i.TEXTURE_2D,ct,Nt,Kt[0].width,Kt[0].height);for(let q=0,j=Kt.length;q<j;q++)gt=Kt[q],S.format!==Cn?mt!==null?Ht?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Nt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,Pt,gt.data):e.texImage2D(i.TEXTURE_2D,q,Nt,gt.width,gt.height,0,mt,Pt,gt.data)}else if(S.isDataArrayTexture)if(Ht){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Nt,nt.width,nt.height,nt.depth),D)if(S.layerUpdates.size>0){let q=mp(nt.width,nt.height,S.format,S.type);for(let j of S.layerUpdates){let dt=nt.data.subarray(j*q/nt.data.BYTES_PER_ELEMENT,(j+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,mt,Pt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Pt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,mt,Pt,nt.data);else if(S.isData3DTexture)Ht?(ue&&e.texStorage3D(i.TEXTURE_3D,ct,Nt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Pt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,mt,Pt,nt.data);else if(S.isFramebufferTexture){if(ue)if(Ht)e.texStorage2D(i.TEXTURE_2D,ct,Nt,nt.width,nt.height);else{let q=nt.width,j=nt.height;for(let dt=0;dt<ct;dt++)e.texImage2D(i.TEXTURE_2D,dt,Nt,q,j,0,mt,Pt,null),q>>=1,j>>=1}}else if(Kt.length>0){if(Ht&&ue){let q=Ct(Kt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Nt,q.width,q.height)}for(let q=0,j=Kt.length;q<j;q++)gt=Kt[q],Ht?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,mt,Pt,gt):e.texImage2D(i.TEXTURE_2D,q,Nt,mt,Pt,gt);S.generateMipmaps=!1}else if(Ht){if(ue){let q=Ct(nt);e.texStorage2D(i.TEXTURE_2D,ct,Nt,q.width,q.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Pt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,mt,Pt,nt);g(S)&&p(J),St.__version=Z.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function et(A,S,z){if(S.image.length!==6)return;let J=bt(A,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+z);let St=qt.getPrimaries(qt.workingColorSpace),lt=S.colorSpace===Ki?null:qt.getPrimaries(S.colorSpace),pt=S.colorSpace===Ki||St===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Jt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let j=0;j<6;j++)!Jt&&!nt?mt[j]=x(S.image[j],!0,s.maxCubemapSize):mt[j]=nt?S.image[j].image:S.image[j],mt[j]=me(S,mt[j]);let Pt=mt[0],Nt=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),Kt=v(S.internalFormat,Nt,gt,S.colorSpace),Ht=S.isVideoTexture!==!0,ue=Z.__version===void 0||J===!0,D=Q.dataReady,ct=P(S,Pt);Gt(i.TEXTURE_CUBE_MAP,S);let q;if(Jt){Ht&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Kt,Pt.width,Pt.height);for(let j=0;j<6;j++){q=mt[j].mipmaps;for(let dt=0;dt<q.length;dt++){let ut=q[dt];S.format!==Cn?Nt!==null?Ht?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Nt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Kt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Nt,gt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Kt,ut.width,ut.height,0,Nt,gt,ut.data)}}}else{if(q=S.mipmaps,Ht&&ue){q.length>0&&ct++;let j=Ct(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Kt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt[j].width,mt[j].height,Nt,gt,mt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,mt[j].width,mt[j].height,0,Nt,gt,mt[j].data);for(let dt=0;dt<q.length;dt++){let Bt=q[dt].image[j].image;Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Bt.width,Bt.height,Nt,gt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Kt,Bt.width,Bt.height,0,Nt,gt,Bt.data)}}else{Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,gt,mt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,Nt,gt,mt[j]);for(let dt=0;dt<q.length;dt++){let ut=q[dt];Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Nt,gt,ut.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Kt,Nt,gt,ut.image[j])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ht(A,S,z,J,Q,Z){let St=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),pt=v(z.internalFormat,St,lt,z.colorSpace),Jt=n.get(S),nt=n.get(z);if(nt.__renderTarget=S,!Jt.__hasExternalTextures){let mt=Math.max(1,S.width>>Z),Pt=Math.max(1,S.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,pt,mt,Pt,S.depth,0,St,lt,null):e.texImage2D(Q,Z,pt,mt,Pt,0,St,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Zt(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,nt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(A,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let J=S.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=_(S.stencilBuffer,Q),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Zt(S);$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Z,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,A)}else{let J=S.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],St=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),pt=v(Z.internalFormat,St,lt,Z.colorSpace),Jt=Zt(S);z&&$t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,pt,S.width,S.height):$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let Q=J.__webglTexture,Z=Zt(S);if(S.depthTexture.format===lr)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===gr)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Lt(A){let S=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=J}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Et(S.__webglFramebuffer,A)}else if(z){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),rt(S.__webglDepthbuffer[J],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),rt(S.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(A,S,z){let J=n.get(A);S!==void 0&&ht(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Lt(A)}function he(A){let S=A.texture,z=n.get(A),J=n.get(S);A.addEventListener("dispose",T);let Q=A.textures,Z=A.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let pt=0;pt<S.mipmaps.length;pt++)z.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else z.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)z.__webglFramebuffer[lt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(St)for(let lt=0,pt=Q.length;lt<pt;lt++){let Jt=n.get(Q[lt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&$t(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){let pt=Q[lt];z.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);let Jt=r.convert(pt.format,pt.colorSpace),nt=r.convert(pt.type),mt=v(pt.internalFormat,Jt,nt,pt.colorSpace,A.isXRRenderTarget===!0),Pt=Zt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,mt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)ht(z.__webglFramebuffer[lt][pt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else ht(z.__webglFramebuffer[lt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,pt=Q.length;lt<pt;lt++){let Jt=Q[lt],nt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Gt(i.TEXTURE_2D,Jt),ht(z.__webglFramebuffer,A,Jt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),g(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),Gt(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)ht(z.__webglFramebuffer[pt],A,S,i.COLOR_ATTACHMENT0,lt,pt);else ht(z.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,lt,0);g(S)&&p(lt),e.unbindTexture()}A.depthBuffer&&Lt(A)}function Wt(A){let S=A.textures;for(let z=0,J=S.length;z<J;z++){let Q=S[z];if(g(Q)){let Z=y(A),St=n.get(Q).__webglTexture;e.bindTexture(Z,St),p(Z),e.unbindTexture()}}}let Ee=[],F=[];function En(A){if(A.samples>0){if($t(A)===!1){let S=A.textures,z=A.width,J=A.height,Q=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(A),lt=S.length>1;if(lt)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let Jt=n.get(S[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,Q,i.NEAREST),c===!0&&(Ee.length=0,F.length=0,Ee.push(i.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push(Z),F.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let Jt=n.get(S[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Zt(A){return Math.min(s.maxSamples,A.samples)}function $t(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function me(A,S){let z=A.colorSpace,J=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==tn&&z!==Ki&&(qt.getTransfer(z)===ce?(J!==Cn||Q!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=Ft,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=$t}function RM(i,t){function e(n,s=Ki){let r,o=qt.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Au)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bp)return i.BYTE;if(n===kp)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===Eu)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===xo)return i.HALF_FLOAT;if(n===Hp)return i.ALPHA;if(n===Vp)return i.RGB;if(n===Cn)return i.RGBA;if(n===Gp)return i.LUMINANCE;if(n===Wp)return i.LUMINANCE_ALPHA;if(n===lr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Cu)return i.RED;if(n===Iu)return i.RED_INTEGER;if(n===Xp)return i.RG;if(n===Pu)return i.RG_INTEGER;if(n===Lu)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mh||n===bh||n===Sh||n===wh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Eh||n===Ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===Eh)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ah)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===Oh||n===Fh||n===Bh||n===kh||n===zh||n===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ph)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Vh||n===Gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qp||n===Wh||n===Xh||n===qh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var au=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},CM={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(CM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},IM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PM=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:IM,fragmentShader:PM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new cu,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],P=new Rt,E=null,T=new Pe;T.viewport=new ee;let C=new Pe;C.viewport=new ee;let b=[T,C],M=new au,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=v[Y];return et===void 0&&(et=new ro,v[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=v[Y];return et===void 0&&(et=new ro,v[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=v[Y];return et===void 0&&(et=new ro,v[Y]=et),et.getHandSpace()};function O(Y){let et=_.indexOf(Y.inputSource);if(et===-1)return;let ht=v[et];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,l||o),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<v.length;Y++){let et=_[Y];et!==null&&(_[Y]=null,v[Y].disconnect(et))}I=null,k=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wi(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,ht=null,rt=null;g.depth&&(rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?gr:lr,ht=g.stencil?mr:bs);let Et={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new wi(f.textureWidth,f.textureHeight,{format:Cn,type:Si,depthTexture:new Ga(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Y){for(let et=0;et<Y.removed.length;et++){let ht=Y.removed[et],rt=_.indexOf(ht);rt>=0&&(_[rt]=null,v[rt].disconnect(ht))}for(let et=0;et<Y.added.length;et++){let ht=Y.added[et],rt=_.indexOf(ht);if(rt===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=_.length){_.push(ht),rt=Lt;break}else if(_[Lt]===null){_[Lt]=ht,rt=Lt;break}if(rt===-1)break}let Et=v[rt];Et&&Et.connect(ht)}}let X=new R,tt=new R;function W(Y,et,ht){X.setFromMatrixPosition(et.matrixWorld),tt.setFromMatrixPosition(ht.matrixWorld);let rt=X.distanceTo(tt),Et=et.projectionMatrix.elements,Lt=ht.projectionMatrix.elements,Ft=Et[14]/(Et[10]-1),he=Et[14]/(Et[10]+1),Wt=(Et[9]+1)/Et[5],Ee=(Et[9]-1)/Et[5],F=(Et[8]-1)/Et[0],En=(Lt[8]+1)/Lt[0],Zt=Ft*F,$t=Ft*En,It=rt/(-F+En),me=It*-F;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(It),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Ct=Ft+It,A=he+It,S=Zt-me,z=$t+(rt-me),J=Wt*he/A*Ct,Q=Ee*he/A*Ct;Y.projectionMatrix.makePerspective(S,z,J,Q,Ct,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,ht=Y.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),M.near=C.near=T.near=et,M.far=C.far=T.far=ht,(I!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,k=M.far),T.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let rt=Y.parent,Et=M.cameras;ot(M,rt);for(let Lt=0;Lt<Et.length;Lt++)ot(Et[Lt],rt);Et.length===2?W(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),st(Y,M,rt)};function st(Y,et,ht){ht===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Mt=null;function Gt(Y,et){if(h=et.getViewerPose(l||o),m=et,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let rt=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Lt=0;Lt<ht.length;Lt++){let Ft=ht[Lt],he=null;if(d!==null)he=d.getViewport(Ft);else{let Ee=u.getViewSubImage(f,Ft);he=Ee.viewport,Lt===0&&(t.setRenderTargetTextures(y,Ee.colorTexture,f.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(y))}let Wt=b[Lt];Wt===void 0&&(Wt=new Pe,Wt.layers.enable(Lt),Wt.viewport=new ee,b[Lt]=Wt),Wt.matrix.fromArray(Ft.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ft.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(he.x,he.y,he.width,he.height),Lt===0&&(M.matrix.copy(Wt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(Wt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Lt=u.getDepthInformation(ht[0]);Lt&&Lt.isValid&&Lt.texture&&x.init(t,Lt,s.renderState)}}for(let ht=0;ht<v.length;ht++){let rt=_[ht],Et=v[ht];rt!==null&&Et!==void 0&&Et.update(rt,et,l||o)}Mt&&Mt(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let bt=new tm;bt.setAnimationLoop(Gt),this.setAnimationLoop=function(Y){Mt=Y},this.dispose=function(){}}},xs=new Qe,LM=new At;function DM(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Qp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,xs.copy(_),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(xs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let P=v.program;n.updateUBOMapping(y,P);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let _=i.createBuffer(),P=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,T=_.length;E<T;E++){let C=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=C.length;b<M;b++){let I=C[b];if(d(I,E,b,P)===!0){let k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],G=0;for(let $=0;$<O.length;$++){let X=O[$],tt=x(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,k+G,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,G),G+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,P){let E=y.value,T=v+"_"+_;if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:P[T]=E.clone(),!0;{let C=P[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(y){let v=y.uniforms,_=0,P=16;for(let T=0,C=v.length;T<C;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,I=b.length;M<I;M++){let k=b[M],O=Array.isArray(k.value)?k.value:[k.value];for(let G=0,$=O.length;G<$;G++){let X=O[G],tt=x(X),W=_%P,ot=W%tt.boundary,st=W+ot;_+=ot,st!==0&&P-st<tt.storage&&(_+=P-st),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=tt.storage}}}let E=_%P;return E>0&&(_+=P-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Wa=class{constructor(t={}){let{canvas:e=B0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=Qn,this.toneMappingExposure=1;let _=this,P=!1,E=0,T=0,C=null,b=-1,M=null,I=new ee,k=new ee,O=null,G=new xt(0),$=0,X=e.width,tt=e.height,W=1,ot=null,st=null,Mt=new ee(0,0,X,tt),Gt=new ee(0,0,X,tt),bt=!1,Y=new lo,et=!1,ht=!1,rt=new At,Et=new At,Lt=new R,Ft=new ee,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function Ee(){return C===null?W:1}let F=n;function En(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){let N="webgl2";if(F=En(N,w),F===null)throw En(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Zt,$t,It,me,Ct,A,S,z,J,Q,Z,St,lt,pt,Jt,nt,mt,Pt,Nt,gt,Kt,Ht,ue,D;function ct(){Zt=new Ky(F),Zt.init(),Ht=new RM(F,Zt),$t=new Wy(F,Zt,t,Ht),It=new TM(F,Zt),$t.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),me=new Qy(F),Ct=new fM,A=new AM(F,Zt,It,Ct,$t,Ht,me),S=new qy(_),z=new $y(_),J=new ox(F),ue=new Vy(F,J),Q=new Jy(F,J,me,ue),Z=new ev(F,Q,J,me),Nt=new tv(F,$t,A),nt=new Xy(Ct),St=new uM(_,S,z,Zt,$t,ue,nt),lt=new DM(_,Ct),pt=new pM,Jt=new vM(Zt),Pt=new Hy(_,S,z,It,Z,d,c),mt=new SM(_,Z,$t),D=new NM(F,me,$t,It),gt=new Gy(F,Zt,me),Kt=new jy(F,Zt,me),me.programs=St.programs,_.capabilities=$t,_.extensions=Zt,_.properties=Ct,_.renderLists=pt,_.shadowMap=mt,_.state=It,_.info=me}ct();let q=new lu(_,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(X,tt,!1))},this.getSize=function(w){return w.set(X,tt)},this.setSize=function(w,N,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,tt=N,e.width=Math.floor(w*W),e.height=Math.floor(N*W),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(X*W,tt*W).floor()},this.setDrawingBufferSize=function(w,N,H){X=w,tt=N,W=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Mt)},this.setViewport=function(w,N,H,V){w.isVector4?Mt.set(w.x,w.y,w.z,w.w):Mt.set(w,N,H,V),It.viewport(I.copy(Mt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,N,H,V){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,N,H,V),It.scissor(k.copy(Gt).multiplyScalar(W).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(w){It.setScissorTest(bt=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,N=!0,H=!0){let V=0;if(w){let U=!1;if(C!==null){let it=C.texture.format;U=it===Lu||it===Pu||it===Iu}if(U){let it=C.texture.type,ft=it===Si||it===bs||it===ao||it===mr||it===Au||it===Ru,_t=Pt.getClearColor(),yt=Pt.getClearAlpha(),Ut=_t.r,kt=_t.g,vt=_t.b;ft?(m[0]=Ut,m[1]=kt,m[2]=vt,m[3]=yt,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=Ut,x[1]=kt,x[2]=vt,x[3]=yt,F.clearBufferiv(F.COLOR,0,x))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT),H&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),pt.dispose(),Jt.dispose(),Ct.dispose(),S.dispose(),z.dispose(),Z.dispose(),ue.dispose(),D.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",ad),q.removeEventListener("sessionend",cd),us.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=me.autoReset,N=mt.enabled,H=mt.autoUpdate,V=mt.needsUpdate,U=mt.type;ct(),me.autoReset=w,mt.enabled=N,mt.autoUpdate=H,mt.needsUpdate=V,mt.type=U}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){let N=w.target;N.removeEventListener("dispose",Bt),Se(N)}function Se(w){Ze(w),Ct.remove(w)}function Ze(w){let N=Ct.get(w).programs;N!==void 0&&(N.forEach(function(H){St.releaseProgram(H)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,V,U,it){N===null&&(N=he);let ft=U.isMesh&&U.matrixWorld.determinant()<0,_t=Pg(w,N,H,V,U);It.setMaterial(V,ft);let yt=H.index,Ut=1;if(V.wireframe===!0){if(yt=Q.getWireframeAttribute(H),yt===void 0)return;Ut=2}let kt=H.drawRange,vt=H.attributes.position,jt=kt.start*Ut,fe=(kt.start+kt.count)*Ut;it!==null&&(jt=Math.max(jt,it.start*Ut),fe=Math.min(fe,(it.start+it.count)*Ut)),yt!==null?(jt=Math.max(jt,0),fe=Math.min(fe,yt.count)):vt!=null&&(jt=Math.max(jt,0),fe=Math.min(fe,vt.count));let ge=fe-jt;if(ge<0||ge===1/0)return;ue.setup(U,V,_t,H,yt);let hn,ie=gt;if(yt!==null&&(hn=J.get(yt),ie=Kt,ie.setIndex(hn)),U.isMesh)V.wireframe===!0?(It.setLineWidth(V.wireframeLinewidth*Ee()),ie.setMode(F.LINES)):ie.setMode(F.TRIANGLES);else if(U.isLine){let wt=V.linewidth;wt===void 0&&(wt=1),It.setLineWidth(wt*Ee()),U.isLineSegments?ie.setMode(F.LINES):U.isLineLoop?ie.setMode(F.LINE_LOOP):ie.setMode(F.LINE_STRIP)}else U.isPoints?ie.setMode(F.POINTS):U.isSprite&&ie.setMode(F.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ie.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ie.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,ui=U._multiDrawCounts,se=U._multiDrawCount,Fn=yt?J.get(yt).bytesPerElement:1,zs=Ct.get(V).currentProgram.getUniforms();for(let xn=0;xn<se;xn++)zs.setValue(F,"_gl_DrawID",xn),ie.render(wt[xn]/Fn,ui[xn])}else if(U.isInstancedMesh)ie.renderInstances(jt,ge,U.count);else if(H.isInstancedBufferGeometry){let wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ui=Math.min(H.instanceCount,wt);ie.renderInstances(jt,ge,ui)}else ie.render(jt,ge)};function re(w,N,H){w.transparent===!0&&w.side===on&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,jo(w,N,H),w.side=ti,w.needsUpdate=!0,jo(w,N,H),w.side=on):jo(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),p=Jt.get(H),p.init(N),v.push(p),H.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==H&&w.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let it=U.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let _t=it[ft];re(_t,H,U),V.add(_t)}else re(it,H,U),V.add(it)}),v.pop(),p=null,V},this.compileAsync=function(w,N,H=null){let V=this.compile(w,N,H);return new Promise(U=>{function it(){if(V.forEach(function(ft){Ct.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){U(w);return}setTimeout(it,10)}Zt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let On=null;function hi(w){On&&On(w)}function ad(){us.stop()}function cd(){us.start()}let us=new tm;us.setAnimationLoop(hi),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(w){On=w,q.setAnimationLoop(w),w===null?us.stop():us.start()},q.addEventListener("sessionstart",ad),q.addEventListener("sessionend",cd),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,C),p=Jt.get(w,v.length),p.init(N),v.push(p),Et.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Et),ht=this.localClippingEnabled,et=nt.init(this.clippingPlanes,ht),g=pt.get(w,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&Al(it,N,-1/0,_.sortObjects)}Al(w,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ot,st),Wt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Wt&&Pt.addToRenderList(g,w),this.info.render.frame++,et===!0&&nt.beginShadows();let H=p.state.shadowsArray;mt.render(H,w,N),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,U=g.transmissive;if(p.setupLights(),N.isArrayCamera){let it=N.cameras;if(U.length>0)for(let ft=0,_t=it.length;ft<_t;ft++){let yt=it[ft];hd(V,U,w,yt)}Wt&&Pt.render(w);for(let ft=0,_t=it.length;ft<_t;ft++){let yt=it[ft];ld(g,w,yt,yt.viewport)}}else U.length>0&&hd(V,U,w,N),Wt&&Pt.render(w),ld(g,w,N);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(_,w,N),ue.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],et===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Al(w,N,H,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){V&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let ft=Z.update(w),_t=w.material;_t.visible&&g.push(w,ft,_t,H,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let ft=Z.update(w),_t=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ft.copy(ft.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(_t)){let yt=ft.groups;for(let Ut=0,kt=yt.length;Ut<kt;Ut++){let vt=yt[Ut],jt=_t[vt.materialIndex];jt&&jt.visible&&g.push(w,ft,jt,H,Ft.z,vt)}}else _t.visible&&g.push(w,ft,_t,H,Ft.z,null)}}let it=w.children;for(let ft=0,_t=it.length;ft<_t;ft++)Al(it[ft],N,H,V)}function ld(w,N,H,V){let U=w.opaque,it=w.transmissive,ft=w.transparent;p.setupLightsView(H),et===!0&&nt.setGlobalState(_.clippingPlanes,H),V&&It.viewport(I.copy(V)),U.length>0&&Jo(U,N,H),it.length>0&&Jo(it,N,H),ft.length>0&&Jo(ft,N,H),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function hd(w,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new wi(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?xo:Si,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let it=p.state.transmissionRenderTarget[V.id],ft=V.viewport||I;it.setSize(ft.z,ft.w);let _t=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(G),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Wt&&Pt.render(H);let yt=_.toneMapping;_.toneMapping=Qn;let Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),et===!0&&nt.setGlobalState(_.clippingPlanes,V),Jo(w,H,V),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let vt=0,jt=N.length;vt<jt;vt++){let fe=N[vt],ge=fe.object,hn=fe.geometry,ie=fe.material,wt=fe.group;if(ie.side===on&&ge.layers.test(V.layers)){let ui=ie.side;ie.side=je,ie.needsUpdate=!0,ud(ge,H,V,hn,ie,wt),ie.side=ui,ie.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}_.setRenderTarget(_t),_.setClearColor(G,$),Ut!==void 0&&(V.viewport=Ut),_.toneMapping=yt}function Jo(w,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let U=0,it=w.length;U<it;U++){let ft=w[U],_t=ft.object,yt=ft.geometry,Ut=V===null?ft.material:V,kt=ft.group;_t.layers.test(H.layers)&&ud(_t,N,H,yt,Ut,kt)}}function ud(w,N,H,V,U,it){w.onBeforeRender(_,N,H,V,U,it),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(_,N,H,V,w,it),U.transparent===!0&&U.side===on&&U.forceSinglePass===!1?(U.side=je,U.needsUpdate=!0,_.renderBufferDirect(H,N,V,U,w,it),U.side=ti,U.needsUpdate=!0,_.renderBufferDirect(H,N,V,U,w,it),U.side=on):_.renderBufferDirect(H,N,V,U,w,it),w.onAfterRender(_,N,H,V,U,it)}function jo(w,N,H){N.isScene!==!0&&(N=he);let V=Ct.get(w),U=p.state.lights,it=p.state.shadowsArray,ft=U.state.version,_t=St.getParameters(w,U.state,it,N,H),yt=St.getProgramCacheKey(_t),Ut=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",Bt),Ut=new Map,V.programs=Ut);let kt=Ut.get(yt);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===ft)return dd(w,_t),kt}else _t.uniforms=St.getUniforms(w),w.onBeforeCompile(_t,_),kt=St.acquireProgram(_t,yt),Ut.set(yt,kt),V.uniforms=_t.uniforms;let vt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(vt.clippingPlanes=nt.uniform),dd(w,_t),V.needsLights=Dg(w),V.lightsStateVersion=ft,V.needsLights&&(vt.ambientLightColor.value=U.state.ambient,vt.lightProbe.value=U.state.probe,vt.directionalLights.value=U.state.directional,vt.directionalLightShadows.value=U.state.directionalShadow,vt.spotLights.value=U.state.spot,vt.spotLightShadows.value=U.state.spotShadow,vt.rectAreaLights.value=U.state.rectArea,vt.ltc_1.value=U.state.rectAreaLTC1,vt.ltc_2.value=U.state.rectAreaLTC2,vt.pointLights.value=U.state.point,vt.pointLightShadows.value=U.state.pointShadow,vt.hemisphereLights.value=U.state.hemi,vt.directionalShadowMap.value=U.state.directionalShadowMap,vt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,vt.spotShadowMap.value=U.state.spotShadowMap,vt.spotLightMatrix.value=U.state.spotLightMatrix,vt.spotLightMap.value=U.state.spotLightMap,vt.pointShadowMap.value=U.state.pointShadowMap,vt.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function fd(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function dd(w,N){let H=Ct.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Pg(w,N,H,V,U){N.isScene!==!0&&(N=he),A.resetTextureUnits();let it=N.fog,ft=V.isMeshStandardMaterial?N.environment:null,_t=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:tn,yt=(V.isMeshStandardMaterial?z:S).get(V.envMap||ft),Ut=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),vt=!!H.morphAttributes.position,jt=!!H.morphAttributes.normal,fe=!!H.morphAttributes.color,ge=Qn;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ge=_.toneMapping);let hn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=hn!==void 0?hn.length:0,wt=Ct.get(V),ui=p.state.lights;if(et===!0&&(ht===!0||w!==M)){let An=w===M&&V.id===b;nt.setState(V,w,An)}let se=!1;V.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==ui.state.version||wt.outputColorSpace!==_t||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==yt||V.fog===!0&&wt.fog!==it||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==nt.numPlanes||wt.numIntersection!==nt.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==kt||wt.morphTargets!==vt||wt.morphNormals!==jt||wt.morphColors!==fe||wt.toneMapping!==ge||wt.morphTargetsCount!==ie)&&(se=!0):(se=!0,wt.__version=V.version);let Fn=wt.currentProgram;se===!0&&(Fn=jo(V,N,U));let zs=!1,xn=!1,Hr=!1,xe=Fn.getUniforms(),Kn=wt.uniforms;if(It.useProgram(Fn.program)&&(zs=!0,xn=!0,Hr=!0),V.id!==b&&(b=V.id,xn=!0),zs||M!==w){It.buffers.depth.getReversed()?(rt.copy(w.projectionMatrix),z0(rt),H0(rt),xe.setValue(F,"projectionMatrix",rt)):xe.setValue(F,"projectionMatrix",w.projectionMatrix),xe.setValue(F,"viewMatrix",w.matrixWorldInverse);let Vi=xe.map.cameraPosition;Vi!==void 0&&Vi.setValue(F,Lt.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,xn=!0,Hr=!0)}if(U.isSkinnedMesh){xe.setOptional(F,U,"bindMatrix"),xe.setOptional(F,U,"bindMatrixInverse");let An=U.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),xe.setValue(F,"boneTexture",An.boneTexture,A))}U.isBatchedMesh&&(xe.setOptional(F,U,"batchingTexture"),xe.setValue(F,"batchingTexture",U._matricesTexture,A),xe.setOptional(F,U,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",U._indirectTexture,A),xe.setOptional(F,U,"batchingColorTexture"),U._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",U._colorsTexture,A));let Vr=H.morphAttributes;if((Vr.position!==void 0||Vr.normal!==void 0||Vr.color!==void 0)&&Nt.update(U,H,Fn),(xn||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,xe.setValue(F,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Kn.envMap.value=yt,Kn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Kn.envMapIntensity.value=N.environmentIntensity),xn&&(xe.setValue(F,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&Lg(Kn,Hr),it&&V.fog===!0&&lt.refreshFogUniforms(Kn,it),lt.refreshMaterialUniforms(Kn,V,W,tt,p.state.transmissionRenderTarget[w.id]),ur.upload(F,fd(wt),Kn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ur.upload(F,fd(wt),Kn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(F,"center",U.center),xe.setValue(F,"modelViewMatrix",U.modelViewMatrix),xe.setValue(F,"normalMatrix",U.normalMatrix),xe.setValue(F,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let An=V.uniformsGroups;for(let Vi=0,Gi=An.length;Vi<Gi;Vi++){let pd=An[Vi];D.update(pd,Fn),D.bind(pd,Fn)}}return Fn}function Lg(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Dg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,H){Ct.get(w.texture).__webglTexture=N,Ct.get(w.depthTexture).__webglTexture=H;let V=Ct.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let H=Ct.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){C=w,E=N,T=H;let V=!0,U=null,it=!1,ft=!1;if(w){let yt=Ct.get(w);if(yt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(yt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(yt.__hasExternalTextures)A.rebindTextures(w,Ct.get(w.texture).__webglTexture,Ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let vt=w.depthTexture;if(yt.__boundDepthTexture!==vt){if(vt!==null&&Ct.has(vt)&&(w.width!==vt.image.width||w.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let kt=Ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?U=kt[N][H]:U=kt[N],it=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?U=Ct.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[H]:U=kt,I.copy(w.viewport),k.copy(w.scissor),O=w.scissorTest}else I.copy(Mt).multiplyScalar(W).floor(),k.copy(Gt).multiplyScalar(W).floor(),O=bt;if(It.bindFramebuffer(F.FRAMEBUFFER,U)&&V&&It.drawBuffers(w,U),It.viewport(I),It.scissor(k),It.setScissorTest(O),it){let yt=Ct.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,H)}else if(ft){let yt=Ct.get(w.texture),Ut=N||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,H||0,Ut)}b=-1},this.readRenderTargetPixels=function(w,N,H,V,U,it,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){It.bindFramebuffer(F.FRAMEBUFFER,_t);try{let yt=w.texture,Ut=yt.format,kt=yt.type;if(!$t.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&H>=0&&H<=w.height-U&&F.readPixels(N,H,V,U,Ht.convert(Ut),Ht.convert(kt),it)}finally{let yt=C!==null?Ct.get(C).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,V,U,it,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){let yt=w.texture,Ut=yt.format,kt=yt.type;if(!$t.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&H>=0&&H<=w.height-U){It.bindFramebuffer(F.FRAMEBUFFER,_t);let vt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.bufferData(F.PIXEL_PACK_BUFFER,it.byteLength,F.STREAM_READ),F.readPixels(N,H,V,U,Ht.convert(Ut),Ht.convert(kt),0);let jt=C!==null?Ct.get(C).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,jt);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await k0(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,it),F.deleteBuffer(vt),F.deleteSync(fe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,H=0){w.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),U=Math.floor(w.image.width*V),it=Math.floor(w.image.height*V),ft=N!==null?N.x:0,_t=N!==null?N.y:0;A.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,ft,_t,U,it),It.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,V=null,U=0){w.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],U=arguments[3]||0,H=null);let it,ft,_t,yt,Ut,kt,vt,jt,fe,ge=w.isCompressedTexture?w.mipmaps[U]:w.image;H!==null?(it=H.max.x-H.min.x,ft=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,yt=H.min.x,Ut=H.min.y,kt=H.isBox3?H.min.z:0):(it=ge.width,ft=ge.height,_t=ge.depth||1,yt=0,Ut=0,kt=0),V!==null?(vt=V.x,jt=V.y,fe=V.z):(vt=0,jt=0,fe=0);let hn=Ht.convert(N.format),ie=Ht.convert(N.type),wt;N.isData3DTexture?(A.setTexture3D(N,0),wt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),wt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),wt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let ui=F.getParameter(F.UNPACK_ROW_LENGTH),se=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Fn=F.getParameter(F.UNPACK_SKIP_PIXELS),zs=F.getParameter(F.UNPACK_SKIP_ROWS),xn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kt);let Hr=w.isDataArrayTexture||w.isData3DTexture,xe=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Kn=Ct.get(w),Vr=Ct.get(N),An=Ct.get(Kn.__renderTarget),Vi=Ct.get(Vr.__renderTarget);It.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Gi=0;Gi<_t;Gi++)Hr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(w).__webglTexture,U,kt+Gi),w.isDepthTexture?(xe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(N).__webglTexture,U,fe+Gi),F.blitFramebuffer(yt,Ut,it,ft,vt,jt,it,ft,F.DEPTH_BUFFER_BIT,F.NEAREST)):xe?F.copyTexSubImage3D(wt,U,vt,jt,fe+Gi,yt,Ut,it,ft):F.copyTexSubImage2D(wt,U,vt,jt,fe+Gi,yt,Ut,it,ft);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xe?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(wt,U,vt,jt,fe,it,ft,_t,hn,ie,ge.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,U,vt,jt,fe,it,ft,_t,hn,ge.data):F.texSubImage3D(wt,U,vt,jt,fe,it,ft,_t,hn,ie,ge):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,U,vt,jt,it,ft,hn,ie,ge.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,U,vt,jt,ge.width,ge.height,hn,ge.data):F.texSubImage2D(F.TEXTURE_2D,U,vt,jt,it,ft,hn,ie,ge);F.pixelStorei(F.UNPACK_ROW_LENGTH,ui),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Fn),F.pixelStorei(F.UNPACK_SKIP_ROWS,zs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,xn),U===0&&N.generateMipmaps&&F.generateMipmap(wt),It.unbindTexture()},this.copyTextureToTexture3D=function(w,N,H=null,V=null,U=0){return w.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],U=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,H,V,U)},this.initRenderTarget=function(w){Ct.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,It.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Xa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wr=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new R,Ss=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ho=class extends an{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},er,Yr=new R,nr=new R,ir=new R,sr=new Rt,Zr=new Rt,rm=new At,ya=new R,$r=new R,va=new R,gp=new Rt,eh=new Rt,xp=new Rt,qa=class extends ye{constructor(t=new ho){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tr(e,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new Ss(n,3,0,!1)),er.setAttribute("uv",new Ss(n,2,3,!1))}this.geometry=er,this.material=t,this.center=new Rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),rm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ma(ya.set(-.5,-.5,0),ir,o,nr,s,r),Ma($r.set(.5,-.5,0),ir,o,nr,s,r),Ma(va.set(.5,.5,0),ir,o,nr,s,r),gp.set(0,0),eh.set(1,0),xp.set(1,1);let a=t.ray.intersectTriangle(ya,$r,va,!1,Yr);if(a===null&&(Ma($r.set(-.5,.5,0),ir,o,nr,s,r),eh.set(0,1),a=t.ray.intersectTriangle(ya,va,$r,!1,Yr),a===null))return;let c=t.ray.origin.distanceTo(Yr);c<t.near||c>t.far||e.push({distance:c,point:Yr.clone(),uv:Ji.getInterpolation(Yr,ya,$r,va,gp,eh,xp,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ma(i,t,e,n,s,r){sr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*sr.x-s*sr.y,Zr.y=s*sr.x+r*sr.y):Zr.copy(sr),i.copy(t),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(rm)}var _p=new R,yp=new ee,vp=new ee,UM=new R,Mp=new At,ba=new R,nh=new vn,bp=new At,ih=new vr,Ya=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yd,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ba),this.boundingBox.expandByPoint(ba)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ba),this.boundingSphere.expandByPoint(ba)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(s),t.ray.intersectsSphere(nh)!==!1&&(bp.copy(s).invert(),ih.copy(t.ray).applyMatrix4(bp),!(this.boundingBox!==null&&ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ih)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===h0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;yp.fromBufferAttribute(s.attributes.skinIndex,t),vp.fromBufferAttribute(s.attributes.skinWeight,t),_p.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=vp.getComponent(r);if(o!==0){let a=yp.getComponent(r);Mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(UM.copy(_p).applyMatrix4(Mp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},uo=class extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},Za=class extends Ne{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ve,h=Ve,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sp=new At,OM=new At,$a=class i{constructor(t=[],e=[]){this.uuid=Gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:OM;Sp.multiplyMatrices(a,e[r]),Sp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Za(e,t,t,Cn,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ti=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new At,wp=new At,Sa=[],Tp=new In,FM=new At,Kr=new Qt,Jr=new vn,Sn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,FM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Tp.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(Tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Jr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),wp.multiplyMatrices(n,rr),Kr.matrixWorld=wp,Kr.raycast(t,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=r,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(s*this.count),s,this.count,Cu,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fo=class extends an{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ka=new R,Ja=new R,Ep=new At,jr=new vr,wa=new vn,sh=new R,Ap=new R,Er=class extends ye{constructor(t=new Ce,e=new fo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ka.fromBufferAttribute(e,s-1),Ja.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ka.distanceTo(Ja);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;Ep.copy(s).invert(),jr.copy(t.ray).applyMatrix4(Ep);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),v=Ta(this,t,jr,c,p,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Ta(this,t,jr,c,x,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Ta(this,t,jr,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Ta(this,t,jr,c,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ta(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),Ja.fromBufferAttribute(o,r),e.distanceSqToSegment(Ka,Ja,sh,Ap)>n)return;sh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sh);if(!(c<t.near||c>t.far))return{distance:c,point:Ap.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Rp=new R,Cp=new R,ja=class extends Er{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Rp.fromBufferAttribute(e,s),Cp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rp.distanceTo(Cp);t.setAttribute("lineDistance",new _e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qa=class extends Er{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},po=class extends an{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ip=new At,hu=new vr,Ea=new vn,Aa=new R,tc=class extends ye{constructor(t=new Ce,e=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Ip.copy(s).invert(),hu.copy(t.ray).applyMatrix4(Ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Aa.fromBufferAttribute(u,g),Pp(Aa,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Aa.fromBufferAttribute(u,m),Pp(Aa,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pp(i,t,e,n,s,r,o){let a=hu.distanceSqToPoint(i);if(a<e){let c=new R;hu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ec=class extends Ne{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ve,this.minFilter=Ve,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ei=class extends Ne{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},uu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,s=[],r=[],o=[],a=new R,c=new At;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Ou(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ra=new R,rh=new Ou,oh=new Ou,ah=new Ou,nc=class extends uu{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),l=Ra);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),rh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),oh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),ah.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ah.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(rh.calc(c),oh.calc(c),ah.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Ar=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function y(){let _=new R,P=new R,E=0,T=(e-t)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,I=M*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,G=O*c+a,$=Math.sin(G),X=Math.cos(G);P.x=I*$,P.y=-M*n+g,P.z=I*X,u.push(P.x,P.y,P.z),_.set($,T,X).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-M),b.push(m++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=x[b][C],I=x[b+1][C],k=x[b+1][C+1],O=x[b][C+1];(t>0||b!==0)&&(h.push(M,I,O),E+=3),(e>0||b!==r-1)&&(h.push(I,k,O),E+=3)}l.addGroup(p,E,0),p+=E}function v(_){let P=m,E=new Rt,T=new R,C=0,b=_===!0?t:e,M=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let I=m;for(let k=0;k<=s;k++){let G=k/s*c+a,$=Math.cos(G),X=Math.sin(G);T.x=b*X,T.y=g*M,T.z=b*$,u.push(T.x,T.y,T.z),f.push(0,M,0),E.x=$*.5+.5,E.y=X*.5*M+.5,d.push(E.x,E.y),m++}for(let k=0;k<s;k++){let O=P+k,G=I+k;_===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ic=class i extends Ar{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fu=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new R,_=new R,P=new R;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],_),d(e[E+2],P),c(v,_,P,y)}function c(y,v,_,P){let E=P+1,T=[];for(let C=0;C<=E;C++){T[C]=[];let b=y.clone().lerp(_,C/E),M=v.clone().lerp(_,C/E),I=E-C;for(let k=0;k<=I;k++)k===0&&C===E?T[C][k]=b:T[C][k]=b.clone().lerp(M,k/I)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(T[C][M+1]),f(T[C+1][M]),f(T[C][M])):(f(T[C][M+1]),f(T[C+1][M+1]),f(T[C+1][M]))}}function l(y){let v=new R;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new R;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;o.push(_,1-P)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],P=o[y+4],E=Math.max(v,_,P),T=Math.min(v,_,P);E>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new R,v=new R,_=new R,P=new R,E=new Rt,T=new Rt,C=new Rt;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),P.copy(y).add(v).add(_).divideScalar(3);let I=g(P);x(E,M+0,y,I),x(T,M+2,v,I),x(C,M+4,_,I)}}function x(y,v,_,P){P<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var sc=class i extends fu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Rr=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,f=new R,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],P=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,E),(p!==n-1||c<Math.PI)&&d.push(_,P,E)}this.setIndex(d),this.setAttribute("position",new _e(m,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wn=class extends an{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends wn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ai=class extends an{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ca(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function BM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kM(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Lp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function om(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},du=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Md:r=t,a=2*e-n;break;case bd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Md:o=t,c=2*n-e;break;case bd:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+y*o[l+P]+v*o[c+P]+_*o[u+P];return r}},pu=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},mu=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new du(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case _r:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&BM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=_r;var ns=class extends Ln{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=xr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Ln{};rc.prototype.ValueTypeName="color";var Ri=class extends Ln{};Ri.prototype.ValueTypeName="number";var gu=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ue.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ci=class extends Ln{InterpolantFactoryMethodLinear(t){return new gu(this.times,this.values,this.getValueSize(),t)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ln{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=xr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Ln{};Ii.prototype.ValueTypeName="vector";var oc=class{constructor(t="",e=-1,n=[],s=u0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(HM(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=kM(c);c=Lp(c,1,h),l=Lp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];om(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let v=f[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new Ri(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Ii,d+".position",f,"pos",s),n(Ci,d+".quaternion",f,"rot",s),n(Ii,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return rc;case"quaternion":return Ci;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function HM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=zM(i.type);if(i.times===void 0){let e=[],n=[];om(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var ji={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Fu=new xu,Pi=class{constructor(t){this.manager=t!==void 0?t:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},_u=class extends Error{constructor(t,e){super(t),this.response=e}},mo=class extends Pi{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ji.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(xi[t]!==void 0){xi[t].push({onLoad:e,onProgress:n,onError:s});return}xi[t]=[],xi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=xi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,T=h.length;E<T;E++){let C=h[E];C.onProgress&&C.onProgress(P)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(g)}else throw new _u(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ji.add(t,l);let h=xi[t];delete xi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=xi[t];if(h===void 0)throw this.manager.itemError(t),l;delete xi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var yu=class extends Pi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ji.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=co("img");function c(){h(),ji.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ac=class extends Pi{constructor(t){super(t)}load(t,e,n,s){let r=new Ne,o=new yu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Cr=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cc=class extends Cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ch=new At,Dp=new R,Np=new R,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dp),Np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Np),e.updateMatrixWorld(),ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vu=class extends go{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=yr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},lc=class extends Cr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Up=new At,Qr=new R,lh=new R,Mu=class extends go{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qr),lh.copy(n.position),lh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(lh),n.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Up.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Up)}},hc=class extends Cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bu=class extends go{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ss=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var uc=class extends Pi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ji.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ji.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),ji.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});ji.add(t,c),r.manager.itemStart(t)}};var fc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Op(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Op();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Op(){return performance.now()}var Bu="\\[\\]\\.:\\/",VM=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",GM="[^"+Bu.replace("\\.","")+"]",WM=/((?:WC+[\/:])*)/.source.replace("WC",ku),XM=/(WCOD+)?/.source.replace("WCOD",GM),qM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),YM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),ZM=new RegExp("^"+WM+XM+qM+YM+"$"),$M=["material","materials","bones","map"],Su=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(VM,"")}static parseTrackName(t){let e=ZM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$M.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Su;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var en=8,Dn=1.6,Yt=15,KM=[[-200,0,-150],[0,2,-175],[200,6,-150],[285,10,-60],[265,13,60],[180,9,125],[100,4,95],[35,2,150],[60,6,240],[-40,11,285],[-185,8,235],[-265,4,120],[-235,1,10],[-285,0,-85]];function un(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}var Lr=class{constructor(){let t=KM.map(([l,h,u])=>new R(l,h,u));this.curve=new nc(t,!0,"centripetal"),this.length=this.curve.getLength();let e=this.N=Math.round(this.length/1.5);this.seg=this.length/e,this.pts=this.curve.getSpacedPoints(e).slice(0,e),this.tan=[],this.side=[];for(let l=0;l<e;l++){let h=this.pts[(l-1+e)%e],u=this.pts[(l+1)%e],f=new R(u.x-h.x,0,u.z-h.z).normalize();this.tan.push(f),this.side.push(new R(f.z,0,-f.x))}let n=l=>Math.atan2(l.x,l.z);this.curv=[];for(let l=0;l<e;l++){let h=n(this.tan[(l+3)%e])-n(this.tan[(l-3+e)%e]);this.curv.push(Math.atan2(Math.sin(h),Math.cos(h))/(6*this.seg))}this.corner=this.curv.map((l,h)=>{let u=0;for(let f=-14;f<=14;f++)u=Math.max(u,Math.abs(this.curv[(h+f+e)%e]));return un(1/110,1/55,u)});let s=1/0,r=-1/0,o=1/0,a=-1/0,c=1/0;for(let l of this.pts)s=Math.min(s,l.x),r=Math.max(r,l.x),o=Math.min(o,l.z),a=Math.max(a,l.z),c=Math.min(c,l.y);this.bounds={minX:s,maxX:r,minZ:o,maxZ:a},this.cx=(s+r)/2,this.cz=(o+a)/2,this.groundY=c-.6}at(t,e,n=0){let s=this.pts[t],r=this.side[t];return new R(s.x+r.x*e,s.y+n,s.z+r.z*e)}isCurb(t){return this.corner[t]>.3}project(t,e,n=-1){let s=this.N,r=0,o=1/0;if(n>=0)for(let p=-30;p<=30;p++){let y=(n+p+s)%s,v=this.pts[y],_=(v.x-t)**2+(v.z-e)**2;_<o&&(o=_,r=y)}(n<0||o>900)&&({best:r,bd:o}=this.nearestGlobal(t,e));let a=this.pts[r],c=this.tan[r],l=this.side[r],h=t-a.x,u=e-a.z,f=h*c.x+u*c.z,d=h*l.x+u*l.z,m=this.pts[(r+1)%s],x=this.pts[(r-1+s)%s],g=(m.y-x.y)/(2*this.seg);return{i:r,off:d,along:f,y:a.y+g*f,slope:g,t:c,s:l}}nearestGlobal(t,e){let n=this.N,s=0,r=1/0;for(let a=0;a<n;a+=4){let c=this.pts[a],l=(c.x-t)**2+(c.z-e)**2;l<r&&(r=l,s=a)}let o=s;for(let a=-4;a<=4;a++){let c=(o+a+n)%n,l=this.pts[c],h=(l.x-t)**2+(l.z-e)**2;h<r&&(r=h,s=c)}return{best:s,bd:r}}gridPose(t){let e=Math.floor(t/2),n=t%2,s=8+e*9,r=(-Math.round(s/this.seg)%this.N+this.N)%this.N,o=this.tan[r];return{pos:this.at(r,n?3.4:-3.4,0),yaw:Math.atan2(o.x,o.z),i:r}}ranges(t){let e=this.N,n=[],s=-1;for(let r=0;r<=e;r++){let o=r<e&&t(r);o&&s<0&&(s=r),!o&&s>=0&&(n.push([s,r-s]),s=-1)}return n}};var K={skyTop:684e3,skyMid:3120372,skyLow:11132152,cloud:16777215,road:6053734,roadDark:5461597,shoulder:8092798,apron:8685452,pave:13882059,paveDark:12763837,line:16777215,center:16762394,ink:1843760,red:14689838,white:16250092,rail:13226198,railDark:9279392,grass:7320124,grassDark:5215794,grassDry:10730828,verge:8700743,sand:15126419,rock:9667183,rockDark:7562840,snow:16514559,water:1688518,waterDeep:826804,poplar:4165423,poplarLight:6073141,trunk:8016435,pine:2914885,bush:5742902,wallA:15979914,wallB:15774860,wallC:16181968,wallD:15044460,roof:11883066,window:2785175,frame:4481164,door:9065008,dome:1484725,tile:1929144,green:3116878};function JM(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function fn(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ws(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(fn(e,n)*(1-o)+fn(e+1,n)*o)*(1-a)+(fn(e,n+1)*(1-o)+fn(e+1,n+1)*o)*a}var am=new Map;function _c(i){let t=am.get(i);return t||am.set(i,t=new xt(i)),t}var os=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,s,r=1){let o=_c(s);this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]);for(let a=0;a<3;a++)this.c.push(o.r*r,o.g*r,o.b*r)}quad(t,e,n,s,r,o=1){this.tri(t,e,n,r,o),this.tri(t,n,s,r,o)}box(t,e,n,s,r,o,a,c,l=c){let h=t(e,s,o),u=t(n,s,o),f=t(n,s,a),d=t(e,s,a),m=t(e,r,o),x=t(n,r,o),g=t(n,r,a),p=t(e,r,a);this.quad(d,f,g,p,c),this.quad(u,h,m,x,c),this.quad(f,u,x,g,c),this.quad(h,d,p,m,c),this.quad(p,g,x,m,l)}lathe(t,e,n,s,r=0){let o=(a,c)=>{let[l,h]=n[a],u=(c+a%2*r)/e*Math.PI*2;return t(Math.cos(u)*l,h,Math.sin(u)*l)};for(let a=0;a<n.length-1;a++)for(let c=0;c<e;c++){let l=o(a,c),h=o(a,c+1),u=o(a+1,c+1),f=o(a+1,c),d=typeof s=="function"?s(a,c):s;n[a][0]>.001&&this.tri(l,f,h,d),n[a+1][0]>.001&&this.tri(h,f,u,d)}}mesh(t){let e=new Ce;e.setAttribute("position",new _e(this.p,3)),e.setAttribute("color",new _e(this.c,3)),e.computeVertexNormals(),e.computeBoundingSphere();let n=new Qt(e,t);return n.matrixAutoUpdate=!1,n}},cm=14,Dr=2,yc=class{constructor(t,e,n){this.track=t,this.sunDir=n,this.rnd=JM(20261218),this.mat=new Ai({vertexColors:!0}),this.chunks=Array.from({length:cm},()=>new os),this.shade=new os,this.groundY=Math.min(...t.pts.map(o=>o.y))-.6,this.lake={x:-72,z:2,r:92,y:this.groundY-1.2},this.taken=[],this.road(),this.rails(),this.signs(),this.start(),this.lamps(),this.skidArt(),this.bazaar(),this.village(),this.madrasa(),this.rocks(),this.trees();let s=[...this.chunks.map(o=>o.mesh(this.mat)),this.ground()];for(let o of s)o.receiveShadow=!0;e.add(...s,this.water(),this.mountains(),this.sky(),this.clouds());let r=this.shade.mesh(new be({color:1318972,transparent:!0,opacity:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,stencilWrite:!0,stencilFunc:$p,stencilRef:0,stencilZPass:Zp}));r.renderOrder=1,e.add(r),this.chunks=this.shade=null}chunk(t){let e=this.track.N;return this.chunks[Math.floor((t%e+e)%e/e*cm)]}v(t,e,n=0){let s=this.track.N,r=(t%s+s)%s,o=this.track.pts[r],a=this.track.side[r];return[o.x+a.x*e,o.y+n,o.z+a.z*e]}frame(t,e,n=0,s=0){let r=this.track.N,o=(t%r+r)%r,a=this.v(o,e,n),c=this.track.side[o],l=-Math.sign(e)||1,h=Math.cos(s),u=Math.sin(s),f=c.x*l,d=c.z*l,m=f*h+d*u,x=d*h-f*u;return(g,p,y)=>[a[0]+x*g+m*y,a[1]+p,a[2]-m*g+x*y]}free(t,e,n,s=Yt+3){return Math.sqrt(this.track.nearestGlobal(t,e).bd)<s+n?!1:this.taken.every(([r,o,a])=>(r-t)**2+(o-e)**2>(a+n)**2)}paved(t){let e=this.track,n=e.N,s=(t%n+n)%n;if(s<196||s>n-34)return!0;for(let r=-24;r<=24;r+=8)if(e.corner[(s+r+n)%n]>.3)return!0;return!1}curb(t){let e=this.track.N;return this.track.isCurb((t%e+e)%e)}road(){let{N:t}=this.track,e=en,n=en+Dn,s=[-27,-19.5,-Yt-.6,-12.2,-n,-e,-e+.35,-e+.7,-4.25,-4,-.42,-.16,.16,.42,4,4.25,e-.7,e-.35,e,n,12.2,Yt+.6,19.5,27],r=(c,l)=>{let h=Math.abs(c);return h===n&&this.curb(l)?.1:h>26?-5.5:h>19?-.5:h>Yt?-.3:h>n-.01?-.02:0},o=(c,l,h)=>{let u=Math.abs(c);return u>Yt?[u>19.5?K.grassDark:K.grass,.94+fn(l,Math.sign(c)*3)*.12]:u>n&&this.paved(h)?u<12.2?[K.apron,1]:[l%2?K.pave:K.paveDark,1]:u>n?[K.verge,.95+fn(l,Math.sign(c))*.1]:u>e?this.curb(h)?[l%2?K.red:K.white,1]:[K.shoulder,1]:u>e-.7&&u<e-.35?[K.line,1]:u>4&&u<4.25?[l%4<2?K.line:K.road,1]:u>.16&&u<.42?[K.center,1]:[u>1&&u<3.9?K.road:K.roadDark,1]},a=Math.floor(t/Dr);for(let c=0;c<a;c++){let l=c*Dr,h=c===a-1?t:l+Dr,u=this.chunk(l);for(let f=0;f<s.length-1;f++){let d=s[f],m=s[f+1],[x,g]=o((d+m)/2,c,l);u.quad(this.v(l,d,r(d,l)),this.v(h,d,r(d,h)),this.v(h,m,r(m,h)),this.v(l,m,r(m,l)),x,g)}}}rails(){let{N:t}=this.track,e=[[.14,.42],[-.04,.6],[.06,.72],[-.04,.84],[.14,1.02]];for(let n of[-1,1])for(let s=0;s<t;s+=Dr*2){let r=Math.min(t,s+Dr*2),o=this.chunk(s),a=n*Yt,c=this.curb(s)?s/(Dr*2)%2?K.red:K.white:K.rail,l=(h,u,f,d,m,x,g)=>{let p=this.v(s,a+n*h,u),y=this.v(r,a+n*h,u),v=this.v(r,a+n*f,d),_=this.v(s,a+n*f,d);n>0===m?o.quad(p,y,v,_,x,g):o.quad(p,_,v,y,x,g)};for(let h=0;h<e.length-1;h++)l(...e[h],...e[h+1],!0,c,h%2?.8:1);l(.15,.4,.15,1.03,!1,K.railDark,1),o.box(this.frame(s,a+n*.25),-.08,.08,-.6,.95,-.08,.08,K.railDark)}}signs(){let t=this.track;for(let[e,n]of t.ranges(s=>t.corner[s]>.3)){let s=0;for(let a=e;a<e+n;a++)Math.abs(t.curv[a])>Math.abs(s)&&(s=t.curv[a]);let r=s>0,o=r?-1:1;for(let a=0;a<5;a++)this.arrow(e-2+a*8,o*(Yt+2.6),r);for(let a of[-1,1])this.arrow(e-34,a*(Yt+2.2),r);for(let a=0;a<4;a++){let c=this.frame(e-14+a*2,o*(Yt+1.1),-.3);this.chunk(e).lathe(c,8,[[.55,0],[.6,.45],[.6,.85],[.55,1.3],[0,1.32]],l=>l===1?K.white:K.center)}}}arrow(t,e,n){let s=this.track.N,r=(t%s+s)%s,o=this.track.tan[r],a=this.track.side[r],c=this.v(r,e,-.3),l=this.chunk(t),h=-o.x-a.x*Math.sign(e)*.35,u=-o.z-a.z*Math.sign(e)*.35,f=Math.hypot(h,u);h/=f,u/=f;let d=(O,G,$)=>[c[0]+u*O+h*$,c[1]+G,c[2]-h*O+u*$],m=2.1,x=1.7,g=5;this.taken.push([c[0],c[2],2.2]);for(let O of[-m*.72,m*.72])l.box(d,O-.11,O+.11,-.8,g-.2,-.32,-.12,K.railDark);l.box(d,-m,m,x,g,-.1,.06,10134701),l.quad(d(-m+.1,x+.1,.09),d(m-.1,x+.1,.09),d(m-.1,g-.1,.09),d(-m+.1,g-.1,.09),K.white,2);let p=n?-1:1,y=x+.45,v=(O,G)=>d(O*p,y+G,.14),_=(O,G,$,X)=>p>0?l.quad(O,G,$,X,K.red,1.4):l.quad(X,$,G,O,K.red,1.4);_(v(-1.4,0),v(-.75,0),v(-.75,.7),v(-1.4,.7));let P=.05,E=.7,T=1.45,C=.8;for(let O=0;O<4;O++){let G=Math.PI-O*Math.PI/8,$=Math.PI-(O+1)*Math.PI/8,X=Math.cos(G),tt=Math.sin(G),W=Math.cos($),ot=Math.sin($);_(v(P+T*X,E+T*tt),v(P+C*X,E+C*tt),v(P+C*W,E+C*ot),v(P+T*W,E+T*ot))}_(v(P,E+C),v(P+.45,E+C),v(P+.45,E+T),v(P,E+T));let b=v(P+.45,E+C-.4),M=v(P+1.4,E+(C+T)/2),I=v(P+.45,E+T+.4);p>0?l.tri(b,M,I,K.red,1.4):l.tri(I,M,b,K.red,1.4);let k=(O,G)=>this.drop(c[0]+u*O,c[2]-h*O,G);this.shadowPoly([k(-m,x),k(m,x),k(m,g),k(-m,g)])}lamps(){for(let e=8,n=0;e<this.track.N-6;e+=22,n++){let s=n%2?1:-1,r=this.chunk(e),o=this.frame(e,s*(Yt+.9),-.3),a=o(0,0,0);this.taken.push([a[0],a[2],.5]),r.lathe(o,5,[[.16,-.6],[.09,8.4]],K.railDark),r.box(o,-.07,.07,8.4-.12,8.4,0,2.6,K.railDark),r.box(o,-.16,.16,8.4-.3,8.4-.1,2,3.1,K.white)}}skidArt(){let t=this.track,e=this.rnd,n=t.N,s=(r,o,a)=>{for(let c of[-.82,.82])for(let l=0;l<o;l+=2){let h=r+l,u=r+l+2,f=g=>.14*Math.min(1,g/8,(o-g)/8)+.02,d=(g,p)=>this.v(g,p,.05),m=a(l/o)+c,x=a((l+2)/o)+c;this.shadowPoly([d(h,m-f(l)),d(u,x-f(l+2)),d(u,x+f(l+2)),d(h,m+f(l))])}};for(let[r,o]of t.ranges(a=>t.corner[a]>.3)){let a=0;for(let l=r;l<r+o;l++)Math.abs(t.curv[l])>Math.abs(a)&&(a=t.curv[l]);let c=Math.sign(a);for(let l=0;l<3;l++){let h=-c*(2+e()*4.5),u=c*(1+e()*5),f=-c*(1+e()*5),d=Math.floor(e()*26);s(r-22+d,44+Math.floor(e()*26),m=>m<.5?h+(u-h)*un(0,.5,m):u+(f-u)*un(.5,1,m))}}for(let r=0;r<6;r++)s(n-34+r*6,14+Math.floor(e()*10),()=>r%2?3.4:-3.4)}start(){let t=this.chunk(0),e=14,n=(en*2-1.4)/e,s=this.track.tan[0],r=(l,h)=>{let u=this.v(0,h,.03);return[u[0]+s.x*l*n,u[1],u[2]+s.z*l*n]};for(let l=0;l<3;l++)for(let h=0;h<e;h++){let u=-en+.7+h*n;t.quad(r(l,u),r(l+1,u),r(l+1,u+n),r(l,u+n),(l+h)%2?K.ink:K.white)}let o=this.frame(1,1e-4),a=7.4,c=Yt+1.4;for(let l of[-1,1])t.box(o,-.9,.9,-.5,a+2,l*c-.7,l*c+.7,K.red),t.box(o,-1.2,1.2,-.5,1.2,l*c-1,l*c+1,K.white);t.box(o,-.7,.7,a,a+2,-c,c,K.red);for(let l of[-.75,.75])for(let h=0;h<20;h++)for(let u=0;u<2;u++){let f=-7+h*.7,d=a+.3+u*.7,m=(h+u)%2?K.ink:K.white,x=[o(l,d,f),o(l,d,f+.7),o(l,d+.7,f+.7),o(l,d+.7,f)];l>0&&x.reverse(),t.quad(...x,m)}for(let l of[-1,1])this.flag(t,o,0,a+2,l*(c-.2),l>0?K.center:K.dome);for(let l of[-9,-5,5,9])this.flag(t,o,0,a+2,l,K.white);this.startPos=new R(...this.v(0,0))}flag(t,e,n,s,r,o){t.box(e,n-.06,n+.06,s,s+2.6,r-.06,r+.06,K.railDark);let a=e(n,s+2.6,r),c=e(n,s+1.5,r),l=e(n-.4,s+2.1,r+1.9);t.tri(a,c,l,o),t.tri(l,c,a,o)}house(t,e,n,s,r,o,a={}){let c=this.chunk(t),l=this.frame(t,e,-.5,a.turn||0),h=l(0,0,0),u=3.1,f=r*u+.5,d=n/2,m=s/2;if(!this.free(h[0],h[2],Math.max(d,m)*.9,Yt+1))return;if(this.taken.push([h[0],h[2],Math.hypot(d,m)*.8]),c.box(l,-d,d,-4,f,-m,m,o),c.box(l,-d-.08,d+.08,-4,.9,-m-.08,m+.08,12167829),a.gable){let y=f+s*.28,v=f-.05,_=l(-d-.5,v,m+.5),P=l(d+.5,v,m+.5),E=l(d+.5,v,-m-.5),T=l(-d-.5,v,-m-.5),C=l(-d-.5,y,0),b=l(d+.5,y,0);c.quad(_,P,b,C,a.roof||K.roof),c.quad(E,T,C,b,a.roof||K.roof),c.tri(P,E,b,o),c.tri(T,_,C,o),c.quad(P,_,T,E,9071184)}else c.box(l,-d-.35,d+.35,f,f+.45,-m-.35,m+.35,a.roof||K.frame,13616820);let x=(p,y,v,_,P,E)=>{let T=(C,b,M)=>c.quad(p(y-_/2-C,v-C,b),p(y+_/2+C,v-C,b),p(y+_/2+C,v+P+C,b),p(y-_/2-C,v+P+C,b),M);T(.16,.06,K.frame),T(0,.12,E)};[[(p,y,v)=>l(p,y,m+v),n],[(p,y,v)=>l(d+v,y,-p),s],[(p,y,v)=>l(-d-v,y,p),s]].forEach(([p,y],v)=>{let _=Math.max(1,Math.floor(y/3));for(let P=0;P<_;P++)for(let E=0;E<r;E++){let T=(P-(_-1)/2)*(y/_);v===0&&E===0&&P===_>>1?x(p,T,.95,1.4,1.9,K.door):x(p,T,1.35+E*u,1.2,1.4,fn(P+t,E)>.8?9426656:K.window)}}),this.shadowBox(l,d,m,f)}stall(t,e,n){let s=this.chunk(t),r=this.frame(t,e,-.4),o=r(0,0,0);if(!this.free(o[0],o[2],1.2,Yt+.6))return;this.taken.push([o[0],o[2],2.6]);let a=2.6,c=1.6;for(let f of[-a,a])for(let d of[-c,c])s.box(r,f-.07,f+.07,-1,d>0?2.5:3.2,d-.07,d+.07,K.trunk);let l=8,h=(a*2+.6)/l;for(let f=0;f<l;f++){let d=-a-.3+f*h,m=f%2?K.white:n,x=r(d,2.45,c+.6),g=r(d+h,2.45,c+.6),p=r(d+h,3.3,-c-.2),y=r(d,3.3,-c-.2);s.quad(x,g,p,y,m),s.quad(y,p,g,x,m,.6),s.quad(r(d,2.1,c+.62),r(d+h,2.1,c+.62),g,x,m)}s.box(r,-a,a,-1,1,.3,c,12157512,9067568);let u=[15763996,K.red,16043807,7058734,8138618];for(let f=0;f<5;f++){let d=-a+.55+f*1.02;s.lathe((m,x,g)=>r(d+m,1+x,.95+g),6,[[.46,0],[.34,.25],[0,.42]],u[(f+t)%5])}this.shadowBox(r,a,c,2.9)}bazaar(){let t=[K.wallA,K.wallB,K.wallC,K.wallD],e=[K.red,K.dome,K.center,K.green],n=this.rnd;this.taken.push([...this.madrasaAt(),27]);for(let r of[-1,1]){let o=r>0?1:0;for(let a=14,c=0;a<190;a+=9,c++)this.house(a,r*(Yt+12),11+n()*2,9,1+Math.floor(n()*3),t[(c+o*2)%4],{gable:n()>.6,roof:n()>.5?K.roof:K.frame});for(let a=20,c=0;a<180;a+=6,c++)c%4!==3&&this.stall(a,r*(Yt+3.2),e[(c+o)%4])}let s=[K.red,K.center,K.white,K.dome,K.green];for(let r of[34,62,90,118,146]){let o=this.chunk(r),a=22,c=Yt+1,l=this.frame(r,1e-4);for(let u of[-1,1])o.box(l,-.12,.12,-.8,8,u*c-.12,u*c+.12,K.trunk);let h=u=>{let f=u/a*2-1;return[f*c,6.3+f*f*1.6]};for(let u=0;u<a;u++){let[f,d]=h(u),[m,x]=h(u+1),g=l(0,d,f),p=l(0,x,m),y=l(0,(d+x)/2-1,(f+m)/2);o.tri(g,y,p,s[u%5]),o.tri(p,y,g,s[u%5])}}}village(){let t=[K.wallC,K.wallA,K.wallD,K.wallB],e=this.rnd;for(let[n,s,r]of[[405,490,15],[520,600,16],[700,800,19],[980,1060,18]])for(let o=n,a=0;o<s;o+=r,a++)for(let c of[-1,1])e()>.78||this.house(o+Math.floor(e()*5),c*(Yt+11+e()*7),8+e()*4,7+e()*2,e()>.45?2:1,t[(a+(c>0?1:0))%4],{gable:e()>.3,turn:(e()-.5)*.3})}madrasaAt(){let t=this.v(150,-(Yt+34));return[t[0],t[2]]}madrasa(){let t=this.chunk(150),e=this.frame(150,-(Yt+34),-1.2),n=15784358,s=14270604,r=1200254;t.box(e,-21,21,-5,9,-9,7,n,s),t.box(e,-21.3,21.3,8.6,9.8,-9.3,7.3,K.tile,s),t.box(e,-8,8,-5,18,-5,8.5,n,s),t.box(e,-8.3,8.3,17,18.6,-5.3,8.8,K.tile,s);let o=(c,l,h,u,f)=>{let d=[[-l,0],[l,0],[l,h*.55],[l*.8,h*.76],[l*.4,h*.92],[0,h],[-l*.4,h*.92],[-l*.8,h*.76],[-l,h*.55]].map(([m,x])=>e(c+m,x,u));for(let m=1;m<d.length-1;m++)t.tri(d[0],d[m],d[m+1],f)};t.quad(e(-6.8,0,8.6),e(6.8,0,8.6),e(6.8,16,8.6),e(-6.8,16,8.6),K.tile),o(0,5.6,14.6,8.72,K.center),o(0,5.1,14,8.84,r),o(0,2,5,8.96,K.door);for(let c of[-17,-12.5,12.5,17])o(c,1.75,6.8,7.12,K.tile),o(c,1.4,6.2,7.24,r);let a=(c,l,h,u)=>{let f=(d,m,x)=>e(c+d,h+m,l+x);t.lathe(f,12,[[u*.92,-2],[u*.92,1.4]],(d,m)=>m%2?K.tile:n),t.lathe(f,12,[[u,1.4],[u*1.08,3],[u*.98,u*.75+1],[u*.66,u*1.1+1],[u*.25,u*1.36+1],[0,u*1.5+1]],(d,m)=>m%2?K.dome:2079172),t.lathe(f,4,[[.16,u*1.45+1],[.05,u*1.5+4]],K.center)};a(0,-3,19.5,6.4),a(-15,-1,10.5,3.6),a(15,-1,10.5,3.6);for(let c of[-24,24]){let l=(h,u,f)=>e(c+h,u,4+f);t.lathe(l,8,[[2.1,-5],[1.7,10],[1.5,23]],(h,u)=>(h+u)%2?n:14926984),t.lathe(l,8,[[1.5,23],[2.2,24],[2.2,25],[1.4,25.2],[1.4,27.4]],h=>h<3?K.tile:n),t.lathe(l,8,[[1.7,27.4],[1.3,29.2],[0,31]],K.dome)}}rocks(){let t=this.track,e=this.rnd,n=(s,r,o)=>{let a=this.v(s,r),c=a[0],l=a[2];if(!this.free(c,l,o*1.15,Yt+1.5))return;this.taken.push([c,l,o*.8]);let h=a[1]-1.5-o*.15,u=e()*9,f=o*(.9+e()*.9),d=(m,x,g)=>{let p=.82+ws(m*.9+u,g*.9+x)*.4;return[c+m*p,h+x,l+g*p]};this.chunk(s).lathe(d,7,[[o,-3],[o*.95,f*.35],[o*.7,f*.75],[o*.3,f],[0,f*1.02]],(m,x)=>m>1?K.grass:(m+x)%2?K.rock:K.rockDark,.5)};for(let[s,r]of[[215,390],[600,700],[820,960],[1070,1150]])for(let o=s;o<r;o+=5)e()>.25&&n(o,Yt+8+e()*5,4+e()*5);for(let s=0;s<t.N;s+=23)n(s,(e()>.5?1:-1)*(Yt+8+e()*14),1.6+e()*2)}trees(){let t=this.rnd;for(let[e,n,s]of[[195,400,[-1]],[400,490,[1,-1]],[560,660,[1]],[700,960,[-1,1]],[1070,1185,[1,-1]]])for(let r=e;r<n;r+=7)for(let o of s)t()>.12&&this.tree(r,o*(Yt+3.6+t()*1.2),"poplar",9+t()*5);for(let e=0;e<this.track.N;e+=5)for(let n of[-1,1]){if(t()>.55)continue;let s=t();this.tree(e,n*(Yt+5+t()*t()*70),s<.35?"pine":s<.6?"poplar":s<.8?"round":"bush",5+t()*5)}}tree(t,e,n,s){let[r,,o]=this.v(t,e),a=this.rnd,c=this.lake;if(!this.free(r,o,n==="bush"?.8:1.1,Yt+1.2)||Math.hypot(r-c.x,o-c.z)<c.r+14)return;this.taken.push([r,o,1]);let l=this.height(r,o),h=this.chunk(t),u=a()*6.28,f=Math.cos(u),d=Math.sin(u),m=(g,p,y)=>[r+g*f-y*d,l+p,o+g*d+y*f];if(n==="bush"){let g=.9+a()*.9;h.lathe(m,6,[[g,-.3],[g*1.15,g*.55],[g*.6,g*1.25],[0,g*1.4]],(p,y)=>y%2?K.bush:K.grassDark,.5);return}h.lathe(m,5,[[.34,-1],[.26,s*.3]],K.trunk);let x;if(n==="poplar"){let g=a()>.5?K.poplar:K.poplarLight;x=s*.1,h.lathe(m,6,[[x*.45,s*.12],[x,s*.3],[x*1.02,s*.52],[x*.7,s*.78],[0,s]],(p,y)=>(p+y)%3?g:K.poplar,.5)}else if(n==="pine"){x=s*.24;for(let g=0;g<3;g++)h.lathe(m,6,[[.1,s*(.24+g*.23)],[x*(1-g*.26),s*(.2+g*.23)],[0,s*(.56+g*.22)]],g%2?3443280:K.pine)}else x=s*.34,h.lathe(m,7,[[x*.55,s*.28],[x,s*.5],[x*.85,s*.78],[x*.4,s*.97],[0,s]],(g,p)=>(g+p)%2?K.bush:K.poplarLight,.5);this.shadowTree(r,o,x,s)}drop(t,e,n){let s=this.sunDir,r=n/s.y,o=t-s.x*r,a=e-s.z*r,c=this.track.project(o,a),l=Math.abs(c.off);if(l>19)return null;let h=l>en+Dn?Math.min(.3,(l-en-Dn)/6*.28):0;return[o,c.y-h+.07,a]}shadowPoly(t){if(t.some(n=>!n))return;let e=[0,0,0];for(let n of t)n.forEach((s,r)=>e[r]+=s/t.length);for(let n=0;n<t.length;n++){let s=t[n],r=t[(n+1)%t.length];(s[2]-e[2])*(r[0]-e[0])-(s[0]-e[0])*(r[2]-e[2])>0?this.shade.tri(e,s,r,16777215):this.shade.tri(e,r,s,16777215)}}shadowTree(t,e,n,s){let r=this.sunDir,o=Math.hypot(r.x,r.z),a=-r.z/o*n,c=r.x/o*n,l=[[.12,.45],[.3,1],[.52,1.02],[.78,.7],[1,.05]],h=([u,f],d)=>this.drop(t+a*f*d,e+c*f*d,s*u);for(let u=0;u<l.length-1;u++)this.shadowPoly([h(l[u],1),h(l[u+1],1),h(l[u+1],-1),h(l[u],-1)])}shadowBox(t,e,n,s){for(let[r,o]of[[[-e,n],[e,n]],[[e,n],[e,-n]],[[-e,-n],[-e,n]]])for(let a=0;a<5;a++)for(let c=0;c<3;c++){let l=(m,x)=>{let g=t(r[0]+(o[0]-r[0])*m,0,r[1]+(o[1]-r[1])*m);return this.drop(g[0],g[2],x)},h=c/3,u=(c+1)/3,f=s*a/5,d=s*(a+1)/5;this.shadowPoly([l(h,f),l(u,f),l(u,d),l(h,d)])}}inside(t,e){let n=this.track.pts,s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let a=n[r],c=n[o];a.z>e!=c.z>e&&t<(c.x-a.x)*(e-a.z)/(c.z-a.z)+a.x&&(s=!s)}return s}terrain(t,e){let{best:n,bd:s}=this.track.nearestGlobal(t,e),r=Math.sqrt(s),o=this.lake,a=this.groundY+ws(t*.02,e*.02)*5;this.inside(t,e)||(a+=un(50,330,r)*(46+ws(t*.011+5,e*.011)*60));let c=Math.hypot(t-o.x,e-o.z)-(o.r+(ws(t*.03,e*.03)-.5)*34),l=un(-6,45,c);a=a*l+(o.y+1.6)*(1-l)-(1-un(-14,8,c))*6;let h=un(Yt+14,Yt+62,r);return(this.track.pts[n].y-3.2)*(1-h)+a*h}height(t,e){let n=this.track.project(t,e),s=Math.abs(n.off),r=s>27?-99:n.y-(s<19.5?.45:.5+(s-19.5)/7.5*5);return Math.max(r,this.terrain(t,e)-.5)}ground(){let t=new os,e=18,n=48,s=this.track.cx-n*e/2,r=this.track.cz-n*e/2,o=[],a=this.lake;for(let l=0;l<=n;l++)for(let h=0;h<=n;h++){let u=s+h*e+(fn(h,l)-.5)*e*.5,f=r+l*e+(fn(l,h+7)-.5)*e*.5;o.push([u,this.terrain(u,f),f])}let c=(l,h,u)=>{let f=(l[1]+h[1]+u[1])/3,d=(l[0]+h[0]+u[0])/3,m=(l[2]+h[2]+u[2])/3,x=Math.max(l[1],h[1],u[1])-Math.min(l[1],h[1],u[1]),g=ws(d*.025+3,m*.025),p=g>.66?K.grassDry:g>.42?K.grass:K.grassDark;Math.hypot(d-a.x,m-a.z)<a.r+40&&f<a.y+2?p=K.sand:x>13&&(p=fn(d,m)>.5?K.rock:K.rockDark),t.tri(l,h,u,p)};for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=l*(n+1)+h,f=o[u],d=o[u+1],m=o[u+n+2],x=o[u+n+1];(h+l)%2?(c(f,x,d),c(d,x,m)):(c(f,x,m),c(f,m,d))}return t.mesh(this.mat)}water(){let t=new os,e=this.lake,n=26,s=[0,.35,.62,.84,1],r=(o,a)=>{let c=a%n/n*6.2832+o%2*.12,l=s[o]*(e.r+26);return[e.x+Math.cos(c)*l,e.y+(o&&o<4?(fn(a%n,o)-.5)*.5:0),e.z+Math.sin(c)*l]};for(let o=0;o<s.length-1;o++)for(let a=0;a<n;a++){let c=l=>fn(a+l*31,o)>.5?K.water:o<2?K.waterDeep:2872015;t.tri(r(o,a),r(o+1,a+1),r(o+1,a),c(0)),o&&t.tri(r(o,a),r(o,a+1),r(o+1,a+1),c(1))}return t.mesh(this.mat)}mountains(){let t=new os,e=84,{cx:n,cz:s}=this.track,r=[372,450,550,670,820,1e3],o=[-60,66,132,176,96,-20],a=[0,.22,.62,1,.3,0],c=[[-.1,.24,290],[.9,.12,120],[1.75,.16,190],[2.6,.13,130],[3.6,.17,210],[4.5,.12,120],[5.4,.14,160]],l=(u,f)=>{let d=f%e,m=(d+u%2*.5)/e*6.2832,x=r[u]*(.96+fn(d,u)*.08),g=o[u]*(.45+ws(d*.55,u*.9+2)*1.05);for(let[p,y,v]of c)g+=v*a[u]*Math.max(0,1-Math.abs(Math.atan2(Math.sin(m-p),Math.cos(m-p)))/y);return[n+Math.cos(m)*x,this.groundY+g,s+Math.sin(m)*x]},h=(u,f,d)=>{let m=(u[1]+f[1]+d[1])/3+(fn(u[0],f[2])-.5)*44;t.tri(u,f,d,m>205?K.snow:m>150?9410477:m>92?K.rock:m>62?8231498:K.grassDark)};for(let u=0;u<r.length-1;u++)for(let f=0;f<e;f++){let d=l(u,f),m=l(u,f+1),x=l(u+1,f+1),g=l(u+1,f);u%2?(h(d,m,x),h(d,x,g)):(h(d,m,g),h(m,x,g))}return t.mesh(this.mat)}sky(){let t=new Rr(2400,24,14),e=t.attributes.position,n=[],s=new xt,r=_c(K.skyTop),o=_c(K.skyMid),a=_c(K.skyLow);for(let l=0;l<e.count;l++){let h=e.getY(l)/2400;h<.25?s.copy(a).lerp(o,un(0,.25,h)):s.copy(o).lerp(r,un(.25,.75,h)),n.push(s.r,s.g,s.b)}t.setAttribute("color",new _e(n,3));let c=new Qt(t,new be({vertexColors:!0,side:je,fog:!1,depthWrite:!1}));return c.position.set(this.track.cx,0,this.track.cz),c.renderOrder=-10,c.frustumCulled=!1,c}clouds(){let t=new os,e=this.rnd,{cx:n,cz:s}=this.track;for(let r=0;r<15;r++){let o=r/15*6.2832+e()*.3,a=900+e()*500,c=n+Math.cos(o)*a,l=s+Math.sin(o)*a,h=330+e()*260,u=50+e()*60;for(let f=-1;f<=1;f++){let d=u*(f?.62:1),m=-Math.sin(o)*f*u*1.05,x=Math.cos(o)*f*u*1.05,g=e()*9,p=(y,v,_)=>{let P=.8+ws(y*.05+g,_*.05)*.5;return[c+m+y*P,h+v,l+x+_*P]};t.lathe(p,7,[[0,-d*.16],[d*.85,-d*.12],[d,d*.12],[d*.6,d*.46],[0,d*.58]],K.cloud,.5)}}return t.mesh(new Ai({vertexColors:!0,fog:!1,emissive:12570848,emissiveIntensity:.75}))}};var as={launch:15,power:420,air:.00134,nitro:27,nitroTop:105,brake:36,shift:.13},Ts=[0,13,24,36,48,59,90],Nr=1.2,jM=1.02;function Mc(i,t){let e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>21)return null;let s=Math.sin(i.yaw),r=Math.cos(i.yaw),o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=f=>Math.min(Nr,Math.max(-Nr,f)),l=null,h=(f,d)=>{let m=e+s*f-o*d,x=n+r*f-a*d,g=Math.hypot(m,x);(!l||g<l.d)&&(l={d:g,x:m,z:x})};for(let f of[Nr,-Nr])h(f,c((e+s*f)*o+(n+r*f)*a));for(let f of[Nr,-Nr])h(c((o*f-e)*s+(a*f-n)*r),f);let u=jM*2-l.d;if(u<=0)return null;if(l.d<.05){let f=Math.hypot(e,n)||1;return{depth:u,nx:e/f||1,nz:n/f}}return{depth:u,nx:l.x/l.d,nz:l.z/l.d}}var vc={side:33,downforce:.27},zu={sport:{v:1.05,a:1.02,g:.99,n:.95},coupe:{v:1.02,a:1,g:.99,n:1},hatch:{v:.97,a:1.04,g:1.05,n:.96},sedan:{v:1.01,a:.97,g:1,n:1.04},jeep:{v:.96,a:1.05,g:1,n:1},bus:{v:.95,a:.98,g:1.03,n:1.06},police:{v:1.03,a:1.03,g:.98,n:.97}},bc={v:1,a:1,g:1,n:1},Sc=i=>Math.min(as.launch,as.power/Math.max(1,i)),wc=i=>as.air*i*i,Hu=i=>as.nitro*Math.min(1,Math.max(0,(as.nitroTop-i)/25)),lm=i=>vc.side+vc.downforce*i,Tc=i=>{let t=Math.max(1e-4,Math.abs(i)),e=vc.downforce;return(e+Math.sqrt(e*e+4*t*vc.side))/(2*t)};function Vu(i,t){if(t===Yp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===_o||t===mc){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===_o)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Ec=class extends Pi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new $u(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new hf(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(t);o=ss.resolveURL(l,this.path)}else o=ss.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new mo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===pm){try{o[Xt.KHR_BINARY_GLTF]=new uf(t)}catch(u){s&&s(u);return}r=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _f(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Xt.KHR_MATERIALS_UNLIT:o[u]=new Yu;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ff(r,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[u]=new df;break;case Xt.KHR_MESH_QUANTIZATION:o[u]=new pf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function QM(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(t){this.parser=t,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new xt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],tn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ir(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new hc(h),l.distance=u;break;case"spot":l=new lc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Li(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Yu=class{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return be}extendParams(t,e,n){let s=[];t.color=new xt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],tn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Me))}return Promise.all(s)}},Zu=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},$u=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Rt(a,a)}return Promise.all(r)}},Ku=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ju=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ju=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new xt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Me)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qu=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},tf=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new xt().setRGB(a[0],a[1],a[2],tn),Promise.all(r)}},ef=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nf=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new xt().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Me)),Promise.all(r)}},sf=class{constructor(t){this.parser=t,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},rf=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},of=class{constructor(t){this.parser=t,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},af=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},cf=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},lf=class{constructor(t){this.name=Xt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},hf=class{constructor(t){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Nn.TRIANGLES&&l.mode!==Nn.TRIANGLE_STRIP&&l.mode!==Nn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new At,g=new R,p=new Ue,y=new R(1,1,1),v=new Sn(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let P=c[_];v.instanceColor=new Ti(P.array,P.itemSize,P.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);ye.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},pm="glTF",vo=12,hm={JSON:1313821514,BIN:5130562},uf=class{constructor(t){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==pm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-vo,r=new DataView(t,vo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===hm.JSON){let l=new Uint8Array(t,vo+o,a);this.content=n.decode(l)}else if(c===hm.BIN){let l=vo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ff=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=gf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=gf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Ur[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,tn,f)})})}},df=class{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},pf=class{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}},Ac=class extends es{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,v=p-f+u;for(let _=0;_!==a;_++){let P=o[x+_+a],E=o[x+_+c]*h,T=o[m+_+a],C=o[m+_]*h;r[_]=y*P+v*E+g*T+p*C}return r}},tb=new Ue,mf=class extends Ac{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return tb.fromArray(r).normalize().toArray(r),r}},Nn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},um={9728:Ve,9729:Je,9984:Tu,9985:no,9986:or,9987:jn},fm={33071:vi,33648:oo,10497:Ms},Gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eb={CUBICSPLINE:void 0,LINEAR:_r,STEP:xr},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),i.DefaultMaterial}function Es(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Li(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ib(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function sb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rb(i){let t,e=i.extensions&&i.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xu(e.attributes):t=i.indices+":"+Xu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Xu(i.targets[n]);return t}function Xu(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function xf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ob(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ab=new At,_f=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new QM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ac(this.options.manager):this.textureLoader=new uc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Es(r,a,s),Li(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Gu[s.type],a=Ur[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new De(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Gu[s.type],l=Ur[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=e.cache.get(y);v||(x=new l(a,p*d,s.count*d/h),v=new Tr(x,d/h),e.cache.add(y,v)),g=new Ss(v,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new De(x,c,m);if(s.sparse!==void 0){let p=Gu.SCALAR,y=Ur[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,P=new y(o[1],v,s.sparse.count*p),E=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new De(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,C=P.length;T<C;T++){let b=P[T];if(g.setX(b,E[T*c]),c>=2&&g.setY(b,E[T*c+1]),c>=3&&g.setZ(b,E[T*c+2]),c>=4&&g.setW(b,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=um[f.magFilter]||Je,h.minFilter=um[f.minFilter]||jn,h.wrapS=fm[f.wrapS]||Ms,h.wrapT=fm[f.wrapT]||Ms,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ve&&h.minFilter!==Je,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(x){let g=new Ne(x);g.needsUpdate=!0,f(g)}),e.load(ss.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Li(u,o),u.userData.mimeType=o.mimeType||ob(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new po,an.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fo,an.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return wn}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[Xt.KHR_MATERIALS_UNLIT]){let u=s[Xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],tn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Me)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=on);let h=r.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==be&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Rt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==be&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==be){let u=r.emissiveFactor;a.emissive=new xt().setRGB(u[0],u[1],u[2],tn)}return r.emissiveTexture!==void 0&&o!==be&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Me)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Li(u,r),e.associations.set(u,{materials:t}),r.extensions&&Es(s,u,r),u})}createUniqueName(t){let e=de.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return dm(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=rb(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=dm(new Ce,l,e),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?nb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,y=l[d];if(g.mode===Nn.TRIANGLES||g.mode===Nn.TRIANGLE_STRIP||g.mode===Nn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ya(x,y):new Qt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Nn.TRIANGLE_STRIP?p.geometry=Vu(p.geometry,mc):g.mode===Nn.TRIANGLE_FAN&&(p.geometry=Vu(p.geometry,_o));else if(g.mode===Nn.LINES)p=new ja(x,y);else if(g.mode===Nn.LINE_STRIP)p=new Er(x,y);else if(g.mode===Nn.LINE_LOOP)p=new Qa(x,y);else if(g.mode===Nn.POINTS)p=new tc(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&sb(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Li(p,r),g.extensions&&Es(s,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Es(s,u[0],r),u[0];let f=new Le;r.extensions&&Es(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Pe(Ge.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Sr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Li(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new At;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new $a(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,v=f.length;y<v;y++){let _=f[y],P=d[y],E=m[y],T=x[y],C=g[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let b=n._createAnimationTracks(_,P,E,T,C);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new oc(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ab)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new uo:l.length>1?h=new Le:l.length===1?h=l[0]:h=new ye,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Li(h,r),r.extensions&&Es(n,h,r),r.matrix!==void 0){let u=new At;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Le;n.name&&(r.name=s.createUniqueName(n.name)),Li(r,n),n.extensions&&Es(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof an||f instanceof Ne)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];cs[r.path]===cs.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(cs[r.path]){case cs.weights:l=Ri;break;case cs.rotation:l=Ci;break;case cs.position:case cs.scale:l=Ii;break;default:n.itemSize===1?l=Ri:l=Ii;break}let h=s.interpolation!==void 0?eb[s.interpolation]:_r,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+cs[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=xf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Ci?mf:Ac;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cb(i,t,e){let n=t.attributes,s=new In;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),a.normalized){let h=xf(Ur[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=xf(Ur[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function dm(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=gf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return qt.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qt.workingColorSpace}" not supported.`),Li(i,t),cb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?ib(i,t.targets,e):i})}var gm=.52,xm=.112,Cc=.5,mm=.25,Ic=.5,Lc=["01","02","03","04","05","06","07","08","09"],lb="#f8c300",Rc='"Bahnschrift", "DIN Alternate", "Arial Narrow", Arial, sans-serif',hb=/[^A-Z]/g;function Mo(i){if(i=i&&typeof i=="object"?i:{},i.style==="custom")return{style:"custom",text:String(i.text??"").toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").replace(/\s+/g," ").trim().slice(0,9)||"NITRO"};let t=String(i.num??"").replace(/\D/g,"").slice(0,4).padStart(4,"0"),e=String(i.ser??"").toUpperCase().replace(hb,"").slice(0,2).padEnd(2,"A"),n=Lc.includes(i.reg)?i.reg:"01";return{style:"tj",num:t,ser:e,reg:n}}function bo(){let i="ABCEHKMOPTXY",t=e=>Math.floor(Math.random()*e);return{style:"tj",num:String(1e3+t(9e3)),ser:i[t(i.length)]+i[t(i.length)],reg:Lc[t(5)]}}function Dc(i){return["wave","emblem","none"].includes(i)?i:"wave"}function ub(i,t,e,n){i.beginPath();for(let s=0;s<10;s++){let r=-Math.PI/2+s*Math.PI/5,o=s%2?n*.42:n;i.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}i.closePath(),i.fill()}function _m(i,t,e,n,s){let r=s*2/7,o=s*3/7;i.fillStyle="#cc0000",i.fillRect(t,e,n,r),i.fillStyle="#ffffff",i.fillRect(t,e+r,n,o),i.fillStyle="#006600",i.fillRect(t,e+r+o,n,s-r-o);let a=t+n/2,c=o,l=c*.36,h=e+r+c*.78;i.fillStyle=lb,i.fillRect(a-l/2,h-c*.07,l,c*.07);for(let[d,m]of[[0,.11],[-.12,.075],[.12,.075]])i.beginPath(),i.arc(a+d*c,h-c*.08,m*c,Math.PI,0),i.fill(),i.beginPath(),i.arc(a+d*c,h-c*.08-m*c-c*.025,c*.022,0,Math.PI*2),i.fill();let u=h+c*.02,f=c*.5;for(let d=0;d<7;d++){let m=-Math.PI/2+(d-3)*.33;ub(i,a+Math.cos(m)*f,u+Math.sin(m)*f,c*.062)}}function Nc(i,t){let e=Mo(t),n=i.getContext("2d"),s=i.width,r=i.height;return n.clearRect(0,0,s,r),n.fillStyle="#f7f7f4",n.beginPath(),n.roundRect(3,3,s-6,r-6,12),n.fill(),n.lineWidth=5,n.strokeStyle="#111",n.stroke(),n.fillStyle="#111",n.textBaseline="middle",n.textAlign="center",e.style==="custom"?(n.font=`700 74px ${Rc}`,n.fillText(e.text,s/2,r/2+3,s-40),e):(_m(n,14,14,70,40),n.strokeStyle="#333",n.lineWidth=1.5,n.strokeRect(14,14,70,40),n.fillStyle="#0a2a7a",n.font=`700 32px ${Rc}`,n.fillText("TJ",49,80),n.fillStyle="#111",n.font=`700 80px ${Rc}`,n.fillText(`${e.num} ${e.ser}`,252,r/2+4,300),n.fillRect(410,12,3,r-24),n.font=`700 64px ${Rc}`,n.fillText(e.reg,462,r/2+4),e)}var ym=new bn(gm,xm),vm=new Mn(gm+.02,xm+.02,.012),Mm=new wn({color:723723,roughness:.6,metalness:0});function fb(i){let t=document.createElement("canvas");t.width=512,t.height=112;let e=new Ei(t);e.colorSpace=Me,e.anisotropy=4;let n=new wn({map:e,roughness:.38,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=()=>{let o=new Le,a=new Qt(vm,Mm);a.position.z=-.008;let c=new Qt(ym,n);return o.add(a,c),o},r={front:s(),rear:s(),set(o){r.value=Nc(t,o),e.needsUpdate=!0}};return r.set(i),r}var As=null;function bm(){if(As)return As;let i=document.createElement("canvas");return i.width=512,i.height=256,_m(i.getContext("2d"),0,0,512,256),As=new Ei(i),As.colorSpace=Me,As.anisotropy=4,As.userData.shared=!0,As}var Sm=new bn(Cc,mm,20,6).translate(Cc/2,-mm/2,0),wm=new Ar(.011,.013,Ic,8).translate(0,Ic/2,0),Tm=new Rr(.022,10,8),Em=new Ar(.035,.045,.04,12),Pc=new wn({color:13225686,metalness:0,roughness:.5}),Am=new wn({color:16302848,metalness:0,roughness:.5}),Rm=new bn(.3,.15),Cm=new Mn(.32,.17,.014),Im=[ym,vm,Mm,Sm,wm,Tm,Em,Pc,Am,Rm,Cm];function db(i){let t={uTime:{value:0},uAmp:{value:.02},uStretch:{value:0},uFreq:{value:4}},e=new wn({map:bm(),side:on,roughness:.62,metalness:0});e.onBeforeCompile=l=>{Object.assign(l.uniforms,t),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime, uAmp, uStretch, uFreq;`).replace("#include <beginnormal_vertex>",`float fk = position.x / ${Cc.toFixed(3)};
         float ph = position.x * 13.0 - uTime * uFreq + position.y * 3.0;
         float dz = cos(ph) * 13.0 * uAmp * fk + sin(ph) * uAmp / ${Cc.toFixed(3)};
         vec3 objectNormal = normalize(vec3(-dz, 0.0, 1.0));
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`).replace("#include <begin_vertex>",`vec3 transformed = position;
         transformed.z += sin(ph) * uAmp * fk;
         // \u0431\u0435\u0437 \u0432\u0435\u0442\u0440\u0430 \u043F\u043E\u043B\u043E\u0442\u043D\u043E \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442 \u0432\u043D\u0438\u0437, \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0430\u0434
         float hang = 1.0 - uStretch;
         transformed.y -= position.x * hang * 0.85;
         transformed.x *= mix(0.55, 1.0, uStretch);`)};let n=new Le,s=new Qt(wm,Pc),r=new Qt(Tm,Am);r.position.y=Ic+.015;let o=new Qt(Em,Pc),a=new Qt(Sm,e);a.position.set(.012,Ic-.01,0),a.rotation.y=Math.PI/2,a.castShadow=!i,s.castShadow=!0,n.add(o,s,r,a);let c=0;return{object:n,update(l,h){let u=Math.abs(h);c+=(Math.min(1,u/18)-c)*Math.min(1,l*2.5),t.uStretch.value=c,t.uAmp.value=.012+c*.045,t.uFreq.value=3+u*.32,t.uTime.value+=l},dispose(){e.dispose()}}}function pb(){let i=new Le,t=new Qt(Cm,Pc);t.position.z=-.004;let e=new Qt(Rm,new wn({map:bm(),roughness:.25,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return e.position.z=.0045,i.add(t,e),{object:i,update(){},dispose(){e.material.dispose()}}}function Pm(i,t,e){let n=fb(t.plate),s=(a,c,l)=>{a.position.copy(c.pos),a.rotation.set(c.rotX||0,l?Math.PI:0,0),i.body.add(a)};e.plateF&&s(n.front,e.plateF,!1),e.plateR&&s(n.rear,e.plateR,!0),i.plates=n,i.setPlate=a=>n.set(a);let r=Dc(t.flag),o=null;if(r==="wave"&&e.flagWave)o=db(t.lowQuality),o.object.position.copy(e.flagWave);else if(r==="emblem"&&e.emblem){o=pb();let{pos:a,normal:c}=e.emblem;o.object.position.copy(a),o.object.lookAt(a.clone().add(c))}return o&&i.body.add(o.object),i.flag=o,i}function Lm(i){let t=i.getCenter(new R),e=i.max.y-i.min.y;return{plateF:{pos:new R(t.x,i.min.y+e*.28,i.max.z+.02)},plateR:{pos:new R(t.x,i.min.y+e*.32,i.min.z-.02)},flagWave:new R(i.min.x+.3,i.max.y-.02,i.min.z+.45),emblem:{pos:new R(t.x,i.min.y+e*.55,i.min.z-.02),normal:new R(0,0,-1)}}}var Bc=68,Di={sport:"\u041A\u043E\u043C\u0435\u0442\u0430",coupe:"\u0421\u0442\u0440\u0435\u043B\u0430",hatch:"\u0418\u0441\u043A\u0440\u0430",sedan:"\u0411\u0430\u0440\u0441",jeep:"\u041F\u0430\u043C\u0438\u0440",bus:"\u041A\u0430\u0440\u0430\u0432\u0430\u043D",police:"\u041F\u0430\u0442\u0440\u0443\u043B\u044C"},Um={sport:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430",coupe:"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u043E\u0435 \u043A\u0443\u043F\u0435",hatch:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0445\u044D\u0442\u0447\u0431\u0435\u043A",sedan:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0435\u0434\u0430\u043D",jeep:"\u0413\u043E\u0440\u043D\u044B\u0439 \u0432\u043D\u0435\u0434\u043E\u0440\u043E\u0436\u043D\u0438\u043A",bus:"\u0412\u0435\u0441\u0451\u043B\u044B\u0439 \u0444\u0443\u0440\u0433\u043E\u043D",police:"\u041F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0434\u0430\u043D \u0441 \u043C\u0438\u0433\u0430\u043B\u043A\u043E\u0439"},Om=["police"],kc="coupe",ei={red:{name:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439",hex:14886446},orange:{name:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439",hex:16747038},yellow:{name:"\u0416\u0451\u043B\u0442\u044B\u0439",hex:16763167},green:{name:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439",hex:3123279},teal:{name:"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439",hex:1226173},blue:{name:"\u0421\u0438\u043D\u0438\u0439",hex:2385120},white:{name:"\u0411\u0435\u043B\u044B\u0439",hex:16053488},black:{name:"\u0427\u0451\u0440\u043D\u044B\u0439",hex:2961981}},Eo="red",zc=i=>"#"+(ei[i]||ei[Eo]).hex.toString(16).padStart(6,"0"),wo=new Ai({vertexColors:!0});wo.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
    float gloss = vColor.a;
    vec3 eyeD = normalize(vViewPosition), refl = reflect(-eyeD, normal);
    float upR = dot(refl, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
    float edge = pow(1.0 - max(dot(normal, eyeD), 0.0), 3.0);
    vec3 sky = mix(vec3(0.16, 0.17, 0.18), mix(vec3(0.72, 0.84, 0.95), vec3(0.22, 0.55, 0.95), smoothstep(0.1, 0.85, upR)), smoothstep(-0.04, 0.08, upR));
    outgoingLight = mix(outgoingLight, sky, gloss * (0.05 + 0.5 * edge));
    #if NUM_DIR_LIGHTS > 0
      outgoingLight += gloss * pow(max(dot(refl, directionalLights[0].direction), 0.0), 70.0) * vec3(1.0, 0.95, 0.85);
    #endif
    #include <opaque_fragment>`)};var Fm=new be({color:16722460}),Bm=new be({color:16758062}),yf=new Mn(1,1,1),km=new ic(.15,.95,5).rotateX(-Math.PI/2).translate(0,0,-.45),Fc=new Set([wo,Fm,Bm,yf,km,...Im]),To={},mb=0;async function zm(i){let t=new Ec,e=Object.keys(Di);await Promise.all(e.map(async n=>{let s=await t.loadAsync(`/models/${n}.glb`),r={};for(let o of["body","wheel","far"]){let a=s.scene.getObjectByName(o);r[o]=a.geometry,o==="body"&&Object.assign(r,a.userData),a.geometry.computeBoundingBox(),Fc.add(a.geometry)}To[n]=r,i&&i(++mb/e.length)}))}var Hm=()=>Object.keys(To).length>0,Dm=new Map;function Uc(i,t,e){let n=i+t+e,s=Dm.get(n);if(s)return s;let r=To[i][t],o=r.attributes.color.clone(),a=r.attributes._paint,c=new xt((ei[e]||ei[Eo]).hex);for(let l=0;l<a.count;l++){let h=a.getX(l);h>0&&o.setXYZ(l,c.r*h,c.g*h,c.b*h)}return s=new Ce,s.setIndex(r.index),s.setAttribute("position",r.attributes.position),s.setAttribute("normal",r.attributes.normal),s.setAttribute("color",o),s.boundingBox=r.boundingBox,s.computeBoundingSphere(),Dm.set(n,s),Fc.add(s),s}function Rs(i,t){t&&t.flag&&t.flag.dispose(),i.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!Fc.has(e.geometry)&&e.geometry.dispose();for(let n of[].concat(e.material||[]))Fc.has(n)||(n.map&&!n.map.userData.shared&&n.map.dispose(),n.dispose())})}var Oc=i=>new R(...i);function gb(i,t){let e=Lm(t);return i.plateF&&(e.plateF.pos=Oc(i.plateF)),i.plateR&&(e.plateR.pos=Oc(i.plateR),e.emblem.pos=Oc([i.plateR[0],i.plateR[1]+.21,i.plateR[2]])),i.flag&&(e.flagWave=Oc(i.flag)),e}function Cs(i,t,e={}){let n=t==="police",s=To[t]?t:kc,r=To[s],o=new Le,a=new Le,c=new Le;o.add(a);let l=n?"white":ei[e.paint]?e.paint:Eo,h=(T,C,b)=>{let M=new Qt(T,C);return M.castShadow=b,M},u=h(Uc(s,"body",l),wo,!0),f=h(Uc(s,"far",l),wo,!1);f.visible=!1,a.add(u,c),o.add(f);let d=new Sn(r.wheel,wo,4);d.castShadow=!0,d.frustumCulled=!1,o.add(d);let m=r.body.boundingBox,x=m.max.x-m.min.x,g=m.max.y-m.min.y,p=r.brake||[x*.29,m.min.y+g*.5,m.min.z-.01,x*.17,.08],y=r.exhaust||[.4,m.min.y+.18,m.min.z],v=new Le;for(let T of[-1,1]){let C=h(yf,Fm,!1);C.scale.set(p[3]+.02,p[4]+.02,.05),C.position.set(T*p[0],p[1],p[2]),v.add(C)}v.visible=!1;let _=[-1,1].map(T=>{let C=h(km,Bm,!1);return C.position.set(T*y[0],y[1],y[2]),C.visible=!1,C});a.add(v,..._);let P={group:o,body:a,shell:u,far:f,detail:c,wheels:d,brake:v,flames:_,wheelR:r.R,hubs:r.wheels,spin:0,steerA:0},E=Pm({body:c},e,gb(r,m));if(P.flag=E.flag,P.setPlate=E.setPlate,P.setPaint=T=>{n||!ei[T]||(l=T,u.geometry=Uc(s,"body",T),f.geometry=Uc(s,"far",T))},n){let T=r.body.attributes.position,C=0,b=0;for(let M=0;M<T.count;M++)T.getY(M)>m.max.y-.04&&(C+=T.getZ(M),b++);C/=b||1,P.siren=[16722474,2780159].map((M,I)=>{let k=h(yf,new be({color:M}),!1);return k.scale.set(.46,.15,.34),k.position.set(I?.25:-.25,m.max.y-.03,C),k.userData={on:new xt(M),off:new xt(M).multiplyScalar(.25)},a.add(k),k})}return Gm(P),P}function Vm(i,t){let e=t>55;i.far.visible=e,i.body.visible=i.wheels.visible=!e,i.detail.visible=t<13,i.shell.castShadow=i.wheels.castShadow=t<35}var xb=new At,_b=new Ue,Nm=new Qe(0,0,0,"YXZ"),yb=new R,vb=new R(1,1,1);function Gm(i){for(let t=0;t<4;t++){let e=i.hubs[t],n=t%2===1;Nm.set(n?-i.spin:i.spin,(t<2?i.steerA:0)+(n?Math.PI:0),0),i.wheels.setMatrixAt(t,xb.compose(yb.set(e[0],e[1],e[2]),_b.setFromEuler(Nm),vb))}i.wheels.instanceMatrix.needsUpdate=!0}function Fr(i,t,e,n,s,r){if(i.body.visible){i.spin=(i.spin+e/i.wheelR*t)%(Math.PI*2);let o=Math.max(-.56,Math.min(.56,n));i.steerA+=(o-i.steerA)*Math.min(1,t*14),Gm(i),i.flag&&i.detail.visible&&i.flag.update(t,e);for(let a of i.flames)a.visible=s,s&&a.scale.set(1,1,.7+Math.random()*.7);i.brake.visible=!!r}if(bb(i,t,e),i.siren){let o=performance.now()/1e3%.5<.25?0:1;i.siren.forEach((a,c)=>a.material.color.copy(c===o?a.userData.on:a.userData.off))}}var Mb={stiffness:95,damping:13,pitchPerAcc:.003,rollPerAcc:.0021,maxPitch:.055,maxRoll:.09};function bb(i,t,e){let n=Mb,s=i._susp??(i._susp={spd:e,yaw:i.group.rotation.y,acc:0,lat:0,p:0,pv:0,r:0,rv:0});if(t<=0)return;let r=i.group.rotation.y-s.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));let o=(e-s.spd)/t,a=e*(r/t);s.spd=e,s.yaw=i.group.rotation.y;let c=Math.min(1,t*8);s.acc+=(Ge.clamp(o,-60,60)-s.acc)*c,s.lat+=(Ge.clamp(a,-55,55)-s.lat)*c;let l=Ge.clamp(-s.acc*n.pitchPerAcc,-n.maxPitch*.7,n.maxPitch),h=Ge.clamp(s.lat*n.rollPerAcc,-n.maxRoll,n.maxRoll),u=Math.min(t,.1);for(;u>0;){let f=Math.min(u,.008333333333333333);s.pv+=(n.stiffness*(l-s.p)-n.damping*s.pv)*f,s.rv+=(n.stiffness*(h-s.r)-n.damping*s.rv)*f,s.p+=s.pv*f,s.r+=s.rv*f,u-=f}i.body.rotation.x=s.p,i.body.rotation.z=s.r,i.body.position.y=-Math.abs(s.p)*.6}function Hc(i,t){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.font='bold 56px "Segoe UI", Arial, sans-serif';let s=Math.min(500,n.measureText(i).width+70),r=(512-s)/2;n.fillStyle="rgba(8,10,16,0.72)",n.beginPath(),n.roundRect(r,20,s,88,22),n.fill(),n.fillStyle=t,n.fillRect(r+16,44,12,40),n.fillStyle="#fff",n.textBaseline="middle",n.fillText(i,r+42,66,s-56);let o=new Ei(e);o.colorSpace=Me;let a=new qa(new ho({map:o,transparent:!0,fog:!1,depthWrite:!1}));return a.scale.set(4.4,1.1,1),a.position.y=2.9,a}var So={boostAfter:.55,minSpeed:9,powerSpeed:18,tapMax:.45,grip:7,gripOff:6,gripHandbrake:.9,gripDrift:1.9,gripDriftLift:4.2,counterGrip:1.4,maxSlip:.95,exitSlip:.1,handbrakeYaw:1.5,angle:.36,angleSteer:.24,angleGas:.08,angleHold:3.2,keepYaw:.75,carry:.32,regain:3.2},Sb={steerIn:9,steerInFast:5.5,steerBack:10,yawMax:2.2,inertia:13,scrub:.16,returnAngle:.26,returnPull:2.6,align:.9},Or=class{constructor(){this.pos=new R,this.yaw=0,this.vx=0,this.vz=0,this.fwd=0,this.lat=0,this.steer=0,this.nitro=1,this.nitroLock=!1,this.hint=-1,this.pitch=0,this.onRoad=!0,this.boosting=!1,this.braking=!1,this.drifting=!1,this.wallHit=0,this.proj=null,this.driftMode=!1,this.driftT=0,this.charge=0,this.miniT=0,this.grip=So.grip,this.yawV=0,this.sens=1,this.spec=bc,this.gear=1,this.shiftT=0,this.brakeT=0,this.kick=0}reset(t,e){this.pos.copy(t),this.yaw=e,this.vx=this.vz=this.fwd=this.lat=this.steer=0,this.hint=-1,this.driftMode=!1,this.charge=this.miniT=0,this.yawV=this.shiftT=this.brakeT=this.kick=this.feint=this.driftT=0,this.gear=1,this.grip=So.grip}update(t,e,n){let s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=Math.cos(this.yaw),a=-Math.sin(this.yaw),c=this.vx*s+this.vz*r,l=this.vx*o+this.vz*a,h=n.project(this.pos.x,this.pos.z,this.hint);this.hint=h.i,this.onRoad=Math.abs(h.off)<en+Dn,this.nitro<=.001?this.nitroLock=!0:this.nitro>=.15&&(this.nitroLock=!1);let u=!!(e.nitro&&!e.down&&!this.nitroLock&&c>1);this.miniT=e.down?0:Math.max(0,this.miniT-t),this.boosting=u||this.miniT>0;let f=e.draft||0;u?this.nitro=Math.max(0,this.nitro-.3*t):this.nitro=Math.min(1,this.nitro+((this.drifting?.14:.05)+f*.08)*t),u&&!this.wasNitro&&(this.kick=.35),this.wasNitro=u,this.kick=Math.max(0,this.kick-t);let d=Math.abs(h.off);this.onCurb=d>en&&d<en+Dn&&n.isCurb(h.i);let m=Math.max(0,c);this.gear<6&&m>Ts[this.gear]?(this.gear++,e.up&&(this.shiftT=as.shift)):this.gear>1&&m<Ts[this.gear-1]-2.5&&this.gear--,this.shiftT=Math.max(0,this.shiftT-t);let x=this.spec,g=-Math.sign(c)*wc(c)*(x.a/x.v**3)*(1-f*.35);(e.up||u)&&(g+=Sc(m)*x.a*(this.shiftT>0&&!u?.2:1)+f*2,c<0&&(g+=20)),u&&(g+=Hu(m)*x.n*(this.kick>0?1.5:1)),this.miniT>0&&(g+=Hu(m+8)*.9),e.down&&(g-=c>1?as.brake:c>-14?15:0),this.braking=!!(e.down&&c>1),c+=g*t;let p=(this.onRoad?0:.13)+(this.onCurb?.1:0)+(e.up||e.down||u?0:.16)+(e.handbrake?.75:0);c-=c*p*t;let y=Sb,v=e.steer!==void 0?e.steer:(e.left?1:0)-(e.right?1:0),_=Math.min(1,Math.abs(c)/Bc),E=Math.abs(v)>Math.abs(this.steer)&&v*this.steer>=0?y.steerIn+(y.steerInFast-y.steerIn)*_:y.steerBack;this.steer+=(v-this.steer)*Math.min(1,t*E*this.sens*(this.driftMode?1.5:1));let T=Math.max(this.onRoad||Math.abs(c)<.8?0:.45,Math.min(1,Math.abs(c)/8)),C=lm(Math.abs(c))*x.g*(this.onRoad?1:.9),b=this.sens<1?.5+.5*this.sens:1+(this.sens-1)*.18,M=this.steer*b*Math.min(y.yawMax*T,C/Math.max(1,Math.abs(c)))*(c<0?-1:1),I=So,k=Math.abs(c),O=Math.atan2(Math.abs(l),Math.max(1,k));this.feint=Math.max(0,(this.feint||0)-t),e.down?this.brakeT+=t:(this.brakeT>0&&this.brakeT<I.tapMax&&Math.abs(this.steer)>.45&&k>I.powerSpeed&&(this.feint=.3),this.brakeT=0);let G=Math.atan2(-l,Math.max(1,k));!this.driftMode&&k>I.minSpeed&&(e.handbrake||this.feint>0&&e.up&&!e.down)&&(this.driftMode=!0,this.driftDir=Math.sign(Math.abs(this.steer)>.2?this.steer:G)||1),this.driftMode&&e.handbrake&&Math.abs(G)>.05&&(this.driftDir=Math.sign(G)),this.driftMode&&(k<I.minSpeed-2||G*this.driftDir<I.exitSlip&&!e.handbrake&&this.driftT>.3)&&(this.driftMode=!1),this.driftT=this.driftMode?this.driftT+t:0;let $=Math.sign(l)||1,X=this.driftMode&&this.steer*$>.15;if(e.handbrake)M*=I.handbrakeYaw;else if(this.driftMode){let bt=this.driftDir,Y=Math.atan2(-l,Math.max(1,Math.abs(c))),et=Math.min(1,Math.max(0,this.steer*bt*2.5)),ht=bt*Math.max(0,(I.angle+(e.up?I.angleGas:-I.angleGas))*et+I.angleSteer*this.steer*bt);M=M*I.keepYaw+(ht-Y)*I.angleHold}let tt=this.onRoad?I.grip:I.gripOff;e.handbrake?tt=I.gripHandbrake:this.driftMode&&(tt=e.up?I.gripDrift:I.gripDriftLift),X&&(tt+=I.counterGrip),O>I.maxSlip&&(tt+=(O-I.maxSlip)*14),this.grip+=(tt-this.grip)*Math.min(1,t*(tt>this.grip?I.regain:12));let W=Math.abs(l),ot=Math.min(W*(1-Math.exp(-this.grip*t)),C*(this.driftMode?1.5:1.15)*t);if(l-=Math.sign(l)*ot,!this.driftMode&&k>12&&(c-=c*y.scrub*Math.min(1,(ot/t/C)**2)*t),this.driftMode&&e.up&&c>0&&!e.handbrake&&(c+=(W-Math.abs(l))*I.carry),this.vx=s*c+o*l,this.vz=r*c+a*l,!this.driftMode&&v===0&&this.onRoad&&c>10){let bt=Math.atan2(h.t.x,h.t.z)-this.yaw;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),Math.abs(bt)<.35&&(M+=bt*y.align*Math.min(1,c/30))}if(!this.onRoad&&!this.driftMode&&c>1){let bt=Math.atan2(h.t.x,h.t.z)-Math.sign(h.off)*y.returnAngle-this.yaw;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),Math.abs(bt)<1.7&&(M+=Math.max(-.6,Math.min(.6,bt))*y.returnPull*(v*bt<0?.35:1))}this.yawV+=(M-this.yawV)*Math.min(1,t*y.inertia),this.yaw+=this.yawV*t,this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.fwd=c,this.lat=l,this.drifting=this.driftMode&&Math.abs(l)>3&&Math.abs(c)>9,this.drifting&&this.onRoad&&(this.charge=Math.min(2,this.charge+t)),this.charge>0&&!e.handbrake&&(this.heldBrake&&this.charge>=So.boostAfter||!this.driftMode)&&(this.charge>=So.boostAfter&&e.up&&(this.miniT=.6+this.charge*.4),this.charge=0),this.heldBrake=!!e.handbrake;let st=n.project(this.pos.x,this.pos.z,this.hint);this.hint=st.i;let Mt=Yt-1.1;if(this.wallHit=0,this.scrape=null,Math.abs(st.off)>Mt){this.scrape={x:this.pos.x+st.s.x*Math.sign(st.off)*1,z:this.pos.z+st.s.z*Math.sign(st.off)*1,y:st.y};let bt=Math.sign(st.off),Y=Math.abs(st.off)-Mt,et=st.s.x*bt,ht=st.s.z*bt;this.pos.x-=et*Y,this.pos.z-=ht*Y;let rt=this.vx*et+this.vz*ht;if(rt>0){this.vx-=et*rt*1.25,this.vz-=ht*rt*1.25;let Et=1-Math.min(.35,Math.max(0,rt-4)*.014);this.vx*=Et,this.vz*=Et,this.wallHit=rt}}for(let bt of[1.6,-1.6]){let Y=this.pos.x+Math.sin(this.yaw)*bt,et=this.pos.z+Math.cos(this.yaw)*bt,ht=n.project(Y,et,this.hint),rt=Yt-.55;if(Math.abs(ht.off)<=rt)continue;let Et=Math.sign(ht.off),Lt=ht.s.x*Et,Ft=ht.s.z*Et,he=Math.abs(ht.off)-rt;this.pos.x-=Lt*he,this.pos.z-=Ft*he;let Wt=this.vx*Lt+this.vz*Ft;Wt>0&&(this.vx-=Lt*Wt*1.2,this.vz-=Ft*Wt*1.2,this.wallHit=Math.max(this.wallHit,Wt)),this.scrape||(this.scrape={x:Y+Lt*.4,z:et+Ft*.4,y:ht.y})}if(this.wallHit>3&&(this.charge=this.miniT=0),this.scrape&&this.fwd>.5){this.vx-=this.vx*.25*t,this.vz-=this.vz*.25*t;let bt=Math.atan2(st.t.x,st.t.z)-this.yaw;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),Math.abs(bt)<1.55&&(this.yaw+=bt*Math.min(1,t*4))}this.pos.y=st.y-.3*un(en+Dn,en+Dn+1.5,Math.abs(st.off));let Gt=Math.sin(this.yaw)*st.t.x+Math.cos(this.yaw)*st.t.z;this.pitch=-Math.atan(st.slope*Gt),this.proj=st}};var Mf=6,wb=["\u0420\u0443\u0441\u0442\u0430\u043C","\u04B6\u0430\u043C\u0448\u0435\u0434","\u0492\u0430\u0439\u0440\u0430\u0442","\u049A\u043E\u0441\u0438\u043C","\u0414\u0430\u043B\u0435\u0440","\u0424\u0438\u0440\u0443\u0437","\u0428\u0443\u0445\u0440\u0430\u0442","\u0421\u043E\u043C\u043E\u043D","\u041F\u0430\u0440\u0432\u0438\u0437","\u0411\u0430\u04B3\u0440\u043E\u043C"],Tb=["coupe","hatch","sport","sedan","jeep"],Eb=[["blue","#2464e0"],["yellow","#ffc91f"],["green","#2fa84f"],["orange","#ff8a1e"],["teal","#12b5bd"],["white","#f4f4f0"],["black","#2d323d"],["red","#e3262e"]],ls=(i,t,e)=>Math.min(e,Math.max(t,i)),vf=i=>i.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]);function Wm(i,t){let e=vf(wb),n=vf(Eb),s=vf(Tb);return Array.from({length:i},(r,o)=>({id:t(),bot:!0,name:"\u0411\u043E\u0442 "+e[o%e.length],color:n[o%n.length][1],model:s[o%s.length],look:{paint:n[o%n.length][0],flag:"wave",plate:{style:"tj",num:String(1e3+Math.floor(Math.random()*9e3)),ser:"BT",reg:"0"+(1+Math.floor(Math.random()*9))}},role:"race",ready:!0,racing:!0,finished:!1,place:0,time:null}))}function Ab(i){if(i.botLine)return i.botLine;let t=i.N,e=i.curv.map(s=>Math.min(68,Tc(s)*1.06));for(let s=2*t;s>0;s--){let r=s%t,o=(r+1)%t;e[r]=Math.min(e[r],Math.sqrt(e[o]*e[o]+40*i.seg))}let n=i.curv.map((s,r)=>{let o=0;for(let a=-16;a<=16;a+=2)o+=i.curv[(r+a+t)%t];return ls(o/17*260,-4.2,4.2)});return i.botLine={v:e,off:n}}var Vc=class{constructor(t,e){this.track=t,this.line=Ab(t),this.t=0,this.cars=e.map((n,s)=>{let r=t.gridPose(n.slot);return{b:n,q:(r.i>t.N/2?r.i-t.N:r.i)*t.seg,off:n.slot%2?3.4:-3.4,vo:0,v:0,yaw:r.yaw,skill:.68+s/Math.max(1,e.length-1)*.15,hold:s*16-24,lane:(Math.random()-.5)*3.6,phase:Math.random()*6.28,wait:.1+Math.random()*.35,brake:0}})}add(t,e){let n=this.track.N,s=this.track.project(e.p[0],e.p[2]),o=((e.prog>=n?Math.floor(e.prog/n)-1:s.i>n/2?-1:0)*n+s.i)*this.track.seg+s.along,a=ls(s.off,-8,8);this.cars.push({b:t,q:o,q0:o,off:a,vo:0,v:Math.max(0,e.s),yaw:e.r,skill:.78,hold:40,lane:ls(a,-2,2),phase:0,wait:0,brake:0})}remove(t){this.cars=this.cars.filter(e=>e.b.id!==t)}step(t,e){let{track:n,line:s}=this,r=n.N,o=r*n.seg;this.t+=t;let a=this.cars.map(l=>({c:l,q:(l.q%o+o)%o,off:l.off,v:l.v})),c=-1/0;for(let l of e){let h=n.project(l.p[0],l.p[2],l.hint??-1);l.hint=h.i,Math.abs(h.off)<Yt&&a.push({q:h.i*n.seg+h.along,off:h.off,v:l.s,human:!0}),l.finished||(c=Math.max(c,(l.prog>=r?l.prog-r:l.prog)*n.seg))}for(let l of this.cars){if(this.t<l.wait)continue;let h=(Math.floor(l.q/n.seg)%r+r)%r,u=c===-1/0?0:l.q-c+Math.max(0,l.q/o-1)*22,f=u>l.hold?1-Math.min(.32,(u-l.hold)/160):u<-30?1+Math.min(.08,-u/1500):1,d=s.v[(h+2)%r]*l.skill*f*(l.b.finished?.6:1),m=ls(s.off[(h+14)%r]+l.lane+Math.sin(this.t*.25+l.phase)*.8,-5.8,5.8);for(let p of a){if(p.c===l)continue;let y=p.q-(l.q%o+o)%o;y-=Math.round(y/o)*o;let v=l.off-p.off;if(p.human&&Math.abs(y)<4.6&&Math.abs(v)<2.2&&(l.vo=(Math.sign(v)||1)*3.5,l.v=y<0?l.v+Math.max(0,p.v-l.v)*.3:l.v*.96),y>0&&y<7+Math.max(0,l.v-p.v)*1.4&&Math.abs(v)<2.9){let _=Math.abs(v)>.8?Math.sign(v):p.off>0?-1:1;m=p.off+_*3.3,Math.abs(m)>6.6&&(m=p.off-_*3.3),y<7&&Math.abs(v)<2.2&&(d=Math.min(d,Math.max(3,p.v*.96)))}else Math.abs(y)<5.2&&Math.abs(v)<3.1&&(m=p.off+(Math.sign(v)||1)*3.4)}m=ls(m,-6.6,6.6);let x=l.v<d?Math.max(1,Sc(l.v)*.95-wc(l.v)):-Math.min(30,(l.v-d)*6);l.brake=x<-6?1:0,l.v=Math.max(0,l.v+x*t);let g=ls((m-l.off)*1.6,-1,1)*Math.min(5,Math.max(this.t>6?1.5:0,l.v*.2));l.vo+=(g-l.vo)*Math.min(1,t*5),l.off+=l.vo*t,l.q+=l.v*t/Math.max(.6,1-n.curv[h]*l.off)}}done(t){return this.cars.filter(e=>!e.b.finished&&e.q>=t*this.track.N*this.track.seg).map(e=>e.b)}rest(t){let e=t*this.track.N*this.track.seg;return this.cars.filter(n=>!n.b.finished).sort((n,s)=>s.q-n.q).map(n=>({b:n.b,prog:this.prog(n),left:(e-n.q)/ls(n.q/Math.max(1,this.t),25,60)}))}prog(t){let e=Math.floor(t.q/this.track.seg);return e<0?e:this.track.N+e}states(){let{track:t}=this,e=t.N,n=s=>Math.round(s*100)/100;return this.cars.map(s=>{let r=s.q/t.seg,o=Math.floor(r),a=r-o,c=(o%e+e)%e,l=(c+1)%e,h=t.pts[c],u=t.pts[l],f=t.side[c],d=t.side[l],m=(y,v)=>y+(v-y)*a,x=m(t.tan[c].x,t.tan[l].x),g=m(t.tan[c].z,t.tan[l].z),p=Math.atan2(x,g)+Math.atan2(s.vo,Math.max(6,s.v))+ls(t.curv[c]*s.v*.16,-.22,.22);return{id:s.b.id,p:[n(m(h.x,u.x)+m(f.x,d.x)*s.off),n(m(h.y,u.y)),n(m(h.z,u.z)+m(f.z,d.z)*s.off)],r:Math.round(p*1e3)/1e3,s:n(s.v),prog:this.prog(s),n:0,b:s.brake}})}};var Xm=window.__ASSETS||{};Fu.setURLModifier(i=>{let t=i.match(/([a-z-]+\.glb|colormap\.png|[a-z0-9_]+\.jpg)$/i);return t&&Xm[t[1]]?Xm[t[1]]:i});var Gc=3,qm=4e3,Rb=1e4,Wc=class{constructor(){this.handlers={},this.offline=!0,this.me=null,this.phase="lobby",this.startAt=0,this.seq=0,this.botId=0,this.canOnline=!1}use(){}get open(){return!0}botStep(){let t=Date.now(),e=this.me,n=Math.min(.25,(t-(this.botT||t))/1e3);if(this.botT=t,t>=this.startAt&&this.field.step(n,e.state?[Object.assign(e.state,{finished:e.finished})]:[]),this.phase==="race")for(let s of this.field.done(Gc))Object.assign(s,{finished:!0,place:++this.order,time:t-this.startAt}),this.emit("finished",{id:s.id,time:s.time,place:s.place});this.emit("snap",{t,players:this.field.states()})}connect(){return Promise.resolve()}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}out(t){setTimeout(()=>this.emit(t.type,t),0)}lobby(){let t=this.me;this.out({type:"lobby",phase:this.phase,startAt:this.startAt,laps:Gc,players:[...this.bots||[],{id:t.id,name:t.name,color:t.color,model:t.model,look:t.look,ready:t.ready,racing:t.racing,finished:t.finished,place:t.place,time:t.time}]})}send(t){let e=this.me;switch(t.type){case"join":this.me={id:"me",name:t.name,color:t.color,model:t.model,look:t.look,ready:!1,racing:!1,finished:!1,place:0,time:null},this.out({type:"welcome",id:"me",serverTime:Date.now(),laps:Gc}),this.lobby();break;case"state":e&&(e.state=t);break;case"ping":this.out({type:"pong",c:t.c,s:Date.now()});break;case"ready":{if(!e||this.phase!=="lobby")return;if(e.ready=!!t.value,!e.ready)return this.lobby();let n=++this.seq;this.phase="countdown",this.startAt=Date.now()+qm,Object.assign(e,{racing:!0,finished:!1,place:0,time:null}),this.bots=Wm(Mf-1,()=>"b"+ ++this.botId),this.bots.forEach((s,r)=>s.slot=r),this.field=new Vc(this.track??(this.track=new Lr),this.bots),this.order=0,this.out({type:"countdown",startAt:this.startAt,slots:{me:Mf-1}}),clearInterval(this.botTimer),this.botTimer=setInterval(()=>this.botStep(),50),this.lobby(),setTimeout(()=>{n!==this.seq||this.phase!=="countdown"||(this.phase="race",this.lobby())},qm);break}case"finish":{if(!e||this.phase!=="race"||e.finished)return;e.finished=!0,e.place=++this.order,e.time=Date.now()-this.startAt,this.out({type:"finished",id:"me",time:e.time,place:e.place}),this.phase="results";for(let s of this.field.rest(Gc))Object.assign(s.b,{finished:!0,place:++this.order,time:e.time+Math.max(0,s.left)*1e3});this.out({type:"results",list:[e,...this.bots].sort((s,r)=>s.place-r.place).map(({id:s,name:r,color:o,place:a,time:c})=>({id:s,name:r,color:o,place:a,time:c}))}),this.lobby();let n=this.seq;setTimeout(()=>{n===this.seq&&(this.phase="lobby",clearInterval(this.botTimer),this.bots=[],Object.assign(e,{ready:!1,racing:!1,finished:!1,place:0,time:null}),this.lobby())},Rb);break}}}};var bf=class{constructor(){this.ws=null,this.open=!1,this.handlers={},this.heard=0}connect(t=15e3){if(this.pending)return this.pending;let e=this.dial(t).finally(()=>this.pending=null);return this.pending=e}dial(t){return new Promise((e,n)=>{let s=location.protocol==="https:"?"wss":"ws",r=this.ws=new WebSocket(`${s}://${location.host}`),o=setTimeout(()=>{if(!this.open){n(new Error("timeout"));try{r.close()}catch{}}},t);r.onopen=()=>{if(clearTimeout(o),r!==this.ws)return r.close();this.open=!0,this.heard=Date.now(),e()},r.onerror=a=>{this.open||n(a)},r.onclose=a=>{if(r!==this.ws)return n(new Error("replaced"));let c=this.open;this.open=!1,c?this.emit("close",{reason:a.reason}):n(new Error(a.reason||"closed"))},r.onmessage=a=>{if(r!==this.ws)return;this.heard=Date.now();let c;try{c=JSON.parse(a.data)}catch{return}c&&typeof c.type=="string"&&this.emit(c.type,c)}})}quiet(){let t=this.ws;this.ws=null,this.open=!1,t&&t.close()}drop(){let t=this.ws;if(this.open){this.ws=null,this.open=!1;try{t.close()}catch{}this.emit("close",{})}}on(t,e){var n;((n=this.handlers)[t]??(n[t]=[])).push(e)}emit(t,e){for(let n of this.handlers[t]||[])n(e)}send(t){this.open&&this.ws.readyState===1&&this.ws.send(JSON.stringify(t))}},Xc=class{constructor(){this.online=new bf,this.local=new Wc,this.cur=this.online,this.canOnline=!0}use(t){this.cur=t==="offline"?this.local:this.online}get offline(){return this.cur.offline===!0}get open(){return this.cur.open}get heard(){return this.cur.heard}on(t,e){this.online.on(t,e),this.local.on(t,e)}emit(t,e){this.cur.emit(t,e)}connect(t){return this.cur.connect(t)}send(t){this.cur.send(t)}drop(){this.cur.drop&&this.cur.drop()}quiet(){this.cur.quiet&&this.cur.quiet()}};var We=i=>document.getElementById(i);function hs(i){if(!Number.isFinite(i)||i<0)return"\u2014";let t=Math.floor(i/6e4),e=Math.floor(i%6e4/1e3),n=Math.floor(i%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}var Ym="#ffc61a",qc="#101b34",Zm='"NR", "Arial Black", sans-serif',Yc=class{constructor(){this.el={hud:We("hud"),posNum:We("posNum"),posOf:We("posOf"),lapNum:We("lapNum"),lapTotal:We("lapTotal"),timer:We("timer"),speed:We("speed"),nitroFill:We("nitroFill"),nitroBar:We("nitroBar"),center:We("center"),msg:We("msg"),raceInfo:We("raceInfo"),help:We("help"),nitroBtn:document.querySelector("#touch .n")},this.map=We("minimap"),this.mctx=this.map.getContext("2d"),this.centerTimer=0,this.msgTimer=0,this.lastGauge=0,this.lastMap=0,this.last={}}show(t){this.el.hud.classList.toggle("hidden",!t),t&&this.resize()}resize(){let t=Math.min(devicePixelRatio||1,2),e=!1;for(let n of[this.map]){let s=n.getBoundingClientRect();if(!s.width)continue;n===this.map&&(this.mapCss=s.width);let r=Math.round(s.width*t),o=Math.round(s.height*t);(n.width!==r||n.height!==o)&&(n.width=r,n.height=o,e=!0)}e&&this.track&&this.initMap(this.track),this.lastGauge=this.lastMap=0}initMap(t){this.track=t;let{minX:e,maxX:n,minZ:s,maxZ:r}=t.bounds,o=this.map.width,a=o*.09,c=(o-a*2)/Math.max(n-e,r-s),l=(o-(n-e)*c)/2,h=(o-(r-s)*c)/2;this.mscale=o/220,this.tx=v=>l+(v-e)*c,this.tz=v=>h+(v-s)*c;let u=document.createElement("canvas");u.width=u.height=o;let f=u.getContext("2d");f.lineJoin="round";let d=()=>{f.beginPath(),t.pts.forEach((v,_)=>_?f.lineTo(this.tx(v.x),this.tz(v.z)):f.moveTo(this.tx(v.x),this.tz(v.z))),f.closePath()},m=this.mscale;f.strokeStyle=qc,f.lineWidth=15*m,d(),f.stroke(),f.strokeStyle="#ffffff",f.lineWidth=7*m,d(),f.stroke();let x=t.pts[0],g=this.tx(x.x),p=this.tz(x.z),y=3*m;for(let v=0;v<2;v++)for(let _=0;_<2;_++)f.fillStyle=(v+_)%2?"#111":"#fff",f.fillRect(g-y+v*y,p-y+_*y,y,y);this.mapBg=u,this.lastMap=0}label(t,e,n){let s=`${t}|${e}|${n?1:0}`,r=(this.labels??(this.labels=new Map)).get(s);if(r)return r;this.labels.size>80&&this.labels.clear();let o=document.createElement("canvas"),a=o.getContext("2d"),c=`800 ${e}px ${Zm}`;a.font=c;let l=a.measureText(t).width+e*.4;return o.width=Math.ceil(l+4),o.height=Math.ceil(e*1.6),a.font=c,a.textAlign="center",a.textBaseline="bottom",a.lineJoin="round",a.lineWidth=e*.32,a.strokeStyle=qc,a.strokeText(t,o.width/2,o.height-e*.25),a.fillStyle=n?Ym:"#ffffff",a.fillText(t,o.width/2,o.height-e*.25),this.labels.set(s,r={c:o,w:l}),r}drawMap(t){let e=performance.now();if(e-this.lastMap<66)return;this.lastMap=e;let n=this.mctx,s=this.mscale;n.clearRect(0,0,this.map.width,this.map.height),n.drawImage(this.mapBg,0,0);for(let a of t){let c=this.tx(a.x),l=this.tz(a.z);a.me?(n.save(),n.translate(c,l),n.rotate(Math.PI-a.yaw),n.beginPath(),n.moveTo(0,-14*s),n.lineTo(10*s,10*s),n.lineTo(0,5*s),n.lineTo(-10*s,10*s),n.closePath(),n.fillStyle=Ym,n.fill(),n.lineWidth=3*s,n.lineJoin="round",n.strokeStyle=qc,n.stroke(),n.restore()):(n.beginPath(),n.arc(c,l,7*s,0,Math.PI*2),n.fillStyle=a.color,n.fill(),n.lineWidth=2.5*s,n.strokeStyle=qc,n.stroke())}let r=Math.round(12*this.map.width/(this.mapCss||220));n.font=`800 ${r}px ${Zm}`,n.textAlign="center",n.textBaseline="bottom",n.lineJoin="round";let o=[];for(let a of[...t].sort((c,l)=>(l.me?1:0)-(c.me?1:0))){if(!a.name)continue;let c=a.name.length>11?a.name.slice(0,10)+"\u2026":a.name,l=this.map.width,h=this.map.height,u=this.label(c,r,a.me),f=u.w/2,d=this.tz(a.z)-(a.me?14:9)*s,m=Math.sqrt(Math.max(0,(h*.46)**2-f*f));d=Math.max(h/2-m+r,Math.min(h/2+m,d));let x=Math.max(Math.abs(d-h/2),Math.abs(d-r-h/2)),g=Math.sqrt(Math.max(0,(h/2)**2-x*x))*.92,p=Math.max(l/2-g+f,Math.min(l/2+g-f,this.tx(a.x))),y=v=>o.some(_=>Math.abs(_.x-p)<_.half+f&&Math.abs(_.z-v)<r*1.05);y(d)&&(d=Math.min(h/2+m,this.tz(a.z)+9*s+r),y(d))||(o.push({x:p,z:d,half:f}),n.drawImage(u.c,Math.round(p-u.c.width/2),Math.round(d-u.c.height+r*.25)))}}setStartLights(t,e){let n=this.lights??(this.lights=We("lights"));n.classList.toggle("hidden",t<0),n.classList.toggle("go",!!e),[...n.children].forEach((s,r)=>s.classList.toggle("on",!e&&r<t))}setDrift(t,e){let n=this.driftEl??(this.driftEl=We("drift"));n.classList.toggle("hidden",t<1),n.classList.toggle("ready",!!e),t>=1&&((this.driftPts??(this.driftPts=We("driftPts"))).textContent=`+${Math.round(t)}`)}setSpeed(t,e,n,s){let r=this.last,o=this.el,a=Math.round(t);r.sp!==a&&(o.speed.textContent=r.sp=a);let c=Math.round(e*100);r.n!==c&&(o.nitroFill.style.width=`${c}%`,o.nitroBtn&&o.nitroBtn.style.setProperty("--n",String(c/100)),r.n=c),r.boost!==n&&(o.nitroBar.classList.toggle("on",n),r.boost=n),r.lock!==!!s&&(o.nitroBar.classList.toggle("lock",!!s),o.nitroBtn&&o.nitroBtn.classList.toggle("lock",!!s),r.lock=!!s)}setRace(t,e,n,s,r,o){if(this.el.raceInfo.classList.toggle("hidden",!t),!t)return;let a=`${e}/${n}/${s}/${r}`;this.last.race!==a&&(this.last.race=a,this.el.posNum.textContent=e,this.el.posOf.textContent=`/${n}`,this.el.lapNum.textContent=s,this.el.lapTotal.textContent=r),this.el.timer.textContent=hs(o)}center(t,e=0,n=""){let s=this.el.center,r=s.textContent;s.textContent=t,s.className=n,s.classList.toggle("hidden",!t),t&&t!==r&&(s.style.animation="none",s.offsetWidth,s.style.animation=""),clearTimeout(this.centerTimer),t&&e&&(this.centerTimer=setTimeout(()=>s.classList.add("hidden"),e))}message(t,e=3500){let n=this.el.msg;n.textContent=t,n.classList.add("show"),clearTimeout(this.msgTimer),this.msgTimer=setTimeout(()=>n.classList.remove("show"),e)}helpHint(){let t=!localStorage.getItem("nr_hint");document.body.classList.toggle("hints",t),this.el.help.classList.toggle("hidden",!t),clearTimeout(this.helpTimer),this.helpTimer=setTimeout(()=>this.el.help.classList.add("hidden"),15e3)}hintsDone(){localStorage.setItem("nr_hint","1"),this.helpHint()}};var Zc=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("nr_mute")==="1",this.lastGear=1,this.lastThrottle=0,this.popCd=0,this.lastT=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=4,n.attack.value=.005,n.release.value=.2,this.slowLp=e.createBiquadFilter(),this.slowLp.type="lowpass",this.slowLp.frequency.value=2e4,this.master.connect(this.slowLp).connect(n).connect(e.destination),this.bus=e.createGain(),this.bus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.4,2.6),this.verbSend=e.createGain(),this.verbSend.gain.value=.18,this.verbSend.connect(this.verb).connect(this.master);let s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let O=0;O<s;O++)o[O]=Math.random()*2-1;this.noiseBuf=r;let a=e.createBuffer(1,s,e.sampleRate),c=a.getChannelData(0),l=0;for(let O=0;O<s;O++)l=(l+.02*(Math.random()*2-1))/1.02,c[O]=l*3.5;this.brownBuf=a;let h=this.eng={};h.out=e.createGain(),h.out.gain.value=0,h.out.connect(this.bus),h.out.connect(this.verbSend),h.lp=e.createBiquadFilter(),h.lp.type="lowpass",h.lp.Q.value=.9,h.lp.frequency.value=600,h.drive=e.createWaveShaper(),h.drive.curve=this.satCurve(2.2),h.drive.oversample="2x",h.am=e.createGain(),h.am.gain.value=.75,h.mix=e.createGain(),h.mix.gain.value=.5,h.mix.connect(h.drive).connect(h.am).connect(h.lp).connect(h.out),h.o1=e.createOscillator(),h.o1.type="sawtooth",h.o2=e.createOscillator(),h.o2.type="sawtooth",h.o2.detune.value=9,h.sub=e.createOscillator(),h.sub.type="triangle";let u=e.createGain(),f=e.createGain(),d=e.createGain();u.gain.value=.55,f.gain.value=.25,d.gain.value=.7,h.o1.connect(u).connect(h.mix),h.o2.connect(f).connect(h.mix),h.sub.connect(d).connect(h.mix),h.lfo=e.createOscillator(),h.lfo.type="sine",h.lfoDepth=e.createGain(),h.lfoDepth.gain.value=.25,h.lfo.connect(h.lfoDepth).connect(h.am.gain),h.exh=this.noise(this.brownBuf),h.exhBp=e.createBiquadFilter(),h.exhBp.type="bandpass",h.exhBp.Q.value=1.2,h.exhG=e.createGain(),h.exhG.gain.value=0,h.exh.connect(h.exhBp).connect(h.exhG).connect(h.lp);for(let O of[h.o1,h.o2,h.sub,h.lfo])O.start();this.turbo=e.createOscillator(),this.turbo.type="sine",this.turboG=e.createGain(),this.turboG.gain.value=0,this.turbo.connect(this.turboG).connect(this.bus),this.turbo.start(),this.sq=e.createGain(),this.sq.gain.value=0,this.sq.connect(this.bus),this.sq.connect(this.verbSend);let m=this.noise(this.noiseBuf),x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=1150,x.Q.value=10;let g=e.createGain();g.gain.value=1.6,m.connect(x).connect(g).connect(this.sq),this.sqTone=e.createOscillator(),this.sqTone.type="triangle",this.sqTone.frequency.value=950;let p=e.createOscillator();p.frequency.value=9;let y=e.createGain();y.gain.value=35,p.connect(y).connect(this.sqTone.frequency);let v=e.createGain();v.gain.value=.06,this.sqTone.connect(v).connect(this.sq),this.sqTone.start(),p.start();let _=this.noise(this.noiseBuf);this.windLp=e.createBiquadFilter(),this.windLp.type="lowpass",this.windLp.frequency.value=300,this.windG=e.createGain(),this.windG.gain.value=0,_.connect(this.windLp).connect(this.windG).connect(this.bus);let P=this.noise(this.brownBuf);this.roadLp=e.createBiquadFilter(),this.roadLp.type="lowpass",this.roadLp.frequency.value=160,this.roadG=e.createGain(),this.roadG.gain.value=0,P.connect(this.roadLp).connect(this.roadG).connect(this.bus);let E=this.noise(this.noiseBuf),T=e.createBiquadFilter();T.type="bandpass",T.frequency.value=700,T.Q.value=.8,this.gravG=e.createGain(),this.gravG.gain.value=0,E.connect(T).connect(this.gravG).connect(this.bus);let C=this.noise(this.brownBuf),b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=220,this.curbGate=e.createGain(),this.curbGate.gain.value=.5,this.curbLfo=e.createOscillator(),this.curbLfo.type="square",this.curbLfo.frequency.value=10;let M=e.createGain();M.gain.value=.5,this.curbLfo.connect(M).connect(this.curbGate.gain),this.curbG=e.createGain(),this.curbG.gain.value=0,C.connect(b).connect(this.curbGate).connect(this.curbG).connect(this.bus),this.curbLfo.start();let I=this.noise(this.noiseBuf),k=e.createBiquadFilter();k.type="highpass",k.frequency.value=2600,this.nitG=e.createGain(),this.nitG.gain.value=0,I.connect(k).connect(this.nitG).connect(this.bus)}siren(t){if(!this.ctx)return;let e=this.ctx,n=e.currentTime;if(!this.sir){if(t<=0)return;let s=e.createOscillator();s.type="sawtooth",s.frequency.value=900;let r=e.createOscillator();r.type="triangle",r.frequency.value=.32;let o=e.createGain();o.gain.value=330,r.connect(o).connect(s.frequency);let a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1100,a.Q.value=.8;let c=e.createGain();c.gain.value=0,s.connect(a).connect(c),c.connect(this.bus),c.connect(this.verbSend),s.start(),r.start(),this.sir={o:s,lfo:r,g:c}}this.sir.g.gain.setTargetAtTime(Math.max(0,t)*.07,n,.2)}slowmo(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.slowLp.frequency.cancelScheduledValues(e),this.slowLp.frequency.setTargetAtTime(t?520:2e4,e,t?.12:.3),t&&this.burst(.8)}noise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*1.5),e}satCurve(t){let n=new Float32Array(1024);for(let s=0;s<1024;s++){let r=s/1023*2-1;n[s]=Math.tanh(t*r)/Math.tanh(t)}return n}impulse(t,e){let n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return r}update(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=Math.min(.1,Math.max(0,e-this.lastT));this.lastT=e;let s=t.speed>.6,r=s?(t.rpm-.25)/.75:0,o=s?1200+r*6300:850+t.throttle*1800,a=o/30,c=t.throttle,l=.035,h=this.eng;h.o1.frequency.setTargetAtTime(a,e,l),h.o2.frequency.setTargetAtTime(a*2,e,l),h.sub.frequency.setTargetAtTime(a*.5,e,l),h.lfo.frequency.setTargetAtTime(a*.5,e,l),h.lfoDepth.gain.setTargetAtTime(.32-r*.18,e,.1),h.exhBp.frequency.setTargetAtTime(a*3,e,l),h.exhG.gain.setTargetAtTime(.25+c*.55,e,.06),h.lp.frequency.setTargetAtTime(180+o*.16+c*(600+r*1600),e,.06),h.mix.gain.setTargetAtTime(.35+c*.45,e,.05);let u=.13+c*.1+r*.05;t.gear>this.lastGear&&c>.5&&t.speed>8&&(h.out.gain.cancelScheduledValues(e),h.out.gain.setValueAtTime(h.out.gain.value,e),h.out.gain.linearRampToValueAtTime(u*.3,e+.05),h.out.gain.linearRampToValueAtTime(u,e+.16),this.hiss(.22,.35),this.shiftUntil=e+.16),this.lastGear=t.gear,this.shiftUntil>e||h.out.gain.setTargetAtTime(u,e,.05),this.popCd-=n,c<.5&&r>.45&&this.popCd<=0&&Math.random()<n*9&&(this.pop(.25+Math.random()*.35),this.popCd=.06+Math.random()*.12),this.lastThrottle>.5&&c<.5&&r>.6&&(this.popCd=.05),this.lastThrottle=c,this.turbo.frequency.setTargetAtTime(1800+r*2600,e,.15),this.turboG.gain.setTargetAtTime(c*r*r*.012,e,.25);let f=t.skid||0;this.sq.gain.setTargetAtTime(f*.22,e,f>.05?.04:.09),this.sqTone.frequency.setTargetAtTime(820+f*260+(t.speed||0)*2,e,.1);let d=Math.min(1,t.speed/80);this.windLp.frequency.setTargetAtTime(300+d*1300,e,.2),this.windG.gain.setTargetAtTime(d*d*.12,e,.2),this.roadLp.frequency.setTargetAtTime(110+d*220,e,.2),this.roadG.gain.setTargetAtTime(Math.min(1,t.speed/25)*(t.offroad?.45:.16),e,.12),this.gravG.gain.setTargetAtTime(t.offroad?Math.min(1,t.speed/20)*.1:0,e,.08),this.curbLfo.frequency.setTargetAtTime(Math.max(2,t.speed/2),e,.05),this.curbG.gain.setTargetAtTime(t.curb?.55:0,e,.03),this.nitG.gain.setTargetAtTime(t.boost?.05:0,e,t.boost?.05:.15)}pop(t){let e=this.ctx,n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=180+Math.random()*260,r.Q.value=1.5;let o=e.createGain();o.gain.setValueAtTime(t*1.4,n),o.gain.exponentialRampToValueAtTime(.001,n+.07),s.connect(r).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n,Math.random()*1.5),s.stop(n+.08)}hiss(t,e){let n=this.ctx,s=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuf;let o=n.createBiquadFilter();o.type="bandpass",o.Q.value=2,o.frequency.setValueAtTime(4200,s),o.frequency.exponentialRampToValueAtTime(1600,s+e);let a=n.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(t*.25,s+.02),a.gain.exponentialRampToValueAtTime(.001,s+e),r.connect(o).connect(a).connect(this.bus),r.start(s,Math.random()*1.5),r.stop(s+e)}beep(t=440,e=.18){if(!this.ctx)return;let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.value=t,r.type="sine",r.frequency.value=t*2;let a=this.ctx.createGain();a.gain.value=.25,o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.22,n+.01),o.gain.setValueAtTime(.22,n+e*.7),o.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(o),r.connect(a).connect(o),o.connect(this.bus),o.connect(this.verbSend),s.start(n),r.start(n),s.stop(n+e),r.stop(n+e)}burst(t,e="crash"){if(!this.ctx)return;let n=this.ctx,s=n.currentTime,r=Math.min(1,Math.max(.05,t));if(e!=="crash"){this.hiss(.9,.5);return}let o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(110+r*40,s),o.frequency.exponentialRampToValueAtTime(38,s+.25);let a=n.createGain();a.gain.setValueAtTime(.9*r,s),a.gain.exponentialRampToValueAtTime(.001,s+.3),o.connect(a).connect(this.bus),o.start(s),o.stop(s+.32);let c=n.createBufferSource();c.buffer=this.noiseBuf;let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900+r*1500;let h=n.createGain();h.gain.setValueAtTime(.7*r,s),h.gain.exponentialRampToValueAtTime(.001,s+.18),c.connect(l).connect(h).connect(this.bus),c.start(s,Math.random()*1.5),c.stop(s+.2);let u=n.createBufferSource();u.buffer=this.noiseBuf;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=2200+Math.random()*1400,f.Q.value=14;let d=n.createGain();d.gain.setValueAtTime(1.4*r,s),d.gain.exponentialRampToValueAtTime(.001,s+.45),u.connect(f).connect(d),d.connect(this.bus),d.connect(this.verbSend),u.start(s,Math.random()*1.5),u.stop(s+.5)}silence(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[this.eng.out.gain,this.sq.gain,this.windG.gain,this.roadG.gain,this.gravG.gain,this.curbG.gain,this.nitG.gain,this.turboG.gain])e.setTargetAtTime(0,t,.1);this.siren(0)}toggleMute(){return this.muted=!this.muted,localStorage.setItem("nr_mute",this.muted?"1":"0"),this.master&&(this.master.gain.value=this.muted?0:.55),this.muted}};var Sf=new At().makeScale(0,0,0),$c=class{constructor(t,e=1200){let n=new bn(.3,.72).rotateX(-Math.PI/2),s=new be({color:2369068,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.mesh=new Sn(n,s,e),this.mesh.instanceMatrix.setUsage(yo),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0,this.max=e,this.next=0,this.m=new At,this.q=new Ue,this.p=new R,this.s=new R(1,1,1),this.up=new R(0,1,0),t.add(this.mesh)}add(t,e,n,s){this.m.compose(this.p.set(t,e+.03,n),this.q.setFromAxisAngle(this.up,s),this.s),this.mesh.setMatrixAt(this.next,this.m),this.next=(this.next+1)%this.max,this.mesh.count=Math.max(this.mesh.count,this.next),this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.mesh.count=this.next=0}},Kc=class{constructor(t,e=60){this.mesh=new Sn(new Mn(.06,.06,.34),new be({color:16763194}),e),this.mesh.instanceMatrix.setUsage(yo),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.parts=Array.from({length:e},()=>({p:new R,v:new R,life:1,max:1})),this.next=0,this.m=new At,this.q=new Ue,this.s=new R,this.fwd=new R(0,0,1),this.dir=new R,t.add(this.mesh)}emit(t,e,n,s,r,o=6){for(let a=0;a<o;a++){let c=this.parts[this.next++%this.parts.length];c.p.set(t,e+.5,n),c.v.set(s*.4+(Math.random()-.5)*8,2+Math.random()*5,r*.4+(Math.random()-.5)*8),c.life=0,c.max=.3+Math.random()*.4}this.mesh.visible=!0}update(t){if(!this.mesh.visible)return;let e=!1;for(let n=0;n<this.parts.length;n++){let s=this.parts[n];if(s.life+=t,s.life<s.max){e=!0,s.v.y-=18*t,s.p.addScaledVector(s.v,t),this.q.setFromUnitVectors(this.fwd,this.dir.copy(s.v).normalize());let r=1-s.life/s.max;this.mesh.setMatrixAt(n,this.m.compose(s.p,this.q,this.s.set(r,r,r)))}else this.mesh.setMatrixAt(n,Sf)}this.mesh.visible=e,this.mesh.instanceMatrix.needsUpdate=!0}},Jc=class{constructor(t,e=40){let n=new sc(1,1);this.fade=new Ti(new Float32Array(e),1),this.fade.setUsage(yo),n.setAttribute("aFade",this.fade);let s=new Ai({flatShading:!0,transparent:!0,opacity:.62,depthWrite:!1,emissive:16777215,emissiveIntensity:.34});s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},this.mesh=new Sn(n,s,e),this.mesh.instanceMatrix.setUsage(yo),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.parts=Array.from({length:e},(r,o)=>({p:new R,v:new R,life:9,max:1,size:1,q:new Ue().setFromEuler(new Qe(o*1.7,o*2.3,o))})),this.col=new xt;for(let r=0;r<e;r++)this.mesh.setColorAt(r,this.col.set(16777215)),this.mesh.setMatrixAt(r,Sf);this.next=0,this.skip=0,this.every=2,this.m=new At,this.s=new R,t.add(this.mesh)}emit(t,e,n,s,r,o=16777215){if(this.skip++%this.every)return;let a=this.next++%this.parts.length,c=this.parts[a];c.p.set(t+(Math.random()-.5)*.5,e+.35,n+(Math.random()-.5)*.5),c.v.set(s*.12+(Math.random()-.5)*2,.9+Math.random()*1.1,r*.12+(Math.random()-.5)*2),c.life=0,c.max=.9+Math.random()*.5,c.size=.75+Math.random()*.55,this.mesh.setColorAt(a,this.col.set(o)),this.mesh.instanceColor.needsUpdate=!0,this.mesh.visible=!0}clear(){for(let t of this.parts)t.life=9;this.mesh.visible=!1}update(t){if(!this.mesh.visible)return;let e=!1,n=Math.exp(-t*1.8);for(let s=0;s<this.parts.length;s++){let r=this.parts[s];if(r.life+=t,r.life>=r.max){this.mesh.setMatrixAt(s,Sf);continue}e=!0,r.p.addScaledVector(r.v,t),r.v.multiplyScalar(n);let o=r.life/r.max,a=r.size*(.4+o*1.5);this.fade.array[s]=Math.min(1,o*8)*(1-o),this.mesh.setMatrixAt(s,this.m.compose(r.p,r.q,this.s.set(a,a*.85,a)))}this.mesh.visible=e,this.fade.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0}},jc=class{constructor(t,e=22){let n=new Mn(.02,.02,1);this.mat=new be({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.mesh=new Sn(n,this.mat,e),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.parts=Array.from({length:e},(s,r)=>({a:r/e*6.283+Math.random()*.2,r:3.6+Math.random()*3,z:-Math.random()*34,len:1.5+Math.random()*3})),this.m=new At,t.add(this.mesh)}update(t,e,n){let s=Math.min(1,Math.max(0,(e-34)/26))*.4+(n?.3:0);if(this.mat.opacity+=(s-this.mat.opacity)*Math.min(1,t*4),this.mesh.visible=this.mat.opacity>.02,!!this.mesh.visible){for(let r=0;r<this.parts.length;r++){let o=this.parts[r];o.z+=(e*.9+12)*t,o.z>-2&&(o.z-=34),this.m.makeScale(1,1,o.len).setPosition(Math.cos(o.a)*o.r,Math.sin(o.a)*o.r*.62,o.z),this.mesh.setMatrixAt(r,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}}},Qc=class{constructor(){this.k=0,this.size=new Rt,this.tex=null,this.mat=new Pn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{map:{value:null},k:{value:0},c:{value:new Rt(.5,.5)}},vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
        }`});let t=new Qt(new bn(2,2),this.mat);t.frustumCulled=!1,this.scene=new wr,this.scene.add(t),this.cam=new br}render(t,e,n){if(this.k+=(n-this.k)*Math.min(1,e*5),this.k<.03)return;t.getDrawingBufferSize(this.size),(!this.tex||this.tex.image.width!==this.size.x||this.tex.image.height!==this.size.y)&&(this.tex&&this.tex.dispose(),this.tex=new ec(this.size.x,this.size.y),this.tex.minFilter=this.tex.magFilter=Je,this.mat.uniforms.map.value=this.tex),t.copyFramebufferToTexture(this.tex),this.mat.uniforms.k.value=this.k;let s=t.autoClear;t.autoClear=!1,t.render(this.scene,this.cam),t.autoClear=s}},tl=class{constructor(t,e=16){let n=document.createElement("canvas");n.width=64,n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(0,0,0,.7)"),r.addColorStop(.55,"rgba(0,0,0,.35)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.setTransform(1,0,0,2,0,0),s.fillStyle=r,s.fillRect(0,0,64,64);let o=new bn(2.9,5.6).rotateX(-Math.PI/2);this.mesh=new Sn(o,new be({map:new Ei(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1712448}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.count=0,this.m=new At,this.q=new Ue,this.up=new R(0,1,0),this.p=new R,this.s=new R(1,1,1),t.add(this.mesh)}update(t){let e=0;for(let n of t){if(e>=this.mesh.instanceMatrix.count)break;this.mesh.setMatrixAt(e++,this.m.compose(this.p.set(n.x,n.y+.04,n.z),this.q.setFromAxisAngle(this.up,n.yaw),this.s))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},el=class{constructor(t,e=70){this.mesh=new Sn(new bn(.07,.11),new be({side:on,fog:!1,depthTest:!1}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.visible=!1;let n=[16762394,16777215,14886446,2385120,3123279,1226173],s=new xt;this.parts=Array.from({length:e},(r,o)=>(this.mesh.setColorAt(o,s.set(n[o%n.length])),{p:new R,v:new R,a:0,w:0})),this.t=9,this.m=new At,this.q=new Ue,this.e=new Qe,this.s=new R(1,1,1),t.add(this.mesh)}burst(){this.t=0,this.mesh.visible=!0;for(let t of this.parts)t.p.set((Math.random()-.5)*3.2,1.2+Math.random()*1.4,-2.2-Math.random()*1.5),t.v.set((Math.random()-.5)*1.2,-.4-Math.random()*.8,0),t.a=Math.random()*6,t.w=4+Math.random()*8}update(t){if(this.mesh.visible){if(this.t+=t,this.t>3.5)return this.mesh.visible=!1;this.parts.forEach((e,n)=>{e.p.addScaledVector(e.v,t),e.p.x+=Math.sin(this.t*3+n)*t*.3,e.a+=e.w*t,this.mesh.setMatrixAt(n,this.m.compose(e.p,this.q.setFromEuler(this.e.set(e.a,e.a*.7,0)),this.s))}),this.mesh.instanceMatrix.needsUpdate=!0}}};var wf=1/120,Tf=150,$m=180,Is=(i,t,e)=>Math.max(t,Math.min(e,i)),Km=i=>Math.atan2(Math.sin(i),Math.cos(i)),Br=i=>document.getElementById(i),nl=class{constructor({scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}){Object.assign(this,{scene:t,track:e,hud:n,engine:s,smoke:r,skids:o,onHit:a,onRestart:c}),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el={box:Br("chaseHud"),role:Br("chRole"),time:Br("chTime"),dist:Br("chDist"),meter:Br("chMeter"),meterBox:Br("chMeterBox")}}start(t,e,n){this.stop();let{track:s}=this;Object.assign(this,{role:t,active:!0,state:"go",t:0,meter:0,result:null,stuck:0,rev:0,side:0,blockT:0,slowT:0,endT:0,timeScale:1,cine:null,lockPlayer:!1,acc:0,smokeAcc:0,skidAcc:0,weave:Math.random()*10,mistakeT:void 0,impact:0,hitCd:0,lastInp:{},lowT:0,shown:!1,hinted:!1});let r=s.N,o=e.proj?e.proj.i:s.project(e.pos.x,e.pos.z).i,a=t==="runner"?-Math.round(75/s.seg):Math.round(45/s.seg),c=((o+a)%r+r)%r,l=s.tan[c];this.phys=new Or,this.phys.reset(s.at(c,t==="runner"?3.5:-3.5,0),Math.atan2(l.x,l.z)),this.phys.proj=s.project(this.phys.pos.x,this.phys.pos.z);let h=["black","white","red","blue","green","orange"];this.car=Cs(t==="runner"?"#2a5bff":"#ff2a4d",n,{plate:bo(),flag:"wave",paint:h[Math.floor(Math.random()*h.length)]}),this.car.group.add(Hc(t==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446",t==="runner"?"#2a5bff":"#ff2a4d")),this.scene.add(this.car.group),this.place();let u=this.el;u.box.classList.remove("hidden"),u.box.classList.toggle("cop",t==="cop"),u.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",u.meterBox.classList.toggle("hidden",t!=="cop"),this.hud.center(t==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435! \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(Tf/60*10)/10} \u043C\u0438\u043D \u2014 \u043D\u0435 \u0434\u0430\u0439 \u0441\u0435\u0431\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",5e3)}startOnline(t,e,n){this.stop(),Object.assign(this,{role:t,online:!0,active:!0,state:"go",t:0,meter:0,result:null,timeScale:1,cine:null,lockPlayer:!1,shown:!1,hinted:!1,endT:0,slowT:0,startAt:e,limit:n/1e3,oppPos:new R,caughtCd:0});let s=this.el;s.box.classList.remove("hidden"),s.box.classList.toggle("cop",t==="cop"),s.role.textContent=t==="runner"?"\u0422\u044B \u0443\u0431\u0435\u0433\u0430\u0435\u0448\u044C":"\u0422\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u044F",s.meterBox.classList.remove("hidden"),this.hud.message(t==="runner"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u0442\u0430\u0440\u0442\u0443\u0435\u0442 \u043F\u043E\u0437\u0430\u0434\u0438 \u0442\u0435\u0431\u044F. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C ${Math.round(this.limit/60*10)/10} \u043C\u0438\u043D \u0438 \u043D\u0435 \u0434\u0430\u0439 \u043F\u0440\u0438\u0436\u0430\u0442\u044C \u0441\u0435\u0431\u044F!`:"\u0414\u043E\u0433\u043E\u043D\u0438 \u0431\u0435\u0433\u043B\u0435\u0446\u0430 \u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F",6e3)}updateOnline(t,e){let n=t*this.timeScale,s=this.now();this.state==="go"&&s>=this.startAt&&(this.state="run",this.hud.center(this.role==="runner"?"\u041F\u041E\u0413\u041E\u041D\u042F!":"\u0412\u041F\u0415\u0420\u0401\u0414!",1400,"small")),this.state!=="done"&&(this.t=Math.max(0,(s-this.startAt)/1e3));let r=this.getOpp?this.getOpp():null,o=1/0;if(r&&(this.oppPos.set(r.x,r.y,r.z),o=Math.hypot(e.pos.x-r.x,e.pos.z-r.z)),this.state==="run")if(this.role==="runner"){let a=Math.hypot(e.vx,e.vz);o<10?this.meter=Math.min(1,this.meter+n/(a<10?1.4:3)):this.meter=Math.max(0,this.meter-n/4),this.caughtCd-=n,this.meter>=1&&this.caughtCd<=0&&(this.caughtCd=1,this.onCaught())}else this.meter=r&&r.m||0;this.engine.siren(this.role==="cop"?.45:r&&this.state!=="done"?Is(1.1-o/260,.12,1):0),this.state==="done"&&this.finishLogic(t,n,e,o),this.updateHud(o)}endOnline(t){!this.online||this.state==="done"||(this.state="done",this.result=t,this.lockPlayer=!0,this.endT=0,this.shown=!1,t==="caught"||t==="arrested"?(this.slowT=0,this.cine={a:Math.random()*Math.PI*2,pos:new R},this.engine.slowmo(!0)):(this.slowT=99,this.hud.center(t==="escaped"?"\u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small")))}stop(){this.online=!1,this.car&&(this.scene.remove(this.car.group),Rs(this.car.group,this.car),this.car=null),this.active=!1,this.timeScale=1,this.cine=null,this.lockPlayer=!1,this.el.box.classList.add("hidden"),this.engine.siren(0),this.engine.slowmo(!1)}gapAlong(t,e){let n=this.track.length,s=(t.proj.i-e.proj.i)*this.track.seg;return s-=Math.round(s/n)*n,s}aim(t,e,n){let s=this.phys,r=this.track,o=r.N,a=s.proj,c=Math.max(0,s.fwd),l=Math.round((7+c*.42)/r.seg),h=r.at((a.i+l)%o,Is(t,-6.2,6.2)),u=Km(Math.atan2(h.x-s.pos.x,h.z-s.pos.z)-s.yaw),f=0,d=Math.round((18+c*1.7)/r.seg);for(let g=0;g<d;g+=3)f=Math.max(f,Math.abs(r.curv[(a.i+g)%o]));let m=Math.min(85,Tc(f)*.93*e),x={steer:Is(u*2.6,-1,1)};return Math.abs(u)>1.6&&c>8?x.down=!0:c<m?x.up=!0:c>m+2.5&&(x.down=!0),x.nitro=n&&x.up&&Math.abs(u)<.25,this.ang=u,x}update(t,e){if(!this.active)return;if(this.online)return this.updateOnline(t,e);let n=t*this.timeScale,s=this.phys;if(this.t+=n,this.hitCd-=n,!e.proj)return;let r=Math.hypot(e.pos.x-s.pos.x,e.pos.z-s.pos.z),o=Math.hypot(e.vx,e.vz),a;this.role==="runner"?a=this.copBrain(n,e,r,o):a=this.runnerBrain(n,e,r);let c=["pursue","overtake","flee"].includes(this.state);c&&Math.abs(s.fwd)<2&&a.up?this.stuck+=n:this.rev<=0&&(this.stuck=0),this.stuck>1.2&&this.rev<=0&&(this.rev=1.1),this.rev>0&&(this.rev-=n,a={down:!0,steer:-Math.sign(this.ang||1)},this.rev<=0&&(this.stuck=0)),this.lowT=c&&Math.abs(s.fwd)<3?this.lowT+n:0,this.lowT>6&&r>90&&!this.inView(e)&&(this.respawnBot(),this.lowT=0),this.acc+=n;let l=0;for(;this.acc>=wf&&l<30;)s.update(wf,a,this.track),this.acc-=wf,l++;l===30&&(this.acc=0),this.lastInp=a,this.collide(e),this.place(n,a),this.effects(n,a);let h=this.role==="runner"?this.state!=="done"||this.result==="caught":!0;this.engine.siren(this.role==="cop"?.45:h?Is(1.1-r/260,.12,1):0),this.finishLogic(t,n,e,r),this.updateHud(r)}copBrain(t,e,n,s){let r=this.phys,o=this.gapAlong(e,r);switch(this.state){case"go":return this.t>2.5&&(this.state="pursue",this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0435\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435!",2e3)),{handbrake:!0};case"pursue":{let a=this.aim(e.proj.off*.8,1.04,o>30);return o>30&&(r.nitro=1),o<22&&o>-6&&(this.state="overtake",this.side=e.proj.off>0?-1:1),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"overtake":{r.nitro=Math.max(r.nitro,.5);let a=this.aim(e.proj.off+this.side*4.6,1.12,!0);return o<-9&&r.fwd>12&&(this.state="block",this.blockT=0,this.hud.message("\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0434\u043E\u0440\u043E\u0433\u0443!",1600)),o>50&&(this.state="pursue"),this.nearArrest(t,n,Math.hypot(e.vx,e.vz)),a}case"block":{this.blockT+=t;let a=r.proj.t,c=Math.abs(Km(r.yaw-Math.atan2(a.x,a.z))),l;return this.blockT<1.1&&c<1.25?l={handbrake:!0,steer:this.side,up:this.blockT<.2}:l={down:!0,handbrake:!0,steer:0},n<8&&s<9&&this.arrest(),this.blockT>2&&n<22&&s<2.5&&this.arrest(),(o>14&&this.blockT>1.2||this.blockT>8)&&(this.state="pursue",this.hud.message("\u0423\u0448\u043B\u0438 \u043E\u0442 \u043A\u043E\u0440\u0434\u043E\u043D\u0430! \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F",1600)),l}default:return{down:!0,handbrake:!0}}}nearArrest(t,e,n){e<7&&n<6?this.meter+=t/1.2:this.meter=Math.max(0,this.meter-t),this.meter>=1&&this.arrest()}runnerBrain(t,e,n){let s=this.phys,r=this.gapAlong(s,e);if(this.state==="go"&&(this.state="flee"),this.state!=="flee")return{down:!0,handbrake:Math.abs(s.fwd)>3};let o=r>150?.68:r>90?.8:r>30?.9:.86;this.mistakeT=(this.mistakeT??12+Math.random()*10)-t,this.mistakeT<0&&(o*=.45,this.mistakeT<-1.3&&(this.mistakeT=12+Math.random()*12));let a=Math.sin(this.t*.33+this.weave)*4.2,c=this.aim(a,o,r<45);return n<11?this.meter+=t/2.6:this.meter=Math.max(0,this.meter-t/6),this.meter>=1&&this.arrest(),c}inView(t){let e=this.phys,n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,r=Math.hypot(n,s)||1;return(n*Math.sin(t.yaw)+s*Math.cos(t.yaw))/r>.34&&r<220}respawnBot(){let t=this.phys,e=this.track,n=t.proj.i,s=e.tan[n];t.reset(e.at(n,0,0),Math.atan2(s.x,s.z)),t.proj=e.project(t.pos.x,t.pos.z),this.stuck=0,this.rev=0}collide(t){let e=this.phys,n=0,s=Mc({x:t.pos.x,z:t.pos.z,yaw:t.yaw},{x:e.pos.x,z:e.pos.z,yaw:e.yaw});if(s){let{nx:r,nz:o}=s,a=s.depth/2;t.pos.x+=r*a,t.pos.z+=o*a,e.pos.x-=r*a,e.pos.z-=o*a;let c=(t.vx-e.vx)*r+(t.vz-e.vz)*o;if(c<0){let l=-1.3*c/2;t.vx+=r*l,t.vz+=o*l,e.vx-=r*l,e.vz-=o*l,n=-c}}n>3&&this.hitCd<=0&&(this.hitCd=.35,this.onHit(n),this.state==="block"&&n>3&&this.arrest(),this.role==="cop"&&this.state==="flee"&&(this.meter+=Math.min(.35,n/25)))}place(t=0,e={}){let n=this.phys,s=this.car;s.group.position.copy(n.pos),s.group.rotation.set(n.pitch,n.yaw,0,"YXZ");let r=Is(n.lat*.012+n.steer*Math.abs(n.fwd)*.0018,-.09,.09);s.body.rotation.z+=(r-s.body.rotation.z)*Math.min(1,t*6),Fr(s,t,n.fwd,n.steer*.45,n.boosting,n.braking||e.handbrake&&Math.abs(n.fwd)<2)}effects(t,e){let n=this.phys;if(!(n.drifting||e.handbrake&&Math.abs(n.fwd)>6)){this.smokeAcc=0,this.skidAcc=0;return}let r=Math.sin(n.yaw),o=Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);for(this.smokeAcc+=t*30;this.smokeAcc>=1;){this.smokeAcc-=1;for(let h of[-1,1])this.smoke.emit(n.pos.x-r*1.4+a*h*.9,n.pos.y,n.pos.z-o*1.4+c*h*.9,n.vx,n.vz)}this.skidAcc+=Math.hypot(n.vx,n.vz)*t;let l=Math.atan2(n.vx,n.vz);for(;this.skidAcc>=.5;){this.skidAcc-=.5;for(let h of[-1,1])this.skids.add(n.pos.x-r*1.45+a*h*.8,n.pos.y,n.pos.z-o*1.45+c*h*.8,l)}}arrest(){this.state!=="done"&&(this.state="done",this.result=this.role==="runner"?"caught":"arrested",this.slowT=0,this.endT=0,this.lockPlayer=!0,this.cine={a:Math.random()*Math.PI*2,pos:new R},this.engine.slowmo(!0))}finishLogic(t,e,n,s){if(this.state!=="done"){let r=this.role==="runner"?Tf:$m;this.t>=r&&(this.state="done",this.result=this.role==="runner"?"escaped":"lost",this.lockPlayer=!0,this.endT=0,this.slowT=99,this.hud.center(this.role==="runner"?"\u041F\u041E\u0411\u0415\u0413 \u0423\u0414\u0410\u041B\u0421\u042F: \u0423\u0414\u0410\u041B\u041E\u0421\u042C \u0423\u0419\u0422\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0421\u041A\u0420\u042B\u041B\u0421\u042F",0,"small"));return}if(this.cine){this.slowT+=t;let r=this.online?this.oppPos:this.phys.pos,o=this.cine.pos.copy(n.pos).add(r).multiplyScalar(.5);o.y=Math.max(n.pos.y,r.y),this.cine.a+=t*.55,this.cine.r=Is(Number.isFinite(s)?s*.6+7:18,8,18);let a=this.slowT<2.4?.18:1;this.timeScale+=(a-this.timeScale)*Math.min(1,t*6),this.slowT>=2.4&&!this.shown&&(this.shown=!0,this.engine.slowmo(!1),this.hud.center(this.result==="caught"?"\u0422\u0415\u0411\u042F \u041F\u041E\u0419\u041C\u0410\u041B\u0418!":"\u041F\u041E\u0414\u041E\u0417\u0420\u0415\u0412\u0410\u0415\u041C\u042B\u0419 \u0417\u0410\u0414\u0415\u0420\u0416\u0410\u041D!",0,this.result==="caught"?"warn big":"small")),this.slowT>4.5&&(this.cine=null)}this.endT+=t,this.endT>2.5&&!this.hinted&&(this.hinted=!0,this.hud.message(this.online?"\u0421\u043A\u043E\u0440\u043E \u0441\u043D\u043E\u0432\u0430 \u043B\u043E\u0431\u0431\u0438 \u2014 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0439 \u043F\u043E\u0433\u043E\u043D\u0438":"Enter \u2014 \u0435\u0449\u0451 \u0440\u0430\u0437, Esc \u2014 \u0432 \u043C\u0435\u043D\u044E",6e3)),this.endT>8&&!this.online&&this.restart()}restart(){this.shown=!1,this.hinted=!1,this.hud.center(""),this.onRestart()}updateHud(t){let e=this.el,n=this.online?this.limit:this.role==="runner"?Tf:$m,s=Math.max(0,n-this.t),r=Math.floor(s/60),o=Math.floor(s%60);e.time.textContent=`${r}:${String(o).padStart(2,"0")}`;let a=this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446";e.dist.textContent=Number.isFinite(t)?`${a}: ${Math.round(t)} \u043C`:`${a}: \u2014`,e.dist.classList.toggle("near",t<40),(this.role==="cop"||this.online)&&(e.meter.style.width=`${Math.round(Is(this.meter,0,1)*100)}%`)}mapDot(){return!this.active||this.online?null:{x:this.phys.pos.x,z:this.phys.pos.z,color:this.role==="runner"?"#2a5bff":"#ff2a4d",name:this.role==="runner"?"\u041F\u043E\u043B\u0438\u0446\u0438\u044F":"\u0411\u0435\u0433\u043B\u0435\u0446"}}};var B=i=>document.getElementById(i),Fs=B("game"),oi=new Wa({canvas:Fs,antialias:!0,stencil:!0,powerPreference:"high-performance"});oi.setPixelRatio(Math.min(devicePixelRatio,1.5));oi.setSize(innerWidth,innerHeight);oi.debug.checkShaderErrors=!1;oi.toneMapping=Qn;oi.shadowMap.enabled=!0;oi.shadowMap.type=dc;var Ae=new wr;Ae.fog=new Xa(11132152,260,1500);var ae=new Pe(70,innerWidth/innerHeight,.3,3200),Zf=new R().setFromSphericalCoords(1,Ge.degToRad(48),Ge.degToRad(215));Ae.add(new cc(14478591,11578260,1.8));var ai=new Ir(16773330,2.8);ai.castShadow=!0;var Io=34,Ff=1024;ai.shadow.mapSize.set(Ff,Ff);Object.assign(ai.shadow.camera,{left:-Io,right:Io,top:Io,bottom:-Io,near:1,far:260});ai.shadow.bias=-6e-4;ai.shadow.normalBias=.04;Ae.add(ai,ai.target);var Fi=["low","high"].includes(localStorage.getItem("nr_gfx"))?localStorage.getItem("nr_gfx"):"auto",Do=!1,No=Fi!=="low",Wn=1;function Uo(){No=Fi!=="low"&&!(Fi==="auto"&&Do),ci&&(ci.every=No?2:5),ai.castShadow=No;let i=(Fi==="low"?1:Math.min(devicePixelRatio,1.5))*Wn;oi.setPixelRatio(i),$f()}function $f(){oi.setSize(innerWidth,innerHeight),ae.aspect=innerWidth/innerHeight,ae.updateProjectionMatrix(),Ot&&Ot.resize()}addEventListener("resize",$f);var te=new Lr,ag=new yc(te,Ae,Zf),Ot=new Yc;Ot.initMap(te);var ci=new Jc(Ae),Wo=new $c(Ae),Oo=new Kc(Ae);Ae.add(ae);var Cb=new jc(ae),Ib=new Qc,Pb=new tl(Ae),cg=new el(ae),Kf=(localStorage.getItem("nr_blur")||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on"))==="on",Jm=!1,ni=0,Ef=0,Fo=0,jm=!1,Ao=0,il=0,sl=0,Us=[],Po=null,cn=null,Af=0;function Lb(){cn&&Ae.remove(cn.group),cn=Cs("#ffffff",Ye,{plate:pe.plate,flag:"none"}),cn.group.traverse(i=>{i.isMesh&&(i.castShadow=!1,i.material=i.material.clone(),i.material.transparent=!0,i.material.opacity=.3,i.material.depthWrite=!1)}),cn.group.visible=!1,Ae.add(cn.group)}function Db(i,t){let e=we&&!ke&&qe>=1&&t>=Xn;if(e&&(Af+=i,Af>=.05&&(Af=0,Us.push([t-pl,L.pos.x,L.pos.y,L.pos.z,L.yaw,L.pitch]))),!cn||(cn.group.visible=!!(e&&Po),!cn.group.visible))return;let n=t-pl,s=Po.findIndex(l=>l[0]>n);if(s<0){cn.group.visible=!1;return}let r=Po[s],o=Po[Math.max(0,s-1)],a=r[0]>o[0]?(n-o[0])/(r[0]-o[0]):0,c=r[4]-o[4];c=Math.atan2(Math.sin(c),Math.cos(c)),cn.group.position.set(o[1]+(r[1]-o[1])*a,o[2]+(r[2]-o[2])*a,o[3]+(r[3]-o[3])*a),cn.group.rotation.set(o[5]+(r[5]-o[5])*a,o[4]+c*a,0,"YXZ")}function Nb(i){i>0&&i<=Ho&&Us.length>20&&(Po=Us,cn||Lb(),Ot.message(`\u041B\u0443\u0447\u0448\u0438\u0439 \u043A\u0440\u0443\u0433 ${hs(i)} \u2014 \u0442\u0435\u043F\u0435\u0440\u044C \u0441 \u0442\u043E\u0431\u043E\u0439 \u0435\u0434\u0435\u0442 \u043F\u0440\u0438\u0437\u0440\u0430\u043A`,2500)),Us=[]}var pn=new Zc,Tt=new Xc,gn="race",Dt=new nl({scene:Ae,track:te,hud:Ot,engine:pn,smoke:ci,skids:Wo,onHit:i=>{dn=Math.max(dn,Math.min(.9,i/20)),pn.burst(i/30)},onRestart:()=>lg()});Dt.onCaught=()=>Tt.send({type:"caught"});Dt.now=()=>Xo();Dt.getOpp=()=>{let i=null,t=1/0;for(let[e,n]of Ie){let s=ii[e];if(!n.shown||!s||s===Dt.role||Bs.has(e))continue;let r=Math.hypot(n.x-L.pos.x,n.z-L.pos.z);r<t&&(t=r,i={x:n.x,y:n.car.group.position.y,z:n.z,m:n.m||0})}return i};var mn="race",rl="race",ii={},Bs=new Set;function Ub(){if(!ve||gn==="race"||we||nn!=="lobby")return;!(Yn.length<=1)&&Dt.active&&!Dt.online&&(Dt.stop(),Ot.center(""),Ot.message("\u0414\u0440\u0443\u0433 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435!",3e3))}function lg(){let i=te.gridPose(0);L.reset(i.pos,i.yaw),L.nitro=1,L.proj=te.project(i.pos.x,i.pos.z),ks=i.i,Oi=i.yaw,Wo.clear(),ci.clear(),Ot.center("");let t=["sport","coupe","hatch","sedan","jeep"].filter(e=>e!==Ye);Dt.start(gn,L,gn==="runner"?"police":t[Math.floor(Math.random()*t.length)])}var Zn="MAIN",li="",kr=null,fl=!1,dl=i=>i.slice(0,3)+" "+i.slice(3);location.search&&history.replaceState(null,"",location.pathname);Uo();var ve=!1,Te=null,zo=0,Ui=3,nn="lobby",Bi="",$n="#e3262e",we=!1,Xn=0,qe=0,ks=0,Ns=!1,ke=!1,bl=0,pl=0,Ho=1/0,ml=0,Bf=0,Bo=!1,Yn=[],Qm="",tg=0,ol=0,gl=0,Oi=0,dn=0,Ro=0,Rf=0,Cf=0,Ni="",Ie=new Map,L=new Or,ln=null,Xo=()=>Date.now()+zo,Be={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(Be[i.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!(i.repeat||!ve)&&(i.code==="Enter"&&Dt.active&&!Dt.online&&Dt.state==="done"&&Dt.restart(),i.code==="Escape"&&Yo(B("settings").classList.contains("hidden")),i.code==="KeyR"&&ed(),i.code==="KeyC"&&(gl^=1),i.code==="KeyF"&&Qf(),i.code==="KeyM"&&Ot.message(pn.toggleMute()?"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D":"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D",1500),i.code==="KeyQ"&&(fg(Fi==="low"?"high":"low"),Ot.message(Fi!=="low"?"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u0432\u044B\u0441\u043E\u043A\u0430\u044F":"\u0413\u0440\u0430\u0444\u0438\u043A\u0430: \u043D\u0438\u0437\u043A\u0430\u044F (\u0431\u044B\u0441\u0442\u0440\u0435\u0435)",1500))))});addEventListener("keyup",i=>Be[i.code]=!1);var qo=()=>{for(let i in Be)Be[i]=!1;for(let i of xl)i();for(let i of document.querySelectorAll("#touch b.on"))i.classList.remove("on")};addEventListener("blur",qo);document.addEventListener("visibilitychange",()=>{qo(),Cg.getDelta()});var kf=!1,Ob=()=>{let i={up:Be.KeyW||Be.ArrowUp,down:Be.KeyS||Be.ArrowDown,left:Be.KeyA||Be.ArrowLeft,right:Be.KeyD||Be.ArrowRight,handbrake:Be.Space,nitro:Be.KeyT||Be.ShiftLeft||Be.ShiftRight};return(i.left||i.right||i.handbrake||hl)&&(kf=!0),le.ctl!=="keys"&&le.gas==="auto"&&!i.down&&!ke&&(kf||we||Dt.active)&&(i.up=!0),!i.left&&!i.right&&hl!==0&&(i.steer=hl),i},xl=[],Fb="ontouchstart"in window||navigator.maxTouchPoints>0,Os=Fb&&matchMedia("(pointer: coarse)").matches;{for(let t of document.querySelectorAll("#touch b")){let e=t.dataset.k,n=new Set,s=o=>{o.preventDefault(),n.add(o.pointerId),Be[e]=!0,t.classList.add("on"),e==="KeyR"&&ve&&ed(),e==="KeyC"&&ve&&(gl^=1)},r=o=>{o.preventDefault(),n.delete(o.pointerId),!n.size&&(Be[e]=!1,t.classList.remove("on"))};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),xl.push(()=>{n.clear(),Be[e]=!1,t.classList.remove("on")})}let i=t=>{if(!t.touches||t.touches.length===0)for(let e of xl)e()};document.addEventListener("touchend",i,{passive:!0}),document.addEventListener("touchcancel",i,{passive:!0}),B("touch").addEventListener("contextmenu",t=>t.preventDefault())}document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var le={ctl:localStorage.getItem("nr_ctl"),side:localStorage.getItem("nr_side")==="right"?"right":"left",sens:Number(localStorage.getItem("nr_sens"))||1,gas:localStorage.getItem("nr_gas")==="manual"?"manual":"auto"};Os?["buttons","wheel"].includes(le.ctl)||(le.ctl="buttons"):le.ctl="keys";le.sens=Math.min(2,Math.max(.5,le.sens));var zf=2.4,ri=B("wheel"),hl=0,Ds=0,si=null,hg=i=>{let t=ri.getBoundingClientRect();return Math.atan2(i.clientY-(t.top+t.height/2),i.clientX-(t.left+t.width/2))};ri.addEventListener("pointerdown",i=>{i.preventDefault();try{ri.setPointerCapture(i.pointerId)}catch{}si={id:i.pointerId,last:hg(i)},ri.classList.add("on")});ri.addEventListener("pointermove",i=>{if(!si||i.pointerId!==si.id)return;i.preventDefault();let t=hg(i),e=t-si.last;e=Math.atan2(Math.sin(e),Math.cos(e)),si.last=t,Ds=Math.max(-zf,Math.min(zf,Ds+e))});var Bb=i=>{!si||i.pointerId!==si.id||(si=null,ri.classList.remove("on"))};for(let i of["pointerup","pointercancel","lostpointercapture"])ri.addEventListener(i,Bb);xl.push(()=>{si=null,ri.classList.remove("on")});function kb(i){si||(Ds*=Math.exp(-i*9)),Math.abs(Ds)<.002&&(Ds=0);let t=-Ds/zf*le.sens;hl=le.ctl==="wheel"&&Math.abs(t)>.03?Math.max(-1,Math.min(1,t)):0,ri.firstElementChild.style.transform=`rotate(${Ds}rad)`}var ko=document.documentElement,Jf=!!(ko.requestFullscreen||ko.webkitRequestFullscreen),jf=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches||navigator.standalone===!0,zb=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||jf;async function Qf(i){var t,e;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):Jf?(ko.requestFullscreen?await ko.requestFullscreen({navigationUI:"hide"}):ko.webkitRequestFullscreen(),Os&&await((e=(t=screen.orientation)==null?void 0:t.lock)==null?void 0:e.call(t,"landscape").catch(()=>{}))):!i&&!jf&&Yo(!0)}catch{}}B("fsHint").textContent=jf?"\u0418\u0433\u0440\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D.":Jf?Os?"":"\u041A\u043B\u0430\u0432\u0438\u0448\u0430 F \u2014 \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E.":"\u041D\u0430 iPhone: \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB \u2192 \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0414\u043E\u043C\u043E\u0439\xBB. \u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439 \u0438\u0433\u0440\u0443 \u0441 \u044D\u0442\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438 \u2014 \u043E\u043D\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D, \u043A\u0430\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.";B("fsBtn2").classList.toggle("hidden",!Jf);function Hi(){let i=le.ctl!=="keys";document.body.classList.toggle("touch",i),document.body.classList.toggle("autogas",i&&le.gas==="auto"),B("gasRow").classList.toggle("hidden",!Os);for(let t of B("gasSeg").children)t.classList.toggle("on",t.dataset.v===le.gas);document.body.classList.toggle("wheelmode",le.ctl==="wheel"),document.body.classList.toggle("swapped",i&&le.side==="right"),B("ctlRow").classList.toggle("hidden",!Os),B("sideRow").classList.toggle("hidden",!Os);for(let t of B("sideSeg").children)t.classList.toggle("on",t.dataset.v===le.side);B("touch").classList.toggle("hidden",!i),ri.classList.toggle("hidden",le.ctl!=="wheel");for(let t of B("ctlSeg").children)t.classList.toggle("on",t.dataset.v===le.ctl);L.sens=le.ctl==="wheel"?1:le.sens,B("sens").value=le.sens,B("sensVal").textContent="\xD7"+le.sens.toFixed(1);for(let t of B("blurSeg").children)t.classList.toggle("on",t.dataset.v==="on"===Kf);for(let t of B("gfxSeg").children)t.classList.toggle("on",t.dataset.v===Fi);for(let t of B("sndSeg").children)t.classList.toggle("on",t.dataset.v==="off"==!!pn.muted)}function Yo(i){B("settings").classList.toggle("hidden",!i),B("exitBtn").classList.toggle("hidden",!ve),i&&Hi()}B("setBtn").onclick=i=>{i.currentTarget.blur(),Yo(B("settings").classList.contains("hidden"))};B("fsBtn2").onclick=i=>{i.currentTarget.blur(),Qf()};B("homeSet").onclick=()=>Yo(!0);var ug=!1,td=()=>{ug=!0,sessionStorage.removeItem("nr_back"),location.reload()};B("exitBtn").onclick=td;B("setClose").onclick=i=>{i.currentTarget.blur(),Yo(!1)};B("ctlSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;!t||i.target.disabled||(i.target.blur(),le.ctl=t,localStorage.setItem("nr_ctl",t),qo(),Hi(),$f())};B("sideSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),le.side=t,localStorage.setItem("nr_side",t),qo(),Hi())};B("gasSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),le.gas=t,localStorage.setItem("nr_gas",t),qo(),Hi())};B("sens").oninput=i=>{le.sens=Number(i.target.value),localStorage.setItem("nr_sens",String(le.sens)),L.sens=le.ctl==="wheel"?1:le.sens,Hi()};function fg(i){Fi=i,Do=!1,localStorage.setItem("nr_gfx",i),Uo(),Hi()}B("blurSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),Kf=t==="on",localStorage.setItem("nr_blur",t),Hi())};B("gfxSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),fg(t))};B("sndSeg").onclick=i=>{let t=i.target.dataset&&i.target.dataset.v;t&&(i.target.blur(),t==="off"!=!!pn.muted&&pn.toggleMute(),Hi())};Hi();function ed(){if(we&&Xo()<Xn)return;let i=L.proj||te.project(L.pos.x,L.pos.z),t=te.N,e=i.i;for(let r=0;r<20;r++){let o=te.pts[e],a=!1;for(let c of Ie.values())c.shown&&Math.hypot(c.x-o.x,c.z-o.z)<7&&(a=!0);if(!a)break;e=(e-4+t)%t}let n=te.tan[e],s=L.nitro;L.reset(te.at(e,0,0),Math.atan2(n.x,n.z)),L.nitro=s,Oi=L.yaw,ni=0}var Un=B("nameInput");Un.value=localStorage.getItem("nr_name")||"";var Sl=i=>String(i??"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim().slice(0,16),pe=(()=>{try{return JSON.parse(localStorage.getItem("nr_look"))||{}}catch{return{}}})();pe={paint:ei[pe.paint]?pe.paint:Eo,plate:pe.plate?Mo(pe.plate):bo(),flag:Dc(pe.flag)};$n=zc(pe.paint);var wl=()=>localStorage.setItem("nr_look",JSON.stringify(pe)),nd="home";function Zo(i){nd=i;for(let t of document.querySelectorAll("#menu .screen"))t.hidden=t.dataset.screen!==i;i==="friends"&&Tl("list"),ne&&Ko()}for(let i of document.querySelectorAll("#menu .back"))i.onclick=()=>Zo("home");B("friendsBtn").onclick=()=>Zo("friends");B("offlineBtn").onclick=()=>{Tt.use("offline"),El("SOLO","race",!0)};if(!Tt.canOnline)for(let i of["offlineBtn","friendsBtn"])B(i).classList.add("hidden");B("garageBtn").onclick=()=>Zo("garage");Un.addEventListener("input",()=>localStorage.setItem("nr_name",Sl(Un.value)));Un.addEventListener("keydown",i=>i.key==="Enter"&&(Un.blur(),B("playBtn").click()));Un.addEventListener("input",()=>Un.classList.remove("need"));function dg(){return Sl(Un.value)?!1:(Zo("home"),Un.classList.add("need"),B("menuErr").textContent="\u041D\u0430\u043F\u0438\u0448\u0438 \u0441\u0432\u043E\u0439 \u043D\u0438\u043A \u2014 \u0435\u0433\u043E \u0443\u0432\u0438\u0434\u044F\u0442 \u0434\u0440\u0443\u0437\u044C\u044F",Un.focus(),!0)}var Hf=!1,id="list";function Tl(i){id=i;let t=Hf=i==="join";for(let e of B("roomSeg").children)e.classList.toggle("on",e.dataset.v===i);B("roomsBox").hidden=i!=="list",B("roomForm").hidden=B("friendsGo").hidden=i==="list",i==="list"&&pg(),B("idRow").hidden=!t,B("passInput").placeholder=t?"\u0415\u0441\u043B\u0438 \u0435\u0441\u0442\u044C":"\u041C\u043E\u0436\u043D\u043E \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F",B("friendsGo").textContent=t?"\u0412\u043E\u0439\u0442\u0438":"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",B("roomErr").textContent=""}B("roomSeg").onclick=i=>i.target.dataset.v&&Tl(i.target.dataset.v);var If=!1;async function pg(){if(!(ve||If||nd!=="friends"||id!=="list")){if(Tt.use("online"),!Tt.open){If=!0,B("roomsList").children.length||(B("roomsHint").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026");try{await Tt.connect()}catch{B("roomsHint").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437\u2026";return}finally{If=!1}}Tt.send({type:"rooms"})}}setInterval(pg,3e3);Tt.on("rooms",i=>{B("roomsHint").textContent=i.list.length?"":"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 \u043A\u043E\u043C\u043D\u0430\u0442 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E \u0438 \u0441\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0437\u044C\u044F\u043C ID.",B("roomsList").replaceChildren(...i.list.map(t=>{let e=document.createElement("li"),n=document.createElement("button"),s=document.createElement("b"),r=document.createElement("span"),o=document.createElement("i");return n.type="button",s.textContent=dl(t.id),r.textContent=t.host+(t.race?" \xB7 \u0435\u0434\u0443\u0442":"")+(t.lock?" \xB7 \u043F\u0430\u0440\u043E\u043B\u044C":""),o.textContent=`${t.n}/${i.max}`,n.append(s,o,r),n.disabled=t.n>=i.max,n.onclick=()=>{t.lock?(Tl("join"),B("codeInput").value=dl(t.id),B("passInput").focus()):(li="",El(t.id,"race",!1))},e.append(n),e}))});B("codeInput").addEventListener("input",()=>{let i=B("codeInput").value.replace(/\D/g,"").slice(0,6);B("codeInput").value=i.length>3?dl(i):i,B("roomErr").textContent=""});for(let i of["codeInput","passInput"])B(i).addEventListener("keydown",t=>t.key==="Enter"&&(B(i).blur(),B("friendsGo").click()));function $o(i,t){if(ki(!1),B("menuErr").textContent="",nd!=="friends")return void(B("menuErr").textContent=i);id==="list"&&Tl("join"),B("roomErr").textContent=i,t&&B(t).focus()}var Vf=B("paints");for(let[i,t]of Object.entries(ei)){let e=document.createElement("button");e.type="button",e.className="swatch"+(i===pe.paint?" sel":""),e.dataset.id=i,e.style.background=zc(i),e.title=t.name,e.setAttribute("aria-label",t.name),e.onclick=()=>{pe.paint=i,$n=zc(i),wl();for(let n of Vf.children)n.classList.toggle("sel",n===e);ne&&ne.setPaint&&ne.setPaint(i),mg()},Vf.append(e)}function mg(){let i=Om.includes(Ye);for(let t of Vf.children)t.disabled=i;B("paintName").textContent=i?"\u2014 \u043F\u043E\u043B\u0438\u0446\u0435\u0439\u0441\u043A\u0430\u044F \u0440\u0430\u0441\u043A\u0440\u0430\u0441\u043A\u0430":ei[pe.paint].name}for(let i of Lc)B("plReg").append(new Option(i,i));var gg=B("platePreview");function xg(){let i=pe.plate;for(let t of B("plateStyle").children)t.classList.toggle("on",t.dataset.v===i.style);B("plateTj").hidden=i.style!=="tj",B("plateCustom").hidden=i.style!=="custom",i.style==="tj"?(B("plNum").value=i.num,B("plSer").value=i.ser,B("plReg").value=i.reg):B("plText").value=i.text,Nc(gg,i)}function sd(){var t;let i=((t=B("plateStyle").querySelector(".on"))==null?void 0:t.dataset.v)||"tj";B("plNum").value=B("plNum").value.replace(/\D/g,"").slice(0,4),B("plSer").value=B("plSer").value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,2),B("plText").value=B("plText").value.toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9),pe.plate=Mo(i==="tj"?{style:i,num:B("plNum").value,ser:B("plSer").value,reg:B("plReg").value}:{style:i,text:B("plText").value}),wl(),Nc(gg,pe.plate),ne&&ne.setPlate&&ne.setPlate(pe.plate)}for(let i of["plNum","plSer","plText"])B(i).addEventListener("input",sd);B("plReg").onchange=sd;B("plateStyle").onclick=i=>{let t=i.target.closest("button");t&&t.dataset.v!==pe.plate.style&&(pe.plate=t.dataset.v==="tj"?bo():{style:"custom",text:Sl(Un.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g,"").slice(0,9)||"NITRO"},pe.plate=Mo(pe.plate),xg(),sd())};xg();function _g(){for(let i of B("flagSel").children)i.classList.toggle("on",i.dataset.v===pe.flag)}B("flagSel").onclick=i=>{let t=i.target.closest("button");t&&(pe.flag=Dc(t.dataset.v),wl(),_g(),Ko())};_g();var Lo=Object.keys(Di),Ye=Di[localStorage.getItem("nr_model")]?localStorage.getItem("nr_model"):kc,ne=null;function Ko(){if(!Hm())return;ne&&(Ae.remove(ne.group),Rs(ne.group,ne)),ne=Cs($n,Ye,pe);let i=te.gridPose(0);ne.group.position.copy(i.pos),ne.group.rotation.y=i.yaw,Ae.add(ne.group),B("carName").textContent=Di[Ye],B("carSpec").textContent=Um[Ye]||"",B("garageCar").textContent=Di[Ye],B("stats").replaceChildren(...[["v","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C"],["a","\u0420\u0430\u0437\u0433\u043E\u043D"],["g","\u0420\u0443\u043B\u044C"],["n","\u041D\u0438\u0442\u0440\u043E"]].flatMap(([t,e])=>{let n=document.createElement("dt"),s=document.createElement("dd"),r=document.createElement("i");return n.textContent=e,r.style.width=`${Math.round((zu[Ye][t]-.9)/.17*100)}%`,s.append(r),[n,s]})),mg(),Hb()}var yg=i=>vg(Lo[(Lo.indexOf(Ye)+i+Lo.length)%Lo.length]),vg=i=>{Ye=i,localStorage.setItem("nr_model",i),Ko()};for(let i of Lo){let t=document.createElement("button"),e=new Image(208,112);t.type="button",t.dataset.id=i,t.setAttribute("aria-label",Di[i]),e.alt="",e.loading="lazy",e.src=(window.__ASSETS||{})[i+".webp"]||`/cars/${i}.webp`,t.append(e),t.onclick=()=>vg(i),B("cars").append(t)}function Hb(){for(let i of B("cars").children){let t=i.dataset.id===Ye;i.classList.toggle("sel",t),i.setAttribute("aria-pressed",t),t&&i.offsetWidth&&(B("cars").scrollLeft=i.offsetLeft-B("cars").offsetLeft-(B("cars").clientWidth-i.offsetWidth)/2)}}B("carPrev").onclick=()=>yg(-1);B("carNext").onclick=()=>yg(1);var ki=i=>{for(let t of["playBtn","friendsGo"])B(t).disabled=i};ki(!1);B("menuErr").textContent="";var Mg=!1,bg=0,Sg=zm(i=>bg=Math.round(i*100)).then(()=>{Mg=!0,B("menuErr").textContent.startsWith("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430")&&(B("menuErr").textContent=""),Ko(),Gb()},()=>{B("menuErr").textContent="\u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."});Sg.catch(()=>{});Zo("home");var qn={yaw:.7,pitch:.16,dist:6.9,idle:99,drag:null};Fs.addEventListener("pointerdown",i=>{ve||(qn.drag={x:i.clientX,y:i.clientY,id:i.pointerId},Fs.setPointerCapture(i.pointerId))});Fs.addEventListener("pointermove",i=>{let t=qn.drag;!t||t.id!==i.pointerId||(qn.yaw-=(i.clientX-t.x)*.008,qn.pitch=Math.max(.04,Math.min(1.1,qn.pitch+(i.clientY-t.y)*.005)),t.x=i.clientX,t.y=i.clientY,qn.idle=0)});var wg=()=>qn.drag=null;Fs.addEventListener("pointerup",wg);Fs.addEventListener("pointercancel",wg);Fs.addEventListener("wheel",i=>{ve||(i.preventDefault(),qn.dist=Math.max(4.2,Math.min(13,qn.dist*(1+Math.sign(i.deltaY)*.1))),qn.idle=0)},{passive:!1});var _l=!1;async function El(i,t,e){if(dg())return;if(ki(!0),!Mg){let r=setInterval(()=>B("menuErr").textContent=`\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u0430\u0448\u0438\u043D ${bg}%`,150);try{await Sg}catch{clearInterval(r),ki(!1);return}finally{clearInterval(r)}}Zn=i||"MAIN",gn=t,_l=e,Bi=Sl(Un.value),localStorage.setItem("nr_name",Bi),i!=="SOLO"&&Tt.use("online"),localStorage.setItem("nr_color",$n),wl(),pn.start(),Os&&!zb()&&await Promise.race([Qf(!0),new Promise(r=>setTimeout(r,800))]);let n=Date.now(),s=setInterval(()=>{let r=Math.round((Date.now()-n)/1e3);B("menuErr").textContent=r<4?"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026":`\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F: ${r} \u0441 (\u0431\u044B\u0432\u0430\u0435\u0442 \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B)`},250);try{Tt.open||await Tt.connect()}catch{B("menuErr").textContent="\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.",ki(!1);return}finally{clearInterval(s)}Tt.send({type:"join",name:Bi,color:$n,model:Ye,look:pe,room:i||void 0,create:!i,pass:li,role:gn})}B("playBtn").onclick=()=>dg()?0:Tt.canOnline?El("MAIN","race",!0):B("offlineBtn").onclick();B("friendsGo").onclick=()=>{let i=B("codeInput").value.replace(/\D/g,"");if(Hf&&i.length!==6)return $o("ID \u2014 \u044D\u0442\u043E 6 \u0446\u0438\u0444\u0440. \u0421\u043F\u0440\u043E\u0441\u0438 \u0443 \u0434\u0440\u0443\u0433\u0430.","codeInput");li=B("passInput").value.trim(),El(Hf?i:null,"race",!1)};B("leaveBtn").onclick=td;B("lostBtn").onclick=B("menuBtn").onclick=td;B("againBtn").onclick=()=>{_l=!0,B("againBtn").disabled=!0,nn==="lobby"&&Tg()};function Tg(){!_l||nn!=="lobby"||Bo||!ve||(_l=!1,Tt.send({type:"ready",value:!0}))}B("readyBtn").onclick=i=>{let t=kr===Te;t&&Yn.length<2&&gn!=="race"?(lg(),od()):t?Tt.send({type:"start"}):Tt.send({type:"ready",value:!Bo}),i.currentTarget.blur()};var zi="",Ls=0,Vo=!1,yl=!1,Gf=()=>Dt.active&&!Dt.online;Tt.on("welcome",i=>{if(Te=i.id,zi=i.token||"",rd(),yl){yl=!1,i.room&&(Zn=i.room),zo=i.serverTime-Date.now();return}li=i.pass||"",i.room&&(Zn=i.room),kf=!1,zo=i.serverTime-Date.now(),Tt.send({type:"ping",c:Date.now()}),Ui=i.laps,ve=!0,ne&&(Ae.remove(ne.group),Rs(ne.group,ne),ne=null),Eg();let t=te.gridPose(Math.floor(Math.random()*8));L.reset(t.pos,t.yaw),ks=t.i,Oi=t.yaw,B("menuErr").textContent="",B("menu").classList.add("hidden"),document.body.classList.add("ingame"),Ot.show(!0),Ot.helpHint()});var Pf=1/0;setInterval(()=>ve&&Tt.send({type:"ping",c:Date.now()}),2e3);setInterval(()=>ve&&!Tt.offline&&Tt.open&&Date.now()-Tt.heard>6e3&&Tt.drop(),1e3);Tt.on("pong",i=>{let t=Date.now(),e=t-i.c;if(e<0||e>5e3)return;let n=i.s+e/2-t;e<=Pf*1.5&&(zo+=(n-zo)*.3),Pf=Math.min(Pf*1.05,e)});var vl=0;Tt.on("lobby",i=>{let t=nn;nn=i.phase,Ui=i.laps,Xn=i.startAt,i.game&&(mn=i.game),Yn=i.players,Wb(i.players),nn==="lobby"&&(B("results").classList.add("hidden"),t!=="lobby"&&(we=!1,ke=!1,Dt.online&&Dt.stop(),Bs.clear(),Ot.center(""))),vl=i.goAt||0,kr=i.host??null,fl=!!i.bots,Ub(),od(),Tg()});Tt.on("countdown",i=>{Xn=i.startAt,nn="countdown",mn=i.game||"race",ii=i.roles||{},Bs.clear();let t=i.slots[Te];if(t===void 0)return;we=!0,rl=ii[Te]||"race",ke=!1,qe=0,Ns=!1,Ho=1/0,bl=0;let e=te.gridPose(t);if(mn==="chase"){let n=Object.keys(ii).filter(r=>ii[r]===rl).map(Number).sort((r,o)=>r-o),s=Math.max(0,n.indexOf(Te));if(e=te.gridPose(s),rl==="cop"){let r=te.N,o=((e.i-Math.round(52/te.seg))%r+r)%r,a=te.tan[o];e={pos:te.at(o,s%2?3.4:-3.4,0),yaw:Math.atan2(a.x,a.z),i:o}}Dt.startOnline(rl,i.startAt,i.chaseMs||15e4)}else Dt.active&&Dt.stop();Vo=!1,L.reset(e.pos,e.yaw),L.nitro=1,ks=e.i,Oi=e.yaw,Ni="",Wo.clear(),ci.clear(),ni=0,dn=0,od()});Tt.on("snap",i=>{for(let t of i.players){if(t.id===Te)continue;let e=Ie.get(t.id);if(!e)continue;t.t=t.t||i.t,e.seen=i.t,e.prog=t.prog,e.m=t.m||0;let n=e.buf[e.buf.length-1];n&&t.t<=n.t||(e.buf.push(t),e.buf.length>40&&e.buf.shift(),e.prog=t.prog,e.m=t.m||0)}});Tt.on("caught",i=>{if(Bs.add(i.id),i.id===Te)Dt.endOnline("caught");else{let t=Ie.get(i.id);Ot.message(`${t?t.name:"\u0411\u0435\u0433\u043B\u0435\u0446"} \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D!`,3e3)}});Tt.on("chaseEnd",i=>{let t=Object.keys(ii).map(Number),e=i.result==="caught"?t.filter(r=>ii[r]==="cop"):t.filter(r=>ii[r]==="runner"&&!Bs.has(r)),n=e.map(zr).join(", "),s=i.result==="caught"?`\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442: ${n}`:`${n} ${e.length>1?"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u044E\u0442 \u2014 \u0443\u0448\u043B\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!":"\u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u2014 \u0443\u0448\u0451\u043B \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438!"}`;Dt.online&&(Dt.role==="cop"?Dt.endOnline(i.result==="caught"?"arrested":"lost"):Dt.endOnline(i.result==="escaped"?"escaped":"caught")),setTimeout(()=>{nn==="results"&&(B("resTitle").textContent="\u0418\u0442\u043E\u0433\u0438 \u043F\u043E\u0433\u043E\u043D\u0438",B("resMe").classList.add("hidden"),B("againBtn").disabled=!1,B("resWinner").textContent=n?s:"",B("resTable").replaceChildren(...t.map(r=>{let o=document.createElement("tr");r===Te&&(o.className="me");let a=document.createElement("td");a.textContent=e.includes(r)?"1":"";let c=document.createElement("td");c.textContent=zr(r);let l=document.createElement("td");return l.textContent=ii[r]==="cop"?"\u043F\u043E\u043B\u0438\u0446\u0438\u044F":Bs.has(r)?"\u043F\u043E\u0439\u043C\u0430\u043D":"\u0443\u0448\u0451\u043B",o.append(a,c,l),o})),B("results").classList.remove("hidden"))},4600)});function zr(i){if(i===Te)return Bi;let t=Ie.get(i);if(t)return t.name;let e=Yn.find(n=>n.id===i);return e?e.name:"\u0418\u0433\u0440\u043E\u043A"}Tt.on("noFinish",i=>{!we||mn!=="race"||(ke=!1,qe=i.prog>=te.N?Math.min(Ui,Math.floor(i.prog/te.N)):0,Ns=(i.prog%te.N+te.N)%te.N>te.N*.4,Vo=!0,Ot.center(`\u041A\u0420\u0423\u0413 ${Math.max(1,qe)} \u0418\u0417 ${Ui}`,2e3,"small"))});Tt.on("finished",i=>{if(i.id===Te)ke||(ml=i.time),ke=!0,bl=i.place,Ot.center(i.place===1?"\u041F\u041E\u0411\u0415\u0414\u0410!":`\u0424\u0418\u041D\u0418\u0428! ${i.place} \u041C\u0415\u0421\u0422\u041E`,5e3,"small"),i.place<=3&&cg.burst();else{let t=Ie.get(i.id);t&&(t.finished=!0,t.place=i.place),i.place===1&&Ot.center(`${zr(i.id).toUpperCase()} \u041F\u041E\u0411\u0415\u0416\u0414\u0410\u0415\u0422!`,3500,"small"),Ot.message(`${zr(i.id)} \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B ${i.place}-\u043C \u2014 ${hs(i.time)}`)}});Tt.on("results",i=>{B("resTable").replaceChildren(...i.list.map(s=>{let r=document.createElement("tr");s.id===Te&&(r.className="me");let o=document.createElement("td");o.textContent=s.place??"\u2014";let a=document.createElement("td"),c=document.createElement("span");c.className="dot",c.style.background=s.color,a.append(c,document.createTextNode(s.name));let l=document.createElement("td");return l.textContent=s.place?hs(s.time):"\u043D\u0435 \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B",r.append(o,a,l),r}));let e=i.list.find(s=>s.place===1),n=i.list.find(s=>s.id===Te);B("resTitle").textContent="\u0424\u0438\u043D\u0438\u0448",B("resMe").classList.toggle("hidden",!n),B("resPos").textContent=n&&n.place||"\u2014",B("resTime").textContent=n&&n.place?hs(n.time):"\u2014",B("resBest").textContent=hs(Ho),B("againBtn").disabled=!1,Ot.hintsDone(),B("resWinner").textContent=e?`${e.name} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442!`:"\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0434\u043E\u0435\u0445\u0430\u043B \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430",B("results").classList.remove("hidden"),Ot.center("")});Tt.on("left",i=>Go(i.id));Tt.on("full",()=>{$o("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 14 \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.")});Tt.on("noRoom",()=>$o("\u041D\u0435\u0442 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0441 \u0442\u0430\u043A\u0438\u043C ID. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0438\u0444\u0440\u044B \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u044E.","codeInput"));Tt.on("needPass",()=>$o("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0441 \u043F\u0430\u0440\u043E\u043B\u0435\u043C. \u0412\u043F\u0438\u0448\u0438 \u043F\u0430\u0440\u043E\u043B\u044C.","passInput"));Tt.on("badPass",()=>$o("\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442.","passInput"));B("inviteBtn").onclick=async i=>{let t=i.currentTarget,e=t.querySelector("span");t.blur();let n=`NITRO RUSH: ID ${Zn}`+(li?`, \u043F\u0430\u0440\u043E\u043B\u044C ${li}`:"");try{await navigator.clipboard.writeText(n),e.textContent="\u0413\u043E\u0442\u043E\u0432\u043E!"}catch{prompt("\u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0434\u0440\u0443\u0433\u0443:",n)}setTimeout(()=>e.textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",2e3)};function Eg(){ln&&(Ae.remove(ln.group),Rs(ln.group,ln));let i=gn==="cop"?"police":Ye;L.spec=zu[i]||bc,ln=Cs($n,i,pe),Ae.add(ln.group)}B("roleSeg").onclick=i=>{let t=i.target.dataset.v;!t||t===gn||(gn=t,Eg(),Tt.send({type:"role",value:t,model:t==="cop"?"police":Ye}))};B("botsBtn").onclick=()=>Tt.send({type:"bots",value:!fl});var ul=15e3,Vb=i=>new Promise(t=>setTimeout(t,i)),Wf=null;function rd(){Ls=0,clearInterval(Wf),B("rejoin").classList.add("hidden")}Tt.on("close",async()=>{if(!ve)return ki(!1);if(!zi)return ng();if(!Ls){Ls=Date.now();let t=()=>{B("rejoin").classList.toggle("hidden",Gf());let e=Math.max(0,Math.ceil((Ls+ul-Date.now())/1e3));B("rejoinTxt").textContent=`\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C ${we?"\u0432 \u0433\u043E\u043D\u043A\u0443":"\u0432 \u0438\u0433\u0440\u0443"}: ${e} \u0441`};t(),clearInterval(Wf),Wf=setInterval(t,250)}let i=Ls;for(;Ls===i&&(Gf()||Date.now()-i<ul);){try{return await Tt.connect(4e3),Tt.send({type:"resume",token:zi})}catch{}await Vb(Date.now()-i<ul?600:3e3)}Ls===i&&ng()});Tt.on("resumed",i=>{ve||(Tt.emit("welcome",{...i,token:zi}),i.racing&&(Tt.emit("countdown",{...i,slots:{[i.id]:0}}),ke=!0)),rd();for(let t of Ie.values())t.buf.length=0;for(let t of i.caught||[])Bs.add(t);we&&i.racing&&mn==="race"?i.finished?(ke=!0,ml=i.time,bl=i.place):i.state&&eg(i.state):we&&i.racing&&i.state&&eg(i.state),Ot.message("\u0421\u0432\u044F\u0437\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C",1500)});setInterval(()=>{ug||!ve||(we&&!ke&&zi?sessionStorage.setItem("nr_back",JSON.stringify({token:zi,room:Zn,pass:li,name:Bi,model:Ye,color:$n,mode:gn,t:Date.now()})):sessionStorage.removeItem("nr_back"))},1e3);async function Gb(){let i=null;try{i=JSON.parse(sessionStorage.getItem("nr_back"))}catch{}if(!(!i||!i.token||Date.now()-i.t>ul)){ki(!0),B("menuErr").textContent="\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C \u0432 \u0433\u043E\u043D\u043A\u0443\u2026",li=i.pass||"",{token:zi,room:Zn,name:Bi,color:$n,mode:gn}=i,Di[i.model]&&(Ye=i.model);try{await Tt.connect(8e3),Tt.send({type:"resume",token:zi})}catch{B("menuErr").textContent="",ki(!1)}for(let t of["pointerdown","keydown"])addEventListener(t,()=>pn.start(),{once:!0})}}function eg(i){if(!ke&&Math.hypot(i.p[0]-L.pos.x,i.p[2]-L.pos.z)<60)return;let t=te.N,e=L.nitro;L.reset(new R(...i.p),i.r),L.nitro=e,L.vx=Math.sin(i.r)*i.s,L.vz=Math.cos(i.r)*i.s,L.proj=te.project(i.p[0],i.p[2]),ks=L.proj.i,Oi=i.r,ke=!1,mn==="race"&&(qe=i.prog>=t?Math.min(Ui,Math.floor(i.prog/t)):0,Ns=ks>t*.4,Vo=!0,Us=[])}Tt.on("resumeFail",()=>{if(zi="",!ve)return sessionStorage.removeItem("nr_back"),B("menuErr").textContent="",ki(!1),Tt.quiet();yl=Gf();for(let i of[...Ie.keys()])Go(i);we=ke=!1,Dt.active&&!yl&&Dt.stop(),Ot.setStartLights(-1),Ot.center(""),nn="lobby",Tt.send({type:"join",name:Bi,color:$n,model:Ye,look:pe,room:Zn,create:/^\d{6}$/.test(Zn),pass:li,role:gn})});Tt.on("away",i=>{i.id!==Te&&Ot.message(i.on?`${zr(i.id)}: \u043F\u0440\u043E\u043F\u0430\u043B\u0430 \u0441\u0432\u044F\u0437\u044C, \u0435\u0434\u0435\u0442 \u0431\u043E\u0442`:`${zr(i.id)} \u0441\u043D\u043E\u0432\u0430 \u0432 \u0438\u0433\u0440\u0435`,2500)});function ng(){rd(),ve=!1,document.body.classList.remove("ingame"),pn.silence(),Ot.show(!1),B("lobbyPanel").classList.add("hidden"),B("results").classList.add("hidden");for(let i of[...Ie.keys()])Go(i);ln&&(Ae.remove(ln.group),ln=null),we=!1,Dt.stop(),cn&&(cn.group.visible=!1),Ot.setStartLights(-1),Ot.center(""),Wo.clear(),ci.clear(),Ko(),B("menu").classList.remove("hidden"),B("lost").classList.remove("hidden")}function Wb(i){let t=new Set;for(let e of i){if(e.id===Te)continue;t.add(e.id);let n=Ie.get(e.id);if(n&&n.model!==e.model&&(Go(e.id),n=null),!n){let s=Cs(e.color,e.model,e.look||{});s.tag=Hc(e.name,e.color),s.group.add(s.tag),s.group.visible=!1,Ae.add(s.group),n={car:s,buf:[],hint:-1,name:e.name,color:e.color,model:e.model,prog:-1e9,x:0,z:0,yaw:0,shown:!1},Ie.set(e.id,n)}n.racing=e.racing,n.finished=e.finished,n.place=e.place}for(let e of[...Ie.keys()])t.has(e)||Go(e)}function Go(i){let t=Ie.get(i);t&&(Ae.remove(t.car.group),Rs(t.car.group,t.car),Ie.delete(i))}function od(){let i=/^\d{6}$/.test(Zn)&&!Tt.offline,t=i&&nn==="lobby",e=kr===Te,n=c=>(window.__ASSETS||{})[c+".webp"]||`/cars/${c}.webp`;B("lobbyList").replaceChildren(...Yn.map(c=>{let l=document.createElement("li");c.id===Te&&(l.className="me");let h;t?(h=new Image(208,112),h.alt="",h.src=n(Di[c.model]?c.model:kc)):(h=document.createElement("span"),h.className="dot"),t?h.style.borderBottom=`4px solid ${c.color}`:h.style.background=c.color;let u=document.createElement("span");u.className="lname",u.textContent=c.name+(c.id===Te?" (\u0442\u044B)":"");let f=document.createElement("span");f.className="st";let d={cop:"\u043F\u043E\u043B\u0438\u0446\u0438\u044F",runner:"\u0443\u0431\u0435\u0433\u0430\u0435\u0442"};if(nn==="lobby"){let m=c.id===kr;f.textContent=(m?"\u0445\u043E\u0437\u044F\u0438\u043D":c.ready?"\u0433\u043E\u0442\u043E\u0432":"\u0436\u0434\u0451\u0442")+(mn==="chase"||t&&d[c.role]?` \xB7 ${d[c.role]||"\u043B\u044E\u0431\u0430\u044F \u0440\u043E\u043B\u044C"}`:""),(c.ready||m)&&f.classList.add("ok")}else c.racing?f.textContent=mn==="chase"?d[ii[c.id]]||"\u0432 \u043F\u043E\u0433\u043E\u043D\u0435":"\u0432 \u0433\u043E\u043D\u043A\u0435":f.textContent="\u0437\u0440\u0438\u0442\u0435\u043B\u044C";return l.append(h,u,f),l}));let s=Yn.find(c=>c.id===Te);Bo=!!(s&&s.ready);let r=B("readyBtn");r.textContent=i&&e?"\u0421\u0442\u0430\u0440\u0442":Bo?"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C":"\u0413\u043E\u0442\u043E\u0432",r.classList.toggle("on",Bo),r.disabled=nn!=="lobby",B("lobbyTitle").textContent=Zn==="SOLO"?"\u041E\u0444\u043B\u0430\u0439\u043D":i?"\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0434\u0440\u0443\u0437\u0435\u0439":"\u041E\u0431\u0449\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430",B("lobbyCount").textContent=i?`${Yn.filter(c=>!c.bot).length} \u0438\u0437 14`:"",B("roomId").textContent=i?dl(Zn):"",B("roomPass").textContent=li||"\u043D\u0435\u0442";for(let c of B("roleSeg").children)c.classList.toggle("on",c.dataset.v===gn);B("botsBtn").textContent=`\u0411\u043E\u0442\u044B: ${fl?"\u0434\u0430":"\u043D\u0435\u0442"}`,B("botsBtn").setAttribute("aria-pressed",fl),B("botsBtn").classList.toggle("hidden",!e||Yn.length<2||mn==="chase"),Ag();let o=Dt.active&&!Dt.online,a=ve&&!we&&nn!=="results"&&!o;B("lobbyPanel").classList.toggle("hidden",!a),B("lobbyPanel").classList.toggle("room",t),document.body.classList.toggle("lobbyOpen",a),document.body.classList.toggle("roomOpen",a&&t)}function Ag(){let i=Math.ceil((vl-Xo())/1e3);B("lobbyHint").textContent=nn!=="lobby"?"\u0418\u0434\u0451\u0442 \u0437\u0430\u0435\u0437\u0434. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0433\u043E, \u043F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":vl&&i>0?`\u0421\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 ${i} \u0441`:kr===null?"\u0421\u0442\u0430\u0440\u0442, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0435 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u041F\u043E\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F.":kr!==Te?"\u041D\u0430\u0436\u043C\u0438 \xAB\u0413\u043E\u0442\u043E\u0432\xBB. \u0417\u0430\u0435\u0437\u0434 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D \u0438\u043B\u0438 \u0441\u0430\u043C, \u043A\u043E\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432\u044B \u0432\u0441\u0435.":Yn.length>1?`\u0413\u043E\u0442\u043E\u0432\u044B: ${Yn.filter(t=>t.ready&&t.id!==Te).length} \u0438\u0437 ${Yn.length-1}. \u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u0440\u0430\u0437\u0443.`:gn==="race"?"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0435\u0434\u0435\u0448\u044C \u0441 \u0431\u043E\u0442\u0430\u043C\u0438.":"\u0421\u043A\u0430\u0436\u0438 \u0434\u0440\u0443\u0433\u0443 ID. \u041D\u0430\u0447\u043D\u0451\u0448\u044C \u043E\u0434\u0438\u043D \u2014 \u043F\u043E\u0433\u043E\u043D\u044F \u0431\u0443\u0434\u0435\u0442 \u0441 \u0431\u043E\u0442\u043E\u043C."}setInterval(()=>vl&&nn==="lobby"&&Ag(),250);var Xb={handbrake:!0},Lf=1/120,al=0,Xe=new R;function qb(i,t){let e=we&&t<Xn||Dt.lockPlayer||document.body.classList.contains("roomOpen"),n=e?Xb:{...Ob(),draft:Yb()};al+=i;let s=0,r=0,o=null;for(;al>=Lf&&s<30;)L.update(Lf,n,te),r=Math.max(r,L.wallHit),o=L.scrape||o,al-=Lf,s++;s===30&&(al=0),L.wallHit=r,L.scrape=o,L.proj||(L.proj=te.project(L.pos.x,L.pos.z)),$b(i,t,!!n.up);let a=ln.group;a.position.copy(L.pos),a.rotation.set(L.pitch,L.yaw,0,"YXZ"),Fr(ln,i,L.fwd,L.steer*.45,L.boosting,L.braking||e);let c=Math.sin(L.yaw),l=Math.cos(L.yaw),h=Math.cos(L.yaw),u=-Math.sin(L.yaw),f=n.up&&!e&&L.fwd>.5&&L.fwd<9,d=L.drifting||f||n.handbrake&&Math.abs(L.fwd)>8,m=Math.hypot(L.vx,L.vz),x=!L.onRoad&&Math.abs(L.fwd)>8,g=(b,M=0)=>[L.pos.x-c*1.4+h*b*.95-L.vx/(m||1)*M,L.pos.z-l*1.4+u*b*.95-L.vz/(m||1)*M];if(d||x)for(il+=i*(d?30:14);il>=1;){il-=1;for(let b of[-1,1]){let[M,I]=g(b);ci.emit(M,L.pos.y,I,L.vx,L.vz,L.onRoad||ag.paved(L.proj.i)?16777215:14731402)}}else il=0;if(d&&L.onRoad){Ao+=m*i;let b=Math.atan2(L.vx,L.vz);for(;Ao>=.5;){Ao-=.5;for(let M of[-1,1]){let[I,k]=g(M,Ao);Wo.add(I,L.pos.y,k,b)}}}else Ao=0;if(Fo-=i,L.wallHit>6&&(dn=Math.max(dn,Math.min(.8,(L.wallHit-5)/22)),Fo<=0&&(pn.burst(L.wallHit/30),L.scrape&&Oo.emit(L.scrape.x,L.scrape.y,L.scrape.z,L.vx,L.vz,16),Fo=.3)),L.boosting&&!jm){pn.burst(1,"nitro"),dn=Math.max(dn,.18);for(let b of[-.4,.4]){let M=L.pos.x-c*2.3+h*b,I=L.pos.z-l*2.3+u*b;Oo.emit(M,L.pos.y+.35,I,-L.vx*.3,-L.vz*.3,10),ci.emit(M,L.pos.y,I,-L.vx*.2,-L.vz*.2)}}if(L.miniT>0&&!Jm&&Ot.message("\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435!",900),Jm=L.miniT>0,document.body.classList.toggle("boosting",L.boosting),jm=L.boosting,Db(i,t),L.scrape&&Math.abs(L.fwd)>5){sl+=i*50;let b=Math.floor(sl);sl-=b,b&&Oo.emit(L.scrape.x,L.scrape.y,L.scrape.z,L.vx,L.vz,b)}else sl=0;ln.body.position.y=L.onCurb&&Math.abs(L.fwd)>5?(Math.random()-.5)*.06:0,L.drifting&&L.onRoad?(ni+=Math.abs(L.lat)*Math.abs(L.fwd)*i*.5,Ef=0):ni>0&&(Ef+=i,L.wallHit>3?(ni=0,Ot.message("\u0414\u0440\u0438\u0444\u0442 \u0441\u043E\u0440\u0432\u0430\u043D \u0443\u0434\u0430\u0440\u043E\u043C",1200)):Ef>.7&&(ni>50&&(L.nitro=Math.min(1,L.nitro+Math.min(.35,ni/3e3))),ni=0)),Ot.setDrift(ni>30?ni:0,L.charge>=.55||L.miniT>0);let p=te.N,y=L.proj.i;if(we&&mn==="race"&&!ke&&t>=Xn){let b=y-ks;if(b<-p/2){if(qe===0||Ns){if(qe++,Ns=!1,qe>=2){let M=t-pl;Vo?Us=[]:(M<Ho&&(Ho=M),Nb(M)),Vo=!1}else Us=[];pl=t,qe>Ui?(ke=!0,ml=t-Xn,Tt.send({type:"finish"}),Ot.center("\u0424\u0418\u041D\u0418\u0428!",2500,"small")):qe===Ui?Ot.center("\u041F\u041E\u0421\u041B\u0415\u0414\u041D\u0418\u0419 \u041A\u0420\u0423\u0413",2e3,"small"):qe>1&&Ot.center(`\u041A\u0420\u0423\u0413 ${qe}`,1500,"small")}}else b>p/2&&qe>0&&(qe--,Ns=!0);Math.abs(y-p/2)<p*.1&&(Ns=!0)}ks=y,Bf=qe*p+(qe===0&&y>p/2?y-p:y),Ro=(c*L.proj.t.x+l*L.proj.t.z)*L.fwd<-5?Ro+i:0,ol=we&&mn==="race"&&!ke&&t>Xn+1500&&n.up&&Math.abs(L.fwd)<2?ol+i:0,we&&mn==="race"&&!ke&&(ol>2||Ro>2.5)&&(ol=Ro=0,ed(),Ot.message("\u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",1500));let _=Math.abs(L.fwd),P=L.gear,E=.25+.75*Ge.clamp((_-Ts[P-1])/(Ts[P]-Ts[P-1]),0,1);pn.update({rpm:E,gear:P,speed:_,throttle:n.up&&!e&&L.shiftT<=0?1:0,boost:L.boosting,brake:L.braking,skid:d&&L.onRoad?Math.min(1,_/20):0,curb:L.onCurb&&_>5,offroad:x}),Ot.setSpeed(_*3.6,L.nitro,L.boosting,L.nitroLock);let T=we&&mn==="race",C=ke?ml:Math.max(0,t-Xn);if(Cf+=i,Cf>.25){Cf=0;let b=Zb(),M=b.findIndex(I=>I.me)+1;Ot.setRace(T,M||1,b.length||1,Math.min(Math.max(qe,1),Ui),Ui,C)}else T&&performance.now()-tg>60&&(tg=performance.now(),B("timer").textContent=hs(C));if(we&&t<Xn+1e3){let b=Xn-t,M=b>0?Math.min(5,Math.floor((4e3-b)/700)+1):5;Ot.setStartLights(M,b<=0);let I=b>0?`L${M}`:"GO!";I!==Ni&&(Ni=I,pn.beep(b>0?440:880,b>0?.18:.6),b<=0&&Ot.center("GO!",900));let k=b>0&&b<=3e3?String(Math.ceil(b/1e3)):"";k&&k!==Qm&&(Qm=k,Ot.center(k,950,"count"))}else Ni==="GO!"?(Ot.setStartLights(-1),Ni=""):Ro>1.2&&!ke?(Ni!=="WRONG"&&Ot.center("\u041D\u0415\u0412\u0415\u0420\u041D\u041E\u0415 \u041D\u0410\u041F\u0420\u0410\u0412\u041B\u0415\u041D\u0418\u0415",0,"warn"),Ni="WRONG"):Ni==="WRONG"&&(Ot.center(""),Ni="");if(Rf+=i,Rf>=.05){Rf=0;let b=M=>Math.round(M*100)/100;Tt.send({type:"state",t:Math.round(Xo()),p:[b(L.pos.x),b(L.pos.y),b(L.pos.z)],r:Math.round(L.yaw*1e3)/1e3,s:b(L.fwd),prog:Bf,n:L.boosting?1:0,b:L.braking?1:0,m:Dt.online&&Dt.role==="runner"&&Dt.meter>0?Math.round(Dt.meter*100)/100:void 0})}}function Yb(){let i=Math.sin(L.yaw),t=Math.cos(L.yaw),e=0;if(Math.abs(L.fwd)<20)return 0;for(let n of Ie.values()){if(!n.shown)continue;let s=n.x-L.pos.x,r=n.z-L.pos.z,o=Math.hypot(s,r);if(o<3||o>24)continue;let a=(s*i+r*t)/o,c=Math.cos(n.yaw-L.yaw);a>.96&&c>.9&&(e=Math.max(e,1-o/24))}return e}var Xf=new Map;function Zb(){let i=[];we&&i.push({id:Te,name:Bi,color:$n,prog:Bf,place:bl,me:!0});for(let[t,e]of Ie)e.racing&&i.push({id:t,name:e.name,color:e.color,prog:e.prog,place:e.place||0});return i.sort((t,e)=>t.place&&e.place?t.place-e.place:t.place?-1:e.place?1:e.prog-t.prog),Xf=mn==="race"&&(we||nn==="race")?new Map(i.map((t,e)=>[t.id,e+1])):new Map,i}function $b(i,t,e){for(let n of Ie.values()){if(!n.shown)continue;let s=t<(n.ghostTill||0)?null:Mc({x:L.pos.x,z:L.pos.z,yaw:L.yaw},n);if(!s){n.touchT=Math.max(0,(n.touchT||0)-i*2);continue}let{nx:r,nz:o,depth:a}=s,c=Math.min(a,.9)*(1-Math.exp(-i*22));L.pos.x+=r*c,L.pos.z+=o*c;let l=Math.sin(L.yaw),h=Math.cos(L.yaw),u=l*r+h*o,f=Math.abs(u)<.7,d=(L.vx-n.vx)*r+(L.vz-n.vz)*o,m=Math.min(.3,c*.5+Math.max(0,-d)*.012);if(n.bx=Ge.clamp((n.bx||0)-r*m,-.45,.45),n.bz=Ge.clamp((n.bz||0)-o*m,-.45,.45),d<1){let g=d<0?-d*(f?.9:.6):0,p=f?(1-Math.max(0,d))*Math.min(1,i*12):0;L.vx+=r*(g+p),L.vz+=o*(g+p)}let x=Math.sign(h*r-l*o)||1;f&&u<0?L.yaw+=x*Math.min(1,-u*4)*1.3*i:u<=-.7&&e&&(L.vx+=h*x*9*i,L.vz-=l*x*9*i),n.touchT=(n.touchT||0)+i,n.touchT>.8&&e&&Math.hypot(L.vx,L.vz)<10&&(n.ghostTill=t+1500,n.touchT=0),-d>4&&Oo.emit(L.pos.x-r*1.05,L.pos.y+.5,L.pos.z-o*1.05,L.vx*.5,L.vz*.5,Math.min(14,Math.round(-d))),-d>9&&(dn=Math.max(dn,Math.min(.45,-d/40)),Fo<=0&&(pn.burst(-d/35),Fo=.35))}}var Rg=.5;function Kb(i,t){let e=i.buf,n=e[e.length-1],s=n;for(let m=e.length-2;m>=0&&n.t-s.t<90;m--)s=e[m];let r=(n.t-s.t)/1e3,o=Math.min(Rg,Math.max(0,(t-n.t)/1e3)),a={x:n.p[0],y:n.p[1],z:n.p[2],r:n.r,s:n.s,n:n.n,b:n.b,vx:0,vz:0};if(r<.02||r>1)return a;let c=(n.p[0]-s.p[0])/r,l=(n.p[2]-s.p[2])/r;if(Math.hypot(c,l)>130)return a;let h=Ge.clamp(Math.atan2(Math.sin(n.r-s.r),Math.cos(n.r-s.r))/r,-2,2),u=h*(r+o)*.5,f=Math.cos(u),d=Math.sin(u);return[c,l]=[c*f+l*d,l*f-c*d],a.x+=c*o,a.z+=l*o,a.r+=h*o,t-n.t<900&&(a.vx=c,a.vz=l),a}function Jb(i,t){for(let e of Ie.values()){let n=e.buf[e.buf.length-1],s=n&&t-(e.seen||n.t)<3e3?Kb(e,t):null,r=e.shown;if(e.shown=!!s,e.car.group.visible=e.shown,!s)continue;e.vx=s.vx,e.vz=s.vz;let o=Math.hypot(s.x-(e.x??s.x),s.z-(e.z??s.z));if(!r||e.x===void 0||o>30)e.x=s.x,e.z=s.z,e.yaw=s.r;else{let h=1-Math.exp(-i*9),u=t-n.t<Rg*1e3?i:0;e.x+=e.vx*u,e.z+=e.vz*u,e.x+=(s.x-e.x)*h,e.z+=(s.z-e.z)*h;let f=s.r-e.yaw;f=Math.atan2(Math.sin(f),Math.cos(f)),e.yaw+=f*(1-Math.exp(-i*14))}s.x=e.x,s.z=e.z,s.r=e.yaw;let a=te.project(s.x,s.z,e.hint);e.hint=a.i;let c=-Math.atan(a.slope*(Math.sin(s.r)*a.t.x+Math.cos(s.r)*a.t.z));e.bx=(e.bx||0)*Math.exp(-i*4),e.bz=(e.bz||0)*Math.exp(-i*4),s.y=a.y-.3*un(en+Dn,en+Dn+1.5,Math.abs(a.off)),e.car.group.position.set(s.x+e.bx,s.y,s.z+e.bz),e.car.group.rotation.set(c,s.r,0,"YXZ");let l=Math.hypot(s.x-ae.position.x,s.z-ae.position.z);if(Vm(e.car,l*(No?1:2.2)),e.car.tag&&(e.car.tag.visible=l>11&&l<140),Fr(e.car,i,s.s,0,!!s.n,!!s.b),e.prevYaw!==void 0&&i>0){let h=s.r-e.prevYaw;if(h=Math.atan2(Math.sin(h),Math.cos(h)),Math.abs(h/i)>.9&&Math.abs(s.s)>12)for(e.smokeAcc=(e.smokeAcc||0)+i*24;e.smokeAcc>=1;)e.smokeAcc-=1,ci.emit(s.x-Math.sin(s.r)*1.4,s.y,s.z-Math.cos(s.r)*1.4,0,0)}e.prevYaw=s.r}}var ig=0,Df=0,Nf=0,sg=0;function jb(i){if(Dt.cine){let l=Dt.cine;Xe.set(l.pos.x+Math.sin(l.a)*l.r,l.pos.y+3.2,l.pos.z+Math.cos(l.a)*l.r);let h=te.project(Xe.x,Xe.z,L.hint),u=Yt+4;if(Math.abs(h.off)>u){let f=Math.sign(h.off)*(Math.abs(h.off)-u);Xe.x-=h.s.x*f,Xe.z-=h.s.z*f}ae.position.lerp(Xe,1-Math.exp(-i*4)),ae.lookAt(l.pos.x,l.pos.y+.8,l.pos.z),ae.fov+=(55-ae.fov)*Math.min(1,i*3),ae.updateProjectionMatrix(),Yf(l.pos);return}let t=L.pos,e=Math.abs(L.fwd)>8?Ge.clamp(Math.atan2(L.lat,Math.abs(L.fwd)),-.7,.7):0,n=L.yaw+e*.45-Oi;n=Math.atan2(Math.sin(n),Math.cos(n)),Oi+=n*(1-Math.exp(-i*5));let s=Math.min(1.3,Math.abs(L.fwd)/Bc),r=Math.sin(L.yaw),o=Math.cos(L.yaw);if(gl===0){let l=i>0?Ge.clamp((L.fwd-sg)/i,-40,32):0;sg=L.fwd,Df+=(l*(l>0?.034:.022)-Df)*(1-Math.exp(-i*3.5));let h=5.5+s*.9+Df,u=1.9+s*.12;Xe.set(t.x-Math.sin(Oi)*h,t.y+u,t.z-Math.cos(Oi)*h);let f=te.project(Xe.x,Xe.z,L.hint),d=Yt-.8;if(Math.abs(f.off)>d){let g=Math.sign(f.off)*(Math.abs(f.off)-d);Xe.x-=f.s.x*g,Xe.z-=f.s.z*g}Xe.y=Math.max(Xe.y,f.y+1.2),ae.position.lerp(Xe,1-Math.exp(-i*17));let m=Math.sin(L.yaw+e*.5),x=Math.cos(L.yaw+e*.5);ae.lookAt(t.x+m*5,t.y+1.1,t.z+x*5),Nf+=(Ge.clamp(-L.yawV*L.fwd*8e-4,-.035,.035)-Nf)*(1-Math.exp(-i*4)),ae.rotateZ(Nf)}else ae.position.set(t.x+r*.4,t.y+1.45,t.z+o*.4),ae.lookAt(t.x+r*20,t.y+1,t.z+o*20);if(dn>.01){let l=performance.now()/1e3;ae.position.x+=Math.sin(l*47.3)*Math.sin(l*13.1)*dn*.35,ae.position.y+=Math.sin(l*39.7+1.3)*dn*.3,dn*=Math.exp(-i*7)}else dn=0;let a=ig+=((L.boosting?1:0)-ig)*Math.min(1,i*5),c=gl?Math.min(80,72+s*6+a*4):62+s*s*13+a*9;ae.fov+=(c-ae.fov)*Math.min(1,i*4),ae.updateProjectionMatrix(),Yf(t)}var Ml=Zf.clone().negate(),qf=new R(0,1,0).cross(Ml).normalize(),rg=Ml.clone().cross(qf),Uf=new R;function Yf(i){let t=Io*2/Ff,e=Math.round(i.dot(qf)/t)*t,n=Math.round(i.dot(rg)/t)*t,s=i.dot(Ml);Uf.copy(qf).multiplyScalar(e).addScaledVector(rg,n).addScaledVector(Ml,s),ai.target.position.copy(Uf),ai.position.copy(Uf).addScaledVector(Zf,120)}function Qb(i){let t=qn;t.idle+=i,t.idle>4&&!t.drag&&(t.yaw+=i*.22);let e=innerWidth<innerHeight,n=ne?ne.group.position:ag.startPos,s=ne?ne.group.rotation.y:0,r=innerWidth/innerHeight,o=t.dist*(e?1.35:Math.max(1,1.75/r)),a=s+t.yaw,c=Math.cos(t.pitch)*o;ae.position.set(n.x+Math.sin(a)*c,n.y+.55+Math.sin(t.pitch)*o,n.z+Math.cos(a)*c);let l=document.querySelector("#menu .screen:not([hidden])"),u=(l&&!e?l.getBoundingClientRect().right/innerWidth:0)*Math.tan(ae.fov*Math.PI/360)*r*o;Xe.set(Math.cos(a),0,-Math.sin(a)).multiplyScalar(-u),ae.lookAt(n.x+Xe.x,n.y+.6-(e?o*.16:0),n.z+Xe.z),ae.fov!==45&&(ae.fov=45,ae.updateProjectionMatrix()),ne&&Fr(ne,i,0,0,!1,!1),Yf(n)}var cl=0,ll=0,Of=0,og=0,Co=0;function tS(i){if(!ve||document.hidden||(ll+=i,Of++,ll<2))return;let t=ll/Of*1e3;if(ll=0,Of=0,cl){t>cl*.9&&(Do=!1,Co=t,Uo()),cl=0;return}let e=Wn;if(Wn===1&&(og=t),!(Co&&t<Co*1.4)){if(Co=0,Wn<.85&&t>24&&t>og*.92){if(Fi==="auto"&&!Do){Do=!0,cl=t,Wn=1,Uo();return}Co=t,e=1}else t>24&&Wn>.55?e=Math.max(.55,Wn-.1):t<18&&Wn<1&&(e=Math.min(1,Wn+.05));e!==Wn&&(Wn=e,Uo())}}var Ps=[],Cg=new fc;function Ig(){requestAnimationFrame(Ig);let i=Math.min(Cg.getDelta(),1/15);tS(i),kb(i);let t=Xo(),e=Dt.active?Dt.timeScale:1;if(ve&&ln?(qb(i*e,t),Dt.update(i,L),jb(i)):Qb(i),Jb(i,t),ci.update(i*e),Oo.update(i*e),cg.update(i),ve){Ps.length=0,ln&&Ps.push({x:L.pos.x,y:L.pos.y,z:L.pos.z,yaw:L.yaw});for(let r of Ie.values())r.shown&&Ps.push({x:r.x,y:r.car.group.position.y,z:r.z,yaw:r.yaw});let s=Dt.car&&Dt.car.group.visible?Dt.car.group.position:null;s&&Ps.push({x:s.x,y:s.y,z:s.z,yaw:Dt.car.group.rotation.y})}else ne&&(Ps.length=0,Ps.push({x:ne.group.position.x,y:ne.group.position.y,z:ne.group.position.z,yaw:ne.group.rotation.y}));if(Pb.update(Ps),Cb.update(i,ve?Math.abs(L.fwd):0,L.boosting),ve){let s=[],r=(a,c)=>Xf.has(a)?`${Xf.get(a)} ${c}`:c;for(let[a,c]of Ie)c.shown&&s.push({x:c.x,z:c.z,color:c.color,name:r(a,c.name)});let o=Dt.mapDot();o&&s.push(o),ln&&s.push({x:L.pos.x,z:L.pos.z,color:$n,me:!0,yaw:L.yaw,name:r(Te,Bi)}),Ot.drawMap(s)}oi.render(Ae,ae);let n=Math.min(1,Math.max(0,(Math.abs(L.fwd)-34)/28));Kf&&No&&ve&&Ib.render(oi,i,Dt.cine?0:n*.6+(L.boosting?.4:0))}Ig();window.__nrReady=!0;})();
