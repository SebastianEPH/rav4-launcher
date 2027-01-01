(()=>{var $p=function(i){let t=Math.trunc(i)||0;return this[t<0?this.length+t:t]};Array.prototype.at||Object.defineProperty(Array.prototype,"at",{value:$p,writable:!0,configurable:!0});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ps={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vd=0,Zh=1,Gd=2;var Zs=1,kd=2,Xr=3,Ls=0,Rn=1,He=2,js=0,qr=1,Yr=2,jh=3,Jh=4,Zl=5;var Js=100,Hd=101,Wd=102,Xd=103,qd=104,Yd=200,jl=201,Zd=202,jd=203,Kh=204,no=205,Jd=206,Kd=207,$d=208,Qd=209,tf=210,ef=211,nf=212,sf=213,rf=214,fl=0,pl=1,ml=2,Ar=3,gl=4,_l=5,xl=6,vl=7,$h=0,af=1,of=2,zi=0,Qh=1,tu=2,eu=3,io=4,nu=5,iu=6,su=7;var ru=300,hs=301,Ds=302,so=303,ro=304,Er=1e3,Ui=1001,Ml=1002,on=1003,Jl=1004;var au=1005;var zn=1006,lf=1007;var Ks=1008;var qn=1009,ou=1010,lu=1011,Zr=1012,Kl=1013,wi=1014,hi=1015,Ai=1016,$l=1017,Ql=1018,$s=1020,cu=35902,hu=35899,uu=1021,du=1022,Ei=1023,Oi=1026,Vi=1027,fu=1028,tc=1029,Ns=1030,ec=1031;var nc=1033,ao=33776,oo=33777,lo=33778,co=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,ho=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,_c=37812,xc=37813,vc=37814,Mc=37815,yc=37816,bc=37817,Sc=37818,Tc=37819,wc=37820,Ac=37821,Ec=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,uo=36285,Lc=36286;var Ca=2300,yl=2301,ul=2302,Uh=2303,Fh=2400,Oh=2401,Bh=2402;var cf=3200;var Dc=0,hf=1,us="",On="srgb",Pa="srgb-linear",Ia="linear",ke="srgb";var dl=7680;var uf=519,df=512,ff=513,pf=514,pu=515,mf=516,gf=517,mu=518,gu=519,_u=35044;var xu="300 es",ai=2e3,Rr=2001;function Qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var t0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(t0.Float16Array=Float16Array);function e0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function La(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=La("canvas");return i.style.display="block",i}var nd={},Cr=null;function Da(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function xf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=xf(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=xf(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oi(...i){let t=i.join(" ");t in nd||(nd[t]=!0,ue(...i))}function vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mf={[fl]:fl,[ml]:xl,[gl]:gl,[Ar]:_l,[pl]:pl,[xl]:ml,[vl]:vl,[_l]:Ar},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,wa=Math.PI/180,Hs=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function vu(i,t){return(i%t+t)%t}function n0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function i0(i,t,e){return i!==t?(e-i)/(t-i):0}function Aa(i,t,e){return(1-e)*i+e*t}function s0(i,t,e,n){return Aa(i,t,1-Math.exp(-e*n))}function r0(i,t=1){return t-Math.abs(vu(i,t*2)-t)}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function o0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function l0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function c0(i,t){return i+Math.random()*(t-i)}function h0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(id=i);let t=id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d0(i){return i*wa}function f0(i){return i*Hs}function p0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function m0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function fo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function g0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*h,o*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Je={DEG2RAD:wa,RAD2DEG:Hs,generateUUID:ds,clamp:Me,euclideanModulo:vu,mapLinear:n0,inverseLerp:i0,lerp:Aa,damp:s0,pingpong:r0,smoothstep:a0,smootherstep:o0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:d0,radToDeg:f0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:fo,setQuaternionFromProperEuler:g0,normalize:yu,denormalize:Mu},Eu=class Eu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eu.prototype.isVector2=!0;var ot=Eu,Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var D=Ru,ch=new D,sd=new Qn,Cu=class Cu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],M=s[1],b=s[4],v=s[7],E=s[2],w=s[5],_=s[8];return r[0]=a*x+o*M+l*E,r[3]=a*p+o*b+l*w,r[6]=a*g+o*v+l*_,r[1]=c*x+h*M+u*E,r[4]=c*p+h*b+u*w,r[7]=c*g+h*v+u*_,r[2]=f*x+d*M+m*E,r[5]=f*p+d*b+m*w,r[8]=f*g+d*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var fe=Cu,hh=new fe,rd=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let i={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pa]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var Ie=_0();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=La("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,Pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var v0=0,dh=new D,Vn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=zn,a=Ks,o=Ei,l=qn,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ds(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=ru;Vn.DEFAULT_ANISOTROPY=1;var Pu=class Pu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,E=(g+1)/2,w=(h+f)/4,_=(u+x)/4,S=(m+p)/4;return b>v&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=_/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;var $e=Pu,Sl=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yl=class Yl{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M0,t,y0)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),vs.crossVectors(n,Kn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),vs.crossVectors(n,Kn)),vs.normalize(),Uo.crossVectors(Kn,vs),s[0]=vs.x,s[4]=Uo.x,s[8]=Kn.x,s[1]=vs.y,s[5]=Uo.y,s[9]=Kn.y,s[2]=vs.z,s[6]=Uo.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],b=n[7],v=n[11],E=n[15],w=s[0],_=s[4],S=s[8],T=s[12],y=s[1],I=s[5],N=s[9],P=s[13],B=s[2],z=s[6],k=s[10],O=s[14],H=s[3],W=s[7],$=s[11],J=s[15];return r[0]=a*w+o*y+l*B+c*H,r[4]=a*_+o*I+l*z+c*W,r[8]=a*S+o*N+l*k+c*$,r[12]=a*T+o*P+l*O+c*J,r[1]=h*w+u*y+f*B+d*H,r[5]=h*_+u*I+f*z+d*W,r[9]=h*S+u*N+f*k+d*$,r[13]=h*T+u*P+f*O+d*J,r[2]=m*w+x*y+p*B+g*H,r[6]=m*_+x*I+p*z+g*W,r[10]=m*S+x*N+p*k+g*$,r[14]=m*T+x*P+p*O+g*J,r[3]=M*w+b*y+v*B+E*H,r[7]=M*_+b*I+v*z+E*W,r[11]=M*S+b*N+v*k+E*$,r[15]=M*T+b*P+v*O+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],M=l*d-c*f,b=o*d-c*u,v=o*f-l*u,E=a*d-c*h,w=a*f-l*h,_=a*u-o*h;return e*(x*M-p*b+g*v)-n*(m*M-p*E+g*w)+s*(m*b-x*E+g*_)-r*(m*v-x*w+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=e*o-n*a,b=e*l-s*a,v=e*c-r*a,E=n*l-s*o,w=n*c-r*o,_=s*c-r*l,S=h*x-u*m,T=h*p-f*m,y=h*g-d*m,I=u*p-f*x,N=u*g-d*x,P=f*g-d*p,B=M*P-b*N+v*I+E*y-w*T+_*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*P-l*N+c*I)*z,t[1]=(s*N-n*P-r*I)*z,t[2]=(x*_-p*w+g*E)*z,t[3]=(f*w-u*_-d*E)*z,t[4]=(l*y-a*P-c*T)*z,t[5]=(e*P-s*y+r*T)*z,t[6]=(p*v-m*_-g*b)*z,t[7]=(h*_-f*v+d*b)*z,t[8]=(a*N-o*y+c*S)*z,t[9]=(n*y-e*N-r*S)*z,t[10]=(m*w-x*v+g*M)*z,t[11]=(u*v-h*w-d*M)*z,t[12]=(o*T-a*I-l*S)*z,t[13]=(e*I-n*T+s*S)*z,t[14]=(x*b-m*E-p*M)*z,t[15]=(h*E-u*b+f*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,p=a*u,g=o*u,M=l*c,b=l*h,v=l*u,E=n.x,w=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+v)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+g))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(m+b)*_,s[9]=(p-M)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,u=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,e.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===ai)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Rr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===ai)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Rr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yl.prototype.isMatrix4=!0;var Ue=Yl,cr=new D,gi=new Ue,M0=new D(0,0,0),y0=new D(1,1,1),vs=new D,Uo=new D,Kn=new D,od=new Ue,ld=new Qn,as=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},b0=0,cd=new D,hr=new Qn,ts=new Ue,Fo=new D,_a=new D,S0=new D,T0=new Qn,hd=new D(1,0,0),ud=new D(0,1,0),dd=new D(0,0,1),fd={type:"added"},w0={type:"removed"},ur={type:"childadded",child:null},fh={type:"childremoved",child:null},ph=!0,mh=!0,cn=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new as,n=new Qn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new fe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=ph,this.matrixWorldAutoUpdate=mh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(_a,Fo,this.up):ts.lookAt(Fo,_a,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(ts),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),ur.child=t,this.dispatchEvent(ur),ur.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,S0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh=t}};cn.DEFAULT_UP=new D(0,1,0);var Re=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function gh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=vu(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gh(a,r,t+1/3),this.g=gh(a,r,t),this.b=gh(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Ie.workingToColorSpace(In.copy(this),t),Math.round(Me(In.r*255,0,255))*65536+Math.round(Me(In.g*255,0,255))*256+Math.round(Me(In.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=On){Ie.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Bs),_i.s===0&&(_i.h=Bs.h),Bs.s===0&&(Bs.h=_i.h);let n=Aa(_i.h,Bs.h,e),s=Aa(_i.s,Bs.s,e),r=Aa(_i.l,Bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ge;ge.NAMES=yf;var Dr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new D,es=new D,_h=new D,ns=new D,dr=new D,fr=new D,pd=new D,xh=new D,vh=new D,Mh=new D,yh=new $e,bh=new $e,Sh=new $e,Nr=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),es.subVectors(n,e),_h.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(es),l=xi.dot(_h),c=es.dot(es),h=es.dot(_h),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yh.setScalar(0),bh.setScalar(0),Sh.setScalar(0),yh.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(bh,r.y),a.addScaledVector(Sh,r.z),a}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),es.subVectors(t,e),xi.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),fr.subVectors(r,n),xh.subVectors(t,n);let l=dr.dot(xh),c=fr.dot(xh);if(l<=0&&c<=0)return e.copy(n);vh.subVectors(t,s);let h=dr.dot(vh),u=fr.dot(vh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(dr,a);Mh.subVectors(t,r);let d=dr.dot(Mh),m=fr.dot(Mh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(fr,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return pd.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(pd,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ss=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xa),Bo.subVectors(this.max,xa),pr.subVectors(t.a,xa),mr.subVectors(t.b,xa),gr.subVectors(t.c,xa),!Th(E0,pr,mr,gr,Bo)))return!1;Ms.subVectors(mr,pr),ys.subVectors(gr,mr),zs.subVectors(pr,gr);let e=[0,-Ms.z,Ms.y,0,-ys.z,ys.y,0,-zs.z,zs.y,Ms.z,0,-Ms.x,ys.z,0,-ys.x,zs.z,0,-zs.x,-Ms.y,Ms.x,0,-ys.y,ys.x,0,-zs.y,zs.x,0];return Th(e,pr,mr,gr,Bo)?(zo.crossVectors(Ms,ys),e=[zo.x,zo.y,zo.z],Th(e,pr,mr,gr,Bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new D,new D,new D,new D,new D,new D,new D,new D],vi=new D,Oo=new Ss,pr=new D,mr=new D,gr=new D,Ms=new D,ys=new D,zs=new D,xa=new D,Bo=new D,zo=new D,Vs=new D,E0=[1,0,0,0,1,0,0,0,1];function Th(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pn=new D,Vo=new ot,R0=0,An=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yu(t,this.array)}};var Ua=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},C0=new Ss,va=new D,wh=new D,Ur=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):C0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(wh)),this.expandByPoint(va.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},P0=0,ri=new Ue,Ah=new cn,_r=new D,$n=new Ss,Ma=new Ss,Di=new D,Go=new D,ko=new D,un=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?Fa:Ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,$n.min),ko.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(ko)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(Go.addVectors($n.min,Ma.min),ko.addVectors($n.max,Ma.max),$n.expandByPoint(Go),$n.expandByPoint(ko)):($n.expandByPoint(Ma.min),$n.expandByPoint(Ma.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Di.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(t,c),Di.add(_r)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new D,l[T]=new D;let h=new D,u=new D,f=new D,d=new ot,m=new ot,x=new ot,p=new D,g=new D;function M(T,y,I){c[T]=c[y]=c[I]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,y),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(N),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),o[T].add(p),o[y].add(p),o[I].add(p),l[T].add(g),l[y].add(g),l[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,y=b.length;T<y;++T){let I=b[T],N=I.start,P=I.count;for(let B=N,z=Math.min(t.count,N+P);B<z;B+=3)M(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new D,E=new D,w=new D,_=new D;function S(T){w.fromBufferAttribute(s,T),_.copy(w);let y=o[T];v.copy(y),v.sub(w.multiplyScalar(w.dot(y))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),E.crossVectors(_,y);let N=E.dot(l[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,N)}for(let T=0,y=n.count;T<y;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new An(f,h,u)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function md(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new D,Oa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yu(t,this.data.array)}},Eh=new D,I0=new D,L0=new fe,Bn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Eh.subVectors(n,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(Eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},D0=0,os=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=qr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=no,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fr=class extends os{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xr,ya=new D,vr=new D,Mr=new D,yr=new ot,ba=new ot,bf=new Ue,Ho=new D,Sa=new D,Wo=new D,gd=new ot,Rh=new ot,_d=new ot,Ba=class extends cn{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wl(e,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Oa(n,3,0,!1)),xr.setAttribute("uv",new Oa(n,2,3,!1))}this.geometry=xr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),bf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-Mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xo(Ho.set(-.5,-.5,0),Mr,a,vr,s,r),Xo(Sa.set(.5,-.5,0),Mr,a,vr,s,r),Xo(Wo.set(.5,.5,0),Mr,a,vr,s,r),gd.set(0,0),Rh.set(1,0),_d.set(1,1);let o=t.ray.intersectTriangle(Ho,Sa,Wo,!1,ya);if(o===null&&(Xo(Sa.set(-.5,.5,0),Mr,a,vr,s,r),Rh.set(0,1),o=t.ray.intersectTriangle(Ho,Wo,Sa,!1,ya),o===null))return;let l=t.ray.origin.distanceTo(ya);l<t.near||l>t.far||e.push({distance:l,point:ya.clone(),uv:Nr.getInterpolation(ya,Ho,Sa,Wo,gd,Rh,_d,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xo(i,t,e,n,s,r){yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ba.x=r*yr.x-s*yr.y,ba.y=s*yr.x+r*yr.y):ba.copy(yr),i.copy(t),i.x+=ba.x,i.y+=ba.y,i.applyMatrix4(bf)}var ss=new D,Ch=new D,qo=new D,Yo=new D,Ws=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ch.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(Ch);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ch).addScaledVector(qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,M=n.y-a.y,b=n.z-a.z,v=Math.abs(l),E=Math.abs(c),w=Math.abs(h),_,S,T,y,I,N,P,B,z,k,O,H;if(v>=E&&v>=w?(T=l,N=u,z=m,H=g,l>=0?(_=c,S=h,y=f,I=d,P=x,B=p,k=M,O=b):(_=h,S=c,y=d,I=f,P=p,B=x,k=b,O=M)):E>=w?(T=c,N=f,z=x,H=M,c>=0?(_=h,S=l,y=d,I=u,P=p,B=m,k=b,O=g):(_=l,S=h,y=u,I=d,P=m,B=p,k=g,O=b)):(T=h,N=d,z=p,H=b,h>=0?(_=l,S=c,y=u,I=f,P=m,B=x,k=g,O=M):(_=c,S=l,y=f,I=u,P=x,B=m,k=M,O=g)),T===0)return null;let W=_/T,$=S/T,J=1/T,st=y-W*N,ft=I-$*N,X=P-W*z,at=B-$*z,ht=k-W*H,wt=O-$*H,lt=ht*at-wt*X,Yt=st*wt-ft*ht,se=X*ft-at*st;if(s){if(lt<0||Yt<0||se<0)return null}else if((lt<0||Yt<0||se<0)&&(lt>0||Yt>0||se>0))return null;let qt=lt+Yt+se;if(qt===0)return null;let ee=J*(lt*N+Yt*z+se*H);return(qt>0?ee<0:ee>0)?null:this.at(ee/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xd=new Ue,Gs=new Ws,Zo=new Ur,vd=new D,jo=new D,Jo=new D,Ko=new D,Md=new D,yd=new D,bd=new D,$o=new ot,Qo=new ot,tl=new ot,Ph=new $e,el=new $e,Sd=new D,nl=new D,Mt=class extends cn{constructor(t=new un,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ph.fromBufferAttribute(a[c],e),o?el.addScaledVector(Ph,u):el.addScaledVector(Ph.sub(n),u))}n.add(el)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(Zo.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Zo,vd)===null||Gs.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(xd.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(xd),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],M=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,E=b;v<E;v+=3){let w=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=il(this,g,t,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=o.getX(p),b=o.getX(p+1),v=o.getX(p+2);s=il(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],M=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,E=b;v<E;v+=3){let w=v,_=v+1,S=v+2;s=il(this,g,t,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=p,b=p+1,v=p+2;s=il(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function N0(i,t,e,n,s,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ls,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,jo),i.getVertexAttribute("position",l,Jo),i.getVertexAttribute("position",c,Ko);let h=N0(i,t,e,n,jo,Jo,Ko,Sd);if(h){let u=new D;Nr.getBarycoord(Sd,jo,Jo,Ko,u),s&&(i.getVertexAttribute("uv",o,$o),i.getVertexAttribute("uv",l,Qo),i.getVertexAttribute("uv",c,tl),h.uv=new ot().addScaledVector($o,u.x).addScaledVector(Qo,u.y).addScaledVector(tl,u.z)),r&&(i.getVertexAttribute("uv1",o,$o),i.getVertexAttribute("uv1",l,Qo),i.getVertexAttribute("uv1",c,tl),h.uv1=new ot().addScaledVector($o,u.x).addScaledVector(Qo,u.y).addScaledVector(tl,u.z)),a&&(i.getVertexAttribute("normal",o,Md),i.getVertexAttribute("normal",l,yd),i.getVertexAttribute("normal",c,bd),h.normal=new D().addScaledVector(Md,u.x).addScaledVector(yd,u.y).addScaledVector(bd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Nr.getNormal(jo,Jo,Ko,f.normal),h.face=f,h.barycoord=u}return h}var Al=class extends Vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=on,h=on,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=new Ur,U0=new ot(.5,.5),sl=new D,Ts=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],b=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-m,E-M).normalize(),s[1].setComponents(c+a,d+h,g+m,E+M).normalize(),s[2].setComponents(c+o,d+u,g+x,E+b).normalize(),s[3].setComponents(c-o,d-u,g-x,E-b).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,g-p,E-v).normalize();else if(s[4].setComponents(c-l,d-f,g-p,E-v).normalize(),e===ai)s[5].setComponents(c+l,d+f,g+p,E+v).normalize();else if(e===Rr)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=U0.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new Ue,El=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var za=class extends Vn{constructor(t=[],e=hs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bi=class extends Vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends Vn{constructor(t,e,n=wi,s,r,a,o=on,l=on,c,h=Oi,u=1){if(h!==Oi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Va=class extends ls{constructor(t,e=wi,n=hs,s,r,a=on,o=on,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function m(x,p,g,M,b,v,E,w,_,S,T){let y=v/_,I=E/S,N=v/2,P=E/2,B=w/2,z=_+1,k=S+1,O=0,H=0,W=new D;for(let $=0;$<k;$++){let J=$*I-P;for(let st=0;st<z;st++){let ft=st*y-N;W[x]=ft*M,W[p]=J*b,W[g]=B,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(st/_),u.push(1-$/S),O+=1}}for(let $=0;$<S;$++)for(let J=0;J<_;J++){let st=f+J+z*$,ft=f+J+z*($+1),X=f+(J+1)+z*($+1),at=f+(J+1)+z*$;l.push(st,ft,at),l.push(ft,X,at),H+=6}o.addGroup(d,H,T),d+=H,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ws=class i extends un{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,x=s+1,p=new D,g=new D;for(let M=0;M<=m;M++){let b=0,v=0,E=0,w=0;if(M<=n){let T=M/n,y=T*Math.PI/2;v=-h-t*Math.cos(y),E=t*Math.sin(y),w=-t*Math.cos(y),b=T*u}else if(M<=n+r){let T=(M-n)/r;v=-h+T*e,E=t,w=0,b=u+T*f}else{let T=(M-n-r)/n,y=T*Math.PI/2;v=h+t*Math.sin(y),E=t*Math.cos(y),w=t*Math.sin(y),b=u+f+T*u}let _=Math.max(0,Math.min(1,b/d)),S=0;M===0?S=-.5/s:M===m&&(S=.5/s);for(let T=0;T<=s;T++){let y=T/s,I=y*Math.PI*2,N=Math.sin(I),P=Math.cos(I);g.x=-E*P,g.y=v,g.z=E*N,o.push(g.x,g.y,g.z),p.set(-E*P,w,E*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(y+S,_)}if(M>0){let T=(M-1)*x;for(let y=0;y<s;y++){let I=T+y,N=T+y+1,P=M*x+y,B=M*x+y+1;a.push(I,N,P),a.push(N,B,P)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gn=class i extends un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function M(){let v=new D,E=new D,w=0,_=(e-t)/n;for(let S=0;S<=r;S++){let T=[],y=S/r,I=y*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,B=P*l+o,z=Math.sin(B),k=Math.cos(B);E.x=I*z,E.y=-y*n+p,E.z=I*k,u.push(E.x,E.y,E.z),v.set(z,_,k).normalize(),f.push(v.x,v.y,v.z),d.push(P,1-y),T.push(m++)}x.push(T)}for(let S=0;S<s;S++)for(let T=0;T<r;T++){let y=x[T][S],I=x[T+1][S],N=x[T+1][S+1],P=x[T][S+1];(t>0||T!==0)&&(h.push(y,I,P),w+=3),(e>0||T!==r-1)&&(h.push(I,N,P),w+=3)}c.addGroup(g,w,0),g+=w}function b(v){let E=m,w=new ot,_=new D,S=0,T=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let B=N/s*l+o,z=Math.cos(B),k=Math.sin(B);_.x=T*k,_.y=p*y,_.z=T*z,u.push(_.x,_.y,_.z),f.push(0,y,0),w.x=z*.5+.5,w.y=k*.5*y+.5,d.push(w.x,w.y),m++}for(let N=0;N<s;N++){let P=E+N,B=I+N;v===!0?h.push(B,B+1,P):h.push(B+1,B,P),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ue;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends Or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var wd=new D,Ad=new D,Ih=new bu,Lh=new bu,Dh=new bu,ni=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ad.subVectors(s[0],s[1]).add(s[0]),c=Ad);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Ih.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),Lh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),Dh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Lh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Dh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ih.calc(l),Lh.calc(l),Dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ed(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function F0(i,t){let e=1-i;return e*e*t}function O0(i,t){return 2*(1-i)*i*t}function B0(i,t){return i*i*t}function Ea(i,t,e,n){return F0(i,t)+O0(i,e)+B0(i,n)}function z0(i,t){let e=1-i;return e*e*e*t}function V0(i,t){let e=1-i;return 3*e*e*i*t}function G0(i,t){return 3*(1-i)*i*i*t}function k0(i,t){return i*i*i*t}function Ra(i,t,e,n,s){return z0(i,t)+V0(i,e)+G0(i,n)+k0(i,s)}var ka=class extends ei{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends ei{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y),Ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends ei{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends ei{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends ei{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(t,s.x,r.x,a.x),Ea(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends ei{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(t,s.x,r.x,a.x),Ea(t,s.y,r.y,a.y),Ea(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ed(o,l.x,c.x,h.x,u.x),Ed(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:ni,CubicBezierCurve:ka,CubicBezierCurve3:Cl,EllipseCurve:Or,LineCurve:Ha,LineCurve3:Pl,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Xa,SplineCurve:qa}),Ll=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xs=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ha(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wa(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ka(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xn=class extends Xs{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xs().fromJSON(s))}return this}};function H0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Z0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ya(r,a,e,o,l,c,0),a}function Sf(i,t,e,n,s){let r;if(s===rm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Rd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Rd(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(ja(r),r=r.next),r}function qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||an(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ya(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Q0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?X0(i,n,s,r):W0(i)){t.push(l.i,i.i,c.i),ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=q0(qs(i),t),Ya(i,t,e,n,s,r,2)):a===2&&Y0(i,t,e,n,s,r):Ya(qs(i),t,e,n,s,r,1);break}}}function W0(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ta(s,o,r,l,a,c,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function X0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),g=zh(d,m,t,e,n),M=zh(x,p,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=g&&v&&v.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ta(o,h,l,u,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Ta(o,h,l,u,c,f,v.x,v.y)&&an(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ta(o,h,l,u,c,f,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Ta(o,h,l,u,c,f,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function q0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Br(n,s)&&wf(n,e,e.next,s)&&Za(n,s)&&Za(s,n)&&(t.push(n.i,e.i,s.i),ja(e),ja(e.next),e=i=s),e=e.next}while(e!==i);return qs(e)}function Y0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nm(a,o)){let l=Af(a,o);a=qs(a,a.next),l=qs(l,l.next),Ya(a,t,e,n,s,r,0),Ya(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Z0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Sf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(em(c))}s.sort(j0);for(let r=0;r<s.length;r++)e=J0(s[r],e);return e}function j0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function J0(i,t){let e=K0(i,t);if(!e)return t;let n=Af(e,i);return qs(n,n.next),qs(e,e.next)}function K0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Tf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Za(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&$0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function $0(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function Q0(i,t,e,n){let s=i;do s.z===0&&(s.z=zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function em(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ta(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Tf(i,t,e,n,s,r,a,o)}function nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!im(i,t)&&(Za(i,t)&&Za(t,i)&&sm(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Br(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function wf(i,t,e,n){let s=al(an(i,t,e)),r=al(an(i,t,n)),a=al(an(e,n,i)),o=al(an(e,n,t));return!!(s!==r&&a!==o||s===0&&rl(i,e,t)||r===0&&rl(i,n,t)||a===0&&rl(e,i,n)||o===0&&rl(e,t,n))}function rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function al(i){return i>0?1:i<0?-1:0}function im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Za(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function sm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){let e=Vh(i.i,i.x,i.y),n=Vh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rd(i,t,e,n){let s=Vh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Gh=class{static triangulate(t,e,n=2){return H0(t,e,n)}},Fi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cd(t),Pd(n,t);let a=t.length;e.forEach(Cd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Pd(n,e[l]);let o=Gh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Si=class i extends un{constructor(t=new Xn([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:am,b,v=!1,E,w,_,S;if(g){b=g.getSpacedPoints(h),v=!0,f=!1;let et=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,et),w=new D,_=new D,S=new D}f||(p=0,d=0,m=0,x=0);let T=o.extractPoints(c),y=T.shape,I=T.holes;!Fi.isClockWise(y)&&(y=y.reverse());for(let et=0,bt=I.length;et<bt;et++){let xt=I[et];Fi.isClockWise(xt)&&(I[et]=xt.reverse())}function P(et){let xt=10000000000000001e-36,Zt=et[0];for(let Nt=1;Nt<=et.length;Nt++){let me=Nt%et.length,Qt=et[me],we=Qt.x-Zt.x,Ce=Qt.y-Zt.y,De=we*we+Ce*Ce,G=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Zt.x),Math.abs(Zt.y)),rn=xt*G*G;if(De<=rn){et.splice(me,1),Nt--;continue}Zt=Qt}}P(y),I.forEach(P);let B=I.length,z=y;for(let et=0;et<B;et++){let bt=I[et];y=y.concat(bt)}function k(et,bt,xt){return bt||oe("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(bt,xt)}let O=y.length;function H(et,bt,xt){let Zt,Nt,me,Qt=et.x-bt.x,we=et.y-bt.y,Ce=xt.x-et.x,De=xt.y-et.y,G=Qt*Qt+we*we,rn=Qt*De-we*Ce;if(Math.abs(rn)>Number.EPSILON){let ye=Math.sqrt(G),Ve=Math.sqrt(Ce*Ce+De*De),Ct=bt.x-we/ye,Qe=bt.y+Qt/ye,ne=xt.x-De/Ve,le=xt.y+Ce/Ve,L=((ne-Ct)*De-(le-Qe)*Ce)/(Qt*De-we*Ce);Zt=Ct+Qt*L-et.x,Nt=Qe+we*L-et.y;let A=Zt*Zt+Nt*Nt;if(A<=2)return new ot(Zt,Nt);me=Math.sqrt(A/2)}else{let ye=!1;Qt>Number.EPSILON?Ce>Number.EPSILON&&(ye=!0):Qt<-Number.EPSILON?Ce<-Number.EPSILON&&(ye=!0):Math.sign(we)===Math.sign(De)&&(ye=!0),ye?(Zt=-we,Nt=Qt,me=Math.sqrt(G)):(Zt=Qt,Nt=we,me=Math.sqrt(G/2))}return new ot(Zt/me,Nt/me)}let W=[];for(let et=0,bt=z.length,xt=bt-1,Zt=et+1;et<bt;et++,xt++,Zt++)xt===bt&&(xt=0),Zt===bt&&(Zt=0),W[et]=H(z[et],z[xt],z[Zt]);let $=[],J,st=W.concat();for(let et=0,bt=B;et<bt;et++){let xt=I[et];J=[];for(let Zt=0,Nt=xt.length,me=Nt-1,Qt=Zt+1;Zt<Nt;Zt++,me++,Qt++)me===Nt&&(me=0),Qt===Nt&&(Qt=0),J[Zt]=H(xt[Zt],xt[me],xt[Qt]);$.push(J),st=st.concat(J)}let ft;if(p===0)ft=Fi.triangulateShape(z,I);else{let et=[],bt=[];for(let xt=0;xt<p;xt++){let Zt=xt/p,Nt=d*Math.cos(Zt*Math.PI/2),me=m*Math.sin(Zt*Math.PI/2)+x;for(let Qt=0,we=z.length;Qt<we;Qt++){let Ce=k(z[Qt],W[Qt],me);Yt(Ce.x,Ce.y,-Nt),Zt===0&&et.push(Ce)}for(let Qt=0,we=B;Qt<we;Qt++){let Ce=I[Qt];J=$[Qt];let De=[];for(let G=0,rn=Ce.length;G<rn;G++){let ye=k(Ce[G],J[G],me);Yt(ye.x,ye.y,-Nt),Zt===0&&De.push(ye)}Zt===0&&bt.push(De)}}ft=Fi.triangulateShape(et,bt)}let X=ft.length,at=m+x;for(let et=0;et<O;et++){let bt=f?k(y[et],st[et],at):y[et];v?(_.copy(E.normals[0]).multiplyScalar(bt.x),w.copy(E.binormals[0]).multiplyScalar(bt.y),S.copy(b[0]).add(_).add(w),Yt(S.x,S.y,S.z)):Yt(bt.x,bt.y,0)}for(let et=1;et<=h;et++)for(let bt=0;bt<O;bt++){let xt=f?k(y[bt],st[bt],at):y[bt];v?(_.copy(E.normals[et]).multiplyScalar(xt.x),w.copy(E.binormals[et]).multiplyScalar(xt.y),S.copy(b[et]).add(_).add(w),Yt(S.x,S.y,S.z)):Yt(xt.x,xt.y,u/h*et)}for(let et=p-1;et>=0;et--){let bt=et/p,xt=d*Math.cos(bt*Math.PI/2),Zt=m*Math.sin(bt*Math.PI/2)+x;for(let Nt=0,me=z.length;Nt<me;Nt++){let Qt=k(z[Nt],W[Nt],Zt);Yt(Qt.x,Qt.y,u+xt)}for(let Nt=0,me=I.length;Nt<me;Nt++){let Qt=I[Nt];J=$[Nt];for(let we=0,Ce=Qt.length;we<Ce;we++){let De=k(Qt[we],J[we],Zt);v?Yt(De.x,De.y+b[h-1].y,b[h-1].x+xt):Yt(De.x,De.y,u+xt)}}}ht(),wt();function ht(){let et=s.length/3;if(f){let bt=0,xt=O*bt;for(let Zt=0;Zt<X;Zt++){let Nt=ft[Zt];se(Nt[2]+xt,Nt[1]+xt,Nt[0]+xt)}bt=h+p*2,xt=O*bt;for(let Zt=0;Zt<X;Zt++){let Nt=ft[Zt];se(Nt[0]+xt,Nt[1]+xt,Nt[2]+xt)}}else{for(let bt=0;bt<X;bt++){let xt=ft[bt];se(xt[2],xt[1],xt[0])}for(let bt=0;bt<X;bt++){let xt=ft[bt];se(xt[0]+O*h,xt[1]+O*h,xt[2]+O*h)}}n.addGroup(et,s.length/3-et,0)}function wt(){let et=s.length/3,bt=0;lt(z,bt),bt+=z.length;for(let xt=0,Zt=I.length;xt<Zt;xt++){let Nt=I[xt];lt(Nt,bt),bt+=Nt.length}n.addGroup(et,s.length/3-et,1)}function lt(et,bt){let xt=et.length;for(;--xt>=0;){let Zt=xt,Nt=xt-1;Nt<0&&(Nt=et.length-1);for(let me=0,Qt=h+p*2;me<Qt;me++){let we=O*me,Ce=O*(me+1),De=bt+Zt+we,G=bt+Nt+we,rn=bt+Nt+Ce,ye=bt+Zt+Ce;qt(De,G,rn,ye)}}}function Yt(et,bt,xt){l.push(et),l.push(bt),l.push(xt)}function se(et,bt,xt){ee(et),ee(bt),ee(xt);let Zt=s.length/3,Nt=M.generateTopUV(n,s,Zt-3,Zt-2,Zt-1);xe(Nt[0]),xe(Nt[1]),xe(Nt[2])}function qt(et,bt,xt,Zt){ee(et),ee(bt),ee(Zt),ee(bt),ee(xt),ee(Zt);let Nt=s.length/3,me=M.generateSideWallUV(n,s,Nt-6,Nt-3,Nt-2,Nt-1);xe(me[0]),xe(me[1]),xe(me[3]),xe(me[1]),xe(me[2]),xe(me[3])}function ee(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function xe(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return om(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,t.options)}},am={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(f,1-m),new ot(x,1-g)]:[new ot(o,1-l),new ot(h,1-u),new ot(d,1-m),new ot(p,1-g)]}};function om(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ys=class i extends un{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new ot,d=new D,m=new D,x=new D,p=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=e;M++){let b=n+M*h*s,v=Math.sin(b),E=Math.cos(b);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*E,a.push(u.x,u.y,u.z),f.x=M/e,f.y=w/(t.length-1),o.push(f.x,f.y);let _=l[3*w+0]*v,S=l[3*w+1],T=l[3*w+0]*E;c.push(_,S,T)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let v=b+M*t.length,E=v,w=v+t.length,_=v+t.length+1,S=v+1;r.push(E,w,S),r.push(_,S,w)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var li=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let M=g*f-a;for(let b=0;b<c;b++){let v=b*u-r;m.push(v,-M,0),x.push(0,0,1),p.push(b/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let b=M+c*g,v=M+c*(g+1),E=M+1+c*(g+1),w=M+1+c*g;d.push(b,v,w),d.push(v,E,w)}this.setIndex(d),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zr=class i extends un{constructor(t=new Xn([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Fi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let M=m[p];Fi.isClockWise(M)===!0&&(m[p]=M.reverse())}let x=Fi.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let M=m[p];d=d.concat(M)}for(let p=0,g=d.length;p<g;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,g=x.length;p<g;p++){let M=x[p],b=M[0]+u,v=M[1]+u,E=M[2]+u;n.push(b,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function lm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var cs=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let M=[],b=g/n,v=a+b*o,E=t*Math.cos(v),w=Math.sqrt(t*t-E*E),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let T=S/e,y=s+T*r;u.x=-w*Math.cos(y),u.y=E,u.z=w*Math.sin(y),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(T+_,1-b),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let b=h[g][M+1],v=h[g][M],E=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&d.push(b,v,w),(g!==n-1||l<Math.PI)&&d.push(v,E,w)}this.setIndex(d),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ti=class i extends un{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,m=new D;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(M),d.y=(t+e*Math.cos(p))*Math.sin(M),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,M=(s+1)*(x-1)+p-1,b=(s+1)*(x-1)+p,v=(s+1)*x+p;l.push(g,M,v),l.push(M,b,v)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var As=class i extends un{constructor(t=new Xa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ot,h=new D,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function x(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),M(),g()}function p(b){h=t.getPointAt(b/e,h);let v=a.normals[b],E=a.binormals[b];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,S=Math.sin(_),T=-Math.cos(_);l.x=T*v.x+S*E.x,l.y=T*v.y+S*E.y,l.z=T*v.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let E=(s+1)*(b-1)+(v-1),w=(s+1)*b+(v-1),_=(s+1)*b+v,S=(s+1)*(b-1)+v;m.push(E,w,S),m.push(w,_,S)}}function M(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)c.x=b/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Id(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Ef={clone:Qs,merge:Ln},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dl=class extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},de=class extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},En=class extends de{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Nl=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,o=2*e-n;break;case Bh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:a=t,l=2*n-e;break;case Bh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*x+.5*m,v=d*p-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+M*a[c+E]+b*a[l+E]+v*a[u+E];return r}},Ol=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Bl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zl=class extends Es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=d*f+m*2,M=u[g],b=u[g+1],v=t*f+m*2,E=h[v],w=h[v+1],_=fm(n,e,M,E,s);r[m]=Rf(_,x,b,w,p)}return r}};function Rf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function dm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Rf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=dm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ol(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ul:e=this.InterpolantFactoryMethodSmooth;break;case Uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ol(this.settings)&&(Ld(this.settings.inTangents,t),Ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ol(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&e0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ul,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=yl;var Rs=class extends ii{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ca;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="color";var Gl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="number";var kl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ja=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ii{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ca;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new Wl,Xl=class{constructor(t){this.manager=t!==void 0?t:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Nh=new Ue,Nd=new D,Ud=new D,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new D,cl=new Qn,Ni=new D,Ka=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,cl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ll,cl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new D,Fd=new ot,Od=new ot,wn=class extends Ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Od),e.subVectors(Od,Fd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kh=class extends Gr{constructor(){super(new wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Hs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},kr=class extends Vr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Hh=class extends Gr{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},$a=class extends Vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qa=class extends Ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends Gr{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Sr=-90,Tr=1,Wr=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Sr,Tr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Sr,Tr,t,e);r.layers=this.layers,this.add(r);let a=new wn(Sr,Tr,t,e);a.layers=this.layers,this.add(a);let o=new wn(Sr,Tr,t,e);o.layers=this.layers,this.add(o);let l=new wn(Sr,Tr,t,e);l.layers=this.layers,this.add(l);let c=new wn(Sr,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ql=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",pm=new RegExp("["+Tu+"]","g"),wu="[^"+Tu+"]",mm="[^"+Tu.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",wu),_m=/(WCOD+)?/.source.replace("WCOD",mm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Mm=new RegExp("^"+gm+_m+xm+vm+"$"),ym=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],Xh=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=Mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(n)||hl.includes(e.objectIndex)||hl.includes(s)||hl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Xh;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var Bd=new Ue,to=class{constructor(t,e,n=0,s=1/0){this.ray=new Ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(t,e=!0,n=[]){return qh(t,this,n,e),n.sort(zd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,n,e);return n.sort(zd),n}};function zd(i,t){return i.distance-t.distance}function qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)qh(r[a],t,e,!0)}}var Bi=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Iu=class Iu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Iu.prototype.isMatrix2=!0;var Yh=Iu;var eo=class extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Au(i,t,e,n){let s=bm(n);switch(e){case uu:return i*t;case fu:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Ns:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case Ei:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case ho:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uo:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case qn:case ou:return{byteLength:1,components:1};case Zr:case lu:case Ai:return{byteLength:2,components:1};case $l:case Ql:return{byteLength:2,components:4};case wi:case Kl:case hi:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,bg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Sg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,l1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,c1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,d1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w1=`uniform sampler2D t2D;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,L1=`#define DISTANCE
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
}`,D1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`uniform float scale;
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#define LAMBERT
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
}`,G1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,k1=`#define MATCAP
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
}`,H1=`#define MATCAP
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
}`,W1=`#define NORMAL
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
}`,X1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,q1=`#define PHONG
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
}`,Y1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Z1=`#define STANDARD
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
}`,j1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,J1=`#define TOON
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
}`,K1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,$1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:wm,alphahash_pars_fragment:Am,alphamap_fragment:Em,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Hm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,defaultnormal_vertex:jm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:$m,emissivemap_pars_fragment:Qm,colorspace_fragment:tg,colorspace_pars_fragment:eg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:_g,lights_toon_pars_fragment:xg,lights_phong_fragment:vg,lights_phong_pars_fragment:Mg,lights_physical_fragment:yg,lights_physical_pars_fragment:bg,lights_fragment_begin:Sg,lights_fragment_maps:Tg,lights_fragment_end:wg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:zg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Gg,normal_fragment_begin:kg,normal_fragment_maps:Hg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Kg,opaque_fragment:$g,packing:Qg,premultiplied_alpha_fragment:t1,project_vertex:e1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:a1,shadowmap_pars_vertex:o1,shadowmap_vertex:l1,shadowmask_pars_fragment:c1,skinbase_vertex:h1,skinning_pars_vertex:u1,skinning_vertex:d1,skinnormal_vertex:f1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:_1,transmission_fragment:x1,transmission_pars_fragment:v1,uv_pars_fragment:M1,uv_pars_vertex:y1,uv_vertex:b1,worldpos_vertex:S1,background_vert:T1,background_frag:w1,backgroundCube_vert:A1,backgroundCube_frag:E1,cube_vert:R1,cube_frag:C1,depth_vert:P1,depth_frag:I1,distance_vert:L1,distance_frag:D1,equirect_vert:N1,equirect_frag:U1,linedashed_vert:F1,linedashed_frag:O1,meshbasic_vert:B1,meshbasic_frag:z1,meshlambert_vert:V1,meshlambert_frag:G1,meshmatcap_vert:k1,meshmatcap_frag:H1,meshnormal_vert:W1,meshnormal_frag:X1,meshphong_vert:q1,meshphong_frag:Y1,meshphysical_vert:Z1,meshphysical_frag:j1,meshtoon_vert:J1,meshtoon_frag:K1,points_vert:$1,points_frag:Q1,shadow_vert:t_,shadow_frag:e_,sprite_vert:n_,sprite_frag:i_},go=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:js});r.uniforms.tEquirect.value=e;let a=new Mt(s,r),o=e.minFilter;return e.minFilter===Ks&&(e.minFilter=zn),new Wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new Mt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bc(i,t,e){return new go(i,{minFilter:Ks,generateMipmaps:t,type:Ai,colorSpace:Pa,depthBuffer:e})}function Kr(i,t,e){return new ci({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Rn,blending:js,depthTest:!1,depthWrite:!1})}function Pf(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function If(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s_=256,Lf=256,r_=512,Nu=class{constructor(t){this._cubeMapGenerator=new Oc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fo(6/r),16),s_),o=Math.min(2*a,Lf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bc(a,!1,!1),n.texture.minFilter=zn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=a_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fo(s),Lf),r_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function a_(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Xt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ki={basic:{uniforms:Ln([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Ln([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Ln([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Ln([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Ln([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Ln([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Ln([Xt.points,Xt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Ln([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Ln([Xt.common,Xt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Ln([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Ln([Xt.sprite,Xt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Ln([Xt.common,Xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Ln([Xt.lights,Xt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};ki.physical={uniforms:Ln([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Uc={r:0,b:0,g:0},o_=new Ue,$f=new fe;$f.set(-1,0,0,0,1,0,0,0,1);function l_(i,t,e,n,s,r){let a=new ge(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function x(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let _=w.mapping;(_===hs||_===Ds||_===so||_===ro)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(E):w=t.get(w)}return w}function p(E){let w=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let S=E.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==S){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new Nu(i)),_.renderTarget=m.fromTexture(w,S,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(E){let w=!1,_=x(E);_===null?b(a,o):_&&_.isColor&&(b(_,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,w){let _=x(w);_&&_.isCubeTexture?(c===void 0&&(c=new Mt(new vn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Qs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($f),c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==ke,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Mt(new li(2,2),new ci({name:"BackgroundMaterial",uniforms:Qs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,w){E.getRGB(Uc,Su(i)),e.buffers.color.setClear(Uc.r,Uc.g,Uc.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:g,addToRenderList:M,dispose:v}}function c_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,N,P,B,z){let k=!1,O=u(I,B,P,N);r!==O&&(r=O,c(r.object)),k=d(I,B,P,z),k&&m(I,B,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(I,N,P,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,N,P,B){let z=B.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let O=I.isInstancedMesh===!0?I.id:0,H=k[O];H===void 0&&(H={},k[O]=H);let W=H[P.id];W===void 0&&(W={},H[P.id]=W);let $=W[z];return $===void 0&&($=f(l()),W[z]=$),$}function f(I){let N=[],P=[],B=[];for(let z=0;z<e;z++)N[z]=0,P[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:B,object:I,attributes:{},index:null}}function d(I,N,P,B){let z=r.attributes,k=N.attributes,O=0,H=P.getAttributes();for(let W in H)if(H[W].location>=0){let J=z[W],st=k[W];if(st===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),J===void 0||J.attribute!==st||st&&J.data!==st.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function m(I,N,P,B){let z={},k=N.attributes,O=0,H=P.getAttributes();for(let W in H)if(H[W].location>=0){let J=k[W];J===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let st={};st.attribute=J,J&&J.data&&(st.data=J.data),z[W]=st,O++}r.attributes=z,r.attributesNum=O,r.index=B}function x(){let I=r.newAttributes;for(let N=0,P=I.length;N<P;N++)I[N]=0}function p(I){g(I,0)}function g(I,N){let P=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;P[I]=1,B[I]===0&&(i.enableVertexAttribArray(I),B[I]=1),z[I]!==N&&(i.vertexAttribDivisor(I,N),z[I]=N)}function M(){let I=r.newAttributes,N=r.enabledAttributes;for(let P=0,B=N.length;P<B;P++)N[P]!==I[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function b(I,N,P,B,z,k,O){O===!0?i.vertexAttribIPointer(I,N,P,z,k):i.vertexAttribPointer(I,N,P,B,z,k)}function v(I,N,P,B){x();let z=B.attributes,k=P.getAttributes(),O=N.defaultAttributeValues;for(let H in k){let W=k[H];if(W.location>=0){let $=z[H];if($===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let J=$.normalized,st=$.itemSize,ft=t.get($);if(ft===void 0)continue;let X=ft.buffer,at=ft.type,ht=ft.bytesPerElement,wt=at===i.INT||at===i.UNSIGNED_INT||$.gpuType===Kl;if($.isInterleavedBufferAttribute){let lt=$.data,Yt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,se=$.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let qt=0;qt<W.locationSize;qt++)g(W.location+qt,lt.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let qt=0;qt<W.locationSize;qt++)p(W.location+qt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let qt=0;qt<W.locationSize;qt++)b(W.location+qt,st/W.locationSize,at,J,Yt*ht,(se+st/W.locationSize*qt)*ht,wt)}else{if($.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)g(W.location+lt,$.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let lt=0;lt<W.locationSize;lt++)p(W.location+lt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let lt=0;lt<W.locationSize;lt++)b(W.location+lt,st/W.locationSize,at,J,st*ht,st/W.locationSize*lt*ht,wt)}}else if(O!==void 0){let J=O[H];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(W.location,J);break;case 3:i.vertexAttrib3fv(W.location,J);break;case 4:i.vertexAttrib4fv(W.location,J);break;default:i.vertexAttrib1fv(W.location,J)}}}}M()}function E(){T();for(let I in n){let N=n[I];for(let P in N){let B=N[P];for(let z in B){let k=B[z];for(let O in k)h(k[O].object),delete k[O];delete B[z]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let P in N){let B=N[P];for(let z in B){let k=B[z];for(let O in k)h(k[O].object),delete k[O];delete B[z]}}delete n[I.id]}function _(I){for(let N in n){let P=n[N];for(let B in P){let z=P[B];if(z[I.id]===void 0)continue;let k=z[I.id];for(let O in k)h(k[O].object),delete k[O];delete z[I.id]}}}function S(I){for(let N in n){let P=n[N],B=I.isInstancedMesh===!0?I.id:0,z=P[B];if(z!==void 0){for(let k in z){let O=z[k];for(let H in O)h(O[H].object),delete O[H];delete z[k]}delete P[B],Object.keys(P).length===0&&delete n[N]}}}function T(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function h_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ei&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==qn&&_!==hi&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:E,samples:w}}function d_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,b=M*4,v=g.clippingState||null;l.value=v,v=h(m,f,b,d);for(let E=0;E!==b;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,v=d;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Df=256,f_=3,p_=20,Qf=256,tp=16,m_=3,g_=new D,__=new ge,Jr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=g_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(__));let p=new Wr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Df,fo(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Ds?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bc(t,!1,!1),n=Math.log2(t)-f_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=v_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-m_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function x_(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v_(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M_(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function y_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===so||d===ro)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new go(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===so||d===ro,x=d===hs||d===Ds;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Jr(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return m&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Jr(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===so?f.mapping=hs:d===ro&&(f.mapping=Ds),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function b_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=x!==null?x.count:p.count-1,b=p.count>=65535?Fa:Ua,v=new b(Math.ceil(M/3)*6,1),E=v.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,T=0;S<M;S+=3){let y=_[S+0],I=_[S+1],N=_[S+2];E[T++]=y,E[T++]=I,E[T++]=I,E[T++]=N,E[T++]=N,E[T++]=y}}else{g=p.version;for(let _=0,S=0;_<M;_+=3){let T=_+0,y=_+1,I=_+2;E[S++]=T,E[S++]=y,E[S++]=y,E[S++]=I,E[S++]=I,E[S++]=T}}v.version=g;let w=r.get(m);w&&t.remove(w),r.set(m,v)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function T_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,t,e){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let T=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*E*4*u),_=new Na(w,v,E,u);_.type=hi,_.needsUpdate=!0;let S=b*4;for(let y=0;y<u;y++){let I=p[y],N=g[y],P=M[y],B=v*E*4*y;for(let z=0;z<I.count;z++){let k=z*S;d===!0&&(s.fromBufferAttribute(I,z),w[B+k+0]=s.x,w[B+k+1]=s.y,w[B+k+2]=s.z,w[B+k+3]=0),m===!0&&(s.fromBufferAttribute(N,z),w[B+k+4]=s.x,w[B+k+5]=s.y,w[B+k+6]=s.z,w[B+k+7]=0),x===!0&&(s.fromBufferAttribute(P,z),w[B+k+8]=s.x,w[B+k+9]=s.y,w[B+k+10]=s.z,w[B+k+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ot(v,E)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function E_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var R_={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[io]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function C_(i,t,e,n,s,r){let a=new ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new un;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let u=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Mt(h,u),d=new Qa(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,M=null,b=[],v=!1,E=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let S=0;S<b.length;S++){let T=b[S];T.setSize&&T.setSize(w,_)}},this.setEffects=function(w){b=w,v=b.length>0&&b[0].isRenderPass===!0;let _=a.width,S=a.height;b.length>0&&o===null&&(o=new ti(_,S,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new ti(_,S,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(y=>y.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new ls(_,S),r===!0&&(c.format=Vi,c.type=$s)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let y=0;y<b.length;y++){let I=b[y];I.setSize&&I.setSize(_,S),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,_){if(p||w.toneMapping===zi&&b.length===0)return!1;if(M=_,_!==null){let S=_.width,T=_.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=zi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,p=!0;let _=performance.now(),S=(_-E)/1e3;E=_;let T=a,y=o;for(let I=0;I<b.length;I++){let N=b[I];N.enabled!==!1&&(N.render(w,y,T,S),N.needsSwap!==!1&&(T=y,y=y===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,u.defines={},Ie.getTransfer(m)===ke&&(u.defines.SRGB_TRANSFER="");let I=R_[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(M),w.render(f,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ep=new Vn,np=new ls(1,1),ip=new Va(1),sp=new Na,rp=new Tl,ap=new za,Nf=[],Uf=[],Ff=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vc(i,t){let e=Uf[t];e===void 0&&(e=new Int32Array(t),Uf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),yn(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),yn(e,n)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),yn(e,n)}}function O_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Gc(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(np):r=ep,e.setTexture2D(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rp,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(ip):r=ap,e.setTextureCube(t||r,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sp,s)}function j_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return z_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return k_;case 36295:return H_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return Z_}}function J_(i,t){i.uniform1fv(this.addr,t)}function K_(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function $_(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function Q_(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function tx(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ex(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nx(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ix(i,t){i.uniform1iv(this.addr,t)}function sx(i,t){i.uniform2iv(this.addr,t)}function rx(i,t){i.uniform3iv(this.addr,t)}function ax(i,t){i.uniform4iv(this.addr,t)}function ox(i,t){i.uniform1uiv(this.addr,t)}function lx(i,t){i.uniform2uiv(this.addr,t)}function cx(i,t){i.uniform3uiv(this.addr,t)}function hx(i,t){i.uniform4uiv(this.addr,t)}function ux(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gc(np):a=ep;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function dx(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rp,r[a])}function fx(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gc(ip):a=ap;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function px(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sp,r[a])}function mx(i){switch(i){case 5126:return J_;case 35664:return K_;case 35665:return $_;case 35666:return Q_;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}var Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j_(e.type)}},Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mx(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function zf(i,t){i.seq.push(t),i.map[t.id]=t}function gx(i,t,e){let n=i.name,s=n.length;for(Lu.lastIndex=0;;){let r=Lu.exec(n),a=Lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zf(e,c===void 0?new Uu(o,i,t):new Fu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ou(o),zf(e,u)),e=u}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);gx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _x=37297,xx=0;function vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gf=new fe;function Mx(i){Ie._getMatrix(Gf,Ie.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(t),o)}else return r}function yx(i,t){let e=Mx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bx={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[io]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function Sx(i,t){let e=bx[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new D;function Tx(){Ie.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mo(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(Rx,Cx)}function Cx(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bu(e)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(i){return i.replace(Px,Ix)}function Ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Lx={[Zs]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function Dx(i){return Lx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nx={[Ds]:"ENVMAP_MODE_REFRACTION"};function Ux(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fx={[$h]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function Ox(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fx[i.combine]||"ENVMAP_BLENDING_NONE"}function Bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Dx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ux(e),u=Ox(e),f=wx(e),d=Ax(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(mo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(x=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==zi?Sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=Bu(a),a=Hf(a,e),a=Wf(a,e),o=Bu(o),o=Hf(o,e),o=Wf(o,e),a=Xf(a),o=Xf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+x+a,b=g+p+o,v=Vf(s,s.VERTEX_SHADER,M),E=Vf(s,s.FRAGMENT_SHADER,b);s.attachShader(m,v),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(y){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(E)||"",B=I.trim(),z=N.trim(),k=P.trim(),O=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,E);else{let W=kf(s,v,"vertex"),$=kf(s,E,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+B+`
`+W+`
`+$)}else B!==""?ue("WebGLProgram: Program Info Log:",B):(z===""||k==="")&&(H=!1);H&&(y.diagnostics={runnable:O,programLog:B,vertexShader:{log:z,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(v),s.deleteShader(E),_=new jr(s,m),S=Ex(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,_x)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var zx=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};function Vx(i){return i===Ns||i===ho||i===uo}function Gx(i,t,e,n,s,r){let a=new Ir,o=new zu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,T,y,I,N){let P=y.fog,B=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?y.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||z,k),H=f[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&ue("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,J=$!==void 0?$.length:0,st=0;B.morphAttributes.position!==void 0&&(st=1),B.morphAttributes.normal!==void 0&&(st=2),B.morphAttributes.color!==void 0&&(st=3);let ft,X,at,ht;if(H){let Ot=ki[H];ft=Ot.vertexShader,X=Ot.fragmentShader}else{ft=_.vertexShader,X=_.fragmentShader;let Ot=o.getVertexShaderStage(_),be=o.getFragmentShaderStage(_);o.update(_,Ot,be),at=Ot.id,ht=be.id}let wt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Yt=I.isInstancedMesh===!0,se=I.isBatchedMesh===!0,qt=!!_.map,ee=!!_.matcap,xe=!!O,et=xe&&O.isPMREMTexture===!0,bt=!!_.aoMap,xt=!!_.lightMap,Zt=!!_.bumpMap&&_.wireframe===!1,Nt=!!_.normalMap,me=!!_.displacementMap,Qt=!!_.emissiveMap,we=!!_.metalnessMap,Ce=!!_.roughnessMap,De=_.anisotropy>0,G=_.clearcoat>0,rn=_.diffuseRoughness>0,ye=_.dispersion>0,Ve=_.retroreflectivity>0,Ct=_.iridescence>0,Qe=_.sheen>0,ne=_.transmission>0,le=De&&!!_.anisotropyMap,L=G&&!!_.clearcoatMap,A=G&&!!_.clearcoatNormalMap,q=G&&!!_.clearcoatRoughnessMap,pt=rn&&!!_.diffuseRoughnessMap,rt=Ct&&!!_.iridescenceMap,Pt=Ct&&!!_.iridescenceThicknessMap,Dt=Qe&&!!_.sheenColorMap,nt=Qe&&!!_.sheenRoughnessMap,it=!!_.specularMap,It=!!_.specularColorMap,jt=!!_.specularIntensityMap,F=ne&&!!_.transmissionMap,tt=ne&&!!_.thicknessMap,mt=!!_.gradientMap,St=!!_.alphaMap,Et=_.alphaTest>0,Bt=!!_.alphaHash,re=!!_.extensions,gt=zi;_.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let ve=et?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,$t={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:ft,fragmentShader:X,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:se,batchingColor:se&&I._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&I.instanceColor!==null,instancingMorph:Yt&&I.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:ee,envMap:xe,envMapMode:xe&&O.mapping,envMapPMREM:et,envMapMaxLod:et?ve.length-1:null,envMapSize:et?ve[0].width:null,aoMap:bt,lightMap:xt,bumpMap:Zt,normalMap:Nt,displacementMap:me,emissiveMap:Qt,normalMapObjectSpace:Nt&&_.normalMapType===hf,normalMapTangentSpace:Nt&&_.normalMapType===Dc,packedNormalMap:Nt&&_.normalMapType===Dc&&Vx(_.normalMap.format),metalnessMap:we,roughnessMap:Ce,anisotropy:De,anisotropyMap:le,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:rn,diffuseRoughnessMap:pt,dispersion:ye,retroreflection:Ve,iridescence:Ct,iridescenceMap:rt,iridescenceThicknessMap:Pt,sheen:Qe,sheenColorMap:Dt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:It,specularIntensityMap:jt,transmission:ne,transmissionMap:F,thicknessMap:tt,gradientMap:mt,opaque:_.transparent===!1&&_.blending===qr&&_.alphaToCoverage===!1,alphaMap:St,alphaTest:Et,alphaHash:Bt,combine:_.combine,mapUv:qt&&d(_.map.channel),aoMapUv:bt&&d(_.aoMap.channel),lightMapUv:xt&&d(_.lightMap.channel),bumpMapUv:Zt&&d(_.bumpMap.channel),normalMapUv:Nt&&d(_.normalMap.channel),displacementMapUv:me&&d(_.displacementMap.channel),emissiveMapUv:Qt&&d(_.emissiveMap.channel),metalnessMapUv:we&&d(_.metalnessMap.channel),roughnessMapUv:Ce&&d(_.roughnessMap.channel),anisotropyMapUv:le&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(_.sheenRoughnessMap.channel),specularMapUv:it&&d(_.specularMap.channel),specularColorMapUv:It&&d(_.specularColorMap.channel),specularIntensityMapUv:jt&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:tt&&d(_.thicknessMap.channel),alphaMapUv:St&&d(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Nt||De),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(qt||St),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&Nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Ie.getTransfer(_.map.colorSpace)===ke,decodeVideoTextureEmissive:Qt&&_.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(_.emissiveMap.colorSpace)===ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===He,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)S.push(T),S.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let S=f[_.type],T;if(S){let y=ki[S];T=Ef.clone(y.uniforms)}else T=_.uniforms;return T}function b(_,S){let T=h.get(S);return T!==void 0?++T.usedTimes:(T=new Bx(i,S,_,s),c.push(T),h.set(S,T)),T}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:b,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:w}}function kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=m,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=p,M.group=g),t++,M}function l(f,d,m,x,p,g,M){M.reversedDepth===!0&&(p=-p);let b=o(f,d,m,x,p,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(f,d,m,x,p,g){let M=o(f,d,m,x,p,g);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||Hx),n.length>1&&n.sort(d||Yf),s.length>1&&s.sort(d||Yf)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Wx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zf,i.set(n,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ge};break;case"SpotLight":e={position:new D,direction:new D,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yx=0;function Zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jx(i){let t=new Xx,e=qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ue,a=new Ue;function o(c){let h=0,u=0,f=0,d=0,m=0,x=0,p=0,g=0,M=0,b=0,v=0,E=0,w=0,_=0,S=0,T=0;c.sort(Zx);for(let I=0,N=c.length;I<N;I++){let P=c[I],B=P.color,z=P.intensity,k=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ns?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*z,u+=B.g*z,f+=B.b*z;else if(P.isSunLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,$=e.get(P);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=O;let J=W.getViewportCount();for(let st=0;st<J;st++)n.sunShadowMatrix[x+st]=W.getMatrix(st),n.sunShadowCascade[x+st]=W._cascadeData[st];x+=J,m++}n.sun[d]=H,d++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,$=e.get(P);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=H,p++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(B).multiplyScalar(z),H.distance=k,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[M]=H;let W=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,W.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[M]=W.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=O,_++}M++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(B).multiplyScalar(z),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=H,b++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let W=P.shadow,$=e.get(P);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=H,g++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(z),H.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[v]=H,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let y=n.hash;(y.sunLength!==d||y.directionalLength!==p||y.pointLength!==g||y.spotLength!==M||y.rectAreaLength!==b||y.hemiLength!==v||y.numSunShadows!==m||y.numDirectionalShadows!==E||y.numPointShadows!==w||y.numSpotShadows!==_||y.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=b,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,y.sunLength=d,y.directionalLength=p,y.pointLength=g,y.spotLength=M,y.rectAreaLength=b,y.hemiLength=v,y.numSunShadows=m,y.numDirectionalShadows=E,y.numPointShadows=w,y.numSpotShadows=_,y.numSpotMaps=S,n.version=Yx++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let v=c[M];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(v.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function jf(i){let t=new jx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jf(i),t.set(s,[o])):r>=a.length?(o=new jf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],tv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Jf=new Ue,po=new D,Du=new D;function ev(i,t,e){let n=new Ts,s=new ot,r=new ot,a=new $e,o=new Nl,l=new Ul,c={},h=e.maxTextureSize,u={[Ls]:Rn,[Rn]:Ls,[He]:He},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Kx,fragmentShader:$x}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new un;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let g=this.type;this.render=function(w,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===kd&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let T=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(js),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=w.length;B<z;B++){let k=w[B],O=k.shadow;if(O===void 0){ue("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();s.multiply(H),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Xr){if(k.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ti(s.x,s.y,{format:Ns,type:Ai,minFilter:zn,magFilter:zn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new ls(s.x,s.y,hi),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Oi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=on,O.map.depthTexture.magFilter=on}else k.isPointLight?(O.map=new go(s.x),O.map.depthTexture=new Va(s.x,wi)):(O.map=new ti(s.x,s.y),O.map.depthTexture=new ls(s.x,s.y,wi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Oi,this.type===Zs?(O.map.depthTexture.compareFunction=W?mu:pu,O.map.depthTexture.minFilter=zn,O.map.depthTexture.magFilter=zn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=on,O.map.depthTexture.magFilter=on);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,S);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let st=0;st<$;st++){let ft=O.getCamera(st);if(k.isPointLight){let X=O.camera,at=O.matrix,ht=k.distance||X.far;ht!==X.far&&(X.far=ht,X.updateProjectionMatrix()),po.setFromMatrixPosition(k.matrixWorld),X.position.copy(po),Du.copy(X.position),Du.add(Qx[st]),X.up.copy(tv[st]),X.lookAt(Du),X.updateMatrixWorld(),at.makeTranslation(-po.x,-po.y,-po.z),Jf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Jf,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,st),i.clear();else{st===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(st);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}n=O.getFrustum(st),v(_,S,ft,k,J,this.type)}O.isPointLightShadow!==!0&&this.type===Xr&&M(O,S),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,y,I)};function M(w,_){let S=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new ti(s.x,s.y,{format:Ns,type:Ai}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function b(w,_,S,T){let y=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=y.uuid,P=_.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let z=B[P];z===void 0&&(z=y.clone(),B[P]=z,_.addEventListener("dispose",E)),y=z}if(y.visible=_.visible,y.wireframe=_.wireframe,T===Xr?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:u[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=S}return y}function v(w,_,S,T,y,I){if(w.visible===!1)return;if(w.layers.test(y)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Xr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let B=t.update(w),z=w.material;if(Array.isArray(z)){let k=B.groups;for(let O=0,H=k.length;O<H;O++){let W=k[O],$=z[W.materialIndex];if($&&$.visible){let J=b(w,$,T,I);w.onBeforeShadow(i,w,_,S,B,J,W),i.renderBufferDirect(S,null,B,J,w,W),w.onAfterShadow(i,w,_,S,B,J,W)}}}else if(z.visible){let k=b(w,z,T,I);w.onBeforeShadow(i,w,_,S,B,k,null),i.renderBufferDirect(S,null,B,k,w,null),w.onAfterShadow(i,w,_,S,B,k,null)}}let P=w.children;for(let B=0,z=P.length;B<z;B++)v(P[B],_,S,T,y,I)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let T=c[S],y=w.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}function nv(i,t){function e(){let F=!1,tt=new $e,mt=null,St=new $e(0,0,0,0);return{setMask:function(Et){mt!==Et&&!F&&(i.colorMask(Et,Et,Et,Et),mt=Et)},setLocked:function(Et){F=Et},setClear:function(Et,Bt,re,gt,ve){ve===!0&&(Et*=gt,Bt*=gt,re*=gt),tt.set(Et,Bt,re,gt),St.equals(tt)===!1&&(i.clearColor(Et,Bt,re,gt),St.copy(tt))},reset:function(){F=!1,mt=null,St.set(-1,0,0,0)}}}function n(){let F=!1,tt=!1,mt=null,St=null,Et=null;return{setReversed:function(Bt){if(tt!==Bt){let re=t.get("EXT_clip_control");Bt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),tt=Bt;let gt=Et;Et=null,this.setClear(gt)}},getReversed:function(){return tt},setTest:function(Bt){Bt?lt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Bt){mt!==Bt&&!F&&(i.depthMask(Bt),mt=Bt)},setFunc:function(Bt){if(tt&&(Bt=Mf[Bt]),St!==Bt){switch(Bt){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Bt}},setLocked:function(Bt){F=Bt},setClear:function(Bt){Et!==Bt&&(Et=Bt,tt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){F=!1,mt=null,St=null,Et=null,tt=!1}}}function s(){let F=!1,tt=null,mt=null,St=null,Et=null,Bt=null,re=null,gt=null,ve=null;return{setTest:function($t){F||($t?lt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function($t){tt!==$t&&!F&&(i.stencilMask($t),tt=$t)},setFunc:function($t,Ot,be){(mt!==$t||St!==Ot||Et!==be)&&(i.stencilFunc($t,Ot,be),mt=$t,St=Ot,Et=be)},setOp:function($t,Ot,be){(Bt!==$t||re!==Ot||gt!==be)&&(i.stencilOp($t,Ot,be),Bt=$t,re=Ot,gt=be)},setLocked:function($t){F=$t},setClear:function($t){ve!==$t&&(i.clearStencil($t),ve=$t)},reset:function(){F=!1,tt=null,mt=null,St=null,Et=null,Bt=null,re=null,gt=null,ve=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,M=null,b=null,v=null,E=null,w=null,_=null,S=new ge(0,0,0),T=0,y=!1,I=null,N=null,P=null,B=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=H>=2);let $=null,J={},st=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),X=new $e().fromArray(st),at=new $e().fromArray(ft);function ht(F,tt,mt,St){let Et=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(F,Bt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<mt;re++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(tt+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Bt}let wt={};wt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ar),Nt(!1),me(Zh),lt(i.CULL_FACE),xt(js);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Yt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function se(F,tt){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===tt&&f[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),f[i.DRAW_FRAMEBUFFER]=tt,f[i.READ_FRAMEBUFFER]=tt,!0):f[F]===tt?!1:(i.bindFramebuffer(F,tt),f[F]=tt,!0)}function qt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function ee(F,tt){let mt=m,St=!1;if(F){mt=d.get(tt),mt===void 0&&(mt=[],d.set(tt,mt));let Et=F.textures;if(mt.length!==Et.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,re=Et.length;Bt<re;Bt++)mt[Bt]=i.COLOR_ATTACHMENT0+Bt;mt.length=Et.length,St=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,St=!0);St&&i.drawBuffers(mt)}function xe(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let et={[Js]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};et[Xd]=i.MIN,et[qd]=i.MAX;let bt={[Yd]:i.ZERO,[jl]:i.ONE,[Zd]:i.SRC_COLOR,[Kh]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[Qd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(F,tt,mt,St,Et,Bt,re,gt,ve,$t){if(F===js){p===!0&&(Yt(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),F!==Zl){if(F!==g||$t!==y){if((M!==Js||E!==Js)&&(i.blendEquation(i.FUNC_ADD),M=Js,E=Js),$t)switch(F){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",F);break}else switch(F){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",F);break}b=null,v=null,w=null,_=null,S.set(0,0,0),T=0,g=F,y=$t}return}Et=Et||tt,Bt=Bt||mt,re=re||St,(tt!==M||Et!==E)&&(i.blendEquationSeparate(et[tt],et[Et]),M=tt,E=Et),(mt!==b||St!==v||Bt!==w||re!==_)&&(i.blendFuncSeparate(bt[mt],bt[St],bt[Bt],bt[re]),b=mt,v=St,w=Bt,_=re),(gt.equals(S)===!1||ve!==T)&&(i.blendColor(gt.r,gt.g,gt.b,ve),S.copy(gt),T=ve),g=F,y=!1}function Zt(F,tt){F.side===He?Yt(i.CULL_FACE):lt(i.CULL_FACE);let mt=F.side===Rn;tt&&(mt=!mt),Nt(mt),F.blending===qr&&F.transparent===!1?xt(js):xt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let St=F.stencilWrite;o.setTest(St),St&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function me(F){F!==Vd?(lt(i.CULL_FACE),F!==N&&(F===Zh?i.cullFace(i.BACK):F===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),N=F}function Qt(F){F!==P&&(O&&i.lineWidth(F),P=F)}function we(F,tt,mt){F?(lt(i.POLYGON_OFFSET_FILL),(B!==tt||z!==mt)&&(B=tt,z=mt,a.getReversed()&&(tt=-tt,mt=-mt),i.polygonOffset(tt,mt))):Yt(i.POLYGON_OFFSET_FILL)}function Ce(F){F?lt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function De(F){F===void 0&&(F=i.TEXTURE0+k-1),$!==F&&(i.activeTexture(F),$=F)}function G(F,tt,mt){mt===void 0&&($===null?mt=i.TEXTURE0+k-1:mt=$);let St=J[mt];St===void 0&&(St={type:void 0,texture:void 0},J[mt]=St),(St.type!==F||St.texture!==tt)&&($!==mt&&(i.activeTexture(mt),$=mt),i.bindTexture(F,tt||wt[F]),St.type=F,St.texture=tt)}function rn(){let F=J[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function L(){try{i.texStorage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function A(){try{i.texStorage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function q(){try{i.texImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function pt(){try{i.texImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function rt(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function Pt(F,tt){u[F]!==tt&&(i.pixelStorei(F,tt),u[F]=tt)}function Dt(F){X.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function nt(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function it(F,tt){let mt=c.get(tt);mt===void 0&&(mt=new WeakMap,c.set(tt,mt));let St=mt.get(F);St===void 0&&(St=i.getUniformBlockIndex(tt,F.name),i.uniformBlockBinding(tt,St,St),mt.set(F,St))}function It(F,tt,mt){let Et=c.get(tt).get(F);l[Et]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,mt),l[Et]=mt)}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,J={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,M=null,b=null,v=null,E=null,w=null,_=null,S=new ge(0,0,0),T=0,y=!1,I=null,N=null,P=null,B=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Yt,bindFramebuffer:se,getBoundFramebuffer:qt,drawBuffers:ee,useProgram:xe,setBlending:xt,setMaterial:Zt,setFlipSided:Nt,setCullFace:me,setLineWidth:Qt,setPolygonOffset:we,setScissorTest:Ce,activeTexture:De,bindTexture:G,unbindTexture:rn,compressedTexImage2D:ye,compressedTexImage3D:Ve,texImage2D:q,texImage3D:pt,pixelStorei:Pt,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:It,texStorage2D:L,texStorage3D:A,texSubImage2D:Ct,texSubImage3D:Qe,compressedTexSubImage2D:ne,compressedTexSubImage3D:le,scissor:Dt,viewport:nt,reset:jt}}function iv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return p?new OffscreenCanvas(L,A):La("canvas")}function M(L,A,q){let pt=1,rt=le(L);if((rt.width>q||rt.height>q)&&(pt=q/Math.max(rt.width,rt.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Pt=Math.floor(pt*rt.width),Dt=Math.floor(pt*rt.height);f===void 0&&(f=g(Pt,Dt));let nt=A?g(Pt,Dt):f;return nt.width=Pt,nt.height=Dt,nt.getContext("2d").drawImage(L,0,0,Pt,Dt),ue("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Pt+"x"+Dt+")."),nt}else return"data"in L&&ue("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function b(L){return L.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,A,q,pt,rt,Pt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Dt;pt&&(Dt=t.get("EXT_texture_norm16"),Dt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8),q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.R16_EXT),q===i.SHORT&&Dt&&(nt=Dt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),A===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8),q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.RG16_EXT),q===i.SHORT&&Dt&&(nt=Dt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.RGB16_EXT),q===i.SHORT&&Dt&&(nt=Dt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),A===i.RGBA){let it=Pt?Ia:Ie.getTransfer(rt);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=it===ke?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.RGBA16_EXT),q===i.SHORT&&Dt&&(nt=Dt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(L,A){let q;return L?A===null||A===wi||A===$s?q=i.DEPTH24_STENCIL8:A===hi?q=i.DEPTH32F_STENCIL8:A===Zr&&(q=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===wi||A===$s?q=i.DEPTH_COMPONENT24:A===hi?q=i.DEPTH_COMPONENT32F:A===Zr&&(q=i.DEPTH_COMPONENT16),q}function S(L,A){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==zn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){let A=new WeakRef(L);n.get(L).__ref=A,m.add(A),x.register(L,A,A)}function y(L){let A=n.get(L).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function I(L){P(L.target)}function N(L){B(L.target)}function P(L){L.removeEventListener("dispose",I),y(L),k(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function B(L){L.removeEventListener("dispose",N),y(L),H(L)}function z(){for(let L of m){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?B(A):P(A))}m.clear(),u.clear()}function k(L){let A=n.get(L);if(A.__webglInit===void 0)return;let q=L.source,pt=d.get(q);if(pt){let rt=pt[A.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&O(L),Object.keys(pt).length===0&&d.delete(q)}n.remove(L)}function O(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let q=L.source,pt=d.get(q);delete pt[A.__cacheKey],a.memory.textures--}function H(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&P(q),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let Pt=0;Pt<A.__webglFramebuffer[rt].length;Pt++)i.deleteFramebuffer(A.__webglFramebuffer[rt][Pt]);else i.deleteFramebuffer(A.__webglFramebuffer[rt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)i.deleteFramebuffer(A.__webglFramebuffer[rt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)A.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[rt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pt=L.textures;for(let rt=0,Pt=pt.length;rt<Pt;rt++){let Dt=n.get(pt[rt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(pt[rt])}n.remove(L)}let W=0;function $(){W=0}function J(){return W}function st(L){W=L}function ft(){let L=W;return L>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function X(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function at(L,A){let q=n.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let pt=L.image;if(pt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(q,L,A);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function ht(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){xt(q,L,A);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function wt(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){xt(q,L,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function lt(L,A){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Zt(q,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let Yt={[Er]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},se={[on]:i.NEAREST,[Jl]:i.NEAREST_MIPMAP_NEAREST,[au]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[lf]:i.LINEAR_MIPMAP_NEAREST,[Ks]:i.LINEAR_MIPMAP_LINEAR},qt={[df]:i.NEVER,[gu]:i.ALWAYS,[ff]:i.LESS,[pu]:i.LEQUAL,[pf]:i.EQUAL,[mu]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function ee(L,A){let q=A.magFilter,pt=A.minFilter;if(A.type===hi&&A.format!==Oi&&A.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((q!==on||pt!==on&&pt!==Jl)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=on,pt=pt!==on&&pt!==zn&&A.mipmaps.length>0?Jl:on),i.texParameteri(L,i.TEXTURE_WRAP_S,Yt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Yt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Yt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,se[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,se[pt]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,qt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==au&&A.minFilter!==Ks||A.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function xe(L,A){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I),T(A));let pt=A.source,rt=d.get(pt);rt===void 0&&(rt={},d.set(pt,rt));let Pt=X(A);if(Pt!==L.__cacheKey){rt[Pt]===void 0&&(rt[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),rt[Pt].usedTimes++;let Dt=rt[L.__cacheKey];Dt!==void 0&&(rt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&O(A)),L.__cacheKey=Pt,L.__webglTexture=rt[Pt].texture}return q}function et(L,A,q){return Math.floor(Math.floor(L/q)/A)}function bt(L,A,q,pt){let Pt=L.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,pt,A.data);else{Pt.sort((jt,F)=>jt.start-F.start);let Dt=0;for(let jt=1;jt<Pt.length;jt++){let F=Pt[Dt],tt=Pt[jt],mt=F.start+F.count,St=et(tt.start,A.width,4),Et=et(F.start,A.width,4);tt.start<=mt+1&&St===Et&&et(tt.start+tt.count-1,A.width,4)===St?F.count=Math.max(F.count,tt.start+tt.count-F.start):(++Dt,Pt[Dt]=tt)}Pt.length=Dt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let jt=0,F=Pt.length;jt<F;jt++){let tt=Pt[jt],mt=Math.floor(tt.start/4),St=Math.ceil(tt.count/4),Et=mt%A.width,Bt=Math.floor(mt/A.width),re=St,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Bt,re,gt,q,pt,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function xt(L,A,q){let pt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=i.TEXTURE_3D);let rt=xe(L,A),Pt=A.source;e.bindTexture(pt,L.__webglTexture,i.TEXTURE0+q);let Dt=n.get(Pt);if(Pt.version!==Dt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let gt=Ie.getPrimaries(Ie.workingColorSpace),ve=A.colorSpace===us?null:Ie.getPrimaries(A.colorSpace),$t=A.colorSpace===us||gt===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let it=M(A.image,!1,s.maxTextureSize);it=ne(A,it);let It=r.convert(A.format,A.colorSpace),jt=r.convert(A.type),F=w(A.internalFormat,It,jt,A.normalized,A.colorSpace,A.isVideoTexture);ee(pt,A);let tt,mt=A.mipmaps,St=A.isVideoTexture!==!0,Et=Dt.__version===void 0||rt===!0,Bt=Pt.dataReady,re=S(A,it);if(A.isDepthTexture)F=_(A.format===Vi,A.type),Et&&(St?e.texStorage2D(i.TEXTURE_2D,1,F,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,F,it.width,it.height,0,It,jt,null));else if(A.isDataTexture)if(mt.length>0){St&&Et&&e.texStorage2D(i.TEXTURE_2D,re,F,mt[0].width,mt[0].height);for(let gt=0,ve=mt.length;gt<ve;gt++)tt=mt[gt],St?Bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,It,jt,tt.data):e.texImage2D(i.TEXTURE_2D,gt,F,tt.width,tt.height,0,It,jt,tt.data);A.generateMipmaps=!1}else St?(Et&&e.texStorage2D(i.TEXTURE_2D,re,F,it.width,it.height),Bt&&bt(A,it,It,jt)):e.texImage2D(i.TEXTURE_2D,0,F,it.width,it.height,0,It,jt,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,F,mt[0].width,mt[0].height,it.depth);for(let gt=0,ve=mt.length;gt<ve;gt++)if(tt=mt[gt],A.format!==Ei)if(It!==null)if(St){if(Bt)if(A.layerUpdates.size>0){let $t=Au(tt.width,tt.height,A.format,A.type);for(let Ot of A.layerUpdates){let be=tt.data.subarray(Ot*$t/tt.data.BYTES_PER_ELEMENT,(Ot+1)*$t/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Ot,tt.width,tt.height,1,It,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,it.depth,It,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,F,tt.width,tt.height,it.depth,0,tt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,it.depth,It,jt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,F,tt.width,tt.height,it.depth,0,It,jt,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{St&&Et&&e.texStorage2D(i.TEXTURE_2D,re,F,mt[0].width,mt[0].height);for(let gt=0,ve=mt.length;gt<ve;gt++)tt=mt[gt],A.format!==Ei?It!==null?St?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,It,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,F,tt.width,tt.height,0,tt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,It,jt,tt.data):e.texImage2D(i.TEXTURE_2D,gt,F,tt.width,tt.height,0,It,jt,tt.data)}else if(A.isDataArrayTexture)if(St){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,F,it.width,it.height,it.depth),Bt)if(A.layerUpdates.size>0){let gt=Au(it.width,it.height,A.format,A.type);for(let ve of A.layerUpdates){let $t=it.data.subarray(ve*gt/it.data.BYTES_PER_ELEMENT,(ve+1)*gt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,it.width,it.height,1,It,jt,$t)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,It,jt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,it.width,it.height,it.depth,0,It,jt,it.data);else if(A.isData3DTexture)St?(Et&&e.texStorage3D(i.TEXTURE_3D,re,F,it.width,it.height,it.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,It,jt,it.data)):e.texImage3D(i.TEXTURE_3D,0,F,it.width,it.height,it.depth,0,It,jt,it.data);else if(A.isFramebufferTexture){if(Et)if(St)e.texStorage2D(i.TEXTURE_2D,re,F,it.width,it.height);else{let gt=it.width,ve=it.height;for(let $t=0;$t<re;$t++)e.texImage2D(i.TEXTURE_2D,$t,F,gt,ve,0,It,jt,null),gt>>=1,ve>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==gt){gt.appendChild(it),u.add(A),gt.onpaint=be=>{let tn=be.changedElements;for(let Jn of u)tn.includes(Jn.image)&&(Jn.needsUpdate=!0)},gt.requestPaint();return}let ve;try{ve=gt.getElementImageDefaultSize(it)}catch(be){if(be.name!=="InvalidStateError")throw be;gt.requestPaint();return}let $t=Math.ceil(ve.width),Ot=Math.ceil(ve.height);if($t===0||Ot===0)return;(Et||L.__width!==$t||L.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=$t,L.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:$t,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(St&&Et){let gt=le(mt[0]);e.texStorage2D(i.TEXTURE_2D,re,F,gt.width,gt.height)}for(let gt=0,ve=mt.length;gt<ve;gt++)tt=mt[gt],St?Bt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,It,jt,tt):e.texImage2D(i.TEXTURE_2D,gt,F,It,jt,tt);A.generateMipmaps=!1}else if(St){if(Et){let gt=le(it);e.texStorage2D(i.TEXTURE_2D,re,F,gt.width,gt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,jt,it)}else e.texImage2D(i.TEXTURE_2D,0,F,It,jt,it);b(A)&&A.mipmapsAutoUpdate===!0&&v(pt),Dt.__version=Pt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Zt(L,A,q){if(A.image.length!==6)return;let pt=xe(L,A),rt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let Pt=n.get(rt);if(rt.version!==Pt.__version||pt===!0){e.activeTexture(i.TEXTURE0+q);let Dt=Ie.getPrimaries(Ie.workingColorSpace),nt=A.colorSpace===us?null:Ie.getPrimaries(A.colorSpace),it=A.colorSpace===us||Dt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let It=A.isCompressedTexture||A.image[0].isCompressedTexture,jt=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Ot=0;Ot<6;Ot++)!It&&!jt?F[Ot]=M(A.image[Ot],!0,s.maxCubemapSize):F[Ot]=jt?A.image[Ot].image:A.image[Ot],F[Ot]=ne(A,F[Ot]);let tt=F[0],mt=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Et=w(A.internalFormat,mt,St,A.normalized,A.colorSpace),Bt=A.isVideoTexture!==!0,re=Pt.__version===void 0||pt===!0,gt=rt.dataReady,ve=S(A,tt);ee(i.TEXTURE_CUBE_MAP,A);let $t;if(A.isDepthTexture){if(Et=_(A.format===Vi,A.type),re)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,tt.width,tt.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Et,tt.width,tt.height,0,mt,St,null)}else if(It){Bt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Et,tt.width,tt.height);for(let Ot=0;Ot<6;Ot++){$t=F[Ot].mipmaps;for(let be=0;be<$t.length;be++){let tn=$t[be];A.format!==Ei?mt!==null?Bt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,0,0,tn.width,tn.height,mt,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,Et,tn.width,tn.height,0,tn.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,0,0,tn.width,tn.height,mt,St,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be,Et,tn.width,tn.height,0,mt,St,tn.data)}}}else{if($t=A.mipmaps,Bt&&re){$t.length>0&&ve++;let Ot=le(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Et,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(jt){Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,F[Ot].width,F[Ot].height,mt,St,F[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Et,F[Ot].width,F[Ot].height,0,mt,St,F[Ot].data);for(let be=0;be<$t.length;be++){let Jn=$t[be].image[Ot].image;Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,0,0,Jn.width,Jn.height,mt,St,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,Et,Jn.width,Jn.height,0,mt,St,Jn.data)}}else{Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,mt,St,F[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Et,mt,St,F[Ot]);for(let be=0;be<$t.length;be++){let tn=$t[be];Bt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,0,0,mt,St,tn.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,be+1,Et,mt,St,tn.image[Ot])}}}b(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Pt.__version=rt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Nt(L,A,q,pt,rt,Pt){let Dt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),it=w(q.internalFormat,Dt,nt,q.normalized,q.colorSpace),It=n.get(A),jt=n.get(q);if(jt.__renderTarget=A,!It.__hasExternalTextures){let F=Math.max(1,A.width>>Pt),tt=Math.max(1,A.height>>Pt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Pt,it,F,tt,A.depth,0,Dt,nt,null):e.texImage2D(rt,Pt,it,F,tt,0,Dt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Ct(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,rt,jt.__webglTexture,0,Ve(A)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,rt,jt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let pt=A.depthTexture,rt=pt&&pt.isDepthTexture?pt.type:null,Pt=_(A.stencilBuffer,rt),Dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(A),Pt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(A),Pt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{let pt=A.textures;for(let rt=0;rt<pt.length;rt++){let Pt=pt[rt],Dt=r.convert(Pt.format,Pt.colorSpace),nt=r.convert(Pt.type),it=w(Pt.internalFormat,Dt,nt,Pt.normalized,Pt.colorSpace);Ct(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(A),it,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(A),it,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,it,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(L,A,q){let pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(A.depthTexture);rt.__renderTarget=A;let Pt=pt?A.depthTexture.image[0]:A.depthTexture.image;(!rt.__webglTexture||Pt.width!==A.width||Pt.height!==A.height)&&(Pt.width=A.width,Pt.height=A.height,A.depthTexture.needsUpdate=!0),pt?lt(A.depthTexture,0):at(A.depthTexture,0);let Dt=rt.__webglTexture,nt=Ve(A),it=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,It=A.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)Ct(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,it,Dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,It,it,Dt,0);else if(A.depthTexture.format===Vi)Ct(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,it,Dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,It,it,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(L){let A=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let pt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){let rt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",rt)};pt.addEventListener("dispose",rt),A.__depthDisposeCallback=rt}A.__boundDepthTexture=pt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let pt=0;pt<6;pt++)Qt(A.__webglFramebuffer[pt],L,pt);else L.texture.mipmaps.length>0?Qt(A.__webglFramebuffer[0],L,0):Qt(A.__webglFramebuffer,L,0);else if(q){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=i.createRenderbuffer(),me(A.__webglDepthbuffer[pt],L,!1);else{let rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=A.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Pt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),me(A.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(L,A,q){let pt=n.get(L);A!==void 0&&Nt(pt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&we(L)}function De(L){let A=L.texture,q=n.get(L),pt=n.get(A);L.addEventListener("dispose",N),T(L);let rt=L.textures,Pt=L.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=A.version,a.memory.textures++),Pt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let it=0;it<A.mipmaps.length;it++)q.__webglFramebuffer[nt][it]=i.createFramebuffer()}else q.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)q.__webglFramebuffer[nt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let nt=0,it=rt.length;nt<it;nt++){let It=n.get(rt[nt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ct(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let it=rt[nt];q.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let It=r.convert(it.format,it.colorSpace),jt=r.convert(it.type),F=w(it.internalFormat,It,jt,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),tt=Ve(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,F,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),me(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),ee(i.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)Nt(q.__webglFramebuffer[nt][it],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Nt(q.__webglFramebuffer[nt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let nt=0,it=rt.length;nt<it;nt++){let It=rt[nt],jt=n.get(It),F=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,jt.__webglTexture),ee(F,It),Nt(q.__webglFramebuffer,L,It,i.COLOR_ATTACHMENT0+nt,F,0),b(It)&&v(F)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,pt.__webglTexture),ee(nt,A),A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)Nt(q.__webglFramebuffer[it],L,A,i.COLOR_ATTACHMENT0,nt,it);else Nt(q.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,nt,0);b(A)?v(nt):A.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&we(L)}function G(L){let A=L.textures;for(let q=0,pt=A.length;q<pt;q++){let rt=A[q];if(b(rt)&&rt.mipmapsAutoUpdate===!0){let Pt=E(L),Dt=n.get(rt).__webglTexture;e.bindTexture(Pt,Dt),v(Pt),e.unbindTexture()}}}let rn=[];function ye(L){if(L.samples>0){if(Ct(L)===!1){let A=L.textures,q=L.width,pt=L.height,rt=i.COLOR_BUFFER_BIT,Pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),nt=A.length>1;if(nt)for(let It=0;It<A.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let It=0;It<A.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);let jt=n.get(A[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,q,pt,0,0,q,pt,rt,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&rn.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let It=0;It<A.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);let jt=n.get(A[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ve(L){return Math.min(s.maxSamples,L.samples)}function Ct(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qe(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function ne(L,A){let q=L.colorSpace,pt=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Pa&&q!==us&&(Ie.getTransfer(q)===ke?(pt!==Ei||rt!==qn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",q)),A}function le(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=st,this.setTexture2D=at,this.setTexture2DArray=ht,this.setTexture3D=wt,this.setTextureCube=lt,this.rebindTextures=Ce,this.setupRenderTarget=De,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Ct,this.dispose=z}function sv(i,t){function e(n,s=us){let r,a=Ie.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===du)return i.RGB;if(n===Ei)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===fu)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ao||n===oo||n===lo||n===co)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===ho||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===lc)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===Mc||n===yc||n===bc||n===Sc||n===Tc||n===wc||n===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===uo||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ci({vertexShader:rv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Gu,g={},M=e.getContextAttributes(),b=null,v=null,E=[],w=[],_=new ot,S=null,T=null,y=new wn;y.viewport=new $e;let I=new wn;I.viewport=new $e;let N=[y,I],P=new ql,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=E[X];return at===void 0&&(at=new Lr,E[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=E[X];return at===void 0&&(at=new Lr,E[X]=at),at.getGripSpace()},this.getHand=function(X){let at=E[X];return at===void 0&&(at=new Lr,E[X]=at),at.getHandSpace()};function k(X){let at=w.indexOf(X.inputSource);if(at===-1)return;let ht=E[at];ht!==void 0&&(ht.update(X.inputSource,X.frame,c||a),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let X=0;X<E.length;X++){let at=w[X];at!==null&&(w[X]=null,E[X].disconnect(at))}B=null,z=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,v=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,wt=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?Vi:Oi,wt=M.stencil?$s:wi);let Yt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ti(f.textureWidth,f.textureHeight,{format:Ei,type:qn,depthTexture:new ls(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ti(d.framebufferWidth,d.framebufferHeight,{format:Ei,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(X){for(let at=0;at<X.removed.length;at++){let ht=X.removed[at],wt=w.indexOf(ht);wt>=0&&(w[wt]=null,E[wt].disconnect(ht))}for(let at=0;at<X.added.length;at++){let ht=X.added[at],wt=w.indexOf(ht);if(wt===-1){for(let Yt=0;Yt<E.length;Yt++)if(Yt>=w.length){w.push(ht),wt=Yt;break}else if(w[Yt]===null){w[Yt]=ht,wt=Yt;break}if(wt===-1)break}let lt=E[wt];lt&&lt.connect(ht)}}function W(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let at=X.near,ht=X.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),P.near=I.near=y.near=at,P.far=I.far=y.far=ht,(B!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,z=P.far),P.layers.mask=X.layers.mask|6,y.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let wt=X.parent,lt=P.cameras;W(P,wt);for(let Yt=0;Yt<lt.length;Yt++)W(lt[Yt],wt);P.projectionMatrix.copy(y.projectionMatrix),P.projectionMatrixInverse.copy(y.projectionMatrixInverse),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),$(X,P,wt)};function $(X,at,ht){ht===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(X){return g[X]};let J=null;function st(X,at){if(h=at.getViewerPose(c||a),m=at,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let wt=!1;ht.length!==P.cameras.length&&(P.cameras.length=0,wt=!0);for(let qt=0;qt<ht.length;qt++){let ee=ht[qt],xe=null;if(d!==null)xe=d.getViewport(ee);else{let bt=u.getViewSubImage(f,ee);xe=bt.viewport,qt===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let et=N[qt];et===void 0&&(et=new wn,et.layers.enable(qt),et.viewport=new $e,N[qt]=et),et.matrix.fromArray(ee.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ee.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(xe.x,xe.y,xe.width,xe.height),qt===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),wt===!0&&P.cameras.push(et)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let qt=u.getDepthInformation(ht[0]);qt&&qt.isValid&&qt.texture&&p.init(qt,s.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<ht.length;qt++){let ee=ht[qt].camera;if(ee){let xe=g[ee];xe||(xe=new Ga,g[ee]=xe);let et=u.getCameraImage(ee);xe.sourceTexture=et}}}}for(let ht=0;ht<E.length;ht++){let wt=w[ht],lt=E[ht];wt!==null&&lt!==void 0&&lt.update(wt,at,c||a)}J&&J(X,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let ft=new Kf;ft.setAnimationLoop(st),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},ov=new Ue,op=new fe;op.set(-1,0,0,0,1,0,0,0,1);function lv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Su(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,M,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Rn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Rn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g),b=M.envMap,v=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(op),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,t,e,n){let s={},r={};function a(M,b){let v=b.program;n.uniformBlockBinding(M,v,s[M.id])}function o(M,b){let v=s[M.id];v===void 0&&(m(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(M,E);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let b=i.createBuffer(),v=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,_=v.length;w<_;w++){let S=v[w];if(Array.isArray(S))for(let T=0,y=S.length;T<y;T++)h(S[T],w,T,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,v,E){if(f(M,b,v,E)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let T=0;T<_.length;T++){let y=_[T],I=x(y,!0);u(y,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function u(M,b,v){typeof M=="number"||typeof M=="boolean"?b[v]=M:M.isMatrix3?(b[v]=M.elements[0],b[v+1]=M.elements[1],b[v+2]=M.elements[2],b[v+3]=0,b[v+4]=M.elements[3],b[v+5]=M.elements[4],b[v+6]=M.elements[5],b[v+7]=0,b[v+8]=M.elements[6],b[v+9]=M.elements[7],b[v+10]=M.elements[8],b[v+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-v),v):M.toArray(b,v)}function f(M,b,v,E){let w=M.value,_=b+"_"+v;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);let S=E[_],T=!1;for(let y=0;y<w.length;y++)d(w[y],S,y)===!0&&(T=!0);return T}return d(w,E,_)}function d(M,b,v){if(b[v]===void 0)return typeof M=="number"||typeof M=="boolean"?b[v]=M:ArrayBuffer.isView(M)?b[v]=M.slice():b[v]=M.clone(),!0;{let E=b[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return b[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function m(M){let b=M.uniforms,v=0,E=16;for(let _=0,S=b.length;_<S;_++){let T=Array.isArray(b[_])?b[_]:[b[_]];for(let y=0,I=T.length;y<I;y++){let N=T[y],P=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(b[_])||Array.isArray(N.value),z=v;for(let O=0,H=P.length;O<H;O++){let W=P[O],$=x(W,B),J=v%E,st=J%$.boundary,ft=J+st;v+=st,ft!==0&&E-ft<$.storage&&(v+=E-ft),O===0&&(z=v),v+=$.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((v-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let w=v%E;return w>0&&(v+=E-w),M.__size=v,M.__cache={},this}function x(M,b){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(M){let b=M.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function uv(){return Gi===null&&(Gi=new Al(hv,16,16,Ns,Ai),Gi.name="DFG_LUT",Gi.minFilter=zn,Gi.magFilter=zn,Gi.wrapS=Ui,Gi.wrapT=Ui,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var zc=class{constructor(t={}){let{canvas:e=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([nc,ec,tc]),g=new Set([qn,wi,Zr,$s,$l,Ql]),M=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,_=[],S=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1,N=null,P=null,B=null,z=null;this._outputColorSpace=On;let k=0,O=0,H=null,W=-1,$=null,J=new $e,st=new $e,ft=null,X=new ge(0),at=0,ht=e.width,wt=e.height,lt=1,Yt=null,se=null,qt=new $e(0,0,ht,wt),ee=new $e(0,0,ht,wt),xe=!1,et=new Ts,bt=new El,xt=!1,Zt=!1,Nt=new Ue,me=new D,Qt=new $e,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function De(){return H===null?lt:1}let G=n;function rn(R,V){return e.getContext(R,V)}let ye,Ve,Ct,Qe,ne,le,L,A,q,pt,rt,Pt,Dt,nt,it,It,jt,F,tt,mt,St,Et,Bt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),G===null){let V="webgl2";if(G=rn(V,R),G===null)throw rn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(R){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),oe("WebGLRenderer: "+R.message),R}function re(){ye=new b_(G),ye.init(),St=new sv(G,ye),Ve=new u_(G,ye,t,St),Ct=new nv(G,ye),Ve.reversedDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),P=G.createFramebuffer(),B=G.createFramebuffer(),z=G.createFramebuffer(),Qe=new w_(G),ne=new kx,le=new iv(G,ye,Ct,ne,Ve,St,Qe),L=new y_(y),A=new Tm(G),Et=new c_(G,A),q=new S_(G,A,Qe,Et),pt=new E_(G,q,A,Et,Qe),F=new A_(G,Ve,le),it=new d_(ne),rt=new Gx(y,L,ye,Ve,Et,it),Pt=new lv(y,ne),Dt=new Wx,nt=new Jx(ye),jt=new l_(y,L,Ct,pt,m,l),It=new ev(y,pt,Ve),Bt=new cv(G,Qe,Ve,Ct),tt=new h_(G,ye,Qe),mt=new T_(G,ye,Qe),Qe.programs=rt.programs,y.capabilities=Ve,y.extensions=ye,y.properties=ne,y.renderLists=Dt,y.shadowMap=It,y.state=Ct,y.info=Qe}x!==qn&&(T=new C_(x,e.width,e.height,o,s,r));let gt=new ku(y,G);this.xr=gt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(R){R===void 0||R===lt||(lt=R,this.setSize(ht,wt,!1))},this.getSize=function(R){return R.set(ht,wt)},this.setSize=function(R,V,K=!0){if(gt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=R,wt=V,e.width=Math.floor(R*lt),e.height=Math.floor(V*lt),K===!0&&(e.style.width=R+"px",e.style.height=V+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(ht*lt,wt*lt).floor()},this.setDrawingBufferSize=function(R,V,K){ht=R,wt=V,lt=K,e.width=Math.floor(R*K),e.height=Math.floor(V*K),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(x===qn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(qt)},this.setViewport=function(R,V,K,Y){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,V,K,Y),Ct.viewport(J.copy(qt).multiplyScalar(De()).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,V,K,Y){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,V,K,Y),Ct.scissor(st.copy(ee).multiplyScalar(De()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(R){Ct.setScissorTest(xe=R)},this.setOpaqueSort=function(R){Yt=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,K=!0){let Y=0;if(R){let j=!1;if(H!==null){let Lt=H.texture.format;j=p.has(Lt)}if(j){let Lt=H.texture.type,Ft=g.has(Lt),yt=jt.getClearColor(),Ht=jt.getClearAlpha(),te=yt.r,ae=yt.g,Ae=yt.b;Ft?(M[0]=te,M[1]=ae,M[2]=Ae,M[3]=Ht,G.clearBufferuiv(G.COLOR,0,M)):(b[0]=te,b[1]=ae,b[2]=Ae,b[3]=Ht,G.clearBufferiv(G.COLOR,0,b))}else Y|=G.COLOR_BUFFER_BIT}V&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),T!==null&&T.dispose(),jt.dispose(),Dt.dispose(),nt.dispose(),le.dispose(),ne.dispose(),L.dispose(),pt.dispose(),q.dispose(),Et.dispose(),Bt.dispose(),rt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Os),gt.removeEventListener("sessionend",la),Yi.stop()};function ve(R){R.preventDefault(),Da("WebGLRenderer: Context Lost."),I=!0}function $t(){Da("WebGLRenderer: Context Restored."),I=!1;let R=Qe.autoReset,V=It.enabled,K=It.autoUpdate,Y=It.needsUpdate,j=It.type;re(),Qe.autoReset=R,It.enabled=V,It.autoUpdate=K,It.needsUpdate=Y,It.type=j}function Ot(R){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function be(R){let V=R.target;V.removeEventListener("dispose",be),tn(V)}function tn(R){Jn(R),ne.remove(R)}function Jn(R){let V=ne.get(R).programs;V!==void 0&&(V.forEach(function(K){rt.releaseProgram(K)}),(R.isShaderMaterial||R.isNodeMaterial)&&rt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,Y,j,Lt){V===null&&(V=we);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,yt=pa(R,V,K,Y,j);Ct.setMaterial(Y,Ft);let Ht=K.index,te=1;if(Y.wireframe===!0){if(Ht=q.getWireframeAttribute(K),Ht===void 0)return;te=2}let ae=K.drawRange,Ae=K.attributes.position,Kt=ae.start*te,Se=(ae.start+ae.count)*te;Lt!==null&&(Kt=Math.max(Kt,Lt.start*te),Se=Math.min(Se,(Lt.start+Lt.count)*te)),Ht!==null?(Kt=Math.max(Kt,0),Se=Math.min(Se,Ht.count)):Ae!=null&&(Kt=Math.max(Kt,0),Se=Math.min(Se,Ae.count));let en=Se-Kt;if(en<0||en===1/0)return;Et.setup(j,Y,yt,K,Ht);let Xe,Ge=tt;if(Ht!==null&&(Xe=A.get(Ht),Ge=mt,Ge.setIndex(Xe)),j.isMesh)Y.wireframe===!0?(Ct.setLineWidth(Y.wireframeLinewidth*De()),Ge.setMode(G.LINES)):Ge.setMode(G.TRIANGLES);else if(j.isLine){let dn=Y.linewidth;dn===void 0&&(dn=1),Ct.setLineWidth(dn*De()),j.isLineSegments?Ge.setMode(G.LINES):j.isLineLoop?Ge.setMode(G.LINE_LOOP):Ge.setMode(G.LINE_STRIP)}else j.isPoints?Ge.setMode(G.POINTS):j.isSprite&&Ge.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ge.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let dn=j._multiDrawStarts,Jt=j._multiDrawCounts,fn=j._multiDrawCount,Ne=Ht?A.get(Ht).bytesPerElement:1,$i=ne.get(Y).currentProgram.getUniforms();for(let _n=0;_n<fn;_n++)$i.setValue(G,"_gl_DrawID",_n),Ge.render(dn[_n]/Ne,Jt[_n])}else if(j.isInstancedMesh)Ge.renderInstances(Kt,en,j.count);else if(K.isInstancedBufferGeometry){let dn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Jt=Math.min(K.instanceCount,dn);Ge.renderInstances(Kt,en,Jt)}else Ge.render(Kt,en)};function Lo(R,V,K,Y){N!==null&&R.isNodeMaterial&&N.setObject(Y,R),xt===!0&&it.setState(R,K,!1),R.transparent===!0&&R.side===He&&R.forceSinglePass===!1?(R.side=Rn,R.needsUpdate=!0,Ji(R,V,Y),R.side=Ls,R.needsUpdate=!0,Ji(R,V,Y),R.side=He):Ji(R,V,Y)}this.compile=function(R,V,K=null){K===null&&(K=R),N!==null&&N.renderStart(R,V,K),w=nt.get(K),w.init(V),S.push(w),K.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),R!==K&&R.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Zt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Zt),xt===!0&&it.setGlobalState(this.clippingPlanes,V),N!==null&&It.render(w.state.shadowsArray,K,V);let Y=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Lt=j.material;if(Lt)if(Array.isArray(Lt))for(let Ft=0;Ft<Lt.length;Ft++){let yt=Lt[Ft];Lo(yt,K,V,j),Y.add(yt)}else Lo(Lt,K,V,j),Y.add(Lt)}),w=S.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(R,V,K=null){let Y=this.compile(R,V,K);return new Promise(j=>{function Lt(){if(Y.forEach(function(Ft){let Ht=ne.get(Ft).currentProgram;(Ht===void 0||Ht.isReady())&&Y.delete(Ft)}),Y.size===0){j(R);return}setTimeout(Lt,10)}ye.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let rr=null;function Do(R){rr&&rr(R)}function Os(){Yi.stop()}function la(){Yi.start()}let Yi=new Kf;Yi.setAnimationLoop(Do),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(R){rr=R,gt.setAnimationLoop(R),R===null?Yi.stop():Yi.start()},gt.addEventListener("sessionstart",Os),gt.addEventListener("sessionend",la),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(R,V);let K=gt.enabled===!0&&gt.isPresenting===!0,Y=T!==null&&(H===null||K)&&T.begin(y,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(V),V=gt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,V,H),w=nt.get(R,S.length),w.init(V),w.state.textureUnits=le.getTextureUnits(),S.push(w),Nt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?bt.setFromArrayCamera(V):et.setFromProjectionMatrix(Nt,ai,V.reversedDepth),Zt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Zt),E=Dt.get(R,_.length),E.init(),_.push(E),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ft=y.xr.getDepthSensingMesh();Ft!==null&&ca(Ft,V,-1/0,y.sortObjects)}ca(R,V,0,y.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),y.sortObjects===!0&&E.sort(Yt,se),Ce=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Ce&&jt.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),xt===!0&&it.beginShadows();let j=w.state.shadowsArray;if(It.render(j,R,V),xt===!0&&it.endShadows(),(Y&&T.hasRenderPass())===!1){let Ft=E.opaque,yt=E.transmissive;if(w.setupLights(),V.isArrayCamera){let Ht=V.cameras;if(yt.length>0)for(let te=0,ae=Ht.length;te<ae;te++){let Ae=Ht[te];ua(Ft,yt,R,Ae)}Ce&&jt.render(R);for(let te=0,ae=Ht.length;te<ae;te++){let Ae=Ht[te];ha(E,R,Ae,Ae.viewport)}}else yt.length>0&&ua(Ft,yt,R,V),Ce&&jt.render(R),ha(E,R,V)}H!==null&&O===0&&(le.updateMultisampleRenderTarget(H),le.updateRenderTargetMipmap(H)),Y&&T.end(y),R.isScene===!0&&R.onAfterRender(y,R,V),Et.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],le.setTextureUnits(w.state.textureUnits),xt===!0&&it.setGlobalState(y.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function ca(R,V,K,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Ft=V.isArrayCamera?bt:et;if(!R.frustumCulled||R.intersectsFrustum(Ft)){Y&&Qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);let yt=pt.update(R),Ht=R.material;Ht.visible&&E.push(R,yt,Ht,K,Qt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Ft=V.isArrayCamera?bt:et;if(!R.frustumCulled||R.intersectsFrustum(Ft)){let yt=pt.update(R),Ht=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qt.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Qt.copy(yt.boundingSphere.center)),Qt.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ht)){let te=yt.groups;for(let ae=0,Ae=te.length;ae<Ae;ae++){let Kt=te[ae],Se=Ht[Kt.materialIndex];Se&&Se.visible&&E.push(R,yt,Se,K,Qt.z,Kt,V)}}else Ht.visible&&E.push(R,yt,Ht,K,Qt.z,null,V)}}}let Lt=R.children;for(let Ft=0,yt=Lt.length;Ft<yt;Ft++)ca(Lt[Ft],V,K,Y)}function ha(R,V,K,Y){let{opaque:j,transmissive:Lt,transparent:Ft}=R;w.setupLightsView(K),xt===!0&&it.setGlobalState(y.clippingPlanes,K),Y&&Ct.viewport(J.copy(Y)),j.length>0&&Zi(j,V,K),Lt.length>0&&Zi(Lt,V,K),Ft.length>0&&Zi(Ft,V,K),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ua(R,V,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Kt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new ti(1,1,{generateMipmaps:!0,type:Kt?Ai:qn,minFilter:Ks,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Lt=w.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||J;Lt.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);let yt=y.getRenderTarget(),Ht=y.getActiveCubeFace(),te=y.getActiveMipmapLevel();y.setRenderTarget(Lt),y.getClearColor(X),at=y.getClearAlpha(),at<1&&y.setClearColor(16777215,.5),y.clear(),Ce&&jt.render(K);let ae=y.toneMapping;y.toneMapping=zi;let Ae=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),xt===!0&&it.setGlobalState(y.clippingPlanes,Y),Zi(R,K,Y),le.updateMultisampleRenderTarget(Lt),le.updateRenderTargetMipmap(Lt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Se=0,en=V.length;Se<en;Se++){let Xe=V[Se],{object:Ge,geometry:dn,material:Jt,group:fn}=Xe;if(Jt.side===He&&Ge.layers.test(Y.layers)){let Ne=Jt.side;Jt.side=Rn,Jt.needsUpdate=!0,pi(Ge,K,Y,dn,Jt,fn),Jt.side=Ne,Jt.needsUpdate=!0,Kt=!0}}Kt===!0&&(le.updateMultisampleRenderTarget(Lt),le.updateRenderTargetMipmap(Lt))}y.setRenderTarget(yt,Ht,te),y.setClearColor(X,at),Ae!==void 0&&(Y.viewport=Ae),y.toneMapping=ae}function Zi(R,V,K){let Y=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Lt=R.length;j<Lt;j++){let Ft=R[j],{object:yt,geometry:Ht,group:te}=Ft,ae=Ft.material;ae.allowOverride===!0&&Y!==null&&(ae=Y),yt.layers.test(K.layers)&&pi(yt,V,K,Ht,ae,te)}}function pi(R,V,K,Y,j,Lt){N!==null&&j.isNodeMaterial&&N.setObject(R,j),R.onBeforeRender(y,V,K,Y,j,Lt),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(y,V,K,Y,R,Lt),j.transparent===!0&&j.side===He&&j.forceSinglePass===!1?(j.side=Rn,j.needsUpdate=!0,y.renderBufferDirect(K,V,Y,j,R,Lt),j.side=Ls,j.needsUpdate=!0,y.renderBufferDirect(K,V,Y,j,R,Lt),j.side=He):y.renderBufferDirect(K,V,Y,j,R,Lt),R.onAfterRender(y,V,K,Y,j,Lt)}function ji(R){let V=0;for(let K of R)K.texture!==null&&V++;return V}function Ji(R,V,K){V.isScene!==!0&&(V=we);let Y=ne.get(R),j=w.state.lights,Lt=w.state.shadowsArray,Ft=j.state.version,yt=rt.getParameters(R,j.state,Lt,V,K,w.state.lightProbeGridArray),Ht=rt.getProgramCacheKey(yt),te=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=L.get(R.envMap||Y.environment,ae),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",be),te=new Map,Y.programs=te,Y.programVariants=new Map);let Ae=te.get(Ht);if(Ae!==void 0){if(Y.currentProgram===Ae&&Y.lightsStateVersion===Ft)return fa(R,yt),Ae}else yt.uniforms=rt.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,K,yt),R.onBeforeCompile(yt,y),Ae=rt.acquireProgram(yt,Ht),te.set(Ht,Ae),Y.uniforms=yt.uniforms;let Kt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=it.uniform),fa(R,yt),Y.needsLights=ga(R),Y.lightsStateVersion=Ft,Y.needsLights&&(Kt.ambientLightColor.value=j.state.ambient,Kt.sunLights.value=j.state.sun,Kt.sunLightShadows.value=j.state.sunShadow,Kt.directionalLights.value=j.state.directional,Kt.directionalLightShadows.value=j.state.directionalShadow,Kt.spotLights.value=j.state.spot,Kt.spotLightShadows.value=j.state.spotShadow,Kt.rectAreaLights.value=j.state.rectArea,Kt.ltc_1.value=j.state.rectAreaLTC1,Kt.ltc_2.value=j.state.rectAreaLTC2,Kt.pointLights.value=j.state.point,Kt.pointLightShadows.value=j.state.pointShadow,Kt.hemisphereLights.value=j.state.hemi,Kt.sunShadowMatrix.value=j.state.sunShadowMatrix,Kt.sunShadowCascade.value=j.state.sunShadowCascade,Kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Kt.spotLightMatrix.value=j.state.spotLightMatrix,Kt.spotLightMap.value=j.state.spotLightMap,Kt.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=ji(w.state.lightProbeGridArray),Y.currentProgram=Ae,Y.uniformsList=null,Ae}function No(R,V,K,Y,j){let Lt=ne.get(R),Ft=Lt.currentProgram.id+","+Y+","+j,yt=Lt.programVariants.get(Ft);return yt===void 0?(yt=Ji(R,V,K),Lt.programVariants.set(Ft,yt)):(Lt.currentProgram=yt,Lt.uniformsList=null,Lt.outputColorSpace=Y,Lt.toneMapping=j),yt}function da(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=jr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function fa(R,V){let K=ne.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function pa(R,V,K,Y,j){V.isScene!==!0&&(V=we),le.resetTextureUnits();let Lt=V.fog,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,yt=H===null?y.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ie.workingColorSpace,Ht=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,te=L.get(Y.envMap||Ft,Ht),ae=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ae=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Kt=!!K.morphAttributes.position,Se=!!K.morphAttributes.normal,en=!!K.morphAttributes.color,Xe=zi;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Xe=y.toneMapping);let Ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dn=Ge!==void 0?Ge.length:0,Jt=ne.get(Y),fn=w.state.lights;if(xt===!0&&(Zt===!0||R!==$)){let Ke=R===$&&Y.id===W;it.setState(Y,R,Ke)}let Ne=!1,$i=!1;Y.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==fn.state.version||j.isBatchedMesh&&Jt.batching===!1||!j.isBatchedMesh&&Jt.batching===!0||j.isBatchedMesh&&Jt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Jt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Jt.instancing===!1||!j.isInstancedMesh&&Jt.instancing===!0||j.isSkinnedMesh&&Jt.skinning===!1||!j.isSkinnedMesh&&Jt.skinning===!0||j.isInstancedMesh&&Jt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Jt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Jt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Jt.instancingMorph===!1&&j.morphTexture!==null||Jt.envMap!==te||Y.fog===!0&&Jt.fog!==Lt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==it.numPlanes||Jt.numIntersection!==it.numIntersection)||Jt.vertexAlphas!==ae||Jt.vertexTangents!==Ae||Jt.morphTargets!==Kt||Jt.morphNormals!==Se||Jt.morphColors!==en||Jt.morphTargetsCount!==dn||Jt.numLightProbeGrids!==ji(w.state.lightProbeGridArray)?Ne=!0:(Jt.outputColorSpace!==yt||Jt.toneMapping!==Xe)&&($i=!0):(Ne=!0,Jt.__version=Y.version);let _n=Jt.currentProgram;(Ne===!0||$i===!0)&&(_n=$i===!0?No(Y,V,j,yt,Xe):Ji(Y,V,j),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,_n,Jt));let ar=!1,mi=!1,Qi=!1,Le=_n.getUniforms(),hn=Jt.uniforms;if(Ct.useProgram(_n.program)&&(ar=!0,mi=!0,Qi=!0),Y.id!==W&&(W=Y.id,mi=!0),ar||$!==R){Ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Le.setValue(G,"projectionMatrix",R.projectionMatrix),Le.setValue(G,"viewMatrix",R.matrixWorldInverse);let ln=Le.map.cameraPosition;ln!==void 0&&ln.setValue(G,me.setFromMatrixPosition(R.matrixWorld)),Ve.logarithmicDepthBuffer&&Le.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Le.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,mi=!0,Qi=!0)}if(Jt.needsLights&&(fn.state.sunShadowMap.length>0&&Le.setValue(G,"sunShadowMap",fn.state.sunShadowMap,le),fn.state.directionalShadowMap.length>0&&Le.setValue(G,"directionalShadowMap",fn.state.directionalShadowMap,le),fn.state.spotShadowMap.length>0&&Le.setValue(G,"spotShadowMap",fn.state.spotShadowMap,le),fn.state.pointShadowMap.length>0&&Le.setValue(G,"pointShadowMap",fn.state.pointShadowMap,le)),j.isSkinnedMesh){Le.setOptional(G,j,"bindMatrix"),Le.setOptional(G,j,"bindMatrixInverse");let Ke=j.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Le.setValue(G,"boneTexture",Ke.boneTexture,le))}j.isBatchedMesh&&(Le.setOptional(G,j,"batchingTexture"),Le.setValue(G,"batchingTexture",j._matricesTexture,le),Le.setOptional(G,j,"batchingIdTexture"),Le.setValue(G,"batchingIdTexture",j._indirectTexture,le),Le.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Le.setValue(G,"batchingColorTexture",j._colorsTexture,le));let Wn=K.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&F.update(j,K,_n),(mi||Jt.receiveShadow!==j.receiveShadow)&&(Jt.receiveShadow=j.receiveShadow,Le.setValue(G,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(hn.envMapIntensity.value=V.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=uv()),mi){if(Le.setValue(G,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&ma(hn,Qi),Lt&&Y.fog===!0&&Pt.refreshFogUniforms(hn,Lt),Pt.refreshMaterialUniforms(hn,Y,lt,wt,w.state.transmissionRenderTarget[R.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ke=v,ln=0;for(let Tn of w.state.lightProbeGridArray)Tn.texture!==null&&(Ke.textures[ln]=Tn.texture,Ke.min[ln]=Tn.boundingBox.min,Ke.max[ln]=Tn.boundingBox.max,Ke.resolution[ln]=Tn.resolution,Ke.intensity[ln]=Tn.intensity,ln++);for(let Tn in Ke)Ke[Tn].length=ln;hn.probesSH.value=Ke.textures,hn.probesMin.value=Ke.min,hn.probesMax.value=Ke.max,hn.probesResolution.value=Ke.resolution,hn.probesIntensity.value=Ke.intensity}jr.upload(G,da(Jt),hn,le)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(jr.upload(G,da(Jt),hn,le),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Le.setValue(G,"center",j.center),Le.setValue(G,"modelViewMatrix",j.modelViewMatrix),Le.setValue(G,"normalMatrix",j.normalMatrix),Le.setValue(G,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Ke=Y.uniformsGroups;for(let ln=0,Tn=Ke.length;ln<Tn;ln++){let C=Ke[ln];Bt.update(C,_n),Bt.bind(C,_n)}}return _n}function ma(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function ga(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,V,K){let Y=ne.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ne.get(R.texture).__webglTexture=V,ne.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let K=ne.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,K=0){H=R,k=V,O=K;let Y=null,j=!1,Lt=!1;if(R){let yt=ne.get(R);if(yt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(G.FRAMEBUFFER,yt.__webglFramebuffer),J.copy(R.viewport),st.copy(R.scissor),ft=R.scissorTest,Ct.viewport(J),Ct.scissor(st),Ct.setScissorTest(ft),W=-1;return}else if(yt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(yt.__hasExternalTextures)le.rebindTextures(R,ne.get(R.texture).__webglTexture,ne.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(yt.__boundDepthTexture!==ae){if(ae!==null&&ne.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Lt=!0);let te=ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(te[V])?Y=te[V][K]:Y=te[V],j=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?Y=ne.get(R).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[K]:Y=te,J.copy(R.viewport),st.copy(R.scissor),ft=R.scissorTest}else J.copy(qt).multiplyScalar(lt).round(),st.copy(ee).multiplyScalar(lt).round(),ft=xe;if(K!==0&&(Y=P),Ct.bindFramebuffer(G.FRAMEBUFFER,Y)&&Ct.drawBuffers(R,Y),Ct.viewport(J),Ct.scissor(st),Ct.setScissorTest(ft),j){let yt=ne.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,yt.__webglTexture,K)}else if(Lt){let yt=V;for(let Ht=0;Ht<R.textures.length;Ht++){let te=ne.get(R.textures[Ht]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ht,te.__webglTexture,K,yt)}}else if(R!==null&&K!==0){let yt=ne.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yt.__webglTexture,K)}W=-1};function Ki(R){let V=ne.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Ve.textureFormatReadable(R.format),V.__typeReadable=Ve.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,K,Y,j,Lt,Ft,yt=0){if(!(R&&R.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ht=Ht[Ft]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){let te=Ct.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,Ht);try{let ae=R.textures[yt],Ae=ae.format,Kt=ae.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);let Se=Ki(ae);if(Se.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&K>=0&&K<=R.height-j&&G.readPixels(V,K,Y,j,St.convert(Ae),St.convert(Kt),Lt)}finally{Ct.bindFramebuffer(G.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,Y,j,Lt,Ft,yt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ht=Ht[Ft]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(V>=0&&V<=R.width-Y&&K>=0&&K<=R.height-j){let te=Ct.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,Ht);let ae=R.textures[yt],Ae=ae.format,Kt=ae.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);let Se=Ki(ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,en),G.bufferData(G.PIXEL_PACK_BUFFER,Lt.byteLength,G.STREAM_READ),G.readPixels(V,K,Y,j,St.convert(Ae),St.convert(Kt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(G.READ_FRAMEBUFFER,te);let Xe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await vf(G,Xe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,en),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Lt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(en),G.deleteSync(Xe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,K=0){let Y=Math.pow(2,-K),j=Math.floor(R.image.width*Y),Lt=Math.floor(R.image.height*Y),Ft=V!==null?V.x:0,yt=V!==null?V.y:0;le.setTexture2D(R,0),Ct.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Ft,yt,j,Lt),Ct.unbindTexture()},this.copyTextureToTexture=function(R,V,K=null,Y=null,j=0,Lt=0){let Ft,yt,Ht,te,ae,Ae,Kt,Se,en,Xe=R.isCompressedTexture?R.mipmaps[Lt]:R.image;if(K!==null)Ft=K.max.x-K.min.x,yt=K.max.y-K.min.y,Ht=K.isBox3?K.max.z-K.min.z:1,te=K.min.x,ae=K.min.y,Ae=K.isBox3?K.min.z:0;else{let Le=Math.pow(2,-j);Ft=Math.floor(R.width*Le),yt=Math.floor(R.height*Le),R.isDataArrayTexture?Ht=Xe.depth:R.isData3DTexture?Ht=Math.floor(Xe.depth*Le):Ht=1,te=0,ae=0,Ae=0}Y!==null?(Kt=Y.x,Se=Y.y,en=Y.z):(Kt=0,Se=0,en=0);let Ge=St.convert(V.format),dn=St.convert(V.type),Jt;V.isData3DTexture?(le.setTexture3D(V,0),Jt=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(le.setTexture2DArray(V,0),Jt=G.TEXTURE_2D_ARRAY):(le.setTexture2D(V,0),Jt=G.TEXTURE_2D),Ct.activeTexture(G.TEXTURE0),Ct.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),Ct.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ct.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let fn=Ct.getParameter(G.UNPACK_ROW_LENGTH),Ne=Ct.getParameter(G.UNPACK_IMAGE_HEIGHT),$i=Ct.getParameter(G.UNPACK_SKIP_PIXELS),_n=Ct.getParameter(G.UNPACK_SKIP_ROWS),ar=Ct.getParameter(G.UNPACK_SKIP_IMAGES);Ct.pixelStorei(G.UNPACK_ROW_LENGTH,Xe.width),Ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xe.height),Ct.pixelStorei(G.UNPACK_SKIP_PIXELS,te),Ct.pixelStorei(G.UNPACK_SKIP_ROWS,ae),Ct.pixelStorei(G.UNPACK_SKIP_IMAGES,Ae);let mi=R.isDataArrayTexture||R.isData3DTexture,Qi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Le=ne.get(R),hn=ne.get(V),Wn=ne.get(Le.__renderTarget),Ke=ne.get(hn.__renderTarget);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let ln=0;ln<Ht;ln++)mi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ne.get(R).__webglTexture,j,Ae+ln),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ne.get(V).__webglTexture,Lt,en+ln)),G.blitFramebuffer(te,ae,te+Ft,ae+yt,Kt,Se,Kt+Ft,Se+yt,G.DEPTH_BUFFER_BIT,G.NEAREST);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||ne.has(R)){let Le=ne.get(R),hn=ne.get(V);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,B),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let Wn=0;Wn<Ht;Wn++)mi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.__webglTexture,j,Ae+Wn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Le.__webglTexture,j),Qi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,hn.__webglTexture,Lt,en+Wn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,hn.__webglTexture,Lt),j!==0?G.blitFramebuffer(te,ae,te+Ft,ae+yt,Kt,Se,Kt+Ft,Se+yt,G.COLOR_BUFFER_BIT,G.NEAREST):Qi?G.copyTexSubImage3D(Jt,Lt,Kt,Se,en+Wn,te,ae,Ft,yt):G.copyTexSubImage2D(Jt,Lt,Kt,Se,te,ae,Ft,yt);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Qi?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Jt,Lt,Kt,Se,en,Ft,yt,Ht,Ge,dn,Xe.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,Lt,Kt,Se,en,Xe.width,Xe.height,Ht,Ge,Xe.data):G.texSubImage3D(Jt,Lt,Kt,Se,en,Ft,yt,Ht,Ge,dn,Xe):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Lt,Kt,Se,Ft,yt,Ge,dn,Xe.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Lt,Kt,Se,Xe.width,Xe.height,Ge,Xe.data):G.texSubImage2D(G.TEXTURE_2D,Lt,Kt,Se,Ft,yt,Ge,dn,Xe);Ct.pixelStorei(G.UNPACK_ROW_LENGTH,fn),Ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ne),Ct.pixelStorei(G.UNPACK_SKIP_PIXELS,$i),Ct.pixelStorei(G.UNPACK_SKIP_ROWS,_n),Ct.pixelStorei(G.UNPACK_SKIP_IMAGES,ar),Lt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Jt),Ct.unbindTexture()},this.initRenderTarget=function(R){ne.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){k=0,O=0,H=null,Ct.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var lp={type:"change"},Wu={type:"start"},hp={type:"end"},kc=new Ws,cp=new Bn,dv=Math.cos(70*Je.DEG2RAD),bn=new D,Yn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hu=1e-6,Hc=class extends eo{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ps.ROTATE,MIDDLE:Ps.DOLLY,RIGHT:Ps.PAN},this.touches={ONE:Is.ROTATE,TWO:Is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Qn,this._lastTargetPosition=new D,this._quat=new Qn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bi,this._sphericalDelta=new Bi,this._scale=1,this._panOffset=new D,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new D,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pv.bind(this),this._onPointerDown=fv.bind(this),this._onPointerUp=mv.bind(this),this._onContextMenu=bv.bind(this),this._onMouseWheel=xv.bind(this),this._onKeyDown=vv.bind(this),this._onTouchStart=Mv.bind(this),this._onTouchMove=yv.bind(this),this._onMouseDown=gv.bind(this),this._onMouseMove=_v.bind(this),this._interceptControlDown=Sv.bind(this),this._interceptControlUp=Tv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(lp),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;bn.copy(e).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),e.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=bn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(kc.origin.copy(this.object.position),kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kc.direction))<dv?this.object.lookAt(this.target):(cp.setFromNormalAndCoplanarPoint(this.object.up,this.target),kc.intersectPlane(cp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Hu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hu||this._lastTargetPosition.distanceToSquared(this.target)>Hu?(this.dispatchEvent(lp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Yn/60*this.autoRotateSpeed*t:Yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){bn.setFromMatrixColumn(e,0),bn.multiplyScalar(-t),this._panOffset.add(bn)}_panUp(t,e){this.screenSpacePanning===!0?bn.setFromMatrixColumn(e,1):(bn.setFromMatrixColumn(e,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(t),this._panOffset.add(bn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bn.copy(s).sub(this.target);let r=bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function mv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hp),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function gv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case Ps.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case Ps.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Wu)}function _v(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function xv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(Wu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hp))}function vv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Mv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Is.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case Is.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case Is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Wu)}function yv(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function bv(i){this.enabled!==!1&&i.preventDefault()}function Sv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var up={inicio:[40,13,7.9],frente:[0,8,7.2],costado:[90,6,8.4],costadoDer:[-90,6,8.4],atras:[180,10,7.2],arriba:[180,87,14],conductor:[62,15,8.2],copiloto:[-62,15,8.2],puertasIzq:[74,18,8.4],puertasDer:[-74,18,8.4],atrasIzq:[135,15,9.2],atrasDer:[-135,15,9.2],maletera:[150,14,8],todas:[28,44,9.4],manejo:[157,21,8.2]},_o=i=>[i==="arriba"?-.08:-.02,.72,0];function dp(i){let t=i.puerta_di===!0,e=i.puerta_ti===!0,n=i.puerta_dd===!0,s=i.puerta_td===!0,r=i.maletera===!0,a=o=>({vista:o,peso:2});return(t||e)&&(n||s)?a("todas"):t||e?a(r?"atrasIzq":e?"puertasIzq":"conductor"):n||s?a(r?"atrasDer":s?"puertasDer":"copiloto"):r?a("maletera"):i.freno===!0||typeof i.velocidad=="number"&&i.velocidad>2||["R","N","D","S"].includes(String(i.marcha))?{vista:"manejo",peso:1}:{vista:"inicio",peso:0}}var Qr=(i,t,e,n,s)=>({u0:i,du:t,v0:e,dv:n,nv:s[0].length,c:s.flat().map(r=>r/1e3)}),fp={costado:Qr(-2.4,.4,.15,.15,[[497,577,643,670,693,710,713,701,685,611,542,476,407],[577,664,733,760,784,802,808,776,706,628,565,503,436],[649,742,814,839,861,875,887,843,724,648,593,535,467],[674,769,840,860,873,886,895,849,743,677,621,561,492],[681,775,847,865,874,884,887,846,769,705,640,576,508],[681,776,848,867,874,881,880,844,782,719,654,589,521],[682,778,853,873,879,884,882,846,784,720,658,598,531],[681,779,854,874,881,886,886,850,788,716,655,602,537],[679,775,849,870,880,886,886,851,787,713,647,594,530],[680,776,849,872,886,891,883,834,773,711,641,577,509],[683,778,852,877,895,898,881,784,721,684,624,560,492],[681,776,850,877,897,896,900,758,682,655,607,548,481],[652,743,816,839,851,843,846,754,679,636,588,532,466],[585,666,728,746,749,744,734,699,682,628,573,515,449],[516,587,639,649,648,642,628,635,684,622,561,499,432]]),frente:Qr(.15,.1,0,.16,[[1854,1861,1854,1846,1821,1767,1613,1209,1066],[1966,1974,1966,1955,1929,1879,1732,1334,1197],[2077,2086,2077,2062,2034,1987,1848,1458,1327],[2152,2162,2152,2133,2101,2057,1927,1545,1417],[2190,2199,2190,2179,2148,2092,1967,1591,1465],[2200,2208,2200,2199,2176,2100,1982,1610,1482],[2180,2189,2180,2175,2167,2114,1991,1603,1469],[2147,2161,2147,2120,2128,2118,1983,1570,1427],[2118,2137,2118,2064,2047,2029,1891,1493,1353],[2059,2081,2059,2006,1966,1922,1779,1384,1241],[1963,1982,1963,1921,1870,1805,1649,1242,1094],[1970,1984,1970,1935,1879,1800,1628,1209,1054]]),cola:Qr(.15,.1,0,.16,[[-1982,-1988,-1982,-1977,-1963,-1913,-1744,-1257,-686],[-2120,-2127,-2120,-2113,-2098,-2049,-1882,-1398,-831],[-2265,-2273,-2265,-2254,-2236,-2188,-2024,-1545,-985],[-2348,-2359,-2348,-2330,-2307,-2260,-2098,-1630,-1080],[-2373,-2387,-2373,-2345,-2312,-2261,-2110,-1661,-1123],[-2363,-2378,-2363,-2332,-2295,-2249,-2119,-1678,-1137],[-2324,-2337,-2324,-2295,-2252,-2216,-2098,-1647,-1106],[-2302,-2313,-2302,-2284,-2248,-2168,-2017,-1590,-1071],[-2296,-2308,-2296,-2273,-2242,-2178,-2023,-1578,-1055],[-2295,-2309,-2295,-2259,-2218,-2162,-2016,-1575,-1046],[-2276,-2291,-2276,-2235,-2183,-2151,-1982,-1627,-1247],[-2249,-2263,-2249,-2228,-2170,-2124,-1865,-1728,-1731],[-2177,-2197,-2177,-2139,-2059,-1946,-1695,-1606,-1634],[-2097,-2121,-2097,-2034,-1945,-1821,-1549,-1463,-1504],[-2028,-2050,-2028,-1957,-1858,-1729,-1438,-1336,-1369],[-1938,-1957,-1938,-1877,-1789,-1658,-1344,-1219,-1236],[-1819,-1836,-1819,-1770,-1696,-1564,-1235,-1093,-1092],[-1805,-1821,-1805,-1768,-1702,-1571,-1234,-1077,-1061]]),cofre:Qr(.5,.3,0,.15,[[1172,1168,1172,1187,1213,1246,1280,1307,1329],[1166,1163,1166,1180,1206,1243,1279,1299,1307],[1152,1151,1152,1158,1170,1193,1207,1171,1105],[1140,1139,1140,1143,1152,1168,1175,1105,1010],[1100,1101,1100,1106,1115,1125,1117,1014,910],[1052,1053,1052,1056,1066,1061,1023,914,805],[983,988,983,979,967,951,896,802,692],[847,852,847,836,820,786,725,637,531],[714,718,714,697,667,620,555,469,365]]),parabrisas:Qr(1,.165,0,.15,[[1158,1164,1158,1175,1189,1188,1139,997],[1191,1196,1191,1209,1223,1222,1176,1034],[990,995,990,1008,1022,1017,974,830],[754,760,754,763,770,761,712,568],[477,490,477,470,461,447,390,237],[85,103,85,65,43,16,-57,-224],[-363,-346,-363,-387,-420,-464,-553,-731]]),techo:Qr(-2.1,.35,0,.15,[[1533,1535,1533,1526,1514,1495,1470,1437],[1571,1573,1571,1564,1552,1534,1510,1477],[1607,1609,1607,1599,1587,1571,1546,1515],[1634,1636,1634,1625,1613,1596,1574,1545],[1652,1655,1652,1643,1629,1612,1593,1568],[1657,1660,1657,1648,1631,1617,1603,1581],[1654,1655,1654,1649,1625,1620,1610,1592],[1624,1626,1624,1621,1609,1608,1602,1586],[1588,1597,1588,1578,1572,1570,1564,1546],[1543,1550,1543,1532,1525,1519,1509,1490],[1497,1501,1497,1488,1478,1468,1455,1435]])};var er=1.33,gp=.785,xo=.362,ps=.341,ea=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.max(i,t)+n*n*e*.25},wv=(i,t,e)=>-ea(-i,-t,e),pp=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},mp=(i,t)=>Math.exp(-(i*i)/(2*t*t));function na({u0:i,du:t,v0:e,dv:n,nv:s,c:r},a,o){let l=r.length/s,c=Math.min(l-3.000001,Math.max(0,(a-i)/t)),h=Math.min(s-3.000001,Math.max(0,(o-e)/n)),u=Math.floor(c),f=Math.floor(h),d=c-u,m=h-f,x=(1-d)**3/6,p=(3*d**3-6*d*d+4)/6,g=d**3/6,M=1-x-p-g,b=(1-m)**3/6,v=(3*m**3-6*m*m+4)/6,E=m**3/6,w=1-b-v-E,_=T=>r[T]*b+r[T+1]*v+r[T+2]*w+r[T+3]*E,S=u*s+f;return _(S)*x+_(S+s)*p+_(S+2*s)*M+_(S+3*s)*g}var Wc=[[-2.36,.48],[-2.2,.415],[-1.95,.38],[-1.7,.345],[-1.4,.295],[1.7,.25],[1.9,.255],[2.05,.275],[2.14,.36],[2.24,.48]];function Av(i){let t=0;for(;t<Wc.length-2&&i>Wc[t+1][0];)t++;let[e,n]=[Wc[t],Wc[t+1]];return e[1]+(n[1]-e[1])*Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0])))}var{costado:Ev,frente:Rv,cola:Cv,cofre:Pv,parabrisas:Iv,techo:Lv}=fp;function Dv(i,t){let e=(s,r)=>mp(Math.hypot(i-s,(t-.38)*1.15),r),n=na(Ev,i,t);return n+=.03*e(er,.33)+.032*e(-er,.34),n-=.017*mp(t-(.61-.03*i),.095)*pp(-1.1,-.62,i)*(1-pp(.5,1,i)),n}function tr(i,t,e){let n=Math.abs(e),s=n+.06*Math.exp(-n/.06),r=ea(n-Dv(i,t),i-na(Rv,t,s),.05);r=ea(r,na(Cv,t,s)-i,.05);let a=ea((i-na(Iv,t,s))*.52,t-na(Lv,i,s),.085);return r=ea(r,wv((t-na(Pv,i,s))*.95,a,.03),.075),ea(r,Av(i)-t,.04)}function Dn(i,t,e){let s=tr(i+.0015,t,e)-tr(i-.0015,t,e),r=tr(i,t+.0015,e)-tr(i,t-.0015,e),a=tr(i,t,e+.0015)-tr(i,t,e-.0015),o=Math.hypot(s,r,a)||1;return[s/o,r/o,a/o]}function ta(i,t,e,n){let s=h=>tr(i[0]+t[0]*h,i[1]+t[1]*h,i[2]+t[2]*h),r=e,a=s(r),o=r,l=a;for(;l>0&&o>n;)r=o,a=l,o-=Math.max(.012,Math.min(.08,l*.7)),l=s(o);for(let h=0;h<22&&Math.abs(r-o)>1e-6;h++){let u=h%3===2?(r+o)/2:r+(o-r)*a/(a-l);u<=r&&u>=o||(u=(r+o)/2);let f=s(u);f>0?(r=u,a=f):(o=u,l=f)}let c=(r+o)/2;return[i[0]+t[0]*c,i[1]+t[1]*c,i[2]+t[2]*c]}var Zn={x:1.55,z:.36,r:.5},Ci={x:-1.8,z:.4,r:.45},Xc=Zn.z,qc=Xc+Zn.r*Math.PI/2,Yc=qc+(Zn.x-Ci.x),_p=Yc+Ci.r*Math.PI/2,vo=_p+Ci.z,Nv=i=>qc+(Zn.x-i);var ms=i=>vo-i;function Te(i,t,e){if(i==="arriba")return ta([t,0,e],[0,1,0],1.95,.2);if(t<=Xc)return ta([0,e,t],[1,0,0],2.7,.2);if(t<qc){let n=(t-Xc)/Zn.r;return ta([Zn.x,e,Zn.z],[Math.cos(n),0,Math.sin(n)],1.25,0)}if(t<=Yc)return ta([Zn.x-(t-qc),e,0],[0,0,1],1.15,.05);if(t<_p){let n=(t-Yc)/Ci.r;return ta([Ci.x,e,Ci.z],[-Math.sin(n),0,Math.cos(n)],1.1,0)}return ta([0,e,vo-t],[-1,0,0],2.7,.2)}function xp([i,t,e]){let n=Math.abs(e);return i>=Zn.x&&n<=Zn.z?[n,t]:i>=Zn.x?[Xc+Zn.r*Math.atan2(n-Zn.z,i-Zn.x),t]:i>=Ci.x?[Nv(i),t]:n>=Ci.z?[Yc+Ci.r*Math.atan2(Ci.x-i,n-Ci.z),t]:[vo-n,t]}var fs={x:[.062,.03,-.027,-.128,-.38,-.633,-.887,-1.143,-1.4,-1.59,-1.65,-1.672],cima:[1.622,1.645,1.665,1.68,1.7,1.707,1.705,1.698,1.679,1.654,1.633,1.612]},Zc=i=>.548-.092*Math.min(1,Math.max(0,(.08-i)/1.77))**1.35;function jc(i){let t=0;for(;t<fs.x.length-2&&i<fs.x[t+1];)t++;let e=fs.x[t],n=fs.x[t+1],s=Math.min(1,Math.max(0,(i-e)/(n-e)));return fs.cima[t]+(fs.cima[t+1]-fs.cima[t])*s}var Mo=new D;function ui(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Mo.copy(t),Mo[n]=0,Mo.normalize();let c=.5*a/(a+o),h=1-Mo.angleTo(i)/l;return Math.sign(Mo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var si=class i extends vn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new D,p=.5/a;for(let g=0,M=0;g<u.length;g+=3,M+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),d[M+0]=ui(x,c,"z","y",r,n),d[M+1]=1-ui(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[M+0]=1-ui(x,c,"z","y",r,n),d[M+1]=1-ui(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[M+0]=1-ui(x,c,"x","z",r,t),d[M+1]=ui(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-ui(x,c,"x","z",r,t),d[M+1]=1-ui(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-ui(x,c,"x","y",r,t),d[M+1]=1-ui(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[M+0]=ui(x,c,"x","y",r,t),d[M+1]=1-ui(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function vp(i){let t=(d,m,x=0,p={})=>new de({color:d,roughness:m,metalness:x,...p}),e=t(1908771,.85),n=t(2764081,.62),s=t(3422269,.7),r=t(789774,.5),a=t(11120045,.35,.7),o=t(659478,.08,.2,{emissive:1454666,emissiveIntensity:.55}),l=(d,m,x,p,g,M=.03,b=0,v=i)=>{let E=new si(d,m,x,3,Math.min(M,d*.49,m*.49,x*.49)),w=new Mt(E,g);return w.position.set(...p),w.rotation.z=b,v.add(w),w};l(2.6,.06,1.44,[-.55,.36,0],e,.02),l(.38,.14,1.36,[.75,.985,0],e,.06,-.03),l(.22,.28,1.36,[.74,.86,0],e,.06,.18),l(.03,.026,.86,[.608,.992,.22],a,.01),l(.1,.1,.92,[.6,.885,.2],n,.045,.12),l(.16,.16,.5,[.66,.735,.4],e,.04,.2);for(let d of[-.655,.655]){let m=new Mt(new Ti(.046,.01,10,32),a);m.rotation.y=Math.PI/2,m.position.set(.598,.955,d),i.add(m);let x=new Mt(new Gn(.044,28),r);x.rotation.y=-Math.PI/2,x.position.set(.6,.955,d),i.add(x)}l(.05,.15,.42,[.602,.935,.02],r,.018,.1),l(.008,.088,.155,[.572,.94,.02],o,.003,.1);for(let d of[-.145,.185]){l(.014,.108,.06,[.574,.938,d],a,.006,.1);for(let m of[-.016,0,.016])l(.016,.09,.004,[.571,.938,d+m],r,.002,.1)}l(.04,.052,.24,[.565,.822,.02],r,.014,.25);for(let d of[-.07,.11]){let m=new Mt(new Ye(.018,.02,.018,24),a);m.rotation.z=Math.PI/2+.25,m.position.set(.54,.822,d),i.add(m)}l(.95,.22,.23,[.1,.55,0],e,.05),l(.2,.02,.13,[.36,.668,0],r,.008),l(.38,.11,.2,[-.14,.705,0],n,.04);{let d=new Mt(new Ye(.008,.01,.11,12),a);d.position.set(.36,.725,0),d.rotation.z=.12;let m=new Mt(new ws(.021,.038,6,16),a);m.position.set(.352,.8,0),m.rotation.z=.12,i.add(d,m)}for(let d of[.36,-.36]){l(.52,.13,.34,[.02,.6,d],n,.05,.12),l(.12,.6,.33,[-.31,.92,d],n,.05,.22),l(.095,.175,.26,[-.42,1.29,d],n,.045,.12);for(let m of[1,-1]){l(.5,.17,.085,[.01,.605,d+m*.205],s,.05,.12),l(.17,.54,.085,[-.285,.9,d+m*.2],s,.06,.22);let x=new Mt(new Ye(.006,.006,.12,8),a);x.position.set(-.395,1.215,d+m*.055),x.rotation.z=.15,i.add(x)}}l(.5,.15,1.17,[-.92,.62,0],n,.06,.08);for(let[d,m]of[[.335,.55],[-.28,.65]])l(.14,.56,m,[-1.2,.92,d],n,.06,.24);for(let d of[.4,0,-.4])l(.075,d?.145:.09,.22,[-1.29,d?1.245:1.205,d],n,.04,.15);l(.7,.05,1.02,[-1.72,.7,0],e,.02),l(.42,.012,1,[-1.52,1.045,0],e,.005);let c=new Re;c.name="volante",c.position.set(.455,.955,-.36),c.rotation.set(0,0,.42,"ZYX"),i.add(c);{let d=(p,g,M=[0,0,0])=>{let b=new Mt(p,g);return b.position.set(...M),c.add(b),b};d(new Ti(.183,.0165,14,56).rotateY(Math.PI/2),r),d(new cs(.066,24,16),e,[.012,-.006,0]).scale.set(.5,.92,1.15);for(let p of[1,-1]){d(new vn(.018,.046,.105),r,[.008,.006,p*.118]);let g=d(new vn(.014,.14,.018),a,[.006,-.105,p*.038]);g.rotation.x=p*.2}d(new vn(.013,.03,.06),a,[.006,-.162,0]),d(new Ti(1,.1,8,32).rotateY(Math.PI/2),a,[-.021,0,0]).scale.set(.02,.0125,.0185),d(new Ye(.032,.045,.26,18).rotateZ(Math.PI/2),r,[.14,0,0])}l(.16,.13,.34,[.64,1.045,-.36],e,.055,-.1);for(let d of[-.43,-.31]){let m=new Mt(new Gn(.044,32),o);m.rotation.y=-Math.PI/2,m.rotation.z=0,m.position.set(.5575,1.035,d),i.add(m)}{let d=new Mt(new ws(.03,.17,6,16),r);d.rotation.x=Math.PI/2,d.scale.set(.45,1,1),d.position.set(.385,1.425,0),i.add(d);let m=new Mt(new Ye(.007,.007,.08,8),r);m.position.set(.415,1.47,0),m.rotation.z=-.6,i.add(m)}let h=t(10133926,.8,0,{side:He}),u=new ni([new D(-.36,1.335,-.655),new D(-.3,1.2,-.555),new D(-.165,.96,-.36),new D(-.1,.72,-.17)]),f=new Mt(new As(u,24,.009,6),h);return f.name="cinturon",i.add(f),{volante:c,cinturon:f}}var Fe=11102230246251565e-32,mn=134217729,yo=(3+8*Fe)*Fe;function nr(i,t,e,n,s){let r,a,o,l,c=t[0],h=n[0],u=0,f=0;h>c==h>-c?(r=c,c=t[++u]):(r=h,h=n[++f]);let d=0;if(u<i&&f<e)for(h>c==h>-c?(a=c+r,o=r-(a-c),c=t[++u]):(a=h+r,o=r-(a-h),h=n[++f]),r=a,o!==0&&(s[d++]=o);u<i&&f<e;)h>c==h>-c?(a=r+c,l=a-r,o=r-(a-l)+(c-l),c=t[++u]):(a=r+h,l=a-r,o=r-(a-l)+(h-l),h=n[++f]),r=a,o!==0&&(s[d++]=o);for(;u<i;)a=r+c,l=a-r,o=r-(a-l)+(c-l),c=t[++u],r=a,o!==0&&(s[d++]=o);for(;f<e;)a=r+h,l=a-r,o=r-(a-l)+(h-l),h=n[++f],r=a,o!==0&&(s[d++]=o);return(r!==0||d===0)&&(s[d++]=r),d}function bo(i,t){let e=t[0];for(let n=1;n<i;n++)e+=t[n];return e}function _t(i){return new Float64Array(i)}var Uv=(3+16*Fe)*Fe,Fv=(2+12*Fe)*Fe,Ov=(9+64*Fe)*Fe*Fe,ia=_t(4),Mp=_t(8),yp=_t(12),bp=_t(16),kn=_t(4);function Bv(i,t,e,n,s,r,a){let o,l,c,h,u,f,d,m,x,p,g,M,b,v,E,w,_,S,T=i-s,y=e-s,I=t-r,N=n-r;v=T*N,f=mn*T,d=f-(f-T),m=T-d,f=mn*N,x=f-(f-N),p=N-x,E=m*p-(v-d*x-m*x-d*p),w=I*y,f=mn*I,d=f-(f-I),m=I-d,f=mn*y,x=f-(f-y),p=y-x,_=m*p-(w-d*x-m*x-d*p),g=E-_,u=E-g,ia[0]=E-(g+u)+(u-_),M=v+g,u=M-v,b=v-(M-u)+(g-u),g=b-w,u=b-g,ia[1]=b-(g+u)+(u-w),S=M+g,u=S-M,ia[2]=M-(S-u)+(g-u),ia[3]=S;let P=bo(4,ia),B=Fv*a;if(P>=B||-P>=B||(u=i-T,o=i-(T+u)+(u-s),u=e-y,c=e-(y+u)+(u-s),u=t-I,l=t-(I+u)+(u-r),u=n-N,h=n-(N+u)+(u-r),o===0&&l===0&&c===0&&h===0)||(B=Ov*a+yo*Math.abs(P),P+=T*h+N*o-(I*c+y*l),P>=B||-P>=B))return P;v=o*N,f=mn*o,d=f-(f-o),m=o-d,f=mn*N,x=f-(f-N),p=N-x,E=m*p-(v-d*x-m*x-d*p),w=l*y,f=mn*l,d=f-(f-l),m=l-d,f=mn*y,x=f-(f-y),p=y-x,_=m*p-(w-d*x-m*x-d*p),g=E-_,u=E-g,kn[0]=E-(g+u)+(u-_),M=v+g,u=M-v,b=v-(M-u)+(g-u),g=b-w,u=b-g,kn[1]=b-(g+u)+(u-w),S=M+g,u=S-M,kn[2]=M-(S-u)+(g-u),kn[3]=S;let z=nr(4,ia,4,kn,Mp);v=T*h,f=mn*T,d=f-(f-T),m=T-d,f=mn*h,x=f-(f-h),p=h-x,E=m*p-(v-d*x-m*x-d*p),w=I*c,f=mn*I,d=f-(f-I),m=I-d,f=mn*c,x=f-(f-c),p=c-x,_=m*p-(w-d*x-m*x-d*p),g=E-_,u=E-g,kn[0]=E-(g+u)+(u-_),M=v+g,u=M-v,b=v-(M-u)+(g-u),g=b-w,u=b-g,kn[1]=b-(g+u)+(u-w),S=M+g,u=S-M,kn[2]=M-(S-u)+(g-u),kn[3]=S;let k=nr(z,Mp,4,kn,yp);v=o*h,f=mn*o,d=f-(f-o),m=o-d,f=mn*h,x=f-(f-h),p=h-x,E=m*p-(v-d*x-m*x-d*p),w=l*c,f=mn*l,d=f-(f-l),m=l-d,f=mn*c,x=f-(f-c),p=c-x,_=m*p-(w-d*x-m*x-d*p),g=E-_,u=E-g,kn[0]=E-(g+u)+(u-_),M=v+g,u=M-v,b=v-(M-u)+(g-u),g=b-w,u=b-g,kn[1]=b-(g+u)+(u-w),S=M+g,u=S-M,kn[2]=M-(S-u)+(g-u),kn[3]=S;let O=nr(k,yp,4,kn,bp);return bp[O-1]}function sa(i,t,e,n,s,r){let a=(t-r)*(e-s),o=(i-s)*(n-r),l=a-o,c=Math.abs(a+o);return Math.abs(l)>=Uv*c?l:-Bv(i,t,e,n,s,r,c)}var RS=(7+56*Fe)*Fe,CS=(3+28*Fe)*Fe,PS=(26+288*Fe)*Fe*Fe,IS=_t(4),LS=_t(4),DS=_t(4),NS=_t(4),US=_t(4),FS=_t(4),OS=_t(4),BS=_t(4),zS=_t(4),VS=_t(8),GS=_t(8),kS=_t(8),HS=_t(4),WS=_t(8),XS=_t(8),qS=_t(16),YS=_t(12),ZS=_t(192),jS=_t(192);var $S=(10+96*Fe)*Fe,QS=(4+48*Fe)*Fe,t2=(44+576*Fe)*Fe*Fe,e2=_t(4),n2=_t(4),i2=_t(4),s2=_t(4),r2=_t(4),a2=_t(4),o2=_t(4),l2=_t(4),c2=_t(8),h2=_t(8),u2=_t(8),d2=_t(8),f2=_t(8),p2=_t(8),m2=_t(8),g2=_t(8),_2=_t(8),x2=_t(4),v2=_t(4),M2=_t(4),y2=_t(8),b2=_t(16),S2=_t(16),T2=_t(16),w2=_t(32),A2=_t(32),E2=_t(48),R2=_t(64),C2=_t(1152),P2=_t(1152);var N2=(16+224*Fe)*Fe,U2=(5+72*Fe)*Fe,F2=(71+1408*Fe)*Fe*Fe,O2=_t(4),B2=_t(4),z2=_t(4),V2=_t(4),G2=_t(4),k2=_t(4),H2=_t(4),W2=_t(4),X2=_t(4),q2=_t(4),Y2=_t(24),Z2=_t(24),j2=_t(24),J2=_t(24),K2=_t(24),$2=_t(24),Q2=_t(24),tT=_t(24),eT=_t(24),nT=_t(24),iT=_t(1152),sT=_t(1152),rT=_t(1152),aT=_t(1152),oT=_t(1152),lT=_t(2304),cT=_t(2304),hT=_t(3456),uT=_t(5760),dT=_t(8),fT=_t(8),pT=_t(8),mT=_t(16),gT=_t(24),_T=_t(48),xT=_t(48),vT=_t(96),MT=_t(192),yT=_t(384),bT=_t(384),ST=_t(384),TT=_t(768);var wT=_t(96),AT=_t(96),ET=_t(96),RT=_t(1152);var Tp=Math.pow(2,-52),Jc=new Uint32Array(512),ir=class i{static from(t,e=Wv,n=Xv){let s=t.length,r=new Float64Array(s*2);for(let a=0;a<s;a++){let o=t[a];r[2*a]=e(o),r[2*a+1]=n(o)}return new i(r)}constructor(t){let e=t.length>>1;if(e>0&&typeof t[0]!="number")throw new Error("Expected coords to contain numbers.");this.coords=t;let n=Math.max(2*e-5,0);this._triangles=new Uint32Array(n*3),this._halfedges=new Int32Array(n*3),this._hashSize=Math.ceil(Math.sqrt(e)),this._hullPrev=new Uint32Array(e),this._hullNext=new Uint32Array(e),this._hullTri=new Uint32Array(e),this._hullHash=new Int32Array(this._hashSize),this._ids=new Uint32Array(e),this._dists=new Float64Array(e),this.trianglesLen=0,this._cx=0,this._cy=0,this._hullStart=0,this.hull=this._triangles,this.triangles=this._triangles,this.halfedges=this._halfedges,this.update()}update(){let{coords:t,_hullPrev:e,_hullNext:n,_hullTri:s,_hullHash:r}=this,a=t.length>>1,o=1/0,l=1/0,c=-1/0,h=-1/0;for(let T=0;T<a;T++){let y=t[2*T],I=t[2*T+1];y<o&&(o=y),I<l&&(l=I),y>c&&(c=y),I>h&&(h=I),this._ids[T]=T}let u=(o+c)/2,f=(l+h)/2,d=0,m=0,x=0;for(let T=0,y=1/0;T<a;T++){let I=Xu(u,f,t[2*T],t[2*T+1]);I<y&&(d=T,y=I)}let p=t[2*d],g=t[2*d+1];for(let T=0,y=1/0;T<a;T++){if(T===d)continue;let I=Xu(p,g,t[2*T],t[2*T+1]);I<y&&I>0&&(m=T,y=I)}let M=t[2*m],b=t[2*m+1],v=1/0;for(let T=0;T<a;T++){if(T===d||T===m)continue;let y=kv(p,g,M,b,t[2*T],t[2*T+1]);y<v&&(x=T,v=y)}let E=t[2*x],w=t[2*x+1];if(v===1/0){for(let I=0;I<a;I++)this._dists[I]=t[2*I]-t[0]||t[2*I+1]-t[1];ra(this._ids,this._dists,0,a-1);let T=new Uint32Array(a),y=0;for(let I=0,N=-1/0;I<a;I++){let P=this._ids[I],B=this._dists[P];B>N&&(T[y++]=P,N=B)}this.hull=T.subarray(0,y),this.triangles=new Uint32Array(0),this.halfedges=new Int32Array(0);return}if(sa(p,g,M,b,E,w)<0){let T=m,y=M,I=b;m=x,M=E,b=w,x=T,E=y,w=I}let _=Hv(p,g,M,b,E,w);this._cx=_.x,this._cy=_.y;for(let T=0;T<a;T++)this._dists[T]=Xu(t[2*T],t[2*T+1],_.x,_.y);ra(this._ids,this._dists,0,a-1),this._hullStart=d;let S=3;n[d]=e[x]=m,n[m]=e[d]=x,n[x]=e[m]=d,s[d]=0,s[m]=1,s[x]=2,r.fill(-1),r[this._hashKey(p,g)]=d,r[this._hashKey(M,b)]=m,r[this._hashKey(E,w)]=x,this.trianglesLen=0,this._addTriangle(d,m,x,-1,-1,-1);for(let T=0,y=0,I=0;T<this._ids.length;T++){let N=this._ids[T],P=t[2*N],B=t[2*N+1];if(T>0&&Math.abs(P-y)<=Tp&&Math.abs(B-I)<=Tp||(y=P,I=B,N===d||N===m||N===x))continue;let z=0;for(let $=0,J=this._hashKey(P,B);$<this._hashSize&&(z=r[(J+$)%this._hashSize],!(z!==-1&&z!==n[z]));$++);z=e[z];let k=z,O;for(;O=n[k],sa(P,B,t[2*k],t[2*k+1],t[2*O],t[2*O+1])>=0;)if(k=O,k===z){k=-1;break}if(k===-1)continue;let H=this._addTriangle(k,N,n[k],-1,-1,s[k]);s[N]=this._legalize(H+2),s[k]=H,S++;let W=n[k];for(;O=n[W],sa(P,B,t[2*W],t[2*W+1],t[2*O],t[2*O+1])<0;)H=this._addTriangle(W,N,O,s[N],-1,s[W]),s[N]=this._legalize(H+2),n[W]=W,S--,W=O;if(k===z)for(;O=e[k],sa(P,B,t[2*O],t[2*O+1],t[2*k],t[2*k+1])<0;)H=this._addTriangle(O,N,k,-1,s[k],s[O]),this._legalize(H+2),s[O]=H,n[k]=k,S--,k=O;this._hullStart=e[N]=k,n[k]=e[W]=N,n[N]=W,r[this._hashKey(P,B)]=N,r[this._hashKey(t[2*k],t[2*k+1])]=k}this.hull=new Uint32Array(S);for(let T=0,y=this._hullStart;T<S;T++)this.hull[T]=y,y=n[y];this.triangles=this._triangles.subarray(0,this.trianglesLen),this.halfedges=this._halfedges.subarray(0,this.trianglesLen)}_hashKey(t,e){return Math.floor(Vv(t-this._cx,e-this._cy)*this._hashSize)%this._hashSize}_legalize(t){let{_triangles:e,_halfedges:n,coords:s}=this,r=0,a=0;for(;;){let o=n[t],l=t-t%3;if(a=l+(t+2)%3,o===-1){if(r===0)break;t=Jc[--r];continue}let c=o-o%3,h=l+(t+1)%3,u=c+(o+2)%3,f=e[a],d=e[t],m=e[h],x=e[u];if(Gv(s[2*f],s[2*f+1],s[2*d],s[2*d+1],s[2*m],s[2*m+1],s[2*x],s[2*x+1])){e[t]=x,e[o]=f;let g=n[u];if(g===-1){let b=this._hullStart;do{if(this._hullTri[b]===u){this._hullTri[b]=t;break}b=this._hullPrev[b]}while(b!==this._hullStart)}this._link(t,g),this._link(o,n[a]),this._link(a,u);let M=c+(o+1)%3;r<Jc.length&&(Jc[r++]=M)}else{if(r===0)break;t=Jc[--r]}}return a}_link(t,e){this._halfedges[t]=e,e!==-1&&(this._halfedges[e]=t)}_addTriangle(t,e,n,s,r,a){let o=this.trianglesLen;return this._triangles[o]=t,this._triangles[o+1]=e,this._triangles[o+2]=n,this._link(o,s),this._link(o+1,r),this._link(o+2,a),this.trianglesLen+=3,o}};function Vv(i,t){let e=i/(Math.abs(i)+Math.abs(t));return(t>0?3-e:1+e)/4}function Xu(i,t,e,n){let s=i-e,r=t-n;return s*s+r*r}function Gv(i,t,e,n,s,r,a,o){let l=i-a,c=t-o,h=e-a,u=n-o,f=s-a,d=r-o,m=l*l+c*c,x=h*h+u*u,p=f*f+d*d;return l*(u*p-x*d)-c*(h*p-x*f)+m*(h*d-u*f)<0}function kv(i,t,e,n,s,r){let a=e-i,o=n-t,l=s-i,c=r-t,h=a*a+o*o,u=l*l+c*c,f=.5/(a*c-o*l),d=(c*h-o*u)*f,m=(a*u-l*h)*f;return d*d+m*m}function Hv(i,t,e,n,s,r){let a=e-i,o=n-t,l=s-i,c=r-t,h=a*a+o*o,u=l*l+c*c,f=.5/(a*c-o*l),d=i+(c*h-o*u)*f,m=t+(a*u-l*h)*f;return{x:d,y:m}}function ra(i,t,e,n){if(n-e<=20)for(let s=e+1;s<=n;s++){let r=i[s],a=t[r],o=s-1;for(;o>=e&&t[i[o]]>a;)i[o+1]=i[o--];i[o+1]=r}else{let s=e+n>>1,r=e+1,a=n;So(i,s,r),t[i[e]]>t[i[n]]&&So(i,e,n),t[i[r]]>t[i[n]]&&So(i,r,n),t[i[e]]>t[i[r]]&&So(i,e,r);let o=i[r],l=t[o];for(;;){do r++;while(t[i[r]]<l);do a--;while(t[i[a]]>l);if(a<r)break;So(i,r,a)}i[e+1]=i[a],i[a]=o,n-r+1>=a-e?(ra(i,t,r,n),ra(i,t,e,a-1)):(ra(i,t,e,a-1),ra(i,t,r,n))}}function So(i,t,e){let n=i[t];i[t]=i[e],i[e]=n}function Wv(i){return i[0]}function Xv(i){return i[1]}function Pi(i,t=8){let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],a=i[n+1],o=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){let c=l/t,h=u=>.5*(2*r[u]+(a[u]-s[u])*c+(2*s[u]-5*r[u]+4*a[u]-o[u])*c*c+(3*r[u]-s[u]-3*a[u]+o[u])*c**3);e.push([h(0),h(1)])}}return e.push(i.at(-1)),e}var Fs=(i,t,e,n,s,r=24)=>Array.from({length:r+1},(a,o)=>{let l=(n+(s-n)*o/r)*Math.PI/180;return[i+e*Math.cos(l),t+e*Math.sin(l)]});function Hi(i,t=0){return i.flatMap((e,n)=>{var f;let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length],a=(f=e[2])!=null?f:t;if(!a)return[[e[0],e[1]]];let o=Math.hypot(s[0]-e[0],s[1]-e[1]),l=Math.hypot(r[0]-e[0],r[1]-e[1]),c=Math.min(a,o*.48,l*.48),h=[e[0]+(s[0]-e[0])*c/o,e[1]+(s[1]-e[1])*c/o],u=[e[0]+(r[0]-e[0])*c/l,e[1]+(r[1]-e[1])*c/l];return Array.from({length:7},(d,m)=>{let x=m/6;return[0,1].map(p=>(1-x)**2*h[p]+2*x*(1-x)*e[p]+x*x*u[p])})})}var Ep=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;function wp(i,t,e){let n=i.filter((s,r)=>{let a=i[(r+1)%i.length];return Math.hypot(s[0]-a[0],s[1]-a[1])>1e-5});return Ep(n)<0!==e&&n.reverse(),n.flatMap((s,r)=>{let a=n[(r+1)%n.length],o=Math.max(1,Math.ceil(Math.hypot(a[0]-s[0],a[1]-s[1])/t));return Array.from({length:o},(l,c)=>[s[0]+(a[0]-s[0])*c/o,s[1]+(a[1]-s[1])*c/o])})}function We(i,t){let e=Ep(i)>0?1:-1,n=i.length;return i.map((s,r)=>{let a=i[(r+n-1)%n],o=i[(r+1)%n],l=[-(s[1]-a[1]),s[0]-a[0]],c=[-(o[1]-s[1]),o[0]-s[0]],h=Math.hypot(l[0],l[1])||1,u=Math.hypot(c[0],c[1])||1,f=[l[0]/h+c[0]/u,l[1]/h+c[1]/u],d=e*t*2/Math.max(.6,f[0]**2+f[1]**2);return[s[0]+f[0]*d,s[1]+f[1]*d]})}function Us(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let a=i[s],o=i[r];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}var Nn=(i,t)=>Object.assign(e=>{let n=1-Math.min(1,e/t);return i*Math.sqrt(1-n*n)},{clave:`lomo ${i} ${t}`}),Rp=(i,t)=>Object.assign(e=>{let n=Math.min(1,e/t);return-i*n*n*(3-2*n)},{clave:`pozo ${i} ${t}`}),Ap=new Map;function sr(i){var n;let t=JSON.stringify({...i,salto:String(i.salto),relieve:(n=i.relieve)==null?void 0:n.clave}),e=Ap.get(t);return e||Ap.set(t,e=qv(i)),e}function qv({mapa:i="muro",borde:t,huecos:e=[],paso:n=.032,salto:s=0,canto:r=.012,relieve:a,anillos:o=[]}){var W,$;let l=[wp(t,n*.8,!1),...e.map(J=>wp(J,n*.8,!0))],c=l[0],h=l.slice(1),u=l.flat(),f=u.length,d=J=>i==="arriba"?J[1]<=0:J[0]<=0||J[0]>=vo,m=a?l.flatMap(J=>J.map((st,ft)=>[st,J[(ft+1)%J.length]])).filter(([J,st])=>!(d(J)&&d(st))):[],x=(J,st)=>{let ft=9;for(let[X,at]of m){let ht=at[0]-X[0],wt=at[1]-X[1],lt=Math.min(1,Math.max(0,((J-X[0])*ht+(st-X[1])*wt)/(ht*ht+wt*wt)));ft=Math.min(ft,Math.hypot(J-X[0]-ht*lt,st-X[1]-wt*lt))}return ft},p=c.map(J=>J[0]),g=c.map(J=>J[1]),M=Math.min(...p),b=Math.max(...p),v=Math.min(...g),E=Math.max(...g),w=(J,st)=>Us(c,J,st)&&!h.some(ft=>Us(ft,J,st)),_=a?o.flatMap(J=>l.flatMap((st,ft)=>We(st,ft?-J:J).filter(X=>w(X[0],X[1])&&Math.abs(x(X[0],X[1])-J)<J*.12))):[];u.push(..._);let S=new Map,T=(J,st)=>`${Math.floor(J/n)},${Math.floor(st/n)}`;for(let J of[...u.slice(0,f),..._]){let st=T(J[0],J[1]);S.set(st,[...(W=S.get(st))!=null?W:[],J])}let y=(J,st)=>{var ft;for(let X=-1;X<2;X++)for(let at=-1;at<2;at++)for(let ht of(ft=S.get(T(J+X*n,st+at*n)))!=null?ft:[])if(Math.hypot(ht[0]-J,ht[1]-st)<n*.62)return!1;return!0};for(let J=0,st=v+n*.5;st<E;J++,st+=n*.866)for(let ft=M+J%2*n*.5;ft<b;ft+=n)w(ft,st)&&y(ft,st)&&u.push([ft,st]);let I=ir.from(u).triangles,N=[],P=[],B=[],z=[],k=[];for(let[J,st]of u){let ft=Te(i,J,st),X=Dn(...ft),at=(typeof s=="function"?s(...ft):s)+(a?a(x(J,st)):0),ht=[ft[0]+X[0]*at,ft[1]+X[1]*at,ft[2]+X[2]*at];z.push(ht),k.push(X),N.push(...ht),P.push(...X)}for(let J=0;J<I.length;J+=3){let[st,ft,X]=[I[J],I[J+1],I[J+2]],at=(u[st][0]+u[ft][0]+u[X][0])/3,ht=(u[st][1]+u[ft][1]+u[X][1])/3;if(!w(at,ht))continue;let wt=z[st],lt=z[ft],Yt=z[X],se=k[st],qt=lt[0]-wt[0],ee=lt[1]-wt[1],xe=lt[2]-wt[2],et=Yt[0]-wt[0],bt=Yt[1]-wt[1],xt=Yt[2]-wt[2];(ee*xt-xe*bt)*se[0]+(xe*et-qt*xt)*se[1]+(qt*bt-ee*et)*se[2]>=0?B.push(st,ft,X):B.push(st,X,ft)}let O=B.length;if(a){let J=(($=o[0])!=null?$:.004)/2,st=[...l.flatMap((at,ht)=>We(at,ht?-J:J)),...u.slice(f)],ft=8e-4,X=(at,ht)=>a(x(at,ht));for(let at=0;at<u.length;at++){let[ht,wt]=st[at],lt=k[at],Yt=(X(ht+ft,wt)-X(ht-ft,wt))/(2*ft),se=(X(ht,wt+ft)-X(ht,wt-ft))/(2*ft),qt=Math.hypot(lt[0],lt[2])||1,ee=i==="arriba"?[1-lt[0]*lt[0],-lt[0]*lt[1],-lt[0]*lt[2]]:[-lt[2]/qt,0,lt[0]/qt],xe=i==="arriba"?[-lt[2]*lt[0],-lt[2]*lt[1],1-lt[2]*lt[2]]:[-lt[1]*lt[0],qt*qt,-lt[1]*lt[2]],et=[0,1,2].map(xt=>lt[xt]-Yt*ee[xt]-se*xe[xt]);d(u[at])&&(et[2]=0);let bt=Math.hypot(...et)||1;for(let xt=0;xt<3;xt++)P[at*3+xt]=et[xt]/bt}}if(r){let J=0;for(let st of l){let ft=st.length,X=N.length/3;for(let at=0;at<=ft;at++){let ht=z[J+at%ft],wt=k[J+at%ft],lt=z[J+(at+1)%ft],Yt=z[J+(at+ft-1)%ft],se=[lt[0]-Yt[0],lt[1]-Yt[1],lt[2]-Yt[2]],qt=Math.hypot(...se)||1,ee=[(se[1]*wt[2]-se[2]*wt[1])/qt,(se[2]*wt[0]-se[0]*wt[2])/qt,(se[0]*wt[1]-se[1]*wt[0])/qt];N.push(...ht,ht[0]-wt[0]*r,ht[1]-wt[1]*r,ht[2]-wt[2]*r),P.push(...ee,...ee)}for(let at=0;at<ft;at++){if(Math.max(z[J+at][2],z[J+(at+1)%ft][2])<5e-4)continue;let ht=X+at*2,wt=[0,1,2].map(et=>N[ht*3+et]),lt=[0,1,2].map(et=>N[(ht+1)*3+et]),Yt=[0,1,2].map(et=>N[(ht+2)*3+et]),se=lt.map((et,bt)=>et-wt[bt]),qt=Yt.map((et,bt)=>et-wt[bt]),ee=[se[1]*qt[2]-se[2]*qt[1],se[2]*qt[0]-se[0]*qt[2],se[0]*qt[1]-se[1]*qt[0]];ee[0]*P[ht*3]+ee[1]*P[ht*3+1]+ee[2]*P[ht*3+2]>=0?B.push(ht,ht+1,ht+2,ht+1,ht+3,ht+2):B.push(ht,ht+2,ht+1,ht+1,ht+2,ht+3)}J+=ft}}let H=Hn(N,P,B);return H.addGroup(0,O,0),H.addGroup(O,B.length-O,1),H}function Hn(i,t,e){let n=new un;return n.setAttribute("position",new An(new Float32Array(i),3)),n.setAttribute("normal",new An(new Float32Array(t),3)),n.setIndex(e),n}function Sn(i){var e;let t=new Map;for(let n of[...i.children]){if(!(n instanceof Mt)||n.name||n.children.length)continue;let s=n.material,r=Array.isArray(s)?s:[s];if(r.some(h=>"map"in h&&h.map))continue;let a=n.geometry;n.updateMatrix();let o=a.getAttribute("position").clone().applyMatrix4(n.matrix),l=a.getAttribute("normal").clone().applyNormalMatrix(new fe().getNormalMatrix(n.matrix)),c=(e=a.getIndex())==null?void 0:e.array;r.forEach((h,u)=>{var m,x,p;let f=(m=t.get(h))!=null?m:{pos:[],nor:[],tono:[],idx:[],n:0,sombra:n.castShadow,orden:n.renderOrder},d=r.length>1?a.groups[u]:{start:0,count:c?c.length:o.count};t.set(h,f),f.pos.push(o.array),f.nor.push(l.array),"vertexColors"in h&&h.vertexColors&&f.tono.push((p=(x=a.getAttribute("color"))==null?void 0:x.array)!=null?p:new Float32Array(o.count*3).fill(1));for(let g=d.start;g<d.start+d.count;g++)f.idx.push(f.n+(c?c[g]:g));f.n+=o.count,f.sombra||(f.sombra=n.castShadow)}),i.remove(n)}for(let[n,s]of t){let r=new un,a=l=>{let c=new Float32Array(s.n*3),h=0;for(let u of l)c.set(u,h),h+=u.length;return new An(c,3)};r.setAttribute("position",a(s.pos)),r.setAttribute("normal",a(s.nor)),s.tono.length&&r.setAttribute("color",a(s.tono)),r.setIndex(s.idx);let o=new Mt(r,n);o.castShadow=s.sombra,o.receiveShadow=!n.transparent,o.renderOrder=s.orden,i.add(o)}}function gs(i,t,e=!1){let n=i[0].length,s=i.flat(2),r=[];for(let c=0;c<i.length-1;c++)for(let h=0;h<(e?n:n-1);h++){let u=c*n+h,f=c*n+(h+1)%n;r.push(u,f,u+n,f,f+n,u+n)}let a=Hn(s,new Array(s.length).fill(0),r);a.computeVertexNormals();let o=a.getAttribute("normal"),l=0;for(let c=0;c<o.count;c++)l+=o.getX(c)*t[0]+o.getY(c)*t[1]+o.getZ(c)*t[2];if(l<0){for(let c=0;c<r.length;c+=3)[r[c+1],r[c+2]]=[r[c+2],r[c+1]];a.setIndex(r),a.computeVertexNormals()}return a}function Kc(i,t){let e=[...i,i[0]],n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let s=0;return Array.from({length:t},(r,a)=>{let o=n.at(-1)*a/t;for(;n[s+1]<o;)s++;let l=(o-n[s])/(n[s+1]-n[s]||1),c=e[s],h=e[s+1];return[c[0]+(h[0]-c[0])*l,c[1]+(h[1]-c[1])*l]})}function _s(i){let t=i.clone(),e=t.getAttribute("position"),n=t.getAttribute("normal"),s=t.getIndex();for(let r=0;r<e.count;r++)e.setZ(r,-e.getZ(r)),n&&n.setZ(r,-n.getZ(r));if(s)for(let r=0;r<s.count;r+=3){let a=s.getX(r+1);s.setX(r+1,s.getX(r+2)),s.setX(r+2,a)}else for(let r of[e,n])for(let a=0;a<r.count;a+=3)for(let o of["X","Y","Z"]){let l=r[`get${o}`](a+1);r[`set${o}`](a+1,r[`get${o}`](a+2)),r[`set${o}`](a+2,l)}return t}function Wi(i,t,e,{relleno:n="#d5dadd",contorno:s="#15191c",letra:r="italic 800",metal:a=.4}={}){let o=document.createElement("canvas");o.width=512,o.height=Math.round(512*e/t);let l=o.getContext("2d"),c=o.height;l.font=`${r} ${Math.round(c*.98)}px Arial, sans-serif`,l.textAlign="center",l.textBaseline="middle";let h=492/l.measureText(i).width;l.setTransform(h,0,0,1,256,c*.54),s&&(l.lineJoin="round",l.lineWidth=9,l.strokeStyle=s,l.strokeText(i,0,0)),l.fillStyle=n,l.fillText(i,0,0);let u=new bi(o);u.colorSpace=On,u.anisotropy=8;let f=new Mt(new li(t,e),new de({map:u,transparent:!0,metalness:a,roughness:.35,depthWrite:!1}));return f.renderOrder=3,f}function $c(i,t,e){let n=new Re,s=(o,l,c,h,u,f)=>{let d=new Mt(new vn(o,l,.003),c);d.position.set(h,u,f),n.add(d)};n.name=i,n.add(new Mt(new si(.322,.168,.01,2,.004),t));let r=new de({color:14672608,roughness:.5}),a=new de({color:12850716,roughness:.5});s(.3,.148,r,0,0,.0055);for(let o of[-.1335,-.1115])s(.011,.022,a,o,.056,.0062);if(e)for(let[o,l,c,h]of[["PERU",.094,.022,.056],[e,.27,.088,-.012]]){let u=Wi(o,l,c,{relleno:"#101214",contorno:null,letra:"bold",metal:0});u.position.set(0,h,.0085),n.add(u)}return n}var Cn=(i,t,e=96)=>{let n=new Ys(i.map(([r,a])=>new ot(r,a)),e);n.rotateX(Math.PI/2);let s=new Mt(n,t);return s.castShadow=!0,s},Eo=.227,Qu=(i,t)=>{let e=i*.754;return n=>{let s=(-n-e)/(i-e);return s>0?-e-(t-e)*s*(1.31-.31*s):n}};function Np(i,t){let e=new Re,n=xo,r=[...[[0,.096],[.08,.106],[.21,.1115],[.44,.114],[.65,.113],[.8,.1085],[.895,.103],[.955,.095]].map(([d,m])=>[Eo+(n-Eo)*d,m]),[n-.0025,.083],[n,.068],[n,.051],[n-.008,.049],[n-.008,.043],[n,.041],[n,.018],[n-.008,.016],[n-.008,.01],[n,.008]],a=Qu(n,ps),o=Cn([...r.map(([d,m])=>[d,-m]),...[...r].reverse()],i,120),l=o.geometry.getAttribute("position");for(let d=0;d<l.count;d++){let m=l.getY(d);l.setZ(d,l.getZ(d)*(1+.05*Je.smoothstep(-m,.24,ps))),l.setY(d,a(m))}e.add(o);let c=[],h=[],u=[],f=76;for(let d=0;d<f;d++)for(let m of[1,-1]){let x=(d+(m>0?0:.5))*Math.PI*2/f,p=c.length/3;for(let[g,M,b]of[[-.006,.056,n+6e-4],[.006,.056,n+6e-4],[.012,.089,n-.0035],[0,.089,n-.0035]])c.push(Math.cos(x+g)*b,a(Math.sin(x+g)*b),m*M),h.push(Math.cos(x),Math.sin(x),0);m>0?u.push(p,p+1,p+2,p,p+2,p+3):u.push(p,p+2,p+1,p,p+3,p+2)}return e.add(new Mt(Hn(c,h,u),t)),e}var ie={borde:.2336,ventana:Math.hypot(.2185,.0666),tuerca:.05715,hoyo:.0176,centro:.0308,alto:.1048,labio:.1908},Qc=Math.PI*2/5,oa=(...i)=>i.map(t=>t.map(e=>e/1e3)),Yv=oa([55.5,0],[57,4],[65,14],[83,27.5],[104.6,41.3],[130,57],[159.5,74.9],[185,91],[192.3,93.8],[198.5,89],[218.5,66.6]),Zv=oa([68,0],[69,5],[73,12],[84,22],[103.6,34.5],[129,47.8],[160.5,61.5],[181.9,68.3],[190,69],[198,68.8],[218.5,66.6]),Cp=[[79,0,-55],[80,5,-54],[83,10,-50],[91.3,18.1,-41.5],[108.4,27.5,-34],[132,40.3,-29],[159,54.5,-25.3],[177,61.8,-23],[185,64.3,-21],[198,66.4,-12],[218.5,66.6,0]].map(i=>i.map(t=>t/1e3)),Ku=oa([20,-23],[31,-22.6],[45,-21.8],[57,-19.7],[70,-16],[88,-10],[113,-4.2],[142,-.2],[176,1.6],[214,1.7],[240,.8]),Up=oa([60,-25],[84,-25],[103.6,-22],[129,-16.6],[160.5,-11.5],[181.9,-8],[198,-4.5],[218.5,1]),Pp=oa([30,-57],[75,-57],[91,-44],[110,-36],[135,-31],[165,-27],[195,-24],[240,-23]),Ro=oa([190.8,-22.4],[191.8,-18.6],[193.5,-15.2],[196,-11.9],[201,-7.6],[206,-4.5],[211,-2.1],[216,-.4],[221,.7],[226,1.1],[230,1.1],[236,.9]),di=(i,t)=>{let e=i.length,n=0;for(;n<e-2&&t>i[n+1][0];)n++;let s=i[n],r=i[n+1],a=r[0]-s[0],o=Math.min(1,Math.max(0,(t-s[0])/a)),l=c=>{let h=i[Math.max(0,c-1)],u=i[Math.min(e-1,c+1)];return(u[1]-h[1])/(u[0]-h[0])*a};return s[1]*(1+2*o)*(1-o)**2+l(n)*o*(1-o)**2+r[1]*o*o*(3-2*o)+l(n+1)*o*o*(o-1)},Fp=i=>[...[...i].reverse().map(([t,e])=>[t,-e]),...i.slice(1)],aa=Fp(Pi(Yv,3)),To=Fp(Pi(Zv,3)),Ao=Math.atan2(.0666,.2185),Ip=(()=>{let i=Pi(Cp.map(([n,s])=>[n,s]),3),t=Pi(Cp.map(([,,n],s)=>[s,n]),3),e=i.map(([n,s],r)=>[n,s,t[r][1]]);return[...[...e].reverse().map(([n,s,r])=>[n,-s,r]),...e.slice(1)]})(),Xi=(()=>{let i=aa.length,t=[0],e=116;for(let n=1;n<i;n++)t.push(t[n-1]+(Math.hypot(aa[n][0]-aa[n-1][0],aa[n][1]-aa[n-1][1])+Math.hypot(To[n][0]-To[n-1][0],To[n][1]-To[n-1][1]))/2);return Array.from({length:e+1},(n,s)=>{let r=t.at(-1)*s/e,a=0;for(;a<i-2&&t[a+1]<r;)a++;let o=(r-t[a])/(t[a+1]-t[a]),l=u=>[u[a][0]+(u[a+1][0]-u[a][0])*o,u[a][1]+(u[a+1][1]-u[a][1])*o],c=Ip[a],h=Ip[a+1];return[l(aa),l(To),[c[0]+(h[0]-c[0])*o,c[1]+(h[1]-c[1])*o,c[2]+(h[2]-c[2])*o]]})})(),wo=Xi.map(([i],t)=>{let e=Xi[Math.max(0,t-1)][0],n=Xi[Math.min(Xi.length-1,t+1)][0],s=Math.hypot(n[0]-e[0],n[1]-e[1])||1,r=.0032*Math.min(1,Math.min(t,Xi.length-1-t)/7);return[i[0]+(n[1]-e[1])/s*r,i[1]-(n[0]-e[0])/s*r]}),Lp=[...wo,[.235,.0716],[.262,0],[.235,-.0716]],jv=(i,t,e)=>{let n=9;for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1],o=a[0]-r[0],l=a[1]-r[1],c=Math.min(1,Math.max(0,((t-r[0])*o+(e-r[1])*l)/(o*o+l*l||1)));n=Math.min(n,Math.hypot(t-r[0]-o*c,e-r[1]-l*c))}return n},th=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(t,i)-306*Math.PI/180,s=n-Math.round(n/Qc)*Qc;return[e*Math.cos(s),e*Math.sin(s)]},$u=(i,t)=>{let[e,n]=th(i,t);return Math.hypot(e-ie.tuerca*Math.cos(Math.PI/5),Math.abs(n)-ie.tuerca*Math.sin(Math.PI/5))};function Ii(i,t){let e=Math.hypot(i,t),{smoothstep:n}=Je,[s,r]=th(i,t),a=(u,f,d)=>d*Math.max(0,1-Math.max(0,u)/f)**2,o=Math.PI/5,l=(Math.abs(r)*Math.cos(o)-s*Math.sin(o))/.036,c=1-n(Math.abs(Math.atan2(r,s)),Ao-.05,Ao),h=di(Ku,e);return ie.alto+h+(e>.224?c*(di(Ro,e)-h):0)-a(ie.borde-e,.0026,.002)-.0036*Math.max(0,1-l*l)**2*n(e,.075,.13)*(1-n(e,.175,.215))-a($u(i,t)-ie.hoyo,.0026,.0014)-a(e-ie.centro,.0024,.0012)}var Co=(i,t)=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let[n,s]=[i[e],i[e+1]];return n[1]+(s[1]-n[1])*Math.min(1,Math.max(0,(t-n[0])/(s[0]-n[0])))},Dp=[[.055,.55],[.075,.6],[.1,.68],[.13,.77],[.178,.94],[.198,1],[.2185,1]],Op=[[.1908,.52],[.203,.56],[.209,.68],[.215,.88],[.22,.98],[.224,1]],qu=(i,t)=>.9+.1*Je.smoothstep(Math.hypot(i,t),.05,.09),eh=(i,t)=>(i.setAttribute("color",new An(new Float32Array(t.flatMap(e=>[e,e,e])),3)),i),Yu=null;function Jv(){if(Yu)return Yu;let i=([T,y],I)=>[T*Math.cos(I)-y*Math.sin(I),T*Math.sin(I)+y*Math.cos(I)],t=Array.from({length:5},(T,y)=>306*Math.PI/180+y*Qc),e=t.map(T=>i([ie.tuerca,0],T-Math.PI/5)),n=[],s=[],r=[],a=[],o=[],l=8e-4,c=(T,y)=>new D(Ii(T-l,y)-Ii(T+l,y),Ii(T,y-l)-Ii(T,y+l),2*l).normalize(),h=(T,y,I)=>{s.push(T.x,T.y,T.z),r.push(y.x,y.y,y.z),a.push(I)},u=(T,y,I,N)=>{for(let P=0;P<I-1;P++)for(let B=0;B<N-1;B++){let z=y+P*N+B;T.push(z,z+1,z+N,z+N,z+1,z+N+1)}},f=[...Array.from({length:240},(T,y)=>y*Math.PI/120),...t.flatMap(T=>[T-Ao,T+Ao])].map(T=>(T%(Math.PI*2)+Math.PI*2)%(Math.PI*2)).sort((T,y)=>T-y).filter((T,y,I)=>!y||T-I[y-1]>1e-6),d=T=>Math.abs(Math.atan2(...[...th(Math.cos(T),Math.sin(T))].reverse()))<Ao-1e-5,m=t.map(T=>Lp.map(y=>i(y,T)));for(let T of t)for(let y of wo)n.push(i(y,T));for(let T of f)d(T)||n.push([ie.ventana*Math.cos(T),ie.ventana*Math.sin(T)]);let x=(T,y,I)=>{let N=th(T,y);return!Us(Lp,...N)&&jv(wo,...N)>I};for(let T of[.213,.2172,.2212,.225])for(let y of Fs(0,0,T,0,360,170).slice(1))x(...y,.003)&&n.push(y);for(let T of e)for(let[y,I]of[[0,32],[.0012,32],[.0027,28]])for(let[N,P]of Fs(T[0],T[1],ie.hoyo+y,0,360,I).slice(1))n.push([N,P]);for(let[T,y]of[[ie.centro,56],[ie.centro+.0012,56],[ie.centro+.0026,44]])n.push(...Fs(0,0,T,0,360,y).slice(1));let p=.007;for(let T=-36,y=T*p*.866;T<=36;T++,y=T*p*.866)for(let I=-.224+(T&1)*p*.5;I<.224;I+=p){let N=Math.hypot(I,y);N>ie.centro+.006&&N<.2095&&$u(I,y)>ie.hoyo+.0065&&x(I,y,.0042)&&n.push([I,y])}let g=ir.from(n).triangles;for(let[T,y]of n)h(new D(T,y,Ii(T,y)),c(T,y),qu(T,y));for(let T=0;T<g.length;T+=3){let[y,I,N]=[g[T],g[T+1],g[T+2]],P=n[y],B=n[I],z=n[N],k=(P[0]+B[0]+z[0])/3,O=(P[1]+B[1]+z[1])/3;Math.hypot(k,O)<ie.centro||$u(k,O)<ie.hoyo-2e-4||m.some(H=>Us(H,k,O))||((B[0]-P[0])*(z[1]-P[1])-(B[1]-P[1])*(z[0]-P[0])>0?o.push(y,I,N):o.push(y,N,I))}let M=[...n].flatMap(([T,y])=>[T,y,ie.alto+di(Pp,Math.hypot(T,y))]),b=o.flatMap((T,y)=>y%3?[]:[o[y],o[y+2],o[y+1]]);{let T=[0,.15,.32,.5,.68,.84,1].map(B=>ie.ventana+(ie.borde-ie.ventana)*B),y=s.length/3,I=[...f,f[0]+Math.PI*2],N=Ii(ie.ventana*Math.cos(t[0]),ie.ventana*Math.sin(t[0]))-6e-4;for(let B of I){let z=new D(ie.ventana*Math.cos(B),ie.ventana*Math.sin(B),0);h(z.clone().setZ(Math.min(N,Ii(z.x,z.y))),c(z.x,z.y),1);for(let k of T){let O=k*Math.cos(B),H=k*Math.sin(B);h(new D(O,H,Ii(O,H)),c(O,H),1)}}let P=[];u(P,y,I.length,T.length+1);for(let B=0;B<P.length;B+=3)o.push(P[B],P[B+1],P[B+2])}let v=Xi.length,E=[-9,-1,-.66,-.33,0,.33,.66,1,2,3,4],w=[0,.06,.25,.5,.75,.94,1];for(let T of t){let y=new Ue().makeRotationZ(T),I=O=>O.applyMatrix4(y),N=(O,H)=>{let[W,$]=Xi[O],J=wo[O],st=Math.hypot($[0]-W[0],$[1]-W[1]),ft=Math.min(.0011,st*.3,.003*Math.min(1,Math.min(O,v-1-O)/7)),X=H===-9?-9:H<=1?H*ft:ft+(st-ft)*(H-1)/3,at=Math.hypot(J[0]-W[0],J[1]-W[1])||1,ht=X===-9?J[0]:X<0?W[0]-(J[0]-W[0])/at*X:W[0]+($[0]-W[0])*X/(st||1),wt=X===-9?J[1]:X<0?W[1]-(J[1]-W[1])/at*X:W[1]+($[1]-W[1])*X/(st||1),lt=Ii(...i([ht,wt],T)),Yt=X<=-ft?0:X<ft?(X+ft)**2/(4*ft||1):X,se=Ii(...i($,T))-ie.alto-di(Up,$[0]);return new D(ht,wt,lt-(st>4e-4?Math.max(0,se)*(Yt/st):0))},P=s.length/3,B=[];for(let O=0;O<v;O++)E.forEach((H,W)=>{let $=N(O,H),J=N(Math.min(v-1,O+1),H).sub(N(Math.max(0,O-1),H)),st=N(O,E[Math.min(E.length-1,W+1)]).sub(N(O,E[Math.max(1,W-1)])),ft=st.cross(J);ft.z<0&&ft.negate(),(H<=-1||ft.length()<1e-9||O<2||O>v-3)&&ft.copy(c(...i([$.x,$.y],T)).applyMatrix4(new Ue().makeRotationZ(-T))),ft.normalize();let X=qu($.x,$.y)*(H<=-1?1:1-(1-Co(Dp,$.x))*Math.min(1,(H+1)/2));W===E.length-1&&B.push($.clone()),h(I($),ft.transformDirection(y),X)});u(o,P,v,E.length),P=s.length/3;let z=(O,H)=>{let W=Xi[O][2];return B[O].clone().lerp(new D(W[0],W[1],ie.alto+W[2]),H)};for(let O=0;O<v;O++){let H=z(Math.min(v-1,O+1),.5).sub(z(Math.max(0,O-1),.5)),W=z(O,1).sub(z(O,0)).cross(H),$=Xi[O][1];W.length()<1e-9&&W.set(0,0,1),W.normalize(),W.x*(.15-$[0])-W.y*$[1]<0&&W.negate();for(let J of w)h(I(z(O,J)),W.clone().add(new D(0,0,J===0?.35:0)).normalize().transformDirection(y),qu(...$)*Co(Dp,$[0])*(.9-.45*J))}u(o,P,v,w.length);let k=M.length/3;for(let O=0;O<v;O++){let H=i(wo[O],T),W=Xi[O][2],$=i([W[0],W[1]],T);M.push(...H,ie.alto+di(Pp,Math.hypot(...H)),...$,ie.alto+W[2])}for(let O=0;O<v-1;O++){let H=k+O*2;b.push(H,H+2,H+1,H+1,H+2,H+3)}}let _=(T,y,I)=>{let N=P=>new D(y[P*3],y[P*3+1],y[P*3+2]);for(let P=0;P<T.length;P+=3){let B=N(T[P]);N(T[P+1]).sub(B).cross(N(T[P+2]).sub(B)).dot(I(T[P]).add(I(T[P+1])).add(I(T[P+2])))<0&&([T[P+1],T[P+2]]=[T[P+2],T[P+1]])}};_(o,s,T=>new D(r[T*3],r[T*3+1],r[T*3+2])),_(b,M,()=>new D(0,0,-1));let S=Hn(M,new Array(M.length).fill(0),b);return S.computeVertexNormals(),Yu={frente:eh(Hn(s,r,o),a),reverso:eh(S,new Array(M.length/3).fill(.5))}}var Zu={radio:.2185,ancho:.0052,fuerza:.55};function Kv(){let i=[],t=[],e=[],{smoothstep:r}=Je,a=ie.alto;for(let l=0;l<5;l++){let c=306*Math.PI/180+l*Qc,h=Math.cos(c),u=Math.sin(c),f=i.length/3;for(let d=0;d<33;d++)for(let m=0;m<29;m++){let x=d?ie.ventana+(ie.labio-ie.ventana)*Math.sin((d-1)/31*(Math.PI/2)):ie.ventana+.0012,p=Math.sin((m/28*2-1)*(Math.PI/2)),g=Math.sqrt(x*x-.0668**2),M=Co([[.19,.069],[.198,.0688],[.2185,.0666]],g),b=p*M,v=Math.sqrt(x*x-b*b),E=v*h-b*u,w=v*u+b*h,_=a+di(Ro,x),S=Math.max(1,ie.ventana/x),T=Math.max(x,ie.ventana),y=Ii(E*S,w*S)-a-di(Ro,T),I=r(Math.abs(b),M-.0085,M),N=Math.min(_,a+di(Up,g)-.001*(1-r(x,.216,ie.ventana)));i.push(E,w,_+(N-_)*I+y*r(x,.221,ie.ventana)),t.push(Co(Op,x)*(1+Zu.fuerza*Math.exp(-(((x-Zu.radio)/Zu.ancho)**2))*(1-p*p)**.6)*(1-.14*I*(1-r(x,.216,ie.ventana))))}for(let d=0;d<32;d++)for(let m=0;m<28;m++){let x=f+d*29+m;e.push(x,x+1,x+29,x+29,x+1,x+29+1)}}let o=Hn(i,new Array(i.length).fill(0),e);return o.computeVertexNormals(),eh(o,t)}var $v=new de({color:11118237,metalness:.35,roughness:.5}),ju=new de({color:14672612,metalness:.9,roughness:.16}),Ju=new de({color:11560492,metalness:.75,roughness:.32});function nh(i,t,e,n=!0,s=!1){let r=new Re,a=(d,m)=>{let x=new Mt(d,m);return x.castShadow=!0,r.add(x),x},{frente:o,reverso:l}=Jv(),c=ie.alto,h=c+di(Ku,ie.tuerca),u=c+di(Ku,ie.centro),f=[...Array.from({length:33},(d,m)=>{let x=ie.ventana+1e-4+(ie.labio-ie.ventana)*Math.sin(m/32*(Math.PI/2));return[x,c+di(Ro,x)]}),[.1905,c-.0236],[.1915,c-.0252],[.196,c-.03],[.2,c-.038],[.203,.03],[.204,-.03],[.208,-.07],[.226,-.096],[.229,-.1]];a(Kv(),i);for(let d of[Cn(f.slice(32),i,120),...s?[Cn([...f].reverse(),i,72)]:[]]){let m=d.geometry.getAttribute("position");eh(d.geometry,Array.from({length:m.count},(x,p)=>m.getZ(p)<c-.024?.3:Co(Op,Math.hypot(m.getX(p),m.getY(p))))),r.add(d)}r.add(Cn([[.229,.092],[.233,.0975],[ie.borde,c-.0012]],i,200)),a(o,i),s&&a(l,i),r.add(Cn([[ie.centro,u-.001],[.0305,u-.0045],[.03,u-.0045]],e,64),Cn([[.0302,u-.0045],[.03,u-6e-4],[.0292,u+2e-4],[.024,u+8e-4],[2e-5,u+.0011]],i,64));{let d=(m,x,p,g)=>{let M=new Mt(new Ti(1,g,10,56),ju);M.scale.set(m,x,.015),M.position.set(0,p,u+.0011),r.add(M)};n?(d(.0226,.0149,0,.105),d(.0158,.0053,.0071,.13),d(.0055,.014,0,.19)):d(.0205,.0205,0,.085)}for(let d=0;d<5;d++){let m=(270+d*72)*Math.PI/180,x=Math.cos(m)*ie.tuerca,p=Math.sin(m)*ie.tuerca,g=E=>{E.position.x=x,E.position.y=p,r.add(E)},M=h-.0185;if(g(Cn([[ie.hoyo,h-.0014],[ie.hoyo-4e-4,h-.006],[ie.hoyo-.0012,M+.001],[ie.hoyo-.0022,M],[.0132,M-4e-4],[.012,M-.003],[.0112,M-.0034],[.01,M-.011]],$v,40)),g(Cn([[.0101,M-.01],[2e-5,M-.01]],e,20)),s&&d!==0&&d!==2&&d!==3)continue;let b=s&&d!==3,v=h-(b?.001:.008);g(new Mt(new Ye(.0098,.0102,.02,6).rotateX(Math.PI/2).translate(0,0,M-.003),ju)),g(Cn(b?[[.0082,M],[.0082,v-.0012],[.0074,v-2e-4],[2e-5,v]]:[[.0088,M],[.0086,v-.0052],[.007,v-.002],[.0042,v-4e-4],[2e-5,v]],ju,24))}{let d=(s?90:162)*Math.PI/180,m=new Re,x=(p,g,M,b,v)=>m.add(new Mt(new Ye(p,g,b-M,20).rotateX(Math.PI/2).translate(0,0,(M+b)/2),v));m.add(new Mt(new Ye(.0086,.0086,.002,28).rotateX(Math.PI/2).rotateY(-.25).translate(0,0,6e-4),e)),x(.0048,.0048,0,.02,Ju),x(.0056,.0056,.011,.019,Ju),x(.003,.0056,.019,.0215,Ju),m.rotation.set(0,-.42,d,"ZYX"),m.position.set(.2055*Math.cos(d),.2055*Math.sin(d),c+di(Ro,.2055)-.001),m.updateMatrix();for(let p of[...m.children])p.geometry.applyMatrix4(m.matrix),r.add(p)}return s||(r.add(new Mt(new Ye(.148,.148,.024,56).rotateX(Math.PI/2).translate(0,0,.004),t)),r.add(new Mt(new Gn(.202,48).translate(0,0,-.03),e))),r}function Bp(i,t,e){let n=new Re,s=e?.62:.33,r=e?.098:.108,a=e?.176:.168;n.name="mordaza";let o=(l,c,h,u,f,d)=>{let m=new Xn;m.absarc(0,0,h,-l,l,!1),m.absarc(0,0,c,l,-l,!0),m.closePath(),n.add(new Mt(new Si(m,{depth:f,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:18}).translate(0,0,u),d))};o(s,r+.012,a,-.024,.042,i),o(s*.72,r,a-.01,.016,.006,i),o(s*.05,r+.01,a+.001,.0195,.004,t);for(let l of e?[-.4,.4]:[0]){let c=new Ye(.015,.0165,.006,24).rotateX(Math.PI/2),h=(r+a)/2-.004;n.add(new Mt(c.translate(Math.cos(s*l)*h,Math.sin(s*l)*h,.029),i))}return n}var Gt=(...i)=>Array.from({length:i.length/2},(t,e)=>[i[e*2]/1e3,i[e*2+1]/1e3]),Po={cofreFrente:Gt(599,957,544,951,491,944,440,938,386,931,331,924,276,917,226,911,173,906,117,903,65,902,2,902),faroArriba:Gt(1066,990,1022,995,974,991,922,985,872,980,821,976,769,971,716,967,666,962,615,957,564,953,510,948,456,941),faroDentro:Gt(456,941,424,899,390,855,359,815,335,785),faroAbajo:Gt(335,785,387,792,441,800,496,809,546,817,600,826,651,832,702,828,753,836,803,857,858,885),faroAtras:Gt(858,885,905,909,952,936,997,959,1043,980,1066,990),parrillaPico:Gt(159,898,151,841,124,794,110,764),parrillaAbajo:Gt(110,764,160,771,211,780,263,790,313,800,332,803),barraArriba:Gt(403,881,351,874,299,866,245,856,193,847,140,834,119,824),barraAbajo:Gt(119,822,174,828,224,834,277,841,331,849,382,856),bocaTecho:Gt(3,674,58,675,112,677,162,679,216,682,271,687,326,693,377,698,432,703,445,704),cuerno:Gt(445,704,463,706,482,705,502,696,530,653,555,604,582,556,611,508,641,461,666,431,716,408,749,404),esquinaNegra:Gt(713,408,764,407,815,409,869,413,924,418,948,422),bocaPiso:Gt(445,704,420,655,398,624,381,610,328,600,272,597,221,595,167,594,111,593,57,593,3,593),boca2Techo:Gt(4,476,54,475,105,475,155,474,207,474,263,473,315,473,366,472,420,463,443,454,462,440,481,412),boca2Piso:Gt(481,412,425,411,374,410,322,409,266,409,212,408,157,408,101,408,50,408,5,408),molduraA:Gt(5,405,56,405,107,405,164,406,219,406,273,406,328,407,379,408,430,408,481,404,509,387),molduraB:Gt(509,387,496,376,443,369,390,365,339,361,286,359,231,358,181,357,128,356,72,354,21,353,5,353),faldon:Gt(1e3,324,954,304,935,294,885,286,833,285,781,283,726,279,679,276),nicho:Gt(817,590,764,602,739,602,688,600,638,595,593,585,619,536,646,488,662,470,682,458,733,449,790,453,815,457,834,468,840,489,830,538,817,590),tapon:Gt(484,555),niebla:Gt(712,532),emblema:Gt(2,822),proyector:Gt(831,915),proyector28:Gt(762,904),reflectorF:Gt(602,891),reflector31:Gt(665,890),dia:Gt(594,947,458,937,418,892,536,903,594,947),franja:Gt(536,901,417,889,391,868,503,876,536,901),ambar:Gt(512,874,394,863,351,795,446,814,535,834,512,874),ambarAtras:Gt(937,986,897,948,866,907,854,887),juntaAla:Gt(860,879,910,866,963,851,1017,836,1066,820,1110,792,1154,764,1167,757),juntaCofre:Gt(1692,765,1639,760,1586,755,1533,750,1482,746,1431,743,1376,742,1321,740,1267,735,1213,732,1159,729,1107,725,1052,722),pilarPie:Gt(1802,1210,1838,1174,1854,1158),parabrisasLado:Gt(344,597,395,611,447,625,500,639,554,653,603,665,656,678,707,691,757,705,806,719,857,732,911,745),parabrisasArriba:Gt(337,594,338,542,335,490,331,434,329,382,329,331,329,280,333,225,338,170,342,119,346,66,350,2),cofreAtras:Gt(1056,724,1108,718,1157,701,1196,667,1228,627,1249,580,1252,529,1241,475,1225,424,1210,375,1199,320,1194,265,1191,201),puertaFrente:Gt(1868,1166,1855,1117,1841,1069,1826,1018,1815,965,1808,910,1804,855,1803,801,1804,747,1809,692,1817,639,1829,589,1843,536,1856,487,1868,437,1873,411),marcoFrente:Gt(1868,1168,1910,1198,1954,1229,1998,1261,2040,1294,2084,1327,2128,1357,2175,1387,2222,1416,2270,1442,2318,1466,2367,1488,2417,1509,2468,1526,2519,1542,2571,1554,2623,1563,2675,1571,2726,1577,2780,1582,2836,1586,2891,1588,2944,1590,2986,1592),marcoTras:Gt(2986,1592,3038,1593,3090,1595,3146,1596,3201,1596,3254,1596,3309,1596,3364,1595,3418,1594,3473,1593,3527,1591,3581,1589,3637,1584,3690,1578,3744,1570,3796,1562,3830,1557),marcoFijo:Gt(3830,1557,3880,1551,3935,1545,3987,1539,4037,1532,4092,1524,4145,1515,4194,1506,4244,1495,4280,1483),pilarB:Gt(2986,1592,2977,1542,2968,1491,2959,1437,2950,1385,2941,1336,2932,1285,2923,1230,2914,1180,2905,1129,2896,1079,2888,1026,2881,976,2875,922,2872,871,2873,821,2875,767,2879,716,2883,662,2888,609,2893,554,2897,500,2903,437),puertaTras:Gt(3830,1557,3846,1507,3862,1457,3879,1404,3895,1353,3908,1305,3924,1254,3948,1209,3966,1161,3968,1110,3966,1056,3960,1e3,3953,945,3947,895,3944,873),arcoT:Gt(3538,462,3564,507,3590,555,3615,604,3638,648,3667,696,3700,739,3738,777,3778,810,3823,838,3872,858,3923,871,3977,879,4030,882,4084,879,4136,871,4188,856,4240,837,4288,812,4333,779,4372,743,4405,702,4442,668),arcoTd:Gt(3596,290,3595,342,3597,398,3607,450,3625,502,3646,552,3669,597,3699,643,3733,685,3772,723,3815,757,3861,787,3911,807,3965,820,4018,826,4072,826,4123,817,4173,801,4222,776,4267,746,4309,711,4345,671,4374,625,4396,576,4412,527,4425,479,4437,427,4449,375,4458,336),arcoF:Gt(927,425,943,474,960,525,978,572,1002,621,1031,667,1064,712,1100,752,1141,786,1188,814,1240,836,1293,850,1348,855,1403,855,1458,848,1510,836,1561,818,1607,793,1651,761,1690,724,1725,681,1755,636,1781,589,1802,540,1819,490,1832,441,1838,419),arcoFd:Gt(932,297,950,350,962,403,971,454,984,502,1003,553,1028,599,1055,644,1087,688,1122,727,1160,762,1207,789,1258,802,1307,809,1362,812,1417,809,1471,797,1521,779,1569,753,1613,720,1651,683,1686,640,1715,595,1739,545,1758,494,1772,440,1781,385,1787,331,1789,291),estribo:Gt(1838,417,1892,416,1945,416,2002,416,2056,417,2107,418,2162,419,2215,420,2271,422,2323,423,2374,425,2425,426,2480,427,2535,429,2591,430,2641,431,2697,432,2752,434,2806,435,2857,436,2907,437,2959,438,3015,438,3067,439,3118,440,3170,441,3225,443,3277,445,3332,448,3388,451,3441,454,3492,457,3538,460),cromo:Gt(1756,1058,1809,1064,1862,1069,1914,1076,1965,1083,2019,1093,2072,1100,2127,1104,2181,1108,2232,1111,2284,1115,2335,1118,2389,1123,2442,1129,2496,1134,2550,1140,2603,1145,2657,1150,2712,1155,2767,1160,2821,1164,2873,1168,2925,1172,2979,1176,3030,1180,3081,1184,3137,1188,3188,1192,3239,1196,3292,1201,3347,1205,3398,1210,3448,1214,3503,1218,3554,1222,3608,1227,3660,1231,3715,1235,3769,1240,3820,1245,3871,1251,3920,1259),cromoFijo:Gt(3920,1259,3976,1267,4026,1276,4075,1294,4121,1319,4163,1353,4201,1388,4239,1423,4279,1459,4280,1483),ventanaD:Gt(2012,1101,2013,1214,2044,1255,2083,1291,2125,1322,2168,1351,2211,1377,2258,1405,2306,1430,2355,1452,2405,1474,2455,1493,2506,1510,2558,1523,2610,1533,2663,1542,2717,1548,2770,1553,2826,1557,2880,1560,2914,1561,2903,1510,2892,1459,2881,1406,2870,1355,2859,1302,2848,1249,2837,1197,2832,1173,2777,1169,2726,1165,2676,1160,2624,1156,2569,1151,2517,1146,2462,1141,2412,1136,2360,1131,2305,1127,2252,1122,2196,1117,2141,1112,2091,1108,2039,1103,2012,1101),ventanaT:Gt(3004,1187,3009,1240,3014,1293,3020,1348,3025,1399,3031,1453,3037,1507,3044,1571,3098,1575,3154,1577,3206,1577,3259,1577,3310,1577,3361,1576,3416,1575,3471,1573,3526,1571,3579,1568,3635,1563,3690,1556,3742,1549,3805,1539,3822,1490,3841,1438,3859,1388,3878,1336,3896,1285,3902,1269,3848,1262,3798,1255,3743,1248,3690,1242,3637,1236,3584,1232,3530,1228,3477,1225,3423,1221,3372,1217,3320,1212,3264,1208,3214,1204,3157,1200,3105,1196,3054,1191,3004,1187),ventanaC:Gt(3849,1544,3899,1539,3953,1534,4004,1528,4054,1521,4108,1513,4164,1505,4216,1496,4244,1490,4262,1479,4263,1462,4227,1422,4189,1387,4147,1351,4102,1320,4055,1298,4003,1284,3952,1277,3933,1275,3916,1323,3899,1374,3884,1424,3868,1476,3853,1528,3849,1544),divisor:Gt(3725,1551,3678,1239),tapaGas:Gt(4234,1062),manijaD:Gt(2724,999),manijaT:Gt(3752,1041),triangulo:Gt(1756,1060,1763,1081,1800,1116,1841,1151,1861,1168,1850,1117,1830,1060,1756,1060),stopArriba:Gt(4380,1117,4376,1138,4388,1153,4442,1165,4496,1170,4550,1175,4601,1178,4656,1181,4711,1184,4763,1186,4814,1187,4868,1189,4897,1190),stopAbajo:Gt(4380,1117,4436,1116,4490,1114,4543,1110,4595,1099,4640,1070,4666,1045,4685,1035,4739,1028,4790,1027,4843,1026,4894,1026,4908,1025),stop2Arriba:Gt(4897,1190,4948,1188,5002,1186,5054,1184,5109,1181,5164,1178,5220,1172,5274,1165,5329,1157),stop2Punta:Gt(5329,1157,5297,1111,5280,1088),stop2Abajo:Gt(5280,1088,5226,1085,5170,1080,5116,1070,5064,1054,5015,1034,4966,1020,4947,1019,4908,1021),ambarT:Gt(4706,1099,4886,1103,4889,1046,4726,1044,4706,1099),frenoF:Gt(4665,1175,4877,1179,4886,1108,4702,1104,4665,1175),frenoD:Gt(4913,1181,5163,1173,5106,1100,4918,1092,4913,1181),reversa:Gt(5172,1171,5312,1154,5275,1103,5120,1099,5172,1171),lunetaLado:Gt(4472,1461,4509,1423,4548,1385,4590,1350,4634,1316,4676,1280,4713,1241,4732,1219),lunetaAbajo:Gt(4732,1219,4784,1217,4836,1215,4891,1213,4946,1211,5e3,1209,5053,1207,5107,1205,5160,1203,5213,1200,5267,1198,5321,1196,5372,1194,5425,1193,5477,1192,5529,1190,5543,1189),portonLado:Gt(4908,1025,4909,971,4911,917,4912,863,4913,810,4915,755,4916,701,4916,680),portonAbajo:Gt(4916,680,4959,645,4997,613,5030,588,5080,576,5132,574,5186,573,5241,572,5295,572,5346,571,5398,571,5454,571,5507,571,5569,570),parachT:Gt(4467,662,4520,669,4574,676,4624,681,4674,685,4728,688,4782,688,4835,686,4887,682,4916,680),parachBajo:Gt(4458,331,4512,341,4565,352,4620,363,4676,373,4726,380,4775,386),nichoPlaca:Gt(5273,1084,5281,1033,5290,981,5301,929,5313,877,5320,843),nichoPlaca2:Gt(5320,843,5372,842,5428,841,5480,841,5534,841,5598,840),letras:Gt(5126,802,5275,804),version:Gt(5244,799,5103,799),reflT:Gt(4821,623,4972,615,5014,563,4842,567,4821,623)};var Qv=["cofreFrente","faroArriba","faroAbajo","bocaTecho","cuerno","esquinaNegra","bocaPiso","boca2Techo","boca2Piso","molduraA","juntaAla","juntaCofre","parabrisasLado","parabrisasArriba","puertaFrente","marcoFrente","marcoTras","marcoFijo","pilarB","puertaTras","arcoT","arcoTd","arcoF","arcoFd","cromo","cromoFijo","stopArriba","stopAbajo","stop2Arriba","stop2Abajo","lunetaLado","lunetaAbajo","portonAbajo","parachT","parachBajo"],Q={...Po};for(let i of Qv)Q[i]=Pi(Po[i],3);Q.parabrisasArriba=Array.from({length:13},(i,t)=>{let e=.594*(1-t/12);return[.349-.036*e*e,e]});var qi=.0026,jn=-qi,gn=ms(jn),pe=i=>[...i].reverse(),_e=(i,t)=>i.filter(([e,n])=>t(e,n));function ih({marcas:i=!0,placa:t}={}){let e=new En({color:14936039,metalness:0,roughness:.46,clearcoat:1,clearcoatRoughness:.04}),n=new de({color:3027252,roughness:.68}),s=new de({color:526602,roughness:.6}),r=new de({color:723982,roughness:.55}),a=new En({color:723982,roughness:.28,clearcoat:1,clearcoatRoughness:.08}),o=new En({color:791575,roughness:.03,metalness:0,transparent:!0,opacity:.1,clearcoat:1,clearcoatRoughness:0,side:He,depthWrite:!1}),l=o.clone();l.opacity=.8;let c=o.clone(),h=l.clone();c.opacity=.62;for(let C of[c,h])C.clearcoat=0,C.specularIntensity=.4;Object.assign(o,{name:"parabrisas",clearcoat:0,specularIntensity:.6,blending:Zl,blendSrc:jl,blendDst:no});let u=new de({color:15856885,metalness:.86,roughness:.2,emissive:3817282,emissiveIntensity:.5}),f=new de({color:13225681,metalness:.85,roughness:.34}),d=new de({color:new ge(.8,.83,.86),metalness:.3,roughness:.38,emissive:1711134,vertexColors:!0}),m=new de({color:10133410,metalness:.55,roughness:.42}),x=new de({color:1382426,roughness:.95,side:Rn}),p=new de({color:2830131,roughness:.95}),g=new de({color:1776670,roughness:.9}),M=new de({color:9146514,metalness:.85,roughness:.42}),b=new En({color:9676208,roughness:.02,transparent:!0,opacity:.09,clearcoat:1,clearcoatRoughness:0,depthWrite:!1}),v=new de({color:13489110,metalness:.9,roughness:.24}),E=new de({color:3817541,metalness:.7,roughness:.4}),w=(C,U,Z=C,ct=.18)=>new En({color:Z,emissive:C,emissiveIntensity:0,roughness:ct,clearcoat:1,clearcoatRoughness:.05,userData:{brillo:U}}),_=new yi({color:329223}),S={baja:w(16054527,9,2831420,.03),alta:w(16054527,5,12897488,.16),dia:w(16777215,5,11186871),posicion:w(16777215,5,11186871),niebla:w(16774882,5,12897488,.16),giroIzq:w(16747008,6,13208140),giroDer:w(16747008,6,13208140),cola:w(16718354,.9,7472651),freno:w(16716812,2.8,10226706),reversa:w(16777215,5,14344161),tercera:w(16716812,2.8,8002076)};for(let C of[S.alta,S.niebla])C.metalness=.85,C.flatShading=!0,C.side=He;let T={},y=new Re,I=(C,U=y,Z=[0,0,0])=>{let ct=new Re;return ct.name=C,ct.position.set(...Z),U.add(ct),ct},N=(C,U,Z=y,ct=!1)=>{let ut=new Mt(C,C.groups.length&&U===e&&Z===y?[U,_]:U);if(ut.castShadow=!U.transparent,ut.receiveShadow=!U.transparent,U.transparent&&(ut.renderOrder=2),ut.position.copy(Z.position).negate(),Z.add(ut),ct){let Tt=new Mt(C,x);Tt.position.copy(ut.position),Tt.castShadow=!0,Z.add(Tt)}return ut},P=(C,U,Z=[y,y],ct=!1)=>{let ut=sr(C),[Tt,Vt]=Array.isArray(U)?U:[U,U];return[N(ut,Tt,Z[0],ct),N(_s(ut),Vt,Z[1],ct)]},B=(C,U,Z=[y,y])=>{let[ct,ut]=Array.isArray(U)?U:[U,U];N(C,ct,Z[0]),N(_s(C),ut,Z[1])},z=(C,U={},Z=e,ct)=>P({borde:We(C,qi),...U,...U.huecos&&{huecos:U.huecos.map(ut=>We(ut,-qi))}},Z,ct,Z===e||Z===n),k=(C,U)=>[(C[0]+U[0])/2,(C[1]+U[1])/2],O=C=>C.map(([U,Z])=>{let ct=Te("muro",U,Z);return[ct[0],ct[2]]}),H=(C,U,Z,ct={},ut)=>{let Tt=C.length,Vt=C.map((dt,zt)=>{let kt=C[Math.max(0,zt-1)],Rt=C[Math.min(Tt-1,zt+1)],vt=Math.hypot(Rt[0]-kt[0],Rt[1]-kt[1])||1;return[-(Rt[1]-kt[1])/vt,(Rt[0]-kt[0])/vt]}),Ut=dt=>C.map((zt,kt)=>[zt[0]+Vt[kt][0]*dt,zt[1]+Vt[kt][1]*dt]);return P({borde:[...Ut(U/2),...pe(Ut(-U/2))],paso:Math.max(.014,U),canto:.006,...ct},Z,ut)},W=(C,U)=>{let Z=U;for(;Z<1.66&&Dn(...Te("muro",C,Z))[1]<.72;)Z+=.004;return Z},$=[..._e(Q.faroArriba,C=>C<=.9745).slice(1),..._e(Q.cofreFrente,C=>C<.45&&C>.01),[jn,.902]],J=[..._e(Q.juntaAla,C=>C<1.115),[1.128,.78]],st=[..._e(Q.arcoF,C=>C<1.11),[1.128,.78]],ft=[[1.128,.78],..._e(Q.arcoF,C=>C>1.135)],X=[[jn,.674],..._e(Q.bocaTecho,C=>C>.01),...Q.cuerno.slice(1,-1),..._e(Q.esquinaNegra,C=>C>.75&&C<.92),[.927,.425]],at=_e(Q.arcoT,C=>C<3.93),ht=[[3.944,.873],..._e(Q.arcoT,C=>C>3.95)],wt=[..._e(Q.puertaTras,(C,U)=>U>.88),[3.944,.873]],lt=[[.336,.594],[.2,.571],[0,.555],[-.4,.541],[-.9,.525],[-1.3,.505],[-1.6,.482],[-1.748,.466]],Yt=C=>{let U=Q.parabrisasLado,Z=0;for(;Z<U.length-2&&C>U[Z+1][0];)Z++;let[ct,ut]=[U[Z],U[Z+1]];return ct[1]+(ut[1]-ct[1])*Math.min(1,Math.max(0,(C-ct[0])/(ut[0]-ct[0])))},se=(C,U)=>{for(;;){let Z=Te("muro",C,U);if(Z[0]<.337||Z[2]>Yt(Z[0])+.007||U<1.1)return U;U-=.004}},qt=[[1.803,se(1.803,1.2)],...Q.pilarPie.slice(1)],ee=[];for(let C of[1.02,1.07,1.12,1.17,1.22,1.27,1.32,1.37,1.42,1.47,1.52,1.57,1.62,1.67,1.71,1.745,1.775,1.797])ee.push([C,se(C,W(C,.93))]);z([...Q.puertaFrente,...pe(ft),...pe(J),..._e(Q.faroAtras,C=>C>.87),[1.022,.995],[.985,.992],...ee,...qt],{canto:0});let xe=Q.juntaCofre,et=xe.at(-1),bt=O(ee);P({mapa:"arriba",borde:[...xe.map(([C,U])=>[C,U+qi]),[.985,.734],[.912,.7455],...pe(bt).map(([C,U])=>[C,U+.012])],salto:.0012,paso:.016,canto:0},e,void 0,!0);let xt=[[1.165,jn],[1.163,.12],[1.157,.27],[1.146,.42],[1.128,.56],[1.104,.65],[1.08,.7],et],Zt=I("cofre",y,[1.02,1.11,0]),Nt=O($);z([...xt,...pe(xe).slice(1),...Nt.slice(1)],{mapa:"arriba",canto:.02,paso:.028},e,[Zt,Zt]),H([[.974,.99],...$.slice(1)],.007,s,{salto:8e-4,canto:0});let me=[[1.075,0],[1.07,.15],[1.055,.32],[1.03,.48],[.995,.61],[.955,.7],[.911,.744]];P({mapa:"arriba",borde:[...xt.map(([C,U])=>[C+.012,U]),[.985,.732],[.918,.741],...pe(me).map(([C,U])=>[C-.008,U])],salto:-.0015,canto:0,paso:.03},s);let Qt=Hi(We(Q.nicho.slice(0,-1),0),.014);z([[jn,.902],...pe(_e(Q.cofreFrente,C=>C>.01&&C<.15)),...Q.parrillaPico,...Q.parrillaAbajo.slice(1,-1),...Q.faroAbajo,...J.slice(1),...pe(st).slice(1),...pe(X).slice(1)],{huecos:[Qt],canto:.02,paso:.026});let we=_e(Q.bocaPiso,C=>C>.01),Ce=_e(Q.boca2Techo,C=>C>.01),De=_e(Q.boca2Piso,C=>C>.01),G=[[.932,.297],[.88,.284],[.8,.28],[.72,.278],[.66,.284],[.6,.305],[.545,.34],[.4,.346],[.2,.346],[jn,.346]];z([...X.slice(X.findIndex(([C])=>C>.44)),...G,[jn,.408],...pe(De),...pe(Ce).slice(1),[jn,.476],[jn,.593],...pe(we)],{salto:-.003,canto:.03,paso:.02,relieve:Nn(.004,.01),anillos:[.002,.005,.01]},n);for(let[C,U,Z]of[[.52,.56,.725],[.58,.385,.5]])B(gs(Array.from({length:5},(ct,ut)=>Array.from({length:25},(Tt,Vt)=>{let Ut=Te("muro",C*Vt/24,U+(Z-U)*ut/4),dt=Dn(...Ut);return[Ut[0]-dt[0]*.055,Ut[1]-dt[1]*.055,Vt?Ut[2]-dt[2]*.055:-.001]})),[1,0,0]),_);let rn=(C,U,Z=0)=>H([[jn,C],[U/2,C+Z*.3],[U,C+Z]],.005,n,{salto:-.014,canto:.014,paso:.03});for(let[C,U]of[[.623,.37],[.637,.39],[.651,.405],[.664,.415]])rn(C,U,.01);for(let[C,U]of[[.424,.47],[.44,.455],[.457,.43]])rn(C,U,.001);for(let C of[.1,.27])for(let[U,Z,ct]of[[.594,.68,0],[.41,.474,0]])H([[C,U+ct],[C,Z]],.004,n,{salto:-.017,canto:.012});P({borde:[[jn,.405],..._e(Q.molduraA,C=>C>.01),...Q.molduraB.slice(1).filter(([C])=>C>.01),[jn,.353]],salto:-.004,canto:.03,paso:.016,relieve:Nn(.012,.018),anillos:[.003,.008,.015]},m);{let[C,U]=Q.tapon[0];H(Fs(C,U,.035,0,360,32),.0022,_,{salto:.0016,canto:0})}{let C=new Mt(new si(.3,.09,1,3,.03),s);C.position.set(1.8,.295,0),C.rotation.z=.16,y.add(C)}let ye=[...pe(_e(Q.cofreFrente,C=>C>.15&&C<.455)).map(([C,U])=>[C,U-.004]),..._e(Q.faroDentro,()=>!0),...pe(Q.parrillaAbajo).slice(1),...pe(Q.parrillaPico).slice(1)];P({borde:ye,salto:-.034,canto:0},_);{let C=[],U=[],Z=[],Tt=We(ye,.001);for(let dt=0,zt=.762;zt<.945;dt++,zt+=.0185*.76)for(let kt=.1+dt%2*.0345*.5;kt<.46;kt+=.0345){if(!Us(Tt,kt,zt))continue;let Rt=(Wt,ce)=>{for(let he=1;he>0;he-=.1){let Oe=[kt+(Wt-kt)*he,zt+(ce-zt)*he];if(Us(ye,...Oe))return Oe}return[kt,zt]},vt=C.length/3,At=Wt=>[[-.5,-.27],[-.5,.27],[0,.52],[.5,.27],[.5,-.27],[0,-.52]].map(([ce,he])=>Rt(kt+ce*.0345*Wt,zt+he*.0185*Wt));for(let[Wt,ce]of[[At(1),-.011],[At(.8),-.011],[At(.72),-.03]])for(let[he,Oe]of Wt){let je=Te("muro",Math.max(5e-4,he),Oe),Be=Dn(...je);C.push(je[0]+Be[0]*ce,je[1]+Be[1]*ce,je[2]+Be[2]*ce),U.push(...Be)}for(let Wt=0;Wt<6;Wt++){let ce=(Wt+1)%6;for(let he of[0,6])Z.push(vt+he+Wt,vt+he+ce,vt+he+6+Wt,vt+he+ce,vt+he+6+ce,vt+he+6+Wt)}}let Vt=Hn(C,U,Z),Ut=new de({color:1908770,roughness:.5,side:He});Vt.computeVertexNormals(),B(Vt,Ut)}P({borde:[...Q.barraArriba,...Q.barraAbajo],salto:-.002,canto:.03,paso:.012,relieve:Nn(.006,.005),anillos:[.002,.005]},u),H([...Q.parrillaAbajo.slice(1)],.004,a,{salto:-.002,canto:.02});let Ve=(C,U,Z,ct,ut,Tt)=>{let Vt=Te("muro",C,U),Ut=Dn(Vt[0],Vt[1],0),dt=I("emblema",ut,[Vt[0]+Ut[0]*Z,Vt[1]+Ut[1]*Z,0]);dt.position.sub(ut.position),dt.rotation.order="YXZ",dt.rotation.set(-Math.atan2(Ut[1],Math.abs(Ut[0])),Ut[0]>0?Math.PI/2:-Math.PI/2,0);let zt=(Rt,vt,At,Wt)=>{let ce=new Mt(new Ti(1,Wt/Rt,10,56),u);ce.scale.set(Rt*ct,vt*ct,Rt*.7*ct),ce.position.y=At*ct,dt.add(ce)};zt(.073,.0495,0,.0066),zt(.045,.0165,.0225,.0052),zt(.0175,.044,.001,.0048);let kt=new Mt(new Ye(1,1,.014,48).rotateX(Math.PI/2),Tt);kt.scale.set(.072*ct,.0485*ct,1),kt.position.z=-.0085,dt.add(kt)};i&&Ve(0,.822,.006,1,y,a);let Ct=new de({color:2764595,metalness:.55,roughness:.42,side:He}),Qe=[...Q.faroAtras.slice(0,-1),...Q.faroArriba,...Q.faroDentro.slice(1),...Q.faroAbajo.slice(1)];P({borde:We(Qe,.002),salto:-.08,canto:-.079},Ct),P({borde:We(Qe,.0025),salto:.002,canto:.045,relieve:Nn(.004,.012),anillos:[.004,.012],paso:.026},b),H(Q.faroAtras.slice(0,-1),.004,s,{salto:.001,canto:.02}),H(_e(Q.faroArriba,C=>C<.95),.004,s,{salto:.001,canto:.02}),H(Q.faroDentro,.007,s,{salto:.002,canto:.03}),H(Q.faroAbajo,.005,s,{salto:.001,canto:.02});let ne=v.clone();ne.side=He;let le=(C,U,Z,ct)=>{let ut=Te("muro",C,U),Tt=Dn(...ut),Vt=new D(1,Tt[1]*.35,Tt[2]*ct).normalize(),Ut=new D(...ut).addScaledVector(new D(...Tt),-Z),dt=new D(0,1,0).cross(Vt).normalize();return{c:Ut,d:Vt,a:dt,b:Vt.clone().cross(dt)}},L=(C,U,Z)=>{C.applyMatrix4(new Ue().makeBasis(U.a,U.b,U.d).setPosition(U.c)),B(C,Z)},A=(C,U=48)=>new Ys(C.map(([Z,ct])=>new ot(Z,ct)),U).rotateX(Math.PI/2),q=C=>[C.x,C.y,C.z];{let C=le((Q.proyector[0][0]+Q.proyector28[0][0])/2,(Q.proyector[0][1]+Q.proyector28[0][1])/2,.04,.42);L(A([[.0345,-.03],[.0345,-.012],[.0375,-.004],[.05,.006],[.0535,.006],[.055,0],[.055,-.04]]),C,ne),L(new cs(.044,36,16,0,Math.PI*2,0,Math.PI/3.6).rotateX(Math.PI/2).translate(0,0,-.036),C,S.baja),L(A([[.035,-.026],[.033,-.012],[.0318,-.01]]),C,s),T.baja=[q(C.c)]}{let C=[[.728,.95],[.675,.946],[.622,.93],[.578,.896],[.56,.862],[.574,.834],[.62,.83],[.668,.837],[.69,.888]],U=Kc(Hi(C,.012),36),Z=le(.64,.884,.05,.35),ct=[];for(let ut=0;ut<=5;ut++){let Tt=ut/5;ct.push(U.map(([Vt,Ut],dt)=>{let zt=Te("muro",Vt,Ut),kt=Dn(...zt),Rt=new D(zt[0]-kt[0]*.018,zt[1]-kt[1]*.018,zt[2]-kt[2]*.018),vt=Z.c.clone().addScaledVector(Z.d,-.022),At=Rt.lerp(vt,Tt*.8);return At.addScaledVector(Z.d,-.026*Math.sin(Tt*Math.PI/2)-((ut+dt)%2&&ut>0?.0035:0)),q(At)}))}B(gs(ct,q(Z.d),!0),S.alta),L(A([[1e-4,.006],[.0085,.004],[.0105,-.002],[.0105,-.045]],24),Z,v),L(A([[.0125,-.02],[.019,-.016],[.0205,-.022],[.0205,-.05]],28),Z,E),T.alta=[q(Z.c)]}let pt=C=>{let U=C.slice(0,-1),Z=U.reduce((ut,Tt)=>ut+Tt[0],0)/U.length,ct=U.reduce((ut,Tt)=>ut+Tt[1],0)/U.length;return Te("muro",Z,ct)};P({borde:Hi(Q.dia.slice(0,-1),.006),salto:-.016,canto:.02},S.posicion),T.posicion=T.dia=[pt(Q.dia)];for(let C=1;C<7;C++){let[U,Z,ct,ut]=Q.dia,Tt=C/7;H([[U[0]+(Z[0]-U[0])*Tt,U[1]+(Z[1]-U[1])*Tt-.004],[ut[0]+(ct[0]-ut[0])*Tt,ut[1]+(ct[1]-ut[1])*Tt+.004]],.0018,E,{salto:-.0155,canto:0})}P({borde:We(Q.franja.slice(0,-1),-.0025),salto:-.011,canto:.02,relieve:Nn(.003,.005),anillos:[.002,.005],paso:.014},u),P({borde:Hi(Q.ambar.slice(0,-1),.005),salto:-.02,canto:.02},[S.giroDer,S.giroIzq]);for(let C=1;C<6;C++){let U=.795+C*.013;H([[.352+C*.008,U],[.44+C*.012,U+.01],[.525,U+.022]],.0014,v,{salto:-.0192,canto:0})}{let C=[...Q.faroAtras.slice(1,-1),..._e(Q.faroArriba,U=>U>.94),...Q.ambarAtras.slice(1)];P({borde:We(C,.005),salto:-.012,canto:.02},new En({color:13660188,roughness:.18,clearcoat:1,clearcoatRoughness:.05})),H(Q.ambarAtras,.01,v,{salto:-.01,canto:.02})}{let C=Pi([[.93,.972],[.8,.96],[.705,.953],[.645,.941],[.594,.92],[.562,.901],[.536,.891],[.512,.888]],4);H(C,.011,u,{salto:-.01,canto:.03,relieve:Nn(.003,.005),paso:.012})}{let[C,U]=Q.niebla[0],Z=le(C,U,.03,.4),ct=.0595,ut=72,Tt=[],Vt=Kc(We(Qt,-qi-8e-4),ut).map(([zt,kt])=>new D(...Te("muro",zt,kt))),Ut=Kc(We(Qt,-qi-8e-4),ut).map(([zt])=>C-zt),dt=Vt.map(zt=>{let kt=zt.clone().sub(Z.c),Rt=kt.dot(Z.a),vt=kt.dot(Z.b),At=Math.hypot(Rt,vt);return Z.c.clone().addScaledVector(Z.a,Rt/At*ct).addScaledVector(Z.b,vt/At*ct)});for(let zt=0;zt<=10;zt++){let kt=zt/10,Rt=Math.sin(Math.min(1,kt*1.25)*Math.PI/2),vt=kt*kt*(3-2*kt);Tt.push(Vt.map((At,Wt)=>{let ce=Rt+(vt-Rt)*Je.smoothstep(Ut[Wt],.02,.09),he=dt[Wt].clone().sub(At),Oe=he.dot(Z.d);return he.addScaledVector(Z.d,-Oe),q(At.clone().addScaledVector(he,kt).addScaledVector(Z.d,Oe*ce-.004*Math.sin(kt*Math.PI)))}))}B(gs(Tt,q(Z.d),!0),e),L(A([[.06,-.003],[.0582,-.006]]),Z,s),L(A([[.0586,-.005],[.053,-.017],[.043,-.027],[.029,-.034],[.007,-.037]],18),Z,S.niebla),L(A([[1e-4,-.02],[.005,-.022],[.007,-.027],[.007,-.04]],24),Z,v),L(A([[1e-4,.009],[.02,.008],[.042,.004],[.0592,-.003]],40),Z,b),T.niebla=[q(Z.c)]}let rt={salto:5e-4,canto:.045,paso:.018,relieve:Nn(.0075,.016),anillos:[.004,.01,.016]};P({borde:[...Q.arcoF,[1.846,.3],...pe(_e(Q.arcoFd,(C,U)=>U>.3))],...rt},n,void 0,!0);let Pt=Q.arcoT.at(-1),Dt=_e(Q.arcoTd,(C,U)=>U>.3&&(C<4.35||U>.66));P({borde:[...Q.arcoT,...pe(Dt),[3.538,.3]],...rt},n,void 0,!0);let nt=[Pt,..._e(Q.parachT,C=>C>4.46),...Q.portonAbajo.slice(1,-1),[gn,.57]],it=Q.reflT.slice(0,-1);z([...nt,[gn,.392],[5.3,.392],[5,.39],...pe(Q.parachBajo),...pe(_e(Q.arcoTd,(C,U)=>C>4.37&&U<.63&&U>.34))],{canto:.03,paso:.024,huecos:[it],salto:-.003,relieve:Nn(.004,.01),anillos:[.002,.005,.01]},n),P({borde:We(it,.0015),salto:-.001,canto:.01},new En({color:9179158,roughness:.25,clearcoat:1}));let It=new Mt(new vn(1.75,.08,1.4),s);It.position.set(0,.315,0),y.add(It);for(let[C,U,Z,ct]of[[-1.35,1,.36,1],[-1.96,.36,.45,1.2],[1.33,.95,.34,1]]){let ut=new Mt(new vn(U,.08,ct),s);ut.position.set(C,Z,0),y.add(ut)}{let C=new Mt(new Ye(.03,.032,.26,28,1,!0),new de({color:3948354,metalness:.9,roughness:.45,side:He}));C.rotation.set(0,.42,Math.PI/2+.22),C.position.set(-1.98,.368,.645),y.add(C)}let jt=[...Q.marcoFrente,...Q.marcoTras.slice(1),...Q.marcoFijo.slice(1)],F=jt[0][0],tt=jt.at(-1)[0],mt=C=>{let U=0;for(;U<jt.length-2&&C>jt[U+1][0];)U++;let[Z,ct]=[jt[U],jt[U+1]];return Z[1]+(ct[1]-Z[1])*(C-Z[0])/(ct[0]-Z[0])},St=C=>{let U=se(C,W(C,C<1.9?1.2:1.25));return C>F&&C<tt?Math.max(U,mt(C)+.014):U},Et=[];for(let C=0;C<=98;C++){let U=1.803+2.644*C/98;Et.push([U,St(U)])}let Bt=(C,U,Z,ct)=>{let ut=sr({borde:C,salto:U,canto:0,paso:.02}).clone(),Tt=ut.getAttribute("normal"),Vt=ut.getAttribute("position"),Ut=new D;for(let dt=0;dt<Tt.count;dt++){let zt=xp([Vt.getX(dt),Vt.getY(dt),Vt.getZ(dt)])[0],kt=1.06+.095*(zt-1.85);Ut.set(...Dn(...Te("muro",zt,kt))),Ut.y+=.3*(Vt.getY(dt)-kt),Ut.normalize(),Tt.setXYZ(dt,Ut.x,Ut.y,Ut.z)}B(ut,Z,ct)},re=(C,U,Z,ct=0,ut=4,Tt=!1)=>{let Vt=[],Ut=[],dt=[];C.forEach((vt,At)=>{for(let Wt=0;Wt<=ut;Wt++){let ce=Wt/ut,he=Te("muro",vt[0]+(U[At][0]-vt[0])*ce,vt[1]+(U[At][1]-vt[1])*ce),Oe=Dn(...he);Vt.push(he[0]+Oe[0]*ct,he[1]+Oe[1]*ct,he[2]+Oe[2]*ct),Ut.push(...Oe)}});for(let vt=0;vt<C.length-1;vt++)for(let At=0;At<ut;At++){let Wt=vt*(ut+1)+At;dt.push(Wt,Wt+ut+1,Wt+1,Wt+1,Wt+ut+1,Wt+ut+2)}let zt=Hn(Vt,Ut,dt),kt=vt=>new D(Vt[vt*3],Vt[vt*3+1],Vt[vt*3+2]),Rt=kt(dt[0]);if(kt(dt[1]).sub(Rt).cross(kt(dt[2]).sub(Rt)).dot(new D(Ut[0],Ut[1],Ut[2]))<0)for(let vt=0;vt<dt.length;vt+=3)[dt[vt+1],dt[vt+2]]=[dt[vt+2],dt[vt+1]];zt.setIndex(dt),N(zt,Z,y,Tt),N(_s(zt),Z,y,Tt)},gt=[[4.472,1.461],[4.46,1.498],[4.452,1.53]],ve=[...Q.parachT.filter(([C])=>C>4.46),...pe(Q.portonLado).slice(1),...pe(Q.stopAbajo).slice(1),..._e(Q.stopArriba,C=>C<4.735).slice(1),...pe(Q.lunetaLado),...gt.slice(1)],$t=Array.from({length:181},(C,U)=>F-.001+(tt-F+.002)*U/180),Ot=C=>$t.map(U=>{let ct=(mt(U+.01)-mt(U-.01))/.02;return[U,mt(U)+C*Math.hypot(1,ct)]});re(Ot(qi),$t.map(C=>[C,St(C)]),e,0,5,!0),re(Ot(-.011),Ot(.0035),r,.001,3),z([...qt,Q.marcoFrente[0],[F+.004,mt(F+.004)],...pe([..._e(Et,C=>C<F),[F+.004,St(F+.004)]])],{paso:.014,canto:0}),z([[tt-.004,St(tt-.004)],[tt-.004,mt(tt-.004)],...pe(Q.cromoFijo),..._e(wt,(C,U)=>U<1.255),...ht.slice(1),...ve,...pe(_e(Et,C=>C>tt))],{paso:.03,canto:0});let be=O(Et),tn=Q.parabrisasLado,Jn=[[.89,Yt(.89)],...pe(tn.filter(([C])=>C<.885)),...lt.slice(1)];P({mapa:"arriba",borde:[...be.map(([C,U],Z)=>[C,U+(Et[Z][0]>F&&Et[Z][0]<tt?.005:.014)]),...pe(Jn).map(([C,U])=>[C,U+.003])],salto:4e-4,paso:.016,canto:0},e,void 0,!0),P({mapa:"arriba",borde:Hi([[.94,.744],[.936,.768],[.898,.78],[.862,.778],[.868,Yt(.868)+.004],[.905,Yt(.905)+.002]],.006),salto:.0022,canto:.004,paso:.012},e),P({mapa:"arriba",borde:[[.965,.735],[.955,.83],[.8,.83],[.82,.735]],salto:-.008,canto:0},s);let Lo=[...Q.marcoFijo,...pe(Q.cromoFijo).slice(1),...pe(_e(Q.puertaTras,(C,U)=>U>1.255))],rr=Q.ventanaC.slice(0,-1);P({borde:We(Lo,.001),huecos:[We(rr,.004)],salto:0,canto:.01,paso:.011},r),Bt(rr,-.003,h),H(Q.cromoFijo,.01,u,{salto:.001,canto:.008,relieve:Nn(.003,.005),paso:.012}),P({borde:Q.triangulo.slice(0,-1),salto:.0015,canto:0,paso:.02},r),H(Q.triangulo.slice(0,4),.004,u,{salto:.002,canto:0});let Do=C=>P({borde:We(C,-.004),huecos:[We(C,.055)],salto:-.05,canto:.05,paso:.03},r,void 0,!0),Os=.306,la=_e(Q.estribo,C=>C>1.875&&C<2.89),Yi=[[2.905,Os],[1.88,Os],...pe(Q.puertaFrente),...Q.marcoFrente.slice(1),...Q.pilarB.slice(1)],ca=[[3.545,Os],[2.905,Os],...pe(Q.pilarB),...Q.marcoTras.slice(1),...wt.slice(1),...pe(at)];Do(Yi),Do(ca);{let[C,U]=Q.tapaGas[0],Z=[new Re,y];H(Fs(C,U,.079,0,360,48),.0036,_,{salto:6e-4,canto:0,paso:.02},Z)}{let C=new Mt(new si(1.66,.16,.1,3,.03),n);for(let U of[.795,-.795]){let Z=C.clone();Z.position.set(-.03,.395,U*.975),Z.castShadow=!0,y.add(Z)}}{let C=(Z,ct,ut,Tt,Vt,Ut=.03)=>{let dt=new Mt(new si(Z,ct,ut,3,Ut),Vt);return dt.position.set(...Tt),y.add(dt),dt};C(1.05,.05,1.1,[1.47,.62,0],s),C(.42,.24,.6,[1.5,.78,-.02],n,.05),C(.36,.03,.46,[1.5,.912,-.02],E,.012);for(let Z of[-.15,-.05,.05])C(.28,.012,.022,[1.5,.93,Z],s,.005);C(.19,.18,.25,[1.33,.88,-.47],s,.015),C(.17,.02,.23,[1.33,.978,-.47],n,.008);for(let Z of[-.075,.075])C(.022,.026,.022,[1.33,.995,-.47+Z],f,.006);C(.3,.16,.24,[1.38,.88,.45],n,.04),C(.1,.11,.16,[1.12,.93,-.5],new de({color:13620173,roughness:.6}),.02),C(.09,.05,1.05,[1.98,.8,0],s,.02);let U=new Mt(new Ye(.03,.03,.022,24),new de({color:13804060,roughness:.6}));U.position.set(1.62,.935,.12),y.add(U)}let ha=.8,ua=-.28,Zi=.83,pi={puerta_dd:I("puerta_dd",y,[ha,0,Zi]),puerta_di:I("puerta_di",y,[ha,0,-Zi]),puerta_td:I("puerta_td",y,[ua,0,Zi]),puerta_ti:I("puerta_ti",y,[ua,0,-Zi])},ji=[pi.puerta_dd,pi.puerta_di],Ji=[pi.puerta_td,pi.puerta_ti],No=([C,U])=>Fs(0,0,1,0,360,48).slice(0,-1).map(([Z,ct])=>[C+Z*.066,U-.002+ct*.05]),da=(C,U)=>C.map(([Z,ct])=>[Z,ct-U]),fa=(C,U,Z,ct,ut,Tt,Vt,Ut)=>{P({borde:We(C,qi),huecos:[No(Ut)],canto:.05},e,Tt,!0),P({borde:We(U,qi),salto:.001,canto:.055,paso:.026,relieve:Nn(.009,.014),anillos:[.004,.01]},n,Tt,!0),P({borde:We(C,.03),salto:-.075,canto:-.03,paso:.05},p,Tt,!0),P({borde:We(Z,qi),huecos:[ct],salto:-.003,canto:.045,paso:.012},r,Tt,!0),Bt(We(ct,-.003),-.01,Vt,Tt),H(ut,.011,u,{salto:.001,canto:.012,relieve:Nn(.004,.0055),paso:.013},Tt)},pa=_e(Q.cromo,C=>C>1.9&&C<2.9),ma=_e(Q.cromo,C=>C>2.92&&C<3.915),ga=C=>[1.852,1.068-C],Ki=C=>[2.9115,1.1705-C],R=C=>[3.922,1.259-C];fa([..._e(Q.puertaFrente,(C,U)=>U<1.062),...la,...pe(_e(Q.pilarB,(C,U)=>U<1.163)),Ki(.006),...pe(da(pa,.006)),ga(.006)],[[1.873,.411],...la,[2.903,.437],[2.905,.318],[1.88,.318]],[...pe(_e(Q.puertaFrente,(C,U)=>U>1.07)),...Q.marcoFrente.slice(1),..._e(Q.pilarB,(C,U)=>U>1.18).slice(1),Ki(0),...pe(pa),ga(0)],Hi(Q.ventanaD.slice(0,-1),.012),[ga(0),...pa,Ki(0)].slice(1),ji,c,Q.manijaD[0]),fa([..._e(Q.pilarB,(C,U)=>U<1.163).slice(0,-1),[2.903,.437],..._e(Q.estribo,C=>C>2.92),...at.slice(1),...pe(_e(wt,(C,U)=>U<1.25)),R(.006),...pe(da(ma,.006)),Ki(.006)],[[2.903,.437],..._e(Q.estribo,C=>C>2.92),[3.545,.318],[2.905,.318]],[...pe(_e(Q.pilarB,(C,U)=>U>1.18)),...Q.marcoTras.slice(1),..._e(Q.puertaTras,(C,U)=>U>1.262).slice(1),R(0),...pe(ma),Ki(0)],Hi(Q.ventanaT.slice(0,-1),.01),[Ki(0),...ma,R(0)],Ji,h,Q.manijaT[0]),H([[Q.divisor[0][0],Q.divisor[0][1]],[Q.divisor[1][0],Q.divisor[1][1]]],.02,r,{salto:-.006,canto:.004},Ji);let V=([C,U],Z)=>{let Vt=[],Ut=[],dt=Rt=>Te("muro",C-Rt,U)[2];for(let Rt=0;Rt<=28;Rt++){let vt=Rt/28,At=-.13+2*.13*vt,Wt=Math.sqrt(Math.max(0,1-Math.max(0,(Math.abs(2*vt-1)-.8)/.2)**2)),ce=(.0125+.009*Je.smoothstep(1-vt,0,.55))*(.25+.75*Wt),he=.034-.02*Math.abs(2*vt-1)**3,Oe=U-.006+.012*(1-vt);for(let je=0;je<14;je++){let Be=je/14*Math.PI*2,qe=Math.cos(Be),xn=Math.sin(Be);Vt.push(Te("muro",C,U)[0]+At,Oe+Math.sign(xn)*Math.abs(xn)**.75*ce,dt(At)+he+(qe>0?qe*.011:qe*.008)*(.3+.7*Wt))}}for(let Rt=0;Rt<28;Rt++)for(let vt=0;vt<14;vt++){let At=Rt*14+vt,Wt=Rt*14+(vt+1)%14;Ut.push(At,At+14,Wt,Wt,At+14,Wt+14)}for(let[Rt,vt]of[[0,1],[392,-1]])for(let At=1;At<13;At++)vt>0?Ut.push(Rt,Rt+At,Rt+At+1):Ut.push(Rt,Rt+At+1,Rt+At);let zt=Hn(Vt,new Array(Vt.length).fill(0),Ut);zt.computeVertexNormals(),B(zt,e,Z);let kt=new ws(.011,.03,4,10);for(let Rt of[-.105,.105]){let vt=kt.clone();vt.rotateX(Math.PI/2),vt.translate(Te("muro",C,U)[0]+Rt,U-.006+.012*(Rt>0?.2:.8),dt(Rt)+.006),B(vt,e,Z)}P({borde:No([C,U]),canto:0,paso:.012,relieve:Rp(.017,.036),anillos:[.005,.011,.018,.026,.035]},e,Z)};V(Q.manijaD[0],ji),V(Q.manijaT[0],Ji);{let U=(dt,zt)=>Math.sign(dt)*Math.abs(dt)**zt,Z=dt=>1.162+.018*dt,ct=(dt,zt,kt)=>{let Rt=Math.sqrt(Math.max(0,1-Math.max(0,(dt-.72)/.28)**2.4))*Math.min(1,.72+dt*2.2),vt=1.27-.006*dt-.03*dt**3,At=1.108+.004*dt+.055*dt**2.2,Wt=(vt+At)/2-.004,ce=(vt-At)/2*(.18+.82*Rt),he=.768-.05*dt**2.2,Oe=.606-.016*dt,je=Math.sqrt(Math.max(0,1-zt*zt)),Be=(he+Oe)/2-.045;return[kt?Be+(he-Be)*U(je,.72)*(.55+.45*Rt)*(1-.2*Math.max(0,zt)**1.5):Be+(Be-Oe)*-U(je,.35),Wt+U(zt,.8)*ce,.818+.212*dt]},ut=(dt,zt)=>{let kt=-1,Rt=1;for(let vt=0;vt<24;vt++){let At=(kt+Rt)/2;ct(dt,At,!0)[1]<Z(dt)+zt?kt=At:Rt=At}return(kt+Rt)/2},Tt=(dt,zt,kt,Rt,vt=12,At=0,Wt=1,ce=0)=>B(gs(Array.from({length:31},(he,Oe)=>Array.from({length:vt+1},(je,Be)=>{let qe=At+(Wt-At)*Oe/30,xn=dt(qe),Li=zt(qe),lh=Math.asin(xn)+(Math.asin(Li)-Math.asin(xn))*Be/vt,or=ct(qe,Math.sin(lh),kt);return[or[0]+ce,or[1],or[2]+ce*qe]})),[kt?1:-1,0,0]),Rt,ji);Tt(dt=>ut(dt,.002),()=>1,!0,e),Tt(()=>-1,dt=>ut(dt,-.002),!0,a),Tt(dt=>ut(dt,-.003),dt=>ut(dt,.003),!0,s,2,0,1,-.002),Tt(()=>-1,()=>1,!1,a,20),Tt(dt=>ut(dt,-.017+.01*(1-dt)),dt=>ut(dt,-.005),!0,[S.giroDer,S.giroIzq],3,.46,.985,.0012);let Vt=new si(.105,.046,.15,3,.018);Vt.translate(.69,1.116,.868),B(Vt,a,ji),B(sr({borde:Hi([[2,1.09],[1.905,1.08],[1.93,1.15],[2.006,1.205]],.012),salto:.004,canto:.012}),a,ji);let Ut=new Gn(1,40);Ut.scale(.084,.062,1),Ut.rotateY(-Math.PI/2-.08),Ut.translate(.5945,1.19,.912),B(Ut,new de({color:11450814,metalness:1,roughness:.04,side:He}),ji)}let K=[[.349,jn],...pe(Q.parabrisasArriba.slice(0,-1))],Y=-1.752;P({mapa:"arriba",borde:[...K.map(([C,U])=>[C-.004,U]),...lt.slice(1).map(([C,U])=>[C,U-.003]),[Y,.3],[Y,jn]],paso:.034,canto:0},e,void 0,!0),H(lt,.009,s,{mapa:"arriba",salto:8e-4,canto:0,paso:.03});let j=[...me,...pe(tn).slice(1),...pe(K).slice(1,-1),[.349,0]];P({mapa:"arriba",borde:j,salto:-.006,canto:0,paso:.028},o),P({mapa:"arriba",borde:[...j,[.378,0],[.374,.3],[.365,.56],...tn.slice(1,-1).map(([C,U])=>[C-.006,U-.03]),[.88,.69],[.935,.59],[.975,.47],[1,.32],[1.015,.15],[1.02,0]],salto:-.005,canto:0,paso:.024},s),H(pe(tn.filter(([C])=>C<.905)),.012,a,{mapa:"arriba",salto:.002,canto:.008}),H(K,.01,a,{mapa:"arriba",salto:.002,canto:.008});{let C=(U,Z,ct)=>{let ut=Array.from({length:9},(Vt,Ut)=>{let dt=Ut/8,zt=U[0]+(Z[0]-U[0])*dt+.02*Math.sin(Math.PI*dt),kt=U[1]+(Z[1]-U[1])*dt,Rt=Te("arriba",zt,Math.abs(kt));return new D(zt,Rt[1]+.008+ct*Math.sin(Math.PI*Math.min(1,dt*1.4)),kt)}),Tt=new Mt(new As(new ni(ut),24,.0075,6),s);y.add(Tt)};C([1.055,-.52],[1.065,.12],.012),C([1.07,.1],[.985,.62],.01)}for(let C of[1,-1]){let{x:U,cima:Z}=fs,ct=Zc,ut=10,Tt=[],Vt=[],Ut=new ni(U.map((Rt,vt)=>new D(Rt,Z[vt],0))),dt=70;for(let Rt=0;Rt<=dt;Rt++){let vt=Ut.getPointAt(Rt/dt),At=Math.min(1,Rt/5,(dt-Rt)/5),Wt=.017*(.35+.65*At),ce=.034*(.45+.55*At);for(let he=0;he<ut;he++){let Oe=he/ut*Math.PI*2,je=Math.cos(Oe),Be=Math.sin(Oe);Tt.push(vt.x,vt.y-ce/2+Math.sign(Be)*Math.abs(Be)**.7*ce/2,C*(ct(vt.x)+Math.sign(je)*Math.abs(je)**.8*Wt))}}for(let Rt=0;Rt<dt;Rt++)for(let vt=0;vt<ut;vt++){let At=Rt*ut+vt,Wt=Rt*ut+(vt+1)%ut;C>0?Vt.push(At,Wt,At+ut,Wt,Wt+ut,At+ut):Vt.push(At,At+ut,Wt,Wt,At+ut,Wt+ut)}let zt=Hn(Tt,new Array(Tt.length).fill(0),Vt);zt.computeVertexNormals();let kt=new Mt(zt,f);kt.castShadow=!0,y.add(kt);for(let[Rt,vt]of[[.088,-.215],[-1.43,-1.69]]){let At=[],Wt=[];for(let je=0;je<=14;je++){let Be=Rt+(vt-Rt)*je/14,qe=je/14,xn=Ut.points.length&&Je.clamp(qe,0,1),Li=Te("arriba",Be,ct(Be))[1]-.012,lh=jc(Be)-.012,or=Rt>-1?1-Je.smoothstep(xn,.55,1):Je.smoothstep(xn,0,.45),ed=Li+(Math.max(Li+.012,lh)-Li)*(Rt>-1,Math.max(.15,or));for(let[Jp,Kp]of[[Li,.024],[ed,.015],[ed,-.015],[Li,-.024]])At.push(Be,Jp,C*(ct(Be)+Kp))}for(let je=0;je<14;je++)for(let Be=0;Be<3;Be++){let qe=je*4+Be;Wt.push(qe,qe+1,qe+4,qe+1,qe+5,qe+4)}Wt.push(0,1,2,0,2,3);let he=56;Wt.push(he,he+2,he+1,he,he+3,he+2);let Oe=Hn(At,new Array(At.length).fill(0),Wt);Oe.computeVertexNormals(),y.add(new Mt(Oe,new de({color:1316376,roughness:.6,side:He})))}}{let C=Te("arriba",-1.6,0),U=new Mt(new Ye(.002,.0036,.221,8),s);U.position.set(-1.6655,1.703,0),U.rotation.z=.634,I("antena").add(U);let ct=new Mt(new cs(.03,20,12),a);ct.scale.set(1.5,.6,.75),ct.position.set(C[0]+.006,C[1]+.004,0),y.add(ct)}let Lt=[-1.79,1.6,0],Ft=I("maletera",y,Lt),yt=[Ft,Ft],Ht=[[gn,1.073],[5.42,1.076],...Q.nichoPlaca,..._e(Q.nichoPlaca2,C=>C>5.33&&C<5.59),[gn,.84]],te=_e(Q.stopArriba,C=>C>4.735),ae=[...Q.stop2Arriba,...Q.stop2Punta.slice(1),...Q.stop2Abajo.slice(1)],Ae=[..._e(Q.lunetaAbajo,C=>C<5.54),[gn,1.189]];z([...te,...ae.slice(1),...Q.portonLado.slice(1),...Q.portonAbajo.slice(1,-1).map(([C,U])=>[C,U+.003]),[gn,.573],[gn,.84],...pe(Ht).slice(1),[gn,1.189],...pe(Ae).slice(1)],{canto:.04,paso:.026},e,yt);{let C=Pi(Q.nichoPlaca,5),U=Q.nichoPlaca2.slice(1,-1),Z=[...C,...U,[gn,.84]],ct=Z.length,ut=C.length,Tt=dt=>{let[zt,kt]=Z[dt],Rt=.84+.048,vt=Je.clamp((kt-.84)/.24,0,1);return dt<ut?[zt+.05+.004*(1-vt),Rt+(1.066-Rt)*vt]:[Math.max(zt,5.374+.05*((zt-5.32)/.28)*(1-(zt-5.32)/.28)),Rt]},Vt=Array.from({length:12},(dt,zt)=>{let kt=zt/11,Rt=kt*kt*(3-2*kt);return Array.from({length:ct},(vt,At)=>{let Wt=Z[At],ce=Tt(At),he=Te("muro",Math.min(gn,Wt[0]+(ce[0]-Wt[0])*kt),Wt[1]+(ce[1]-Wt[1])*kt),Oe=Dn(...he);return[he[0]-Oe[0]*.034*Rt,he[1]-Oe[1]*.034*Rt,he[2]-Oe[2]*.034*Rt]})}),Ut=gs(Vt,[-1,0,0]);N(Ut,e,Ft,!0),N(_s(Ut),e,Ft,!0),P({borde:[...Array.from({length:ct-ut+1},(dt,zt)=>Tt(ut-1+zt)),[gn,1.066],Tt(0),Tt(Math.floor(ut/2))],salto:-.034,canto:0,paso:.03},e,yt),P({borde:[[5.285,1.077],[5.36,1.066],[gn,1.063],[gn,1.073],[5.42,1.076]],salto:-.036,canto:-.036},s,yt)}H([...Q.nichoPlaca.slice(0,1),[5.42,1.076],[gn,1.073]],.012,s,{salto:-.001,canto:.01},yt);let Kt=[...Q.lunetaLado,...Ae.slice(1),[gn,1.545],[5.3,1.542],[5,1.53],[4.75,1.512],[4.58,1.492]];P({borde:We(Kt,.002).map(([C,U])=>[C>5.59?ms(0):C,U]),salto:-.002,canto:0},l,yt);{let C=Q.lunetaLado.length+Ae.length-2,U=ct=>[...ct.slice(C+1),...ct.slice(0,C+1)],Z=ct=>ct.map(([ut,Tt],Vt)=>[Vt&&Vt<ct.length-1?ut:gn,Tt]);P({borde:[...Z(U(We(Kt,.002))),...pe(Z(U(We(Kt,.034))))],salto:-.001,canto:.02},a,yt)}{let C=new de({name:"desempanador",color:10103836,roughness:.7,emissive:5903370,emissiveIntensity:.2,transparent:!0,opacity:.4,depthWrite:!1}),U=Q.lunetaLado,Z={salto:-6e-4,canto:0,paso:.03},ct=Vt=>{for(let Ut of Vt)Ut.renderOrder=3},ut=Vt=>{let Ut=0;for(;Ut<U.length-2&&Vt<U[Ut+1][1];)Ut++;let[dt,zt]=[U[Ut],U[Ut+1]];return dt[0]+(zt[0]-dt[0])*(dt[1]-Vt)/(dt[1]-zt[1])+.062},Tt=[];for(let Vt=0;Vt<8;Vt++){let Ut=1.243+Vt*.033,dt=ut(Ut);Tt.push([dt,Ut]),ct(H(Array.from({length:13},(zt,kt)=>{let Rt=kt/12;return[dt+(gn-dt)*Rt,Ut+.01*Math.sin(Rt*Math.PI/2)]}),.0016,C,Z,yt))}ct(H(Tt,.003,C,Z,yt))}H([[-1.752,0],[-1.752,.12],[-1.752,.25],[-1.752,.36],[-1.752,.44]],.004,s,{mapa:"arriba",salto:.0032,canto:0,paso:.02});{let C=vt=>new ni(vt.map(At=>new D(...At)),!1,"centripetal"),U=Te("muro",4.475,1.4615),Z=[0,.12,.25,.36,.44].map(vt=>Te("arriba",-1.754,vt)),ct=[Et.at(-1),[4.454,1.53],[4.462,1.498]].map(([vt,At])=>Te("muro",vt+.002,At)),ut=C([...Z,...ct,U]),Tt=C([[-2.096,1.569,0],[-2.09,1.568,.14],[-2.068,1.565,.27],[-2.03,1.56,.38],[-1.976,1.5515,.462],[-1.93,1.518,.5],[-1.88,1.48,.535],[U[0]-.004,U[1],U[2]+.001]]),Vt=C([[-1.93,1.522,0],[-1.92,1.518,.16],[-1.9,1.508,.3],[-1.872,1.494,.4],[-1.85,1.482,.47],[-1.835,1.474,.515],[U[0],U[1]-.002,U[2]-.006]]),Ut=.8,dt=48,zt=[];for(let vt=0;vt<=dt;vt++){let At=vt/dt,Wt=ut.getPointAt(At),ce=Tt.getPointAt(At).lerp(Wt,1-Ut),he=Vt.getPointAt(At),Oe=1-Je.smoothstep(At,.86,1),je=.017*Oe+.001,Be=[];for(let qe=0;qe<=10;qe++){let xn=qe/10,Li=Wt.clone().lerp(ce,xn);Li.y+=.012*Math.sin(Math.PI*xn)*Oe*(1-At)+.0012*(1-xn),Be.push(q(Li))}for(let qe=1;qe<=4;qe++){let xn=qe/4;Be.push([ce.x-.0035*Math.sin(Math.PI*xn)*Oe,ce.y-je*xn,ce.z])}for(let qe=1;qe<=7;qe++){let xn=qe/7;Be.push([ce.x+(he.x-ce.x)*xn,ce.y-je+(he.y-ce.y+je)*xn,ce.z+(he.z-ce.z)*xn])}zt.push(Be)}let kt=gs(zt,[0,1,0]);{if(kt.getAttribute("normal").getY(5)<0){let At=kt.getIndex();for(let Wt=0;Wt<At.count;Wt+=3){let ce=At.getX(Wt+1);At.setX(Wt+1,At.getX(Wt+2)),At.setX(Wt+2,ce)}kt.computeVertexNormals()}for(let At=0;At<zt[0].length;At++){let Wt=kt.getAttribute("normal"),ce=Math.hypot(Wt.getX(At),Wt.getY(At))||1;Wt.setXYZ(At,Wt.getX(At)/ce,Wt.getY(At)/ce,0)}}N(kt,e,Ft,!0),N(_s(kt),e,Ft,!0);let Rt=new vn(.034,.02,.27);Rt.rotateZ(-.38),Rt.translate(-2,1.548,0),N(Rt,S.tercera,Ft),T.tercera=[[-2.018,1.546,0]];for(let vt=-4;vt<5;vt++){let At=new vn(.0346,.0204,.0022);At.rotateZ(-.38),At.translate(-2.0002,1.548,vt*.0295),N(At,a,Ft)}}{let C=Te("muro",ms(.03),1.245),U=Te("muro",ms(.32),1.272),Z=(Tt,Vt,Ut)=>new D(Tt[0]-Ut,Tt[1],Vt),ct=new As(new ni([Z(C,.035,.028),Z(Te("muro",ms(.1),1.262),-.09,.03),Z(U,-.325,.014)]),24,.0095,8);N(ct,s,Ft);let ut=new cs(.024,20,14);ut.scale(1,.9,1.1),ut.translate(C[0]-.018,1.247,.035),N(ut,s,Ft)}i&&Ve(ms(0),1.146,.006,.93,Ft,e);{let C=Te("muro",gn,.985),U=$c("placa_trasera",n,t);U.rotation.set(.07,-Math.PI/2,0,"YXZ"),U.position.set(C[0]+.026-Lt[0],.985-Lt[1],0),Ft.add(U)}let Se=(C,[U,Z],ct)=>{let ut=Te("muro",U,Z),Tt=Dn(...ut);C.position.set(ut[0]+Tt[0]*.004-Ft.position.x,Z-Ft.position.y,ct*(ut[2]+Tt[2]*.004)),Ft.add(C),C.lookAt(C.getWorldPosition(new D).add(new D(Tt[0],Tt[1],Tt[2]*ct)))};if(P({borde:[[4.965,.64],[4.955,.99],[4.985,1.15],[gn,1.15],[gn,.62],[5.05,.62]],salto:-.06,canto:-.03,paso:.05},n,yt,!0),Ft.updateMatrixWorld(!0),i){let[C,U]=Q.letras,[Z,ct]=Q.version;Se(Wi("TOYOTA",.17,.026,{letra:"800"}),k(C,U),-1),Se(Wi("RAV4",.152,.03),k(Z,ct),1)}let en=(C,U)=>.004+.018*Je.smoothstep(U,1.06,1.14)*Je.smoothstep(-C,1.6,1.8)*(1-Je.smoothstep(-C,2.16,2.26)),Xe=(C,U,Z)=>P({borde:We(C,.003),salto:en,canto:.03,paso:.022,relieve:Nn(.008,.016),anillos:[.003,.008,.016]},U,Z),Ge=[...pe(Q.stopAbajo),...Q.stopArriba.slice(1)];P({borde:We(Ge,-.012),salto:-.014,canto:0},s),P({borde:We(ae,-.012),salto:-.014,canto:0},s,yt);let dn=S.cola.clone(),Jt=S.freno.clone();dn.userData={},Jt.userData={},Xe(Ge,dn),Xe(ae,dn,yt);let fn=(C,U,Z)=>P({borde:We(Hi(C.slice(0,-1),.007),.002),salto:(ct,ut)=>en(ct,ut)+.007,canto:.004,paso:.02,relieve:Nn(.0025,.006),anillos:[.003,.006]},U,Z);fn(Q.frenoF,S.freno),fn(Q.ambarT,[S.giroDer,S.giroIzq]),fn(Q.frenoD,Jt,yt),fn(Q.reversa,S.reversa,yt),T.freno=[pt(Q.frenoF)],T.cola=[pt(Q.frenoF)],T.reversa=[pt(Q.reversa)],T.giro=[pt(Q.ambar),pt(Q.ambarT)];let Ne=nh(d,M,s,i),$i=Np(g,s);Sn(Ne);let _n=[],ar=new de({color:10791340,metalness:.4,roughness:.5}),mi=new de({color:658188,roughness:1,side:He});for(let[C,U]of[[er,1],[er,-1],[-er,1],[-er,-1]]){let Z=new Mt(new Ye(.502,.502,.232,48,1,!0,Math.PI*.5,Math.PI),mi);Z.rotation.x=Math.PI/2,Z.position.set(C,ps,U*.712),y.add(Z);let ct=new Mt(new Gn(.502,48,0,Math.PI),mi);ct.position.set(C,ps,U*.596),y.add(ct);let ut=I(`rueda_${C>0?"d":"t"}${U>0?"d":"i"}`,y,[C,ps,U*gp]),Tt=new Re,Vt=Ne.clone();U<0&&(Vt.rotation.y=Math.PI);let Ut=new Re,dt=Bp(ar,s,C>0),zt=$i.clone();dt.rotation.z=C>0?.42:Math.PI-.18,dt.scale.z=U,zt.name="neumatico",Ut.name="quieto",Ut.add(zt,dt),Ut.updateMatrix=()=>{Ut.rotation.z=-Tt.rotation.z,cn.prototype.updateMatrix.call(Ut)},Tt.add(Vt,Ut),ut.add(Tt),_n.push(Tt)}let{volante:Qi,cinturon:Le}=vp(I("interior")),hn=[];y.traverse(C=>{C instanceof Mt||hn.push(C)});for(let C of hn)Sn(C);let Wn=y.children.filter(C=>C instanceof Mt),Ke=Wn.filter(C=>[S.baja,S.alta,S.dia,S.giroDer,S.giroIzq,S.posicion].includes(C.material)),ln=Mt.prototype.raycast;for(let C of Wn)(C.material===v||C.material===E)&&(C.raycast=()=>{}),C.material===b&&(C.raycast=(U,Z)=>{let ct=[],ut=[];if(ln.call(C,U,ct),!!ct.length){for(let Tt of Ke)ln.call(Tt,U,ut);ut.sort((Tt,Vt)=>Tt.distance-Vt.distance);for(let Tt of ct){let Vt=ut.find(Ut=>Ut.distance>Tt.distance-.01&&Ut.distance<Tt.distance+.16);Z.push(Vt?{...Vt,distance:Tt.distance}:Tt)}}});let Tn=Math.PI;return{raiz:y,ruedas:_n,luces:S,focos:T,cinturon:Le,pintura:e,volante:Qi,mica:b,materiales:{plastico:n,negro:s,goma:g,aluminio:f,disco:M,cromo:u,plata:m,aro:d},puertas:{puerta_dd:{nodo:pi.puerta_dd,eje:"y",abierta:Tn*.33},puerta_di:{nodo:pi.puerta_di,eje:"y",abierta:-Tn*.33},puerta_td:{nodo:pi.puerta_td,eje:"y",abierta:Tn*.35},puerta_ti:{nodo:pi.puerta_ti,eje:"y",abierta:-Tn*.35},maletera:{nodo:Ft,eje:"z",abierta:-Tn*.43},cofre:{nodo:Zt,eje:"z",abierta:Tn*.28}}}}function sn(i,t,[e,n,s],r,a=.004){let o=new Mt(new si(e,n,s,2,Math.min(a,e*.45,n*.45,s*.45)),t);return o.position.set(...r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function xs(i,t,e,n,s,r=s){let a=new D(...e),o=new D(...n),l=o.clone().sub(a),c=l.clone().normalize(),h=Math.abs(c.y)>.95?new D(1,0,0):new D(0,1,0).cross(c).normalize(),u=c.clone().cross(h).normalize(),f=sn(i,t,[r,s,l.length()],[0,0,0]);return h.copy(u).cross(c).normalize(),f.quaternion.setFromRotationMatrix(new Ue().makeBasis(h,u,c)),f.position.copy(a.add(o).multiplyScalar(.5)),f}function Un(i,t,e,n,s,r=s,a=24){let o=new D(...e),l=new D(...n),c=l.clone().sub(o),h=new Mt(new Ye(r,s,c.length(),a),t);return h.quaternion.setFromUnitVectors(new D(0,1,0),c.normalize()),h.position.copy(o.add(l).multiplyScalar(.5)),h.castShadow=h.receiveShadow=!0,i.add(h),h}var sh=new de({color:2566186,roughness:.92}),Ze=new de({color:1250326,metalness:.35,roughness:.5});var zp={x:[-.33,-1.33],largo:1.27};function tM(i){let t=new Re,{aluminio:e,negro:n,disco:s}=i.materiales;t.name="barras_techo";let r=a=>{let o=new Xn;return o.moveTo(.04*a,0),o.bezierCurveTo(.04*a,.016*a,.01,.017*a,-.005,.0145*a),o.lineTo(-.04*a,.001),o.lineTo(-.04*a,-.003),o.lineTo(-.01,-.0105*a),o.bezierCurveTo(.012,-.014*a,.04*a,-.013*a,.04*a,0),o};for(let a of zp.x){let o=jc(a)+.06,l=Zc(a),c=zp.largo,h=new Mt(new Si(r(1),{depth:c,bevelEnabled:!1,curveSegments:10}).translate(0,0,-c/2),e);h.position.set(a,o,0),h.castShadow=!0,t.add(h),sn(t,n,[.012,.002,c-.02],[a+.008,o+.0155,0],5e-4);for(let u of[1,-1]){let f=new Mt(new Si(r(1.05),{depth:.016,bevelEnabled:!0,bevelSize:.0015,bevelThickness:.004,bevelSegments:2,curveSegments:10}).translate(0,0,-.008),n);f.position.set(a,o,u*(c/2+.004)),t.add(f),sn(t,Ze,[.092,.044,.078],[a,o-.03,u*l],.014),sn(t,Ze,[.07,.062,.016],[a,o-.066,u*(l+.028)],.006),sn(t,Ze,[.06,.05,.014],[a,o-.066,u*(l-.028)],.006),Un(t,s,[a-.018,o-.032,u*(l+.034)],[a-.018,o-.032,u*(l+.041)],.0085)}}Sn(t),i.raiz.add(t)}function eM(i,t,e){let{cromo:n,plastico:s,negro:r,plata:a}=i.materiales,o=new Re;o.name="frente_custom",a.color.copy(s.color),a.metalness=0,a.roughness=s.roughness,((u,f)=>{let d=sr({borde:u,salto:.004,canto:.02,paso:.012,relieve:Nn(.014,.008),anillos:[.002,.005,.008]});o.add(new Mt(d,f),new Mt(_s(d),f))})([[-.0026,.59],[.1,.591],[.2,.594],[.29,.599],[.322,.606],[.326,.6],[.3,.582],[.2,.572],[.1,.568],[-.0026,.567]],n);let c=Te("muro",.001,.49)[0];sn(o,s,[.03,.07,.56],[c+.004,.524,0],.008),sn(o,r,[.03,.1,.2],[c+.005,.485,0],.006);let h=$c("placa_delantera",s,e);if(h.rotation.y=Math.PI/2,h.position.set(c+.03,.487,0),Sn(h),t){let u=Te("muro",.366,.556),f=Dn(...u),d=Wi("RAV4",.118,.024,{relleno:"#b9a98c"});d.position.set(u[0]+f[0]*.006,u[1],-u[2]-f[2]*.006),d.lookAt(d.position.clone().add(new D(f[0],f[1],-f[2]))),o.add(d)}Sn(o),i.raiz.add(o,h)}function nM(i){i.raiz.getObjectByName("antena").visible=!1;let t=-1.545,e=.165,n=Array.from({length:15},(r,a)=>{let o=a/14,l=.066*Math.sin(Math.PI/2*Math.min(1,o/.8))**1.6*(o>.8?1-((o-.8)/.2)**2*.95:1),c=.034*Math.sin(Math.PI*Math.min(.97,.06+o*.8))**.7;return Array.from({length:13},(h,u)=>{let f=u/12*Math.PI,d=Math.cos(f),m=t-e*o,x=Math.sign(d)*Math.abs(d)**1.9*c;return[m-.012*Math.sin(f)**2*o,Te("arriba",m,Math.abs(x))[1]-.003+Math.sin(f)**1.3*(l+.004),x]})}),s=new Mt(gs(n,[0,1,0]),new En({color:723982,roughness:.3,clearcoat:1,side:He}));s.name="aleta",s.castShadow=!0,i.raiz.add(s)}function iM(i){let t=new Re;t.name="loderas";for(let e of[1,-1])for(let[n,s,r,a]of[[.868,.255,.19,.1],[-1.8,.325,.215,.1]])sn(t,i.materiales.negro,[.01,r,.185],[n,s,e*.785],.004).rotation.z=-a;Sn(t),i.raiz.add(t)}function sM(i){let t=i.puertas.maletera.nodo,e=(n,s,r,a,o)=>{let l=Te("muro",s,r),c=Dn(...l);n.position.set(l[0]+c[0]*o,l[1]+c[1]*o,a*(l[2]+c[2]*o)).sub(t.position),t.add(n),n.rotation.set(Math.atan2(c[1],Math.hypot(c[0],c[2]))*-1,Math.atan2(c[0],c[2]*a),0,"YXZ")};e(Wi("TRD",.088,.022),5.14,.842,1,.004),e(Wi("MAXXIS",.085,.015,{relleno:"#f0501e",contorno:null}),5.055,1.226,-1,.004)}var rM=.2;function aM(i){let t=Pi(Po.parabrisasLado,3),e=h=>{let u=0;for(;u<t.length-2&&h>t[u+1][0];)u++;let[f,d]=[t[u],t[u+1]];return f[1]+(d[1]-f[1])*Math.min(1,Math.max(0,(h-f[0])/(d[0]-f[0])))},n=(h,u)=>{let f=[[h,u(h)]];for(let d=0,m=Te("arriba",h,u(h));d<rM;){h+=.004;let x=Te("arriba",h,u(h));d+=Math.hypot(x[0]-m[0],x[1]-m[1],x[2]-m[2]),m=x,f.push([h,u(h)])}return f},s=Array.from({length:13},(h,u)=>{let f=-.0026+.5966*(u/12);return[.349-.036*f*f,f]}),r=n(t[0][0],e),a=s.slice(0,-1).map(([h,u])=>n(h,()=>u).at(-1)).reverse(),o=sr({mapa:"arriba",borde:[...s,...r.slice(1),...a],salto:-.0078,canto:0,paso:.024}),l=new de({color:460810,roughness:.9,side:He}),c=new Re;c.name="tapasol",c.add(new Mt(o,l),new Mt(_s(o),l)),i.raiz.add(c)}function Vp(i,t,e){aM(i),tM(i),eM(i,t,e),nM(i),iM(i),t&&sM(i)}var oM={alto:.79,entre:.205,adelante:2.224,caja:.652};function Gp(i,t){let{negro:e,disco:n,aluminio:s}=i.materiales,r=(y,I,N)=>new En({color:N,emissive:y,emissiveIntensity:0,metalness:.35,roughness:.22,clearcoat:1,clearcoatRoughness:.05,userData:{brillo:I}}),a=i.luces.auxiliar=r(16773312,4,14270514),o=i.luces.auxiliarBorde=r(16760870,1.7,11045392),l=i.luces.auxiliarFondo=r(16751616,1.3,11045392),c=i.luces.barra=r(16766490,1.3,14071836),h=new Re;h.name="faros_auxiliares",i.raiz.add(h);let{alto:u,entre:f,adelante:d,caja:m}=oM,x=Te("muro",.001,m)[0]-.05,p=2.248,g=new Xn([[-.33,.036],[.33,.036],[.326,-.016],[.3,-.036],[-.3,-.036],[-.326,-.016]].map(([y,I])=>new ot(y,I))),M=new Mt(new Si(g,{depth:p-x-.006,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2}).rotateY(Math.PI/2),Ze);M.position.set(x,m,0),M.castShadow=!0,h.add(M),sn(h,e,[.006,.03,.52],[p-.001,m-.004,0],.002);for(let y of[1,-1]){for(let I=0;I<3;I++)sn(h,c,[.007,.015,.0775],[p+5e-4,m-.004,y*(.046+I*.08)],.003);Un(h,n,[p-.004,m+.02,y*.295],[p+.001,m+.02,y*.295],.006,.006,6)}let b=new Re,v=.083;b.add(Cn([[5e-4,-.078],[.04,-.078],[.047,-.07],[.052,-.046],[.072,-.03],[v-.002,-.014],[v,-.004],[v,.016],[v-.003,.021],[.0735,.021],[.0715,.01]],Ze,64));for(let[y,I]of[[-.07,.058],[-.06,.064],[-.05,.069],[-.04,.074]])b.add(Cn([[.04,y-.002],[I,y-.002],[I,y+.002],[.04,y+.002]],Ze,48));for(let y=0;y<9;y++){let I=Math.PI*(.5+(y-4)*.083),N=sn(b,Ze,[.0065,.0175,.05],[Math.cos(I)*(v+.001),Math.sin(I)*(v+.001),.008],.002);N.rotation.z=I}let E=new Mt(new Ye(v+.001,v+.001,.03,48,1,!0,Math.PI*.62,Math.PI*.76).rotateX(Math.PI/2),new de({color:1250326,metalness:.35,roughness:.5,side:He}));E.rotation.z=Math.PI,E.position.z=.03,b.add(E);let w=[[-.03,.064],[-.02,.0705],[.02,.0705],[.03,.064],[.056,.044],[.0695,.018],[.0695,-.022],[.052,-.05],[.03,-.06],[.022,-.044],[-.022,-.044],[-.03,-.06],[-.052,-.05],[-.0695,-.022],[-.0695,.018],[-.056,.044]].map(([y,I])=>new ot(y,I)),_=w.map(y=>y.clone().multiplyScalar(.83)),S=new Xn(w);S.holes.push(new Xs(_)),b.add(new Mt(new zr(new Xn(_)).translate(0,0,.012),l)),b.add(new Mt(new Gn(.0735,48).translate(0,0,.0105),e),new Mt(new zr(S).translate(0,0,.012),o));for(let[y,I]of[[-.0345,[.032,0,-.032]],[0,[.052,.0205,-.011,-.04]],[.0345,[.032,0,-.032]]])for(let N of I){let P=Cn([[.0166,.0185],[.013,.0148],[.007,.013],[5e-4,.0128]],a,28);P.position.set(y,N,0),b.add(P);let B=Cn([[.0055,.0135],[.0042,.017],[5e-4,.0185]],a,12);B.position.set(y,N,0),b.add(B)}let T=new Xn([[-.026,-.072],[-.023,-.056],[0,-.049],[.023,-.056],[.026,-.072],[0,-.08]].map(([y,I])=>new ot(y,I)));b.add(new Mt(new Si(T,{depth:.008,bevelEnabled:!0,bevelSize:.001,bevelThickness:.001,bevelSegments:1}).translate(0,0,.014),Ze));for(let y of[1,-1])sn(b,n,[.004,.112,.03],[y*.0915,-.045,-.012],.0015),Un(b,n,[y*.082,0,-.012],[y*.1,0,-.012],.0085,.0085,6),Un(b,s,[y*.09,-.03,-.012],[y*.0965,-.03,-.012],.005,.005,6);sn(b,n,[.187,.004,.03],[0,-.1,-.012],.0015),Un(b,n,[0,-.104,-.012],[0,-.09,-.012],.009,.009,6),Sn(b);for(let y of[-f,0,f]){let I=b.clone();if(I.rotation.y=Math.PI/2,I.position.set(d,u,y),h.add(I),t){let N=Wi("J4T",.02,.009,{relleno:"#e9edef",contorno:null});N.position.set(0,-.0655,.0245),I.add(N)}}i.focos.auxiliar=[[d+.02,u,0],[d+.02,u,f]],i.focos.auxiliarBorde=i.focos.auxiliar,i.focos.barra=[.046,.126,.206].map(y=>[p,m,y]),Sn(h)}var fi={radio:.3687,medio:.1205,hundido:.021},Io=.0095,kp=34,lM=[{alto:Io,filas:[[.0035,.02,.56],[.016,.24,.8],[.03,.08,.66]]},{alto:Io,filas:[[.036,.44,.98],[.05,.2,.78],[.065,.4,1]]},{alto:Io,afina:.0035,filas:[[.0715,0,.38],[.085,.09,.47],[.098,.04,.44],[.108,.04,.44],[.118,.06,.42],[.13,.02,.4],[.144,.14,.34]]},{alto:Io,afina:.0035,filas:[[.0715,.5,.88],[.085,.59,.97],[.098,.54,.94],[.108,.56,.92],[.118,.6,.88]]},{alto:.0026,filas:[[.123,.56,.92],[.136,.44,.74],[.148,.6,.94],[.16,.7,.8]]}];function rh(i,t=!0){let e=new Re,{radio:n,medio:s}=fi,r=n-Io,a=t?Qu(n,n-fi.hundido):b=>b,o=new ni([[r,0],[r-6e-4,.045],[r-.003,.08],[r-.01,.102],[r-.023,.114],[r-.042,.1195],[r-.07,s-.0015],[r-.095,.12],[Eo+.02,.112],[Eo,.098]].map(([b,v])=>new D(b,v,0)),!1,"centripetal"),l=o.getLength(),c=b=>o.getPointAt(Math.min(1,b/l)),h=(b,v,E,w)=>{let _=c(b),S=o.getTangentAt(Math.min(1,b/l)),T=S.y,y=-S.x,I=_.x+T*E,N=1+(t?.05*Je.smoothstep(-Math.sin(v)*I,.25,n):0);return[[Math.cos(v)*I,a(Math.sin(v)*I),w*(_.y+y*E)*N],[Math.cos(v)*T,Math.sin(v)*T,w*y]]},u=Array.from({length:45},(b,v)=>{let E=o.getPointAt(v/44);return[E.x,E.y]});e.add(Cn([...[...u].reverse().map(([b,v])=>[b,-v]),...u.slice(1)],i,136));let f=(b,v)=>Cn([[b+.003,v-.001],[b,v+.0022],[b-.003,v-.001]],i,120);{let b=c(.19),v=f(b.x,b.y);e.add(v);let E=v.clone();E.rotation.y=Math.PI,e.add(E)}for(let b of e.children){b.updateMatrix(),b.geometry=b.geometry.clone().applyMatrix4(b.matrix),b.rotation.set(0,0,0);let v=b.geometry.getAttribute("position");for(let E=0;E<v.count;E++){let w=v.getY(E);v.setZ(E,v.getZ(E)*(1+(t?.05*Je.smoothstep(-w,.25,n):0))),v.setY(E,a(w))}}let d=[],m=[],x=[],p=(b,v)=>{let E=d.length/3,w=new D(...b[1]).sub(new D(...b[0])),_=new D(...b[3]).sub(new D(...b[0])),S=w.cross(_),T=Array.isArray(v[0]),y=T?v[0]:v,I=S.x*y[0]+S.y*y[1]+S.z*y[2]>=0;S.normalize().multiplyScalar(I?1:-1),b.forEach((N,P)=>{d.push(...N),m.push(...T?v[P]:[S.x,S.y,S.z])}),x.push(...(I?[0,1,2,0,2,3]:[0,2,1,0,3,2]).map(N=>N+E))},g=Math.PI*2/kp;for(let b=0;b<kp;b++)for(let v of[1,-1])for(let{filas:E,alto:w,afina:_=w}of lM){let S=k=>(b+v*k+(v>0?0:.42))*g,T=E[0][0],y=E.at(-1)[0],I=k=>w+(_-w)*Je.smoothstep(k,Math.max(T,.095),y),N=.0018/(r*g),P=E.map(([k,O,H])=>[h(k,S(O+N),I(k),v),h(k,S(H-N),I(k),v)]),B=E.map(([k,O,H])=>[h(k,S(O),-.001,v),h(k,S(H),-.001,v)]),z=(k,O)=>[-Math.sin(S(k))*O*v,Math.cos(S(k))*O*v,0];for(let k=0;k<E.length-1;k++){let[O,H]=P[k],[W,$]=P[k+1],[J,st]=B[k],[ft,X]=B[k+1];p([O[0],H[0],$[0],W[0]],[O[1],H[1],$[1],W[1]]),p([O[0],W[0],ft[0],J[0]],z(E[k][1],-1)),p([H[0],$[0],X[0],st[0]],z(E[k][2],1))}for(let[k,O]of[[0,-1],[E.length-1,1]]){let H=o.getTangentAt(Math.min(1,E[k][0]/l)),W=S((E[k][1]+E[k][2])/2);p([P[k][0][0],P[k][1][0],B[k][1][0],B[k][0][0]],[Math.cos(W)*H.x*O,Math.sin(W)*H.x*O,v*H.y*O])}}let M=new Mt(Hn(d,m,x),i);return M.castShadow=!0,e.add(M),e}var Hp={alto:.995,aire:.04,inclina:.1,brazo:.515,giro:.6,abre:Math.PI*.72};function Wp(i,t){let{negro:e,aro:n,disco:s,plastico:r}=i.materiales,{alto:a,aire:o,inclina:l,brazo:c,giro:h}=Hp,u=Math.tan(l),f=(fi.medio+.003)/Math.cos(l),d=0;for(let P=a-fi.radio;P<=a+fi.radio;P+=.02)d=Math.min(d,Te("muro",ms(0),P)[0]-(P>1.2?.03:0)-o-f-(P-a)*u);let m=P=>d+f+(P-a)*u,x=-2.432,p=new Re;p.name="porta_llanta",p.position.set(x,0,h);let g=new Re;g.position.copy(p.position).negate(),p.add(g);let M=new Re;M.name="llanta_trasera",M.add(...nh(n,s,e,t,!0).children,...rh(sh,!1).children),Sn(M),M.rotation.set(0,-Math.PI/2,0),M.rotation.order="ZYX",M.rotation.z=-l,M.position.set(d,a,0),g.add(M);let b=new Re,v=P=>m(P)+.015;g.add(b),xs(b,Ze,[x,c,h],[x,c,.13],.052),xs(b,Ze,[x,c-.004,.145],[x+.012,c+.056,.005],.052),xs(b,Ze,[v(.56),.545,0],[v(1.075),1.075,0],.022,.06),xs(b,Ze,[x+.004,c+.03,.36],[v(.76),.765,.006],.036);for(let[P,B]of[[.36,c+.036],[.145,c+.008]])sn(b,Ze,[.058,.05,.07],[x,B,P]);let E=new Re;E.position.set(d,a,0),E.rotation.z=-l,b.add(E),sn(E,Ze,[.012,.13,.13],[fi.medio+.006,0,0],.005),Un(E,Ze,[fi.medio+.01,0,0],[-.04,0,0],.046),Un(E,Ze,[-.036,0,0],[-.0475,0,0],.064,.064,40);for(let P of[.9,2.24,4.04,5.38])Un(E,Ze,[fi.medio,Math.sin(P)*.055,Math.cos(P)*.055],[-.02,Math.sin(P)*.045,Math.cos(P)*.045],.007,.007,8);Un(b,Ze,[x,c-.062,h],[x,c+.058,h],.034),Un(b,s,[x,c+.058,h],[x,c+.066,h],.017),sn(b,Ze,[.035,.03,.085],[x-.03,c-.022,.445]),Un(b,s,[x-.052,c-.02,.47],[x-.052,c-.02,.385],.0065,.0065,10),Un(b,s,[x-.052,c-.04,.385],[x-.052,c+.004,.385],.0045,.0045,10);let w=i.raiz.getObjectByName("placa_trasera"),_=.455,S=.695,T=x-.05;g.add(w),w.rotation.set(0,-Math.PI/2,0),w.position.set(T,S,_),sn(b,r,[.012,.196,.34],[T+.011,S-.004,_],.005),sn(b,r,[.022,.016,.2],[T-.002,S+.1,_]),sn(b,e,[.034,.024,.06],[T-.01,S+.106,_]);for(let P of[-.07,.07])xs(b,Ze,[x,c+.02,_+P],[T+.022,S+.04,_+P],.03,.008);Sn(b),Sn(E);let y=new Re;y.name="tiro";let I=new de({color:5911844,roughness:.95});xs(y,Ze,[-2.03,.398,-.52],[-2.03,.398,.56],.055),xs(y,Ze,[-2.04,.372,0],[-2.335,.372,0],.064),sn(y,Ze,[.016,.08,.08],[-2.328,.372,0]),sn(y,I,[.004,.05,.05],[-2.3365,.372,0],.001),xs(y,Ze,[-2.04,.392,.545],[x-.012,.432,.545],.048,.04),sn(y,Ze,[.085,.014,.12],[x,c-.069,h-.022]);for(let P of[-.2,.2])Un(y,Ze,[-2.31,.35,P*.25],[-2.06,.39,P],.007,.007,8);Sn(y),i.raiz.add(y,p);let N=i.puertas.maletera;p.updateMatrix=()=>{let P=Je.clamp(N.nodo.rotation[N.eje]/N.abierta,0,1);p.rotation.y=Hp.abre*(1-(1-P)**4),cn.prototype.updateMatrix.call(p)},i.raiz.updateMatrixWorld(!0)}var Xp={afuera:.025,levante:.02};function qp(i){let{disco:t,negro:e}=i.materiales,n=rh(sh);Sn(n),n.name="neumatico";let s=fi.radio-fi.hundido,r=s-ps+Xp.levante;i.raiz.position.y=r;for(let o of Object.values(i.focos))for(let l of o)l[1]+=r;let a=new En({color:13112335,roughness:.4,clearcoat:.6});for(let o of i.ruedas){let l=o.parent,c=Math.sign(l.position.z),h=o.getObjectByName("quieto"),u=h.getObjectByName("neumatico");l.position.y=s-r,l.position.z+=c*Xp.afuera,h.remove(u),h.add(n.clone());for(let d of h.getObjectByName("mordaza").children)d.material!==e&&(d.material=a);let f=new Mt(new Ye(.078,.078,.14,40).rotateX(Math.PI/2),t);f.name="separador",f.position.z=-c*.105,o.add(f)}}function Yp(i={}){var n;let t=ih(i),e=(n=i.marcas)!=null?n:!0;return Gp(t,e),Wp(t,e),Vp(t,e,i.placa),qp(t),t.raiz.updateMatrixWorld(!0),t}var cM={estandar:ih,custom:Yp},Zp=(i="estandar",t={})=>cM[i](t);var hM="custom",jp=()=>Zp(hM,{marcas:!0});var uM={baja:"luz_baja",alta:"luz_alta",dia:"luz_dia",posicion:"luz_posicion",cola:"luz_posicion",niebla:"luz_niebla",giroIzq:"direccional",giroDer:"direccional",freno:"freno",tercera:"freno",reversa:"marcha"},ah=["puerta_di","puerta_dd","puerta_ti","puerta_td","maletera","cofre"],td=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches,oh=class{modelo;render;escena=new Dr;camara=new wn(26,1,.1,60);control;abre={};meta={};brillo={};quiere={};giro={izq:!1,der:!1};km=0;metaGuia=0;guia=0;rueda=0;viaje=null;pedido=0;antes=0;halos={};lampara={};haces=[];ambiente=1;medir;suelto=!1;aLaVista=!0;regreso=0;pausaAuto=!1;dormido=!1;via=null;piso=null;vestido="";cuadros=0;ojo;ultimo={};muestra={};reloj=0;rotulos=[];mensajes;constructor(t,e,n,{fija:s=!1,tocable:r=!0,vista:a="inicio",mensajes:o=null,nitidez:l=1}={}){this.fija=s,this.actual=a,this.mensajes=o;let c=this.render=new zc({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.setPixelRatio(l),c.toneMapping=io,c.toneMappingExposure=1,c.shadowMap.enabled=!0,c.shadowMap.type=Zs,c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!0,this.estudio(),this.modelo=jp(),this.escena.add(this.modelo.raiz),this.luces();for(let f of ah)this.abre[f]=this.meta[f]=0;for(let f of Object.keys(this.modelo.luces))this.brillo[f]=this.quiere[f]=0;let h=this.control=new Hc(this.camara,t);h.enablePan=!1,h.enableDamping=td(),h.dampingFactor=.08,h.minDistance=4.5,h.maxDistance=16,h.maxPolarAngle=Math.PI/2-.03,h.target.set(..._o(a)),h.rotateSpeed=.7,h.enabled=!0,t.style.touchAction="none",t.addEventListener("wheel",this.ruedita,{capture:!0}),h.addEventListener("change",this.pintar),h.addEventListener("start",()=>{this.viaje=null,clearTimeout(this.regreso),this.pausaAuto=!0}),h.addEventListener("end",()=>{clearTimeout(this.regreso),this.regreso=window.setTimeout(()=>{this.pausaAuto=!1,this.seguir(this.auto?"auto":this.actual)},12e3)}),this.camara.position.copy(this.lugar(a)),h.update();let u=null;if(r&&(t.addEventListener("pointerdown",f=>{u=[f.clientX,f.clientY]}),t.addEventListener("pointerup",f=>{let d=u&&Math.hypot(f.clientX-u[0],f.clientY-u[1])<6?this.tocada(f):null;u=null,d&&n(d)}),t.addEventListener("pointermove",f=>{f.pointerType==="mouse"&&!f.buttons&&(t.style.cursor=this.tocada(f)?"pointer":s?"":"grab")})),this.medir=new ResizeObserver(()=>{let f=t.clientWidth,d=t.clientHeight;!f||!d||(c.setSize(f,d,!1),this.camara.aspect=f/d,this.camara.setViewOffset(f,d,f*.055,-d*.005,f,d),this.camara.fov=this.campo(this.actual),this.camara.updateProjectionMatrix(),this.pintar())}),this.medir.observe(t),this.ojo=new IntersectionObserver(([f])=>{this.aLaVista=f.isIntersecting,this.pintar()}),this.ojo.observe(t),e)for(let[f,d,m,x,p]of[["puerta_di","Conductor",.1,1.25,-1],["puerta_dd","Copiloto",.1,1.25,1],["puerta_ti","Atr\xE1s izquierda",-.9,1.25,-1],["puerta_td","Atr\xE1s derecha",-.9,1.25,1],["maletera","Maletera",-2.25,1,0]]){let g=document.createElement("span"),M=document.createElement("b"),b=document.createElement("i");M.textContent=d,g.append(M,b),g.hidden=!0,e.append(g),r&&g.addEventListener("click",()=>n(f));let v=new cn,E=this.modelo.puertas[f].nodo;v.position.set(m,x,p).sub(E.position),E.add(v),this.rotulos.push({nodo:g,estado:b,parte:f,en:v,lado:f==="maletera"?new D(-2.3,1,1.45):new D(m,1,p*2)})}}ruedita=t=>{!t.ctrlKey&&!t.metaKey&&t.stopImmediatePropagation()};estudio(){let t=new Dr,e=(r,a,o,l,c=16777215)=>{let h=new Mt(new li(r,a),new yi({color:new ge(c).multiplyScalar(l),side:He}));h.position.set(...o),h.lookAt(0,.6,0),t.add(h)};t.background=new ge(1712423);let n=new Mt(new Gn(30,32),new yi({color:724754}));n.rotation.x=-Math.PI/2,n.position.y=-.2,t.add(n),e(9,2.6,[0,7,0],3.6),e(12,1.1,[0,4.4,7],6.5,16054527),e(12,1.1,[0,4.4,-7],6.5,16054527),e(5,2.2,[9,3.4,2.4],4.5),e(5,2.2,[-9,3.2,-2.4],3.6),e(14,.35,[0,1.2,9],1.6,12572390),e(14,.35,[0,1.2,-9],1.6,12572390);let s=new Jr(this.render);this.escena.environment=s.fromScene(t,.02).texture,s.dispose()}carretera(){let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,14,256,5),e.fillRect(0,237,256,5);let n=new bi(t);n.wrapS=Er,n.repeat.set(6,1),n.anisotropy=4,e.fillStyle="rgba(255,255,255,.8)",e.fillRect(0,60,120,5),e.fillRect(0,191,120,5);let s=document.createElement("canvas");s.width=128,s.height=32;let r=s.getContext("2d"),a=r.createLinearGradient(0,0,128,0);a.addColorStop(0,"#000"),a.addColorStop(.3,"#fff"),a.addColorStop(.7,"#fff"),a.addColorStop(1,"#000"),r.fillStyle=a,r.fillRect(0,0,128,32);let o=this.via=new Mt(new li(36,7.4),new yi({map:n,alphaMap:new bi(s),transparent:!0,depthWrite:!1,opacity:0}));o.rotation.x=-Math.PI/2,o.position.y=.002,o.renderOrder=-2,this.escena.add(o)}claro(t){this.piso.color.set(t?11450560:1778988),this.piso.envMapIntensity=t?.7:.12,this.via.material.color.set(t?5924464:13226970),this.pintar()}dormir(t){t!==this.dormido&&(this.dormido=t,this.antes=0,t||this.pintar())}luces(){let t=new Hr(16777215,1.9);t.position.set(2.4,7.5,3.4),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.radius=7,t.shadow.bias=-4e-4,t.shadow.normalBias=.02,Object.assign(t.shadow.camera,{left:-3.2,right:3.2,top:3.2,bottom:-3.2,near:1,far:14}),this.escena.add(t);let e=new Hr(14477554,1.5);e.position.set(-6,2.6,-3.5),this.escena.add(e);let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(128,128,20,128,128,126);r.addColorStop(0,"#fff"),r.addColorStop(.4,"#8a8a8a"),r.addColorStop(.7,"#2a2a2a"),r.addColorStop(1,"#000"),s.fillStyle=r,s.fillRect(0,0,256,256);let a=new Mt(new li(18,18),new de({color:1778988,roughness:.95,envMapIntensity:.12,transparent:!0,alphaMap:new bi(n),depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,a.renderOrder=-3,this.escena.add(a),this.piso=a.material,this.carretera();let o=document.createElement("canvas");o.width=256,o.height=128;let l=o.getContext("2d");l.filter="blur(13px)",l.fillStyle="rgba(0,0,0,.95)",l.beginPath(),l.rect(30,28,196,72),l.fill();let c=new Mt(new li(5.5,2.75),new yi({map:new bi(o),transparent:!0,depthWrite:!1,opacity:.85}));c.rotation.x=-Math.PI/2,c.position.y=.004,c.renderOrder=-1,this.escena.add(c);let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d"),f=u.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"rgba(255,255,255,1)"),f.addColorStop(.14,"rgba(255,255,255,.55)"),f.addColorStop(.4,"rgba(255,255,255,.12)"),f.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=f,u.fillRect(0,0,128,128);let d=new bi(h),m=(v,E,w,_)=>{this.halos[v]=_.map(S=>{let T=new Ba(new Fr({map:d,color:E,blending:Yr,depthWrite:!1,depthTest:!1,transparent:!0,opacity:0}));return T.position.set(...S),T.scale.setScalar(w),T.renderOrder=5,this.escena.add(T),T})},x=this.modelo.focos,p=([v,E,w],_=1)=>[v+Math.sign(v)*.025,E,w*_],g=v=>x[v].flatMap(E=>E[2]?[p(E),p(E,-1)]:[p(E)]);m("baja",14674687,1,g("baja")),m("alta",15266047,1.25,g("alta")),m("dia",16777215,.45,g("dia")),m("niebla",16772552,.7,g("niebla")),m("freno",16719894,.85,g("freno")),m("tercera",16719894,.45,g("tercera")),m("cola",16719894,.4,g("cola")),m("reversa",16777215,.6,g("reversa")),m("giroDer",16747024,.65,x.giro.map(v=>p(v))),m("giroIzq",16747024,.65,x.giro.map(v=>p(v,-1)));for(let v of[...this.halos.freno.slice(2),...this.halos.tercera,...this.halos.reversa])this.modelo.puertas.maletera.nodo.attach(v);let M=(v,E,w,_,S)=>{var y,I;let T=new kr(w,0,14,_,1,1.3);T.position.set(2,.87,v*.66),T.target.position.set(S,0,v*.8),this.escena.add(T,T.target),((I=(y=this.lampara)[E])!=null?I:y[E]=[]).push(T)};for(let v of[1,-1])M(v,"baja",15331839,.62,4.4),M(v,"alta",15331839,.5,7.5);let b=(v,E,w)=>{var S,T;let _=new $a(E,0,4,1.8);_.position.set(...w),this.escena.add(_),((T=(S=this.lampara)[v])!=null?T:S[v]=[]).push(_)};b("freno",16719888,[-2.75,.8,0]),b("reversa",16777215,[-2.7,.7,0]),b("giroDer",16747024,[2.6,.55,1.15]),b("giroDer",16747024,[-2.65,.6,1.15]),b("giroIzq",16747024,[2.6,.55,-1.15]),b("giroIzq",16747024,[-2.65,.6,-1.15]);for(let v of[1,-1]){let E=new Ye(.05,.95,4.2,40,1,!0);E.translate(0,-2.1,0),E.rotateZ(Math.PI/2);let w=new ci({transparent:!0,depthWrite:!1,blending:Yr,side:He,uniforms:{fuerza:{value:0}},vertexShader:"varying float d;varying vec3 n;varying vec3 v;void main(){d=position.x/4.2;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float fuerza;varying float d;varying vec3 n;varying vec3 v;void main(){float a=pow(1.-clamp(d,0.,1.),2.2)*pow(abs(dot(n,v)),1.6);gl_FragColor=vec4(vec3(.82,.9,1.)*a*fuerza,a*fuerza);}"}),_=new Mt(E,w);_.position.set(1.93,.88,v*.7),_.rotation.set(0,v*-.03,-.055),_.renderOrder=4,_.visible=!1,this.haces.push(_),this.escena.add(_)}}actualizar(t){this.ultimo=t;let e={...t,...this.muestra};for(let c of ah)this.meta[c]=e[c]===!0?1:0;let n=e.emergencia===!0,s=this.quiere;this.giro={izq:n||e.direccional==="Izquierda",der:n||e.direccional==="Derecha"};let r=e.luz_baja===!0,a=e.luz_alta===!0,o=e.luz_posicion===!0,l=e.freno===!0;if(s.baja=r?1:0,s.alta=a?1:0,s.dia=e.luz_dia===!0?1:0,s.posicion=o||r||e.luz_dia===!0?1:0,s.niebla=e.luz_niebla===!0?1:0,s.cola=o||r?1:0,s.freno=l?1:o||r?.36:0,s.tercera=l?1:0,s.reversa=e.marcha==="R"?1:0,this.km=typeof e.velocidad=="number"?e.velocidad*(e.marcha==="R"?-1:1):0,this.modelo.cinturon.visible=e.cinturon_suelto!==!0,this.metaGuia=typeof e.volante=="number"?Math.max(-.6,Math.min(.6,e.volante*Math.PI/180/14.8)):0,this.fija){let c=ah.map(h=>this.meta[h]).join("");c!==this.vestido&&(this.vestido=c,this.vestir(null)),this.auto&&!this.pausaAuto&&this.seguirSolo(e)}this.pintar()}mostrar(t,e){var n;clearTimeout(this.reloj),this.muestra={[t]:(n={direccional:"Izquierda",marcha:"R"}[t])!=null?n:this.ultimo[t]!==!0},this.actualizar(this.ultimo),this.reloj=window.setTimeout(()=>{this.muestra={},this.actualizar(this.ultimo),e()},2200)}color(t){this.modelo.pintura.color.set(t),this.modelo.pintura.metalness=/^#(f|e)/i.test(t)?0:.35,this.pintar()}resaltar(t){this.vestir(t),this.pintar()}vestir(t){for(let[e,n]of Object.entries(this.modelo.puertas))n.nodo.traverse(s=>{var r,a;s instanceof Mt&&(s.material===this.modelo.pintura||s.userData.suya)&&((a=(r=s.userData).suya)!=null||(r.suya=s.material),s.material=e===t?this.tono():this.fija&&this.meta[e]?this.alarma():s.userData.suya)})}elegida=null;tono(){var e;let t=(e=this.elegida)!=null?e:this.elegida=this.modelo.pintura.clone();return t.color.copy(this.modelo.pintura.color),t.emissive.set(3114712),t.emissiveIntensity=.16,t}roja=null;alarma(){var e;let t=(e=this.roja)!=null?e:this.roja=this.modelo.pintura.clone();return t.color.set(14168619),t.metalness=0,t.emissive.set(16722460),t.emissiveIntensity=.22,t}fija;auto=!1;actual="inicio";peso=0;vuelta=0;espera=null;seguir(t){clearTimeout(this.vuelta),clearTimeout(this.regreso),this.pausaAuto=!1,this.espera=null,this.auto=t==="auto",this.peso=0,t==="auto"?this.seguirSolo(this.ultimo,!0):this.ir(t)}ir(t){this.actual=t,this.vista(t)}seguirSolo(t,e=!1){let{vista:n,peso:s}=dp(t);if(n===this.espera&&!e)return;if(clearTimeout(this.vuelta),this.espera=null,n===this.actual){this.peso=s;return}let r=()=>{this.espera=null,this.peso=s,this.ir(n)};e||s>this.peso||s===2&&this.peso===2?r():(this.espera=n,this.vuelta=window.setTimeout(r,2500))}lugar(t){let[e,n,s]=up[t],r=t==="arriba"?s:s*1.3,a=e*Math.PI/180,o=n*Math.PI/180;return new D(Math.cos(a)*Math.cos(o)*r,Math.sin(o)*r,-Math.sin(a)*Math.cos(o)*r).add(new D(..._o(t)))}campo(t){let e=this.render.domElement,n=e.clientWidth/(e.clientHeight||1)||1;return t==="arriba"?2*Math.atan(Math.max(3.9,2.25/n)/13.3)*180/Math.PI:n<1.35?Math.min(46,26*(1.35/n)):26}vista(t){this.actual=t;let e=this.control.target,n=new Bi().setFromVector3(this.camara.position.clone().sub(e)),s=new Bi().setFromVector3(this.lugar(t).sub(new D(..._o(t))));s.theta=n.theta+Math.atan2(Math.sin(s.theta-n.theta),Math.cos(s.theta-n.theta)),this.viaje={de:n,a:s,t:td()?0:1,desde:e.clone(),hasta:new D(..._o(t)),campo:[this.camara.fov,this.campo(t)]},this.pintar()}acercar(t){let e=this.control.target,n=this.camara.position.clone().sub(e);n.setLength(Math.min(14,Math.max(4.5,n.length()*t))),this.camara.position.copy(e).add(n),this.control.update(),this.pintar()}rayo=new to;get cenital(){let t=this.camara.position;return t.y>4*Math.hypot(t.x,t.z)}tocada(t){let e=this.render.domElement.getBoundingClientRect();this.rayo.setFromCamera(new ot((t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2),this.camara);let n=this.rayo.intersectObject(this.modelo.raiz,!0).find(s=>s.object.visible);if(!n)return this.zona();for(let s=n.object;s;s=s.parent){if(s instanceof Mt){let r=Object.entries(this.modelo.luces).find(([,a])=>a===s.material);if(r)return uM[r[0]];if(s.material===this.modelo.mica)return n.point.x>2?"luz_alta":"luz_baja"}if(s.name==="interior")return"cinturon_suelto";if(s.name==="maletera"||/^(puerta|rueda)_/.test(s.name))return s.name}return this.zona()}zona(){let t=this.cenital?this.rayo.ray.intersectPlane(new Bn(new D(0,1,0),-1),new D):null;if(!t)return null;let e=Math.abs(t.z);return t.x<-1.9&&t.x>-3.2&&e<.8?"maletera":e<.5||e>2||t.x>1.1||t.x<-1.6?null:`puerta_${t.x>-.4?"d":"t"}${t.z<0?"i":"d"}`}frente(t){let e=t.getWorldPosition(new D),n=new D(Math.sign(e.x),0,Math.sign(e.z)*(Math.abs(e.z)>.3?.45:0)).normalize(),s=this.camara.position.clone().sub(e).normalize();return Math.max(n.dot(s),.62*Je.smoothstep(s.y,.8,.97))}pintar=()=>{!this.pedido&&!this.suelto&&!this.dormido&&this.aLaVista&&(this.pedido=requestAnimationFrame(this.cuadro))};cuadro=t=>{var m,x;if(this.pedido=0,this.fija&&!this.viaje&&this.antes&&t-this.antes<30){this.pintar();return}let e=Math.min(.05,this.antes?(t-this.antes)/1e3:.016),n=!td(),s=!1;for(let p of ah){let g=this.modelo.puertas[p],M=this.meta[p]-this.abre[p];Math.abs(M)>5e-4&&(this.abre[p]=n||Math.abs(M)<.003?this.meta[p]:this.abre[p]+M*(1-Math.exp(-e*8)),s=!0,this.render.shadowMap.needsUpdate=!0),g.nodo.rotation[g.eje]=g.abierta*this.abre[p]}let r=t/1e3%.72<.38;this.quiere.giroIzq=this.giro.izq&&r?1:0,this.quiere.giroDer=this.giro.der&&r?1:0,(this.giro.izq||this.giro.der)&&(s=!0);for(let[p,g]of Object.entries(this.modelo.luces)){let M=this.quiere[p]-this.brillo[p];Math.abs(M)>.004?(this.brillo[p]=this.brillo[p]+M*(1-Math.exp(-e*22)),s=!0):this.brillo[p]=this.quiere[p];let b=this.brillo[p];g.emissiveIntensity=b*g.userData.brillo;for(let v of(m=this.halos[p])!=null?m:[]){let E=b>.01?Je.smoothstep(this.frente(v),.05,.75):0;v.material.opacity=b*E*(p==="cola"?.35:.8),v.visible=E>0}for(let v of(x=this.lampara[p])!=null?x:[])v.intensity=b*(v instanceof kr?p==="alta"?95:55:p==="freno"?4:p==="reversa"?3:1.6)}let a=Math.max(this.brillo.baja*.16,this.brillo.alta*.3);for(let p of this.haces)p.visible=a>.005,p.material.uniforms.fuerza.value=a;let o=1-.15*Math.max(this.brillo.baja,this.brillo.alta);Math.abs(o-this.ambiente)>.002&&(this.ambiente+=(o-this.ambiente)*(1-Math.exp(-e*6)),s=!0),this.escena.environmentIntensity=this.ambiente;let l=this.metaGuia-this.guia;Math.abs(l)>.002&&(this.guia+=n?l:l*(1-Math.exp(-e*10)),s=!0);for(let p of this.modelo.ruedas)p.parent.position.x>0&&(p.rotation.order="YXZ",p.rotation.y=this.guia);if(this.km&&(this.rueda-=this.km/3.6/xo*e,!n)){for(let p of this.modelo.ruedas)p.rotation.z=this.rueda;s=!0}{let p=this.via.material,g=this.km?.55:.16,M=g-p.opacity;Math.abs(M)>.004&&(p.opacity+=M*(1-Math.exp(-e*3)),s=!0),this.km&&(p.map.offset.x=(p.map.offset.x+this.km/3.6*e/6)%1)}if(this.viaje){let p=this.viaje;p.t=Math.min(1,p.t+e/.9);let g=1-(1-p.t)**3,M=(b,v)=>b+(v-b)*g;this.camara.fov=M(...p.campo),this.camara.updateProjectionMatrix(),this.control.target.lerpVectors(p.desde,p.hasta,g),this.camara.position.setFromSpherical(new Bi(M(p.de.radius,p.a.radius),M(p.de.phi,p.a.phi),M(p.de.theta,p.a.theta))).add(this.control.target),p.t>=1?this.viaje=null:s=!0}this.control.update(),this.render.render(this.escena,this.camara),this.cuadros++;let c=this.render.domElement.clientWidth,h=this.render.domElement.clientHeight,u=new D,f=this.cenital,d=p=>(p.project(this.camara),[(p.x+1)/2*c,(1-p.y)/2*h]);for(let p of this.rotulos){let g=this.ultimo[p.parte],M=g===!0;if(p.nodo.hidden=!M&&!(f&&this.mensajes),p.nodo.hidden)continue;if(p.nodo.dataset.estado=M?"abierta":g===!1?"cerrada":"sin-dato",p.estado.textContent=this.mensajes?`${M?"Abierta":g===!1?"Cerrada":"Sin dato"}, ${this.mensajes[p.parte]}`:"",f){let[E,w]=d(u.copy(p.lado));p.nodo.style.transform=`translate(${E}px, ${w}px) translate(${p.lado.z<0?-100:0}%, -50%)`;continue}let[b,v]=d(p.en.getWorldPosition(u));p.nodo.style.transform=`translate(${b}px, ${v}px) translate(-50%, -50%)`}this.antes=s?t:0,s&&this.pintar()};cerrar(){var t;this.suelto=!0,clearTimeout(this.regreso),cancelAnimationFrame(this.pedido),clearTimeout(this.reloj),clearTimeout(this.vuelta),this.medir.disconnect(),this.ojo.disconnect(),this.control.dispose();for(let e of this.rotulos)e.nodo.remove();this.escena.traverse(e=>{e instanceof Mt&&e.geometry.dispose()}),(t=this.escena.environment)==null||t.dispose(),this.render.dispose()}};window.Carro3D=oh;})();
