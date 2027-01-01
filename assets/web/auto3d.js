(()=>{var lp=function(i){let t=Math.trunc(i)||0;return this[t<0?this.length+t:t]};Array.prototype.at||Object.defineProperty(Array.prototype,"at",{value:lp,writable:!0,configurable:!0});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Z0=0,$h=1,j0=2;var $s=1,J0=2,$r=3,Os=0,Nn=1,Ze=2,Qs=0,Qr=1,to=2,Qh=3,tu=4,Ql=5;var tr=100,K0=101,$0=102,Q0=103,td=104,ed=200,tc=201,nd=202,id=203,eu=204,ca=205,sd=206,rd=207,od=208,ad=209,ld=210,cd=211,hd=212,ud=213,dd=214,xl=0,Ml=1,vl=2,Nr=3,yl=4,bl=5,Sl=6,Tl=7,nu=0,fd=1,pd=2,Zi=0,iu=1,su=2,ru=3,ha=4,ou=5,au=6,lu=7;var cu=300,ms=301,Bs=302,ua=303,da=304,Ur=1e3,Wi=1001,wl=1002,an=1003,ec=1004;var hu=1005;var Yn=1006,md=1007;var er=1008;var Qn=1009,uu=1010,du=1011,eo=1012,nc=1013,Pi=1014,xi=1015,Ii=1016,ic=1017,sc=1018,nr=1020,fu=35902,pu=35899,mu=1021,gu=1022,Li=1023,qi=1026,ji=1027,_u=1028,rc=1029,zs=1030,oc=1031;var ac=1033,fa=33776,pa=33777,ma=33778,ga=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,_a=37490,_c=37491,xc=37808,Mc=37809,vc=37810,yc=37811,bc=37812,Sc=37813,Tc=37814,wc=37815,Ac=37816,Ec=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,Fc=36284,xa=36285,Oc=36286;var Fo=2300,Al=2301,gl=2302,zh=2303,Vh=2400,Gh=2401,kh=2402;var gd=3200;var Bc=0,_d=1,gs="",Xn="srgb",Oo="srgb-linear",Bo="linear",Ye="srgb";var _l=7680;var xd=519,Md=512,vd=513,yd=514,xu=515,bd=516,Sd=517,Mu=518,vu=519,yu=35044;var bu="300 es",mi=2e3,Fr=2001;function cp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hp.Float16Array=Float16Array);function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=zo("canvas");return i.style.display="block",i}var h0={},Or=null;function Vo(...i){let t="THREE."+i.shift();Or?Or("log",t,...i):console.log(t,...i)}function wd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=wd(i);let t="THREE."+i.shift();if(Or)Or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function pe(...i){i=wd(i);let t="THREE."+i.shift();if(Or)Or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){let t=i.join(" ");t in h0||(h0[t]=!0,_e(...i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ed={[xl]:xl,[vl]:Sl,[yl]:yl,[Nr]:bl,[Ml]:Ml,[Sl]:vl,[Tl]:Tl,[bl]:Nr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],u0=1234567,Lo=Math.PI/180,js=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Su(i,t){return(i%t+t)%t}function dp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fp(i,t,e){return i!==t?(e-i)/(t-i):0}function Do(i,t,e){return(1-e)*i+e*t}function pp(i,t,e,n){return Do(i,t,1-Math.exp(-e*n))}function mp(i,t=1){return t-Math.abs(Su(i,t*2)-t)}function gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mp(i,t){return i+Math.random()*(t-i)}function vp(i){return i*(.5-Math.random())}function yp(i){i!==void 0&&(u0=i);let t=u0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bp(i){return i*Lo}function Sp(i){return i*js}function Tp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ap(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var je={DEG2RAD:Lo,RAD2DEG:js,generateUUID:_s,clamp:Ee,euclideanModulo:Su,mapLinear:dp,inverseLerp:fp,lerp:Do,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:_p,randInt:xp,randFloat:Mp,randFloatSpread:vp,seededRandom:yp,degToRad:bp,radToDeg:Sp,isPowerOfTwo:Tp,ceilPowerOfTwo:wp,floorPowerOfTwo:Ma,setQuaternionFromProperEuler:Ap,normalize:wu,denormalize:Tu},Iu=class Iu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Iu.prototype.isVector2=!0;var lt=Iu,li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lu=class Lu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(d0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(d0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lu.prototype.isVector3=!0;var F=Lu,fh=new F,d0=new li,Du=class Du{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],b=s[4],M=s[7],E=s[2],T=s[5],_=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*p+a*b+l*T,r[6]=o*g+a*M+l*_,r[1]=c*x+h*v+u*E,r[4]=c*p+h*b+u*T,r[7]=c*g+h*M+u*_,r[2]=d*x+f*v+m*E,r[5]=d*p+f*b+m*T,r[8]=d*g+f*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Du.prototype.isMatrix3=!0;var ve=Du,ph=new ve,f0=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p0=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let i={enabled:!0,workingColorSpace:Oo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oo]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:f0,fromXYZ:p0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:f0,fromXYZ:p0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var Ue=Ep();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=zo("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rp=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mh(s[o].image)):r.push(mh(s[o]))}else r=mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var Cp=0,gh=new F,Zn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=Yn,o=er,a=Li,l=Qn,c=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=_s(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=cu;Zn.DEFAULT_ANISOTROPY=1;var Nu=class Nu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,E=(g+1)/2,T=(h+d)/4,_=(u+x)/4,w=(m+p)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=_/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nu.prototype.isVector4=!0;var en=Nu,Rl=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Go=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $l=class $l{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pp,t,Ip)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ts.crossVectors(n,oi),Ts.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ts.crossVectors(n,oi)),Ts.normalize(),Va.crossVectors(oi,Ts),s[0]=Ts.x,s[4]=Va.x,s[8]=oi.x,s[1]=Ts.y,s[5]=Va.y,s[9]=oi.y,s[2]=Ts.z,s[6]=Va.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],b=n[7],M=n[11],E=n[15],T=s[0],_=s[4],w=s[8],y=s[12],S=s[1],A=s[5],C=s[9],P=s[13],U=s[2],O=s[6],z=s[10],D=s[14],W=s[3],G=s[7],Y=s[11],ht=s[15];return r[0]=o*T+a*S+l*U+c*W,r[4]=o*_+a*A+l*O+c*G,r[8]=o*w+a*C+l*z+c*Y,r[12]=o*y+a*P+l*D+c*ht,r[1]=h*T+u*S+d*U+f*W,r[5]=h*_+u*A+d*O+f*G,r[9]=h*w+u*C+d*z+f*Y,r[13]=h*y+u*P+d*D+f*ht,r[2]=m*T+x*S+p*U+g*W,r[6]=m*_+x*A+p*O+g*G,r[10]=m*w+x*C+p*z+g*Y,r[14]=m*y+x*P+p*D+g*ht,r[3]=v*T+b*S+M*U+E*W,r[7]=v*_+b*A+M*O+E*G,r[11]=v*w+b*C+M*z+E*Y,r[15]=v*y+b*P+M*D+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],v=l*f-c*d,b=a*f-c*u,M=a*d-l*u,E=o*f-c*h,T=o*d-l*h,_=o*u-a*h;return e*(x*v-p*b+g*M)-n*(m*v-p*E+g*T)+s*(m*b-x*E+g*_)-r*(m*M-x*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],v=e*a-n*o,b=e*l-s*o,M=e*c-r*o,E=n*l-s*a,T=n*c-r*a,_=s*c-r*l,w=h*x-u*m,y=h*p-d*m,S=h*g-f*m,A=u*p-d*x,C=u*g-f*x,P=d*g-f*p,U=v*P-b*C+M*A+E*S-T*y+_*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(a*P-l*C+c*A)*O,t[1]=(s*C-n*P-r*A)*O,t[2]=(x*_-p*T+g*E)*O,t[3]=(d*T-u*_-f*E)*O,t[4]=(l*S-o*P-c*y)*O,t[5]=(e*P-s*S+r*y)*O,t[6]=(p*M-m*_-g*b)*O,t[7]=(h*_-d*M+f*b)*O,t[8]=(o*C-a*S+c*w)*O,t[9]=(n*S-e*C-r*w)*O,t[10]=(m*T-x*M+g*v)*O,t[11]=(u*M-h*T-f*v)*O,t[12]=(a*y-o*A-l*w)*O,t[13]=(e*A-n*y+s*w)*O,t[14]=(x*b-m*E-p*v)*O,t[15]=(h*E-u*b+d*v)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,p=o*u,g=a*u,v=l*c,b=l*h,M=l*u,E=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(f+M)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+g))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(m+b)*_,s[9]=(p-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bi.copy(this);let c=1/o,h=1/a,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===mi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===mi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Fr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$l.prototype.isMatrix4=!0;var ze=$l,_r=new F,bi=new ze,Pp=new F(0,0,0),Ip=new F(1,1,1),Ts=new F,Va=new F,oi=new F,m0=new ze,g0=new li,cs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return m0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(m0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return g0.setFromEuler(this),this.setFromQuaternion(g0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lp=0,_0=new F,xr=new li,is=new ze,Ga=new F,To=new F,Dp=new F,Np=new li,x0=new F(1,0,0),M0=new F(0,1,0),v0=new F(0,0,1),y0={type:"added"},Up={type:"removed"},Mr={type:"childadded",child:null},_h={type:"childremoved",child:null},xh=!0,Mh=!0,cn=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new cs,n=new li,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new ve}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=xh,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(x0,t)}rotateY(t){return this.rotateOnAxis(M0,t)}rotateZ(t){return this.rotateOnAxis(v0,t)}translateOnAxis(t,e){return _0.copy(t).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(x0,t)}translateY(t){return this.translateOnAxis(M0,t)}translateZ(t){return this.translateOnAxis(v0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(To,Ga,this.up):is.lookAt(Ga,To,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(is),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(y0),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(y0),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=t}};cn.DEFAULT_UP=new F(0,1,0);var xe=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fp={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function vh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=Su(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vh(o,r,t+1/3),this.g=vh(o,r,t),this.b=vh(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=Rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return Ue.workingToColorSpace(zn.copy(this),t),Math.round(Ee(zn.r*255,0,255))*65536+Math.round(Ee(zn.g*255,0,255))*256+Math.round(Ee(zn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Xn){Ue.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Ws),Si.s===0&&(Si.h=Ws.h),Ws.s===0&&(Ws.h=Si.h);let n=Do(Si.h,Ws.h,e),s=Do(Si.s,Ws.s,e),r=Do(Si.l,Ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Te;Te.NAMES=Rd;var Gr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new F,ss=new F,yh=new F,rs=new F,vr=new F,yr=new F,b0=new F,bh=new F,Sh=new F,Th=new F,wh=new en,Ah=new en,Eh=new en,kr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),ss.subVectors(n,e),yh.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(ss),l=Ti.dot(yh),c=ss.dot(ss),h=ss.dot(yh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wh.setScalar(0),Ah.setScalar(0),Eh.setScalar(0),wh.fromBufferAttribute(t,e),Ah.fromBufferAttribute(t,n),Eh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wh,r.x),o.addScaledVector(Ah,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),ss.subVectors(t,e),Ti.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ti.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),yr.subVectors(r,n),bh.subVectors(t,n);let l=vr.dot(bh),c=yr.dot(bh);if(l<=0&&c<=0)return e.copy(n);Sh.subVectors(t,s);let h=vr.dot(Sh),u=yr.dot(Sh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(vr,o);Th.subVectors(t,r);let f=vr.dot(Th),m=yr.dot(Th);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(yr,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return b0.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(b0,a);let g=1/(p+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rs=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wo),Ha.subVectors(this.max,wo),br.subVectors(t.a,wo),Sr.subVectors(t.b,wo),Tr.subVectors(t.c,wo),!Rh(Op,br,Sr,Tr,Ha)))return!1;ws.subVectors(Sr,br),As.subVectors(Tr,Sr),Xs.subVectors(br,Tr);let e=[0,-ws.z,ws.y,0,-As.z,As.y,0,-Xs.z,Xs.y,ws.z,0,-ws.x,As.z,0,-As.x,Xs.z,0,-Xs.x,-ws.y,ws.x,0,-As.y,As.x,0,-Xs.y,Xs.x,0];return Rh(e,br,Sr,Tr,Ha)?(Wa.crossVectors(ws,As),e=[Wa.x,Wa.y,Wa.z],Rh(e,br,Sr,Tr,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new F,new F,new F,new F,new F,new F,new F,new F],wi=new F,ka=new Rs,br=new F,Sr=new F,Tr=new F,ws=new F,As=new F,Xs=new F,wo=new F,Ha=new F,Wa=new F,qs=new F,Op=[1,0,0,0,1,0,0,0,1];function Rh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mn=new F,Xa=new lt,Bp=0,Cn=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wu(t,this.array)}};var ko=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},zp=new Rs,Ao=new F,Ch=new F,Hr=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);let e=Ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(Ch)),this.expandByPoint(Ao.copy(t.center).sub(Ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vp=0,pi=new ze,Ph=new cn,wr=new F,ai=new Rs,Eo=new Rs,ki=new F,qa=new F,Ya=new F,un=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cp(t)?Ho:ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return Ph.lookAt(t),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,ai.min),Ya.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(ai.min,Eo.min),Ya.addVectors(ai.max,Eo.max),ai.expandByPoint(qa),ai.expandByPoint(Ya)):(ai.expandByPoint(Eo.min),ai.expandByPoint(Eo.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ki.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(t,c),ki.add(wr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new F,l[y]=new F;let h=new F,u=new F,d=new F,f=new lt,m=new lt,x=new lt,p=new F,g=new F;function v(y,S,A){c[y]=c[S]=c[A]=1,h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),x.fromBufferAttribute(r,A),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(C),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(C),a[y].add(p),a[S].add(p),a[A].add(p),l[y].add(g),l[S].add(g),l[A].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let y=0,S=b.length;y<S;++y){let A=b[y],C=A.start,P=A.count;for(let U=C,O=Math.min(t.count,C+P);U<O;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new F,E=new F,T=new F,_=new F;function w(y){T.fromBufferAttribute(s,y),_.copy(T);let S=a[y];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,S);let C=E.dot(l[y])<0?-1:1;o.setXYZW(y,M.x,M.y,M.z,C)}for(let y=0,S=n.count;y<S;++y)c[y]&&w(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Cn(d,h,u)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=S0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=S0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function S0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new F,Wo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wu(t,this.data.array)}},Ih=new F,Gp=new F,kp=new ve,qn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ih.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kp.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hp=0,hs=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Qr,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=ca,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wr=class extends hs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,Ro=new F,Er=new F,Rr=new F,Cr=new lt,Co=new lt,Cd=new ze,Za=new F,Po=new F,ja=new F,T0=new lt,Lh=new lt,w0=new lt,Xo=class extends cn{constructor(t=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pl(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Wo(n,3,0,!1)),Ar.setAttribute("uv",new Wo(n,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ja(Za.set(-.5,-.5,0),Rr,o,Er,s,r),Ja(Po.set(.5,-.5,0),Rr,o,Er,s,r),Ja(ja.set(.5,.5,0),Rr,o,Er,s,r),T0.set(0,0),Lh.set(1,0),w0.set(1,1);let a=t.ray.intersectTriangle(Za,Po,ja,!1,Ro);if(a===null&&(Ja(Po.set(-.5,.5,0),Rr,o,Er,s,r),Lh.set(0,1),a=t.ray.intersectTriangle(Za,ja,Po,!1,Ro),a===null))return;let l=t.ray.origin.distanceTo(Ro);l<t.near||l>t.far||e.push({distance:l,point:Ro.clone(),uv:kr.getInterpolation(Ro,Za,Po,ja,T0,Lh,w0,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ja(i,t,e,n,s,r){Cr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Co.x=r*Cr.x-s*Cr.y,Co.y=s*Cr.x+r*Cr.y):Co.copy(Cr),i.copy(t),i.x+=Co.x,i.y+=Co.y,i.applyMatrix4(Cd)}var as=new F,Dh=new F,Ka=new F,$a=new F,Js=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dh.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Dh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ka),a=$a.dot(this.direction),l=-$a.dot(Ka),c=$a.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dh).addScaledVector(Ka,d),f}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),_,w,y,S,A,C,P,U,O,z,D,W;if(M>=E&&M>=T?(y=l,C=u,O=m,W=g,l>=0?(_=c,w=h,S=d,A=f,P=x,U=p,z=v,D=b):(_=h,w=c,S=f,A=d,P=p,U=x,z=b,D=v)):E>=T?(y=c,C=d,O=x,W=v,c>=0?(_=h,w=l,S=f,A=u,P=p,U=m,z=b,D=g):(_=l,w=h,S=u,A=f,P=m,U=p,z=g,D=b)):(y=h,C=f,O=p,W=b,h>=0?(_=l,w=c,S=u,A=d,P=m,U=x,z=g,D=v):(_=c,w=l,S=d,A=u,P=x,U=m,z=v,D=g)),y===0)return null;let G=_/y,Y=w/y,ht=1/y,vt=S-G*C,Yt=A-Y*C,k=P-G*O,et=U-Y*O,ut=z-G*W,At=D-Y*W,rt=ut*et-At*k,nt=vt*At-Yt*ut,Bt=k*Yt-et*vt;if(s){if(rt<0||nt<0||Bt<0)return null}else if((rt<0||nt<0||Bt<0)&&(rt>0||nt>0||Bt>0))return null;let pt=rt+nt+Bt;if(pt===0)return null;let Kt=ht*(rt*C+nt*O+Bt*W);return(pt>0?Kt<0:Kt>0)?null:this.at(Kt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},A0=new ze,Ys=new Js,Qa=new Hr,E0=new F,tl=new F,el=new F,nl=new F,R0=new F,C0=new F,P0=new F,il=new lt,sl=new lt,rl=new lt,Nh=new en,ol=new en,I0=new F,al=new F,Nt=class extends cn{constructor(t=new un,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ol.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Nh.fromBufferAttribute(o[c],e),a?ol.addScaledVector(Nh,u):ol.addScaledVector(Nh.sub(n),u))}n.add(ol)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(Qa.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Qa,E0)===null||Ys.origin.distanceToSquared(E0)>(t.far-t.near)**2))&&(A0.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(A0),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let T=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);s=ll(this,g,t,n,c,h,u,T,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);s=ll(this,o,t,n,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=b;M<E;M+=3){let T=M,_=M+1,w=M+2;s=ll(this,g,t,n,c,h,u,T,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=p,b=p+1,M=p+2;s=ll(this,o,t,n,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,o,a){let l;if(t.side===Nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Os,a),l===null)return null;al.copy(a),al.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:i}}function ll(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,tl),i.getVertexAttribute("position",l,el),i.getVertexAttribute("position",c,nl);let h=Wp(i,t,e,n,tl,el,nl,I0);if(h){let u=new F;kr.getBarycoord(I0,tl,el,nl,u),s&&(i.getVertexAttribute("uv",a,il),i.getVertexAttribute("uv",l,sl),i.getVertexAttribute("uv",c,rl),h.uv=new lt().addScaledVector(il,u.x).addScaledVector(sl,u.y).addScaledVector(rl,u.z)),r&&(i.getVertexAttribute("uv1",a,il),i.getVertexAttribute("uv1",l,sl),i.getVertexAttribute("uv1",c,rl),h.uv1=new lt().addScaledVector(il,u.x).addScaledVector(sl,u.y).addScaledVector(rl,u.z)),o&&(i.getVertexAttribute("normal",a,R0),i.getVertexAttribute("normal",l,C0),i.getVertexAttribute("normal",c,P0),h.normal=new F().addScaledVector(R0,u.x).addScaledVector(C0,u.y).addScaledVector(P0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};kr.getNormal(tl,el,nl,d.normal),h.face=d,h.barycoord=u}return h}var Il=class extends Zn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=an,h=an,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=new Hr,Xp=new lt(.5,.5),cl=new F,Cs=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,g-m,E-v).normalize(),s[1].setComponents(c+o,f+h,g+m,E+v).normalize(),s[2].setComponents(c+a,f+u,g+x,E+b).normalize(),s[3].setComponents(c-a,f-u,g-x,E-b).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,g-p,E-M).normalize();else if(s[4].setComponents(c-l,f-d,g-p,E-M).normalize(),e===mi)s[5].setComponents(c+l,f+d,g+p,E+M).normalize();else if(e===Fr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=Xp.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},L0=new ze,Ll=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];L0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(L0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qo=class extends Zn{constructor(t=[],e=ms,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends Zn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Zn{constructor(t,e,n=Pi,s,r,o,a=an,l=an,c,h=qi,u=1){if(h!==qi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yo=class extends us{constructor(t,e=Pi,n=ms,s,r,o=an,a=an,l,c=qi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2));function m(x,p,g,v,b,M,E,T,_,w,y){let S=M/_,A=E/w,C=M/2,P=E/2,U=T/2,O=_+1,z=w+1,D=0,W=0,G=new F;for(let Y=0;Y<z;Y++){let ht=Y*A-P;for(let vt=0;vt<O;vt++){let Yt=vt*S-C;G[x]=Yt*v,G[p]=ht*b,G[g]=U,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[g]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(vt/_),u.push(1-Y/w),D+=1}}for(let Y=0;Y<w;Y++)for(let ht=0;ht<_;ht++){let vt=d+ht+O*Y,Yt=d+ht+O*(Y+1),k=d+(ht+1)+O*(Y+1),et=d+(ht+1)+O*Y;l.push(vt,Yt,et),l.push(Yt,k,et),W+=6}a.addGroup(f,W,y),f+=W,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ps=class i extends un{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=n*2+r,x=s+1,p=new F,g=new F;for(let v=0;v<=m;v++){let b=0,M=0,E=0,T=0;if(v<=n){let y=v/n,S=y*Math.PI/2;M=-h-t*Math.cos(S),E=t*Math.sin(S),T=-t*Math.cos(S),b=y*u}else if(v<=n+r){let y=(v-n)/r;M=-h+y*e,E=t,T=0,b=u+y*d}else{let y=(v-n-r)/n,S=y*Math.PI/2;M=h+t*Math.sin(S),E=t*Math.cos(S),T=t*Math.sin(S),b=u+d+y*u}let _=Math.max(0,Math.min(1,b/f)),w=0;v===0?w=-.5/s:v===m&&(w=.5/s);for(let y=0;y<=s;y++){let S=y/s,A=S*Math.PI*2,C=Math.sin(A),P=Math.cos(A);g.x=-E*P,g.y=M,g.z=E*C,a.push(g.x,g.y,g.z),p.set(-E*P,T,E*C),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+w,_)}if(v>0){let y=(v-1)*x;for(let S=0;S<s;S++){let A=y+S,C=y+S+1,P=v*x+S,U=v*x+S+1;o.push(A,C,P),o.push(C,U,P)}}}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},In=class i extends un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(f,2));function v(){let M=new F,E=new F,T=0,_=(e-t)/n;for(let w=0;w<=r;w++){let y=[],S=w/r,A=S*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,U=P*l+a,O=Math.sin(U),z=Math.cos(U);E.x=A*O,E.y=-S*n+p,E.z=A*z,u.push(E.x,E.y,E.z),M.set(O,_,z).normalize(),d.push(M.x,M.y,M.z),f.push(P,1-S),y.push(m++)}x.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let S=x[y][w],A=x[y+1][w],C=x[y+1][w+1],P=x[y][w+1];(t>0||y!==0)&&(h.push(S,A,P),T+=3),(e>0||y!==r-1)&&(h.push(A,C,P),T+=3)}c.addGroup(g,T,0),g+=T}function b(M){let E=m,T=new lt,_=new F,w=0,y=M===!0?t:e,S=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let U=C/s*l+a,O=Math.cos(U),z=Math.sin(U);_.x=y*z,_.y=p*S,_.z=y*O,u.push(_.x,_.y,_.z),d.push(0,S,0),T.x=O*.5+.5,T.y=z*.5*S+.5,f.push(T.x,T.y),m++}for(let C=0;C<s;C++){let P=E+C,U=A+C;M===!0?h.push(U,U+1,P):h.push(U+1,U,P),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new ze;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends Xr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var D0=new F,N0=new F,Uh=new Au,Fh=new Au,Oh=new Au,Vn=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(N0.subVectors(s[0],s[1]).add(s[0]),c=N0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(D0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=D0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Uh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,p),Fh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,p),Oh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Oh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Uh.calc(l),Fh.calc(l),Oh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function U0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function qp(i,t){let e=1-i;return e*e*t}function Yp(i,t){return 2*(1-i)*i*t}function Zp(i,t){return i*i*t}function No(i,t,e,n){return qp(i,t)+Yp(i,e)+Zp(i,n)}function jp(i,t){let e=1-i;return e*e*e*t}function Jp(i,t){let e=1-i;return 3*e*e*i*t}function Kp(i,t){return 3*(1-i)*i*i*t}function $p(i,t){return i*i*i*t}function Uo(i,t,e,n,s){return jp(i,t)+Jp(i,e)+Kp(i,n)+$p(i,s)}var jo=class extends hi{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,s.x,r.x,o.x,a.x),Uo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends hi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,s.x,r.x,o.x,a.x),Uo(t,s.y,r.y,o.y,a.y),Uo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends hi{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends hi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends hi{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends hi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(No(t,s.x,r.x,o.x),No(t,s.y,r.y,o.y),No(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(U0(a,l.x,c.x,h.x,u.x),U0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Vn,CubicBezierCurve:jo,CubicBezierCurve3:Nl,EllipseCurve:Xr,LineCurve:Jo,LineCurve3:Ul,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:$o,SplineCurve:Qo}),Ol=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ds=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jo(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ko(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new jo(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Xr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mn=class extends ds{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ds().fromJSON(s))}return this}};function Qp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ta(r,o,e,a,l,c,0),o}function Pd(i,t,e,n,s){let r;if(s===mm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=F0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=F0(o/n|0,i[o],i[o+1],r);return r&&qr(r,r.next)&&(na(r),r=r.next),r}function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||on(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?em(i,n,s,r):tm(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=nm(Ks(i),t),ta(i,t,e,n,s,r,2)):o===2&&im(i,t,e,n,s,r):ta(Ks(i),t,e,n,s,r,1);break}}}function tm(i){let t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Io(s,a,r,l,o,c,m.x,m.y)&&on(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function em(i,t,e,n){let s=i.prev,r=i,o=i.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),p=Math.max(h,u,d),g=Hh(f,m,t,e,n),v=Hh(x,p,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Io(a,h,l,u,c,d,b.x,b.y)&&on(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Io(a,h,l,u,c,d,M.x,M.y)&&on(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Io(a,h,l,u,c,d,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Io(a,h,l,u,c,d,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qr(n,s)&&Ld(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return Ks(e)}function im(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dm(o,a)){let l=Dd(o,a);o=Ks(o,o.next),l=Ks(l,l.next),ta(o,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Pd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(um(c))}s.sort(rm);for(let r=0;r<s.length;r++)e=om(s[r],e);return e}function rm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function om(i,t){let e=am(i,t);if(!e)return t;let n=Dd(e,i);return Ks(n,n.next),Ks(e,e.next)}function am(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(qr(i,e))return e;do{if(qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Id(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&lm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function lm(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function cm(i,t,e,n){let s=i;do s.z===0&&(s.z=Hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function um(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Id(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Id(i,t,e,n,s,r,o,a)}function dm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fm(i,t)&&(ea(i,t)&&ea(t,i)&&pm(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||qr(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function Ld(i,t,e,n){let s=ul(on(i,t,e)),r=ul(on(i,t,n)),o=ul(on(e,n,i)),a=ul(on(e,n,t));return!!(s!==r&&o!==a||s===0&&hl(i,e,t)||r===0&&hl(i,n,t)||o===0&&hl(e,i,n)||a===0&&hl(e,t,n))}function hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ul(i){return i>0?1:i<0?-1:0}function fm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ld(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function pm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dd(i,t){let e=Wh(i.i,i.x,i.y),n=Wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function F0(i,t,e,n){let s=Wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xh=class{static triangulate(t,e,n=2){return Qp(t,e,n)}},Xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];O0(t),B0(n,t);let o=t.length;e.forEach(O0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,B0(n,e[l]);let a=Xh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function O0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function B0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ui=class i extends un{constructor(t=new Mn([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gm,b,M=!1,E,T,_,w;if(g){b=g.getSpacedPoints(h),M=!0,d=!1;let K=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,K),T=new F,_=new F,w=new F}d||(p=0,f=0,m=0,x=0);let y=a.extractPoints(c),S=y.shape,A=y.holes;!Xi.isClockWise(S)&&(S=S.reverse());for(let K=0,Mt=A.length;K<Mt;K++){let _t=A[K];Xi.isClockWise(_t)&&(A[K]=_t.reverse())}function P(K){let _t=10000000000000001e-36,Lt=K[0];for(let Et=1;Et<=K.length;Et++){let ot=Et%K.length,ct=K[ot],Tt=ct.x-Lt.x,Qt=ct.y-Lt.y,ee=Tt*Tt+Qt*Qt,H=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Lt.x),Math.abs(Lt.y)),Oe=_t*H*H;if(ee<=Oe){K.splice(ot,1),Et--;continue}Lt=ct}}P(S),A.forEach(P);let U=A.length,O=S;for(let K=0;K<U;K++){let Mt=A[K];S=S.concat(Mt)}function z(K,Mt,_t){return Mt||pe("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Mt,_t)}let D=S.length;function W(K,Mt,_t){let Lt,Et,ot,ct=K.x-Mt.x,Tt=K.y-Mt.y,Qt=_t.x-K.x,ee=_t.y-K.y,H=ct*ct+Tt*Tt,Oe=ct*ee-Tt*Qt;if(Math.abs(Oe)>Number.EPSILON){let ce=Math.sqrt(H),Ae=Math.sqrt(Qt*Qt+ee*ee),Ct=Mt.x-Tt/ce,He=Mt.y+ct/ce,ie=_t.x-ee/Ae,ae=_t.y+Qt/Ae,N=((ie-Ct)*ee-(ae-He)*Qt)/(ct*ee-Tt*Qt);Lt=Ct+ct*N-K.x,Et=He+Tt*N-K.y;let R=Lt*Lt+Et*Et;if(R<=2)return new lt(Lt,Et);ot=Math.sqrt(R/2)}else{let ce=!1;ct>Number.EPSILON?Qt>Number.EPSILON&&(ce=!0):ct<-Number.EPSILON?Qt<-Number.EPSILON&&(ce=!0):Math.sign(Tt)===Math.sign(ee)&&(ce=!0),ce?(Lt=-Tt,Et=ct,ot=Math.sqrt(H)):(Lt=ct,Et=Tt,ot=Math.sqrt(H/2))}return new lt(Lt/ot,Et/ot)}let G=[];for(let K=0,Mt=O.length,_t=Mt-1,Lt=K+1;K<Mt;K++,_t++,Lt++)_t===Mt&&(_t=0),Lt===Mt&&(Lt=0),G[K]=W(O[K],O[_t],O[Lt]);let Y=[],ht,vt=G.concat();for(let K=0,Mt=U;K<Mt;K++){let _t=A[K];ht=[];for(let Lt=0,Et=_t.length,ot=Et-1,ct=Lt+1;Lt<Et;Lt++,ot++,ct++)ot===Et&&(ot=0),ct===Et&&(ct=0),ht[Lt]=W(_t[Lt],_t[ot],_t[ct]);Y.push(ht),vt=vt.concat(ht)}let Yt;if(p===0)Yt=Xi.triangulateShape(O,A);else{let K=[],Mt=[];for(let _t=0;_t<p;_t++){let Lt=_t/p,Et=f*Math.cos(Lt*Math.PI/2),ot=m*Math.sin(Lt*Math.PI/2)+x;for(let ct=0,Tt=O.length;ct<Tt;ct++){let Qt=z(O[ct],G[ct],ot);nt(Qt.x,Qt.y,-Et),Lt===0&&K.push(Qt)}for(let ct=0,Tt=U;ct<Tt;ct++){let Qt=A[ct];ht=Y[ct];let ee=[];for(let H=0,Oe=Qt.length;H<Oe;H++){let ce=z(Qt[H],ht[H],ot);nt(ce.x,ce.y,-Et),Lt===0&&ee.push(ce)}Lt===0&&Mt.push(ee)}}Yt=Xi.triangulateShape(K,Mt)}let k=Yt.length,et=m+x;for(let K=0;K<D;K++){let Mt=d?z(S[K],vt[K],et):S[K];M?(_.copy(E.normals[0]).multiplyScalar(Mt.x),T.copy(E.binormals[0]).multiplyScalar(Mt.y),w.copy(b[0]).add(_).add(T),nt(w.x,w.y,w.z)):nt(Mt.x,Mt.y,0)}for(let K=1;K<=h;K++)for(let Mt=0;Mt<D;Mt++){let _t=d?z(S[Mt],vt[Mt],et):S[Mt];M?(_.copy(E.normals[K]).multiplyScalar(_t.x),T.copy(E.binormals[K]).multiplyScalar(_t.y),w.copy(b[K]).add(_).add(T),nt(w.x,w.y,w.z)):nt(_t.x,_t.y,u/h*K)}for(let K=p-1;K>=0;K--){let Mt=K/p,_t=f*Math.cos(Mt*Math.PI/2),Lt=m*Math.sin(Mt*Math.PI/2)+x;for(let Et=0,ot=O.length;Et<ot;Et++){let ct=z(O[Et],G[Et],Lt);nt(ct.x,ct.y,u+_t)}for(let Et=0,ot=A.length;Et<ot;Et++){let ct=A[Et];ht=Y[Et];for(let Tt=0,Qt=ct.length;Tt<Qt;Tt++){let ee=z(ct[Tt],ht[Tt],Lt);M?nt(ee.x,ee.y+b[h-1].y,b[h-1].x+_t):nt(ee.x,ee.y,u+_t)}}}ut(),At();function ut(){let K=s.length/3;if(d){let Mt=0,_t=D*Mt;for(let Lt=0;Lt<k;Lt++){let Et=Yt[Lt];Bt(Et[2]+_t,Et[1]+_t,Et[0]+_t)}Mt=h+p*2,_t=D*Mt;for(let Lt=0;Lt<k;Lt++){let Et=Yt[Lt];Bt(Et[0]+_t,Et[1]+_t,Et[2]+_t)}}else{for(let Mt=0;Mt<k;Mt++){let _t=Yt[Mt];Bt(_t[2],_t[1],_t[0])}for(let Mt=0;Mt<k;Mt++){let _t=Yt[Mt];Bt(_t[0]+D*h,_t[1]+D*h,_t[2]+D*h)}}n.addGroup(K,s.length/3-K,0)}function At(){let K=s.length/3,Mt=0;rt(O,Mt),Mt+=O.length;for(let _t=0,Lt=A.length;_t<Lt;_t++){let Et=A[_t];rt(Et,Mt),Mt+=Et.length}n.addGroup(K,s.length/3-K,1)}function rt(K,Mt){let _t=K.length;for(;--_t>=0;){let Lt=_t,Et=_t-1;Et<0&&(Et=K.length-1);for(let ot=0,ct=h+p*2;ot<ct;ot++){let Tt=D*ot,Qt=D*(ot+1),ee=Mt+Lt+Tt,H=Mt+Et+Tt,Oe=Mt+Et+Qt,ce=Mt+Lt+Qt;pt(ee,H,Oe,ce)}}}function nt(K,Mt,_t){l.push(K),l.push(Mt),l.push(_t)}function Bt(K,Mt,_t){Kt(K),Kt(Mt),Kt(_t);let Lt=s.length/3,Et=v.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);ne(Et[0]),ne(Et[1]),ne(Et[2])}function pt(K,Mt,_t,Lt){Kt(K),Kt(Mt),Kt(Lt),Kt(Mt),Kt(_t),Kt(Lt);let Et=s.length/3,ot=v.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);ne(ot[0]),ne(ot[1]),ne(ot[3]),ne(ot[1]),ne(ot[2]),ne(ot[3])}function Kt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function ne(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _m(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,t.options)}},gm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-u),new lt(d,1-m),new lt(x,1-g)]:[new lt(a,1-l),new lt(h,1-u),new lt(f,1-m),new lt(p,1-g)]}};function _m(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class i extends un{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,d=new lt,f=new F,m=new F,x=new F,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=e;v++){let b=n+v*h*s,M=Math.sin(b),E=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*E,o.push(u.x,u.y,u.z),d.x=v/e,d.y=T/(t.length-1),a.push(d.x,d.y);let _=l[3*T+0]*M,w=l[3*T+1],y=l[3*T+0]*E;c.push(_,w,y)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let M=b+v*t.length,E=M,T=M+t.length,_=M+t.length+1,w=M+1;r.push(E,T,w),r.push(_,w,T)}this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("uv",new Le(a,2)),this.setAttribute("normal",new Le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var $n=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*d-o;for(let b=0;b<c;b++){let M=b*u-r;m.push(M,-v,0),x.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),T=v+1+c*g;f.push(b,M,T),f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ps=class i extends un{constructor(t=new Mn([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;Xi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];Xi.isClockWise(v)===!0&&(m[p]=v.reverse())}let x=Xi.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];f=f.concat(v)}for(let p=0,g=f.length;p<g;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){let v=x[p],b=v[0]+u,M=v[1]+u,E=v[2]+u;n.push(b,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return xm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function xm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Is=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],b=g/n,M=o+b*a,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let y=w/e,S=s+y*r;u.x=-T*Math.cos(S),u.y=E,u.z=T*Math.sin(S),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(y+_,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],M=h[g][v],E=h[g+1][v],T=h[g+1][v+1];(g!==0||o>0)&&f.push(b,M,T),(g!==n-1||l<Math.PI)&&f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ln=class i extends un{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,m=new F;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,b=(s+1)*(x-1)+p,M=(s+1)*x+p;l.push(g,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ci=class i extends un{constructor(t=new $o(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new lt,h=new F,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(f,2));function x(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),v(),g()}function p(b){h=t.getPointAt(b/e,h);let M=o.normals[b],E=o.binormals[b];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,w=Math.sin(_),y=-Math.cos(_);l.x=y*M.x+w*E.x,l.y=y*M.y+w*E.y,l.z=y*M.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),T=(s+1)*b+(M-1),_=(s+1)*b+M,w=(s+1)*(b-1)+M;m.push(E,T,w),m.push(T,_,w)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(z0(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(z0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function z0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var Nd={clone:ir,merge:Gn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ye=class extends hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dn=class extends ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zl=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,a=2*e-n;break;case kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=t,l=2*n-e;break;case kh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-f)*p+(1.5+f)*x+.5*m,M=f*p-f*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+v*o[c+E]+b*o[l+E]+M*o[u+E];return r}},kl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Hl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=f*d+m*2,v=u[g],b=u[g+1],M=t*d+m*2,E=h[M],T=h[M+1],_=Sm(n,e,v,E,s);r[m]=Ud(_,x,b,T,p)}return r}};function Ud(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ud(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dl(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dl(this.settings)&&(V0(this.settings.inTangents,t),V0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dl(this.settings)&&(G0(this.settings.inTangents,t),G0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&up(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function V0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function G0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Al;var Ds=class extends di{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Fo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="color";var ql=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="number";var Yl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)li.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends di{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Fo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new jl,Jl=class{constructor(t){this.manager=t!==void 0?t:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Bh=new ze,k0=new F,H0=new F,Zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;k0.setFromMatrixPosition(t.matrixWorld),e.position.copy(k0),H0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(H0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new F,pl=new li,Hi=new F,sa=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fl,pl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new F,W0=new lt,X0=new lt,Rn=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,W0,X0),e.subVectors(X0,W0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qh=class extends Zr{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},jr=class extends Yr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Yh=class extends Zr{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends Yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},oa=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends Zr{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ir=-90,Lr=1,Kr=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let o=new Rn(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let a=new Rn(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let l=new Rn(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",Tm=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",wm="[^"+Ru.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Cu),Em=/(WCOD+)?/.source.replace("WCOD",wm),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),Pm=new RegExp("^"+Am+Em+Rm+Cm+"$"),Im=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],jh=class{constructor(t,e,n){let s=n||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(n)||ml.includes(e.objectIndex)||ml.includes(s)||ml.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=jh;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rv=new Float32Array(1);var q0=new ze,aa=class{constructor(t,e,n=0,s=1/0){this.ray=new Js(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return q0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(q0),this}intersectObject(t,e=!0,n=[]){return Jh(t,this,n,e),n.sort(Y0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jh(t[s],this,n,e);return n.sort(Y0),n}};function Y0(i,t){return i.distance-t.distance}function Jh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Jh(r[o],t,e,!0)}}var Yi=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Uu=class Uu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Uu.prototype.isMatrix2=!0;var Kh=Uu;var la=class extends Ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Pu(i,t,e,n){let s=Lm(n);switch(e){case mu:return i*t;case _u:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case gu:return i*t*3/s.components*s.byteLength;case Li:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case fc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case _a:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case Qn:case uu:return{byteLength:1,components:1};case eo:case du:case Ii:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Pi:case nc:case xi:return{byteLength:4,components:1};case fu:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ANISOTROPY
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform float backgroundBlurriness;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Vm,aomap_fragment:Gm,aomap_pars_fragment:km,batching_pars_vertex:Hm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:jm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Qm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Ag,envmap_vertex:gg,fog_vertex:_g,fog_pars_vertex:xg,fog_fragment:Mg,fog_pars_fragment:vg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:bg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Tg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Vg,map_fragment:Gg,map_pars_fragment:kg,map_particle_fragment:Hg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:jg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:$g,normal_fragment_maps:Qg,normal_pars_fragment:t1,normal_pars_vertex:e1,normal_vertex:n1,normalmap_pars_fragment:i1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:a1,opaque_fragment:l1,packing:c1,premultiplied_alpha_fragment:h1,project_vertex:u1,dithering_fragment:d1,dithering_pars_fragment:f1,roughnessmap_fragment:p1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:_1,shadowmap_vertex:x1,shadowmask_pars_fragment:M1,skinbase_vertex:v1,skinning_pars_vertex:y1,skinning_vertex:b1,skinnormal_vertex:S1,specularmap_fragment:T1,specularmap_pars_fragment:w1,tonemapping_fragment:A1,tonemapping_pars_fragment:E1,transmission_fragment:R1,transmission_pars_fragment:C1,uv_pars_fragment:P1,uv_pars_vertex:I1,uv_vertex:L1,worldpos_vertex:D1,background_vert:N1,background_frag:U1,backgroundCube_vert:F1,backgroundCube_frag:O1,cube_vert:B1,cube_frag:z1,depth_vert:V1,depth_frag:G1,distance_vert:k1,distance_frag:H1,equirect_vert:W1,equirect_frag:X1,linedashed_vert:q1,linedashed_frag:Y1,meshbasic_vert:Z1,meshbasic_frag:j1,meshlambert_vert:J1,meshlambert_frag:K1,meshmatcap_vert:$1,meshmatcap_frag:Q1,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},ba=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Qs});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===er&&(e.minFilter=Yn),new Kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Nt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ms||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hc(i,t,e){return new ba(i,{minFilter:er,generateMipmaps:t,type:Ii,colorSpace:Oo,depthBuffer:e})}function so(i,t,e){return new _i({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Nn,blending:Qs,depthTest:!1,depthWrite:!1})}function Od(i){return so(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(i){return so(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p_=256,zd=256,m_=512,Bu=class{constructor(t){this._cubeMapGenerator=new kc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ma(6/r),16),p_),a=Math.min(2*o,zd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hc(o,!1,!1),n.texture.minFilter=Yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=g_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ms||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ma(s),zd),m_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function g_(){return so("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Ki={basic:{uniforms:Gn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Gn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Gn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Gn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Gn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Gn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Gn([$t.points,$t.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Gn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Gn([$t.common,$t.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Gn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Gn([$t.sprite,$t.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Gn([$t.common,$t.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Gn([$t.lights,$t.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ki.physical={uniforms:Gn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Vc={r:0,b:0,g:0},__=new ze,of=new ve;of.set(-1,0,0,0,1,0,0,0,1);function x_(i,t,e,n,s,r){let o=new Te(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let _=T.mapping;(_===ms||_===Bs||_===ua||_===da)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(E):T=t.get(T)}return T}function p(E){let T=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let w=E.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==w){let y=T.image;if(!(y&&(T.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;m===null&&(m=new Bu(i)),_.renderTarget=m.fromTexture(T,w,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(E){let T=!1,_=x(E);_===null?b(o,a):_&&_.isColor&&(b(_,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let _=x(T);_&&_.isCubeTexture?(c===void 0&&(c=new Nt(new Pn(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:ir(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Ue.getTransfer(_.colorSpace)!==Ye,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Nt(new $n(2,2),new _i({name:"BackgroundMaterial",uniforms:ir(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(_.colorSpace)!==Ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,T){E.getRGB(Vc,Eu(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:g,addToRenderList:v,dispose:M}}function M_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,C,P,U,O){let z=!1,D=u(A,U,P,C);r!==D&&(r=D,c(r.object)),z=f(A,U,P,O),z&&m(A,U,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(A,C,P,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,C,P,U){let O=U.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let D=A.isInstancedMesh===!0?A.id:0,W=z[D];W===void 0&&(W={},z[D]=W);let G=W[P.id];G===void 0&&(G={},W[P.id]=G);let Y=G[O];return Y===void 0&&(Y=d(l()),G[O]=Y),Y}function d(A){let C=[],P=[],U=[];for(let O=0;O<e;O++)C[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:A,attributes:{},index:null}}function f(A,C,P,U){let O=r.attributes,z=C.attributes,D=0,W=P.getAttributes();for(let G in W)if(W[G].location>=0){let ht=O[G],vt=z[G];if(vt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function m(A,C,P,U){let O={},z=C.attributes,D=0,W=P.getAttributes();for(let G in W)if(W[G].location>=0){let ht=z[G];ht===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ht=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ht=A.instanceColor));let vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),O[G]=vt,D++}r.attributes=O,r.attributesNum=D,r.index=U}function x(){let A=r.newAttributes;for(let C=0,P=A.length;C<P;C++)A[C]=0}function p(A){g(A,0)}function g(A,C){let P=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;P[A]=1,U[A]===0&&(i.enableVertexAttribArray(A),U[A]=1),O[A]!==C&&(i.vertexAttribDivisor(A,C),O[A]=C)}function v(){let A=r.newAttributes,C=r.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==A[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function b(A,C,P,U,O,z,D){D===!0?i.vertexAttribIPointer(A,C,P,O,z):i.vertexAttribPointer(A,C,P,U,O,z)}function M(A,C,P,U){x();let O=U.attributes,z=P.getAttributes(),D=C.defaultAttributeValues;for(let W in z){let G=z[W];if(G.location>=0){let Y=O[W];if(Y===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){let ht=Y.normalized,vt=Y.itemSize,Yt=t.get(Y);if(Yt===void 0)continue;let k=Yt.buffer,et=Yt.type,ut=Yt.bytesPerElement,At=et===i.INT||et===i.UNSIGNED_INT||Y.gpuType===nc;if(Y.isInterleavedBufferAttribute){let rt=Y.data,nt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Bt=Y.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let pt=0;pt<G.locationSize;pt++)g(G.location+pt,rt.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<G.locationSize;pt++)p(G.location+pt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let pt=0;pt<G.locationSize;pt++)b(G.location+pt,vt/G.locationSize,et,ht,nt*ut,(Bt+vt/G.locationSize*pt)*ut,At)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)g(G.location+rt,Y.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let rt=0;rt<G.locationSize;rt++)b(G.location+rt,vt/G.locationSize,et,ht,vt*ut,vt/G.locationSize*rt*ut,At)}}else if(D!==void 0){let ht=D[W];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(G.location,ht);break;case 3:i.vertexAttrib3fv(G.location,ht);break;case 4:i.vertexAttrib4fv(G.location,ht);break;default:i.vertexAttrib1fv(G.location,ht)}}}}v()}function E(){y();for(let A in n){let C=n[A];for(let P in C){let U=C[P];for(let O in U){let z=U[O];for(let D in z)h(z[D].object),delete z[D];delete U[O]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let P in C){let U=C[P];for(let O in U){let z=U[O];for(let D in z)h(z[D].object),delete z[D];delete U[O]}}delete n[A.id]}function _(A){for(let C in n){let P=n[C];for(let U in P){let O=P[U];if(O[A.id]===void 0)continue;let z=O[A.id];for(let D in z)h(z[D].object),delete z[D];delete O[A.id]}}}function w(A){for(let C in n){let P=n[C],U=A.isInstancedMesh===!0?A.id:0,O=P[U];if(O!==void 0){for(let z in O){let D=O[z];for(let W in D)h(D[W].object),delete D[W];delete O[z]}delete P[U],Object.keys(P).length===0&&delete n[C]}}}function y(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function v_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function y_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Li&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Qn&&_!==xi&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(_e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:T}}function b_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,b=v*4,M=g.clippingState||null;l.value=M,M=h(m,d,b,f);for(let E=0;E!==b;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,M=f;b!==x;++b,M+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Vd=256,S_=3,T_=20,af=256,lf=16,w_=3,A_=new F,E_=new Te,io=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=A_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(E_));let p=new Kr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vd,Ma(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===Bs?this._setSize(t.image.length===0?Vd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hc(t,!1,!1),n=Math.log2(t)-S_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-w_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function R_(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function C_(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function P_(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T_}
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
	`)}function I_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ua||f===da)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new ba(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===ua||f===da,x=f===ms||f===Bs;if(m||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new io(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new io(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===ua?d.mapping=ms:f===da&&(d.mapping=Bs),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function L_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,b=p.count>=65535?Ho:ko,M=new b(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,y=0;w<v;w+=3){let S=_[w+0],A=_[w+1],C=_[w+2];E[y++]=S,E[y++]=A,E[y++]=A,E[y++]=C,E[y++]=C,E[y++]=S}}else{g=p.version;for(let _=0,w=0;_<v;_+=3){let y=_+0,S=_+1,A=_+2;E[w++]=y,E[w++]=S,E[w++]=S,E[w++]=A,E[w++]=A,E[w++]=y}}M.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,M)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function N_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:pe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F_(i,t,e){let n=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*u),_=new Go(T,M,E,u);_.type=xi,_.needsUpdate=!0;let w=b*4;for(let S=0;S<u;S++){let A=p[S],C=g[S],P=v[S],U=M*E*4*S;for(let O=0;O<A.count;O++){let z=O*w;f===!0&&(s.fromBufferAttribute(A,O),T[U+z+0]=s.x,T[U+z+1]=s.y,T[U+z+2]=s.z,T[U+z+3]=0),m===!0&&(s.fromBufferAttribute(C,O),T[U+z+4]=s.x,T[U+z+5]=s.y,T[U+z+6]=s.z,T[U+z+7]=0),x===!0&&(s.fromBufferAttribute(P,O),T[U+z+8]=s.x,T[U+z+9]=s.y,T[U+z+10]=s.z,T[U+z+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new lt(M,E)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function O_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var B_={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function z_(i,t,e,n,s,r){let o=new ci(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(h,u),f=new oa(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,b=[],M=!1,E=performance.now();this.setSize=function(T,_){o.setSize(T,_),a!==null&&a.setSize(T,_),l!==null&&l.setSize(T,_);for(let w=0;w<b.length;w++){let y=b[w];y.setSize&&y.setSize(T,_)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let _=o.width,w=o.height;b.length>0&&a===null&&(a=new ci(_,w,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new ci(_,w,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&b.some(S=>S.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new us(_,w),r===!0&&(c.format=ji,c.type=nr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let S=0;S<b.length;S++){let A=b[S];A.setSize&&A.setSize(_,w),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,_){if(p||T.toneMapping===Zi&&b.length===0)return!1;if(v=_,_!==null){let w=_.width,y=_.height;(o.width!==w||o.height!==y)&&this.setSize(w,y)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Zi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,p=!0;let _=performance.now(),w=(_-E)/1e3;E=_;let y=o,S=a;for(let A=0;A<b.length;A++){let C=b[A];C.enabled!==!1&&(C.render(T,S,y,w),C.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},Ue.getTransfer(m)===Ye&&(u.defines.SRGB_TRANSFER="");let A=B_[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(v),T.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var cf=new Zn,hf=new us(1,1),uf=new Yo(1),df=new Go,ff=new Cl,pf=new qo,Gd=[],kd=[],Hd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xc(i,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),yn(e,n)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),yn(e,n)}}function q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;Hd.set(n),i.uniformMatrix4fv(this.addr,!1,Hd),yn(e,n)}}function Y_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function qc(i){return i.version===0&&(i.compareFunction=vu,i.needsUpdate=!0),i}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qc(hf):r=cf,e.setTexture2D(t||r,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ff,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qc(uf):r=pf,e.setTextureCube(t||r,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||df,s)}function rx(i){switch(i){case 5126:return V_;case 35664:return G_;case 35665:return k_;case 35666:return H_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return j_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return $_;case 36295:return Q_;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function lx(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function cx(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function hx(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ux(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dx(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function px(i,t){i.uniform2iv(this.addr,t)}function mx(i,t){i.uniform3iv(this.addr,t)}function gx(i,t){i.uniform4iv(this.addr,t)}function _x(i,t){i.uniform1uiv(this.addr,t)}function xx(i,t){i.uniform2uiv(this.addr,t)}function Mx(i,t){i.uniform3uiv(this.addr,t)}function vx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=qc(hf):o=cf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function bx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ff,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=qc(uf):o=pf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Tx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||df,r[o])}function wx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return Mx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Tx}}var zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rx(e.type)}},Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wx(e.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function qd(i,t){i.seq.push(t),i.map[t.id]=t}function Ax(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qd(e,c===void 0?new zu(a,i,t):new Vu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Gu(a),qd(e,u)),e=u}}}var no=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ax(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ex=37297,Rx=0;function Cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zd=new ve;function Px(i){Ue._getMatrix(Zd,Ue.workingColorSpace,i);let t=`mat3( ${Zd.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(t),a)}else return r}function Ix(i,t){let e=Px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[ha]:"ACESFilmic",[au]:"AgX",[lu]:"Neutral",[ou]:"Custom"};function Dx(i,t){let e=Lx[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gc=new F;function Nx(){Ue.getLuminanceCoefficients(Gc);let i=Gc.x.toFixed(4),t=Gc.y.toFixed(4),e=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ya(i){return i!==""}function Jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(Bx,zx)}function zx(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ku(e)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(i){return i.replace(Vx,Gx)}function Gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kx={[$s]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function Hx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[Bs]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[nu]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xx(e),u=Yx(e),d=Ux(e),f=Fx(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(x=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=ku(o),o=Jd(o,e),o=Kd(o,e),a=ku(a),a=Jd(a,e),a=Kd(a,e),o=$d(o),a=$d(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,b=g+p+a,M=Yd(s,s.VERTEX_SHADER,v),E=Yd(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(S){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",U=A.trim(),O=C.trim(),z=P.trim(),D=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let G=jd(s,M,"vertex"),Y=jd(s,E,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+G+`
`+Y)}else U!==""?_e("WebGLProgram: Program Info Log:",U):(O===""||z==="")&&(W=!1);W&&(S.diagnostics={runnable:D,programLog:U,vertexShader:{log:O,prefix:x},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(E),_=new no(s,m),w=Ox(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,Ex)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var jx=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wu(t),e.set(t,n)),n}},Wu=class{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}};function Jx(i){return i===zs||i===_a||i===xa}function Kx(i,t,e,n,s,r){let o=new zr,a=new Hu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,y,S,A,C){let P=S.fog,U=A.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?S.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||O,z),W=d[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&_e("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ht=Y!==void 0?Y.length:0,vt=0;U.morphAttributes.position!==void 0&&(vt=1),U.morphAttributes.normal!==void 0&&(vt=2),U.morphAttributes.color!==void 0&&(vt=3);let Yt,k,et,ut;if(W){let Zt=Ki[W];Yt=Zt.vertexShader,k=Zt.fragmentShader}else{Yt=_.vertexShader,k=_.fragmentShader;let Zt=a.getVertexShaderStage(_),Se=a.getFragmentShaderStage(_);a.update(_,Zt,Se),et=Zt.id,ut=Se.id}let At=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),nt=A.isInstancedMesh===!0,Bt=A.isBatchedMesh===!0,pt=!!_.map,Kt=!!_.matcap,ne=!!D,K=ne&&D.isPMREMTexture===!0,Mt=!!_.aoMap,_t=!!_.lightMap,Lt=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,ot=!!_.displacementMap,ct=!!_.emissiveMap,Tt=!!_.metalnessMap,Qt=!!_.roughnessMap,ee=_.anisotropy>0,H=_.clearcoat>0,Oe=_.diffuseRoughness>0,ce=_.dispersion>0,Ae=_.retroreflectivity>0,Ct=_.iridescence>0,He=_.sheen>0,ie=_.transmission>0,ae=ee&&!!_.anisotropyMap,N=H&&!!_.clearcoatMap,R=H&&!!_.clearcoatNormalMap,q=H&&!!_.clearcoatRoughnessMap,gt=Oe&&!!_.diffuseRoughnessMap,at=Ct&&!!_.iridescenceMap,Dt=Ct&&!!_.iridescenceThicknessMap,zt=He&&!!_.sheenColorMap,it=He&&!!_.sheenRoughnessMap,st=!!_.specularMap,Ut=!!_.specularColorMap,te=!!_.specularIntensityMap,V=ie&&!!_.transmissionMap,tt=ie&&!!_.thicknessMap,xt=!!_.gradientMap,Pt=!!_.alphaMap,kt=_.alphaTest>0,Xt=!!_.alphaHash,me=!!_.extensions,yt=Zi;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(yt=i.toneMapping);let we=K?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,le={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:Yt,fragmentShader:k,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Bt,batchingColor:Bt&&A._colorsTexture!==null,instancing:nt,instancingColor:nt&&A.instanceColor!==null,instancingMorph:nt&&A.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:pt,matcap:Kt,envMap:ne,envMapMode:ne&&D.mapping,envMapPMREM:K,envMapMaxLod:K?we.length-1:null,envMapSize:K?we[0].width:null,aoMap:Mt,lightMap:_t,bumpMap:Lt,normalMap:Et,displacementMap:ot,emissiveMap:ct,normalMapObjectSpace:Et&&_.normalMapType===_d,normalMapTangentSpace:Et&&_.normalMapType===Bc,packedNormalMap:Et&&_.normalMapType===Bc&&Jx(_.normalMap.format),metalnessMap:Tt,roughnessMap:Qt,anisotropy:ee,anisotropyMap:ae,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:q,diffuseRoughness:Oe,diffuseRoughnessMap:gt,dispersion:ce,retroreflection:Ae,iridescence:Ct,iridescenceMap:at,iridescenceThicknessMap:Dt,sheen:He,sheenColorMap:zt,sheenRoughnessMap:it,specularMap:st,specularColorMap:Ut,specularIntensityMap:te,transmission:ie,transmissionMap:V,thicknessMap:tt,gradientMap:xt,opaque:_.transparent===!1&&_.blending===Qr&&_.alphaToCoverage===!1,alphaMap:Pt,alphaTest:kt,alphaHash:Xt,combine:_.combine,mapUv:pt&&f(_.map.channel),aoMapUv:Mt&&f(_.aoMap.channel),lightMapUv:_t&&f(_.lightMap.channel),bumpMapUv:Lt&&f(_.bumpMap.channel),normalMapUv:Et&&f(_.normalMap.channel),displacementMapUv:ot&&f(_.displacementMap.channel),emissiveMapUv:ct&&f(_.emissiveMap.channel),metalnessMapUv:Tt&&f(_.metalnessMap.channel),roughnessMapUv:Qt&&f(_.roughnessMap.channel),anisotropyMapUv:ae&&f(_.anisotropyMap.channel),clearcoatMapUv:N&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(_.sheenRoughnessMap.channel),specularMapUv:st&&f(_.specularMap.channel),specularColorMapUv:Ut&&f(_.specularColorMap.channel),specularIntensityMapUv:te&&f(_.specularIntensityMap.channel),transmissionMapUv:V&&f(_.transmissionMap.channel),thicknessMapUv:tt&&f(_.thicknessMap.channel),alphaMapUv:Pt&&f(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Et||ee),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(pt||Pt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:pt&&_.map.isVideoTexture===!0&&Ue.getTransfer(_.map.colorSpace)===Ye,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(_.emissiveMap.colorSpace)===Ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:me&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&_.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let y in _.defines)w.push(y),w.push(_.defines[y]);return _.isRawShaderMaterial===!1&&(p(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let w=d[_.type],y;if(w){let S=Ki[w];y=Nd.clone(S.uniforms)}else y=_.uniforms;return y}function b(_,w){let y=h.get(w);return y!==void 0?++y.usedTimes:(y=new Zx(i,w,_,s),c.push(y),h.set(w,y)),y}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function $x(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ef(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,p,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=g),t++,v}function l(d,f,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(d,f,m,x,p,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(d,f,m,x,p,g){let v=a(d,f,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Qx),n.length>1&&n.sort(f||tf),s.length>1&&s.sort(f||tf)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function tM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ef,i.set(n,[o])):s>=r.length?(o=new ef,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function eM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Te};break;case"SpotLight":e={position:new F,direction:new F,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":e={color:new Te,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function nM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var iM=0;function sM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rM(i){let t=new eM,e=nM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ze,o=new ze;function a(c){let h=0,u=0,d=0,f=0,m=0,x=0,p=0,g=0,v=0,b=0,M=0,E=0,T=0,_=0,w=0,y=0;c.sort(sM);for(let A=0,C=c.length;A<C;A++){let P=c[A],U=P.color,O=P.intensity,z=P.distance,D=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zs?D=P.shadow.map.texture:D=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=D;let ht=G.getViewportCount();for(let vt=0;vt<ht;vt++)n.sunShadowMatrix[x+vt]=G.getMatrix(vt),n.sunShadowCascade[x+vt]=G._cascadeData[vt];x+=ht,m++}n.sun[f]=W,f++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(U).multiplyScalar(O),W.distance=z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;let G=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,G.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[v]=G.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=D,_++}v++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(U).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=W,b++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let G=P.shadow,Y=e.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[M]=W,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.sunLength!==f||S.directionalLength!==p||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==b||S.hemiLength!==M||S.numSunShadows!==m||S.numDirectionalShadows!==E||S.numPointShadows!==T||S.numSpotShadows!==_||S.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-y,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=y,S.sunLength=f,S.directionalLength=p,S.pointLength=g,S.spotLength=v,S.rectAreaLength=b,S.hemiLength=M,S.numSunShadows=m,S.numDirectionalShadows=E,S.numPointShadows=T,S.numSpotShadows=_,S.numSpotMaps=w,n.version=iM++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function nf(i){let t=new rM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function oM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nf(i),t.set(s,[a])):r>=o.length?(a=new nf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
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
}`,cM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],hM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sf=new ze,va=new F,Ou=new F;function uM(i,t,e){let n=new Cs,s=new lt,r=new lt,o=new en,a=new zl,l=new Vl,c={},h=e.maxTextureSize,u={[Os]:Nn,[Nn]:Os,[Ze]:Ze},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:aM,fragmentShader:lM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new un;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let g=this.type;this.render=function(T,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===J0&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let y=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Qs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=T.length;U<O;U++){let z=T[U],D=z.shadow;if(D===void 0){_e("WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let W=D.getFrameExtents();s.multiply(W),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,D.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||P===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===$r){if(z.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ci(s.x,s.y,{format:zs,type:Ii,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),D.map.texture.name=z.name+".shadowMap",D.map.depthTexture=new us(s.x,s.y,xi),D.map.depthTexture.name=z.name+".shadowMapDepth",D.map.depthTexture.format=qi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=an,D.map.depthTexture.magFilter=an}else z.isPointLight?(D.map=new ba(s.x),D.map.depthTexture=new Yo(s.x,Pi)):(D.map=new ci(s.x,s.y),D.map.depthTexture=new us(s.x,s.y,Pi)),D.map.depthTexture.name=z.name+".shadowMap",D.map.depthTexture.format=qi,this.type===$s?(D.map.depthTexture.compareFunction=G?Mu:xu,D.map.depthTexture.minFilter=Yn,D.map.depthTexture.magFilter=Yn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=an,D.map.depthTexture.magFilter=an);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Y=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();z.isPointLight!==!0&&D.updateMatrices(z,w);let ht=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let vt=0;vt<Y;vt++){let Yt=D.getCamera(vt);if(z.isPointLight){let k=D.camera,et=D.matrix,ut=z.distance||k.far;ut!==k.far&&(k.far=ut,k.updateProjectionMatrix()),va.setFromMatrixPosition(z.matrixWorld),k.position.copy(va),Ou.copy(k.position),Ou.add(cM[vt]),k.up.copy(hM[vt]),k.lookAt(Ou),k.updateMatrixWorld(),et.makeTranslation(-va.x,-va.y,-va.z),sf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),D._frustum.setFromProjectionMatrix(sf,k.coordinateSystem,k.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(D.map),i.clear());let k=D.getViewport(vt);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),C.viewport(o)}n=D.getFrustum(vt),M(_,w,Yt,z,ht,this.type)}D.isPointLightShadow!==!0&&this.type===$r&&v(D,w),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(y,S,A)};function v(T,_){let w=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new ci(s.x,s.y,{format:zs,type:Ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,w,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,w,f,x,null)}function b(T,_,w,y){let S=null,A=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)S=A;else if(S=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let C=S.uuid,P=_.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let O=U[P];O===void 0&&(O=S.clone(),U[P]=O,_.addEventListener("dispose",E)),S=O}if(S.visible=_.visible,S.wireframe=_.wireframe,y===$r?S.side=_.shadowSide!==null?_.shadowSide:_.side:S.side=_.shadowSide!==null?_.shadowSide:u[_.side],S.alphaMap=_.alphaMap,S.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,S.map=_.map,S.clipShadows=_.clipShadows,S.clippingPlanes=_.clippingPlanes,S.clipIntersection=_.clipIntersection,S.displacementMap=_.displacementMap,S.displacementScale=_.displacementScale,S.displacementBias=_.displacementBias,S.wireframeLinewidth=_.wireframeLinewidth,S.linewidth=_.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=i.properties.get(S);C.light=w}return S}function M(T,_,w,y,S,A){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===$r)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let U=t.update(T),O=T.material;if(Array.isArray(O)){let z=U.groups;for(let D=0,W=z.length;D<W;D++){let G=z[D],Y=O[G.materialIndex];if(Y&&Y.visible){let ht=b(T,Y,y,A);T.onBeforeShadow(i,T,_,w,U,ht,G),i.renderBufferDirect(w,null,U,ht,T,G),T.onAfterShadow(i,T,_,w,U,ht,G)}}}else if(O.visible){let z=b(T,O,y,A);T.onBeforeShadow(i,T,_,w,U,z,null),i.renderBufferDirect(w,null,U,z,T,null),T.onAfterShadow(i,T,_,w,U,z,null)}}let P=T.children;for(let U=0,O=P.length;U<O;U++)M(P[U],_,w,y,S,A)}function E(T){T.target.removeEventListener("dispose",E);for(let w in c){let y=c[w],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function dM(i,t){function e(){let V=!1,tt=new en,xt=null,Pt=new en(0,0,0,0);return{setMask:function(kt){xt!==kt&&!V&&(i.colorMask(kt,kt,kt,kt),xt=kt)},setLocked:function(kt){V=kt},setClear:function(kt,Xt,me,yt,we){we===!0&&(kt*=yt,Xt*=yt,me*=yt),tt.set(kt,Xt,me,yt),Pt.equals(tt)===!1&&(i.clearColor(kt,Xt,me,yt),Pt.copy(tt))},reset:function(){V=!1,xt=null,Pt.set(-1,0,0,0)}}}function n(){let V=!1,tt=!1,xt=null,Pt=null,kt=null;return{setReversed:function(Xt){if(tt!==Xt){let me=t.get("EXT_clip_control");Xt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),tt=Xt;let yt=kt;kt=null,this.setClear(yt)}},getReversed:function(){return tt},setTest:function(Xt){Xt?rt(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Xt){xt!==Xt&&!V&&(i.depthMask(Xt),xt=Xt)},setFunc:function(Xt){if(tt&&(Xt=Ed[Xt]),Pt!==Xt){switch(Xt){case xl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Xt}},setLocked:function(Xt){V=Xt},setClear:function(Xt){kt!==Xt&&(kt=Xt,tt&&(Xt=1-Xt),i.clearDepth(Xt))},reset:function(){V=!1,xt=null,Pt=null,kt=null,tt=!1}}}function s(){let V=!1,tt=null,xt=null,Pt=null,kt=null,Xt=null,me=null,yt=null,we=null;return{setTest:function(le){V||(le?rt(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(le){tt!==le&&!V&&(i.stencilMask(le),tt=le)},setFunc:function(le,Zt,Se){(xt!==le||Pt!==Zt||kt!==Se)&&(i.stencilFunc(le,Zt,Se),xt=le,Pt=Zt,kt=Se)},setOp:function(le,Zt,Se){(Xt!==le||me!==Zt||yt!==Se)&&(i.stencilOp(le,Zt,Se),Xt=le,me=Zt,yt=Se)},setLocked:function(le){V=le},setClear:function(le){we!==le&&(i.clearStencil(le),we=le)},reset:function(){V=!1,tt=null,xt=null,Pt=null,kt=null,Xt=null,me=null,yt=null,we=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,b=null,M=null,E=null,T=null,_=null,w=new Te(0,0,0),y=0,S=!1,A=null,C=null,P=null,U=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=W>=2);let Y=null,ht={},vt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),k=new en().fromArray(vt),et=new en().fromArray(Yt);function ut(V,tt,xt,Pt){let kt=new Uint8Array(4),Xt=i.createTexture();i.bindTexture(V,Xt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<xt;me++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(tt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Xt}let At={};At[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Nr),Et(!1),ot($h),rt(i.CULL_FACE),_t(Qs);function rt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function nt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Bt(V,tt){return V===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===tt&&d[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),d[i.DRAW_FRAMEBUFFER]=tt,d[i.READ_FRAMEBUFFER]=tt,!0):d[V]===tt?!1:(i.bindFramebuffer(V,tt),d[V]=tt,!0)}function pt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),d[V]||null}function Kt(V,tt){let xt=m,Pt=!1;if(V){xt=f.get(tt),xt===void 0&&(xt=[],f.set(tt,xt));let kt=V.textures;if(xt.length!==kt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Xt=0,me=kt.length;Xt<me;Xt++)xt[Xt]=i.COLOR_ATTACHMENT0+Xt;xt.length=kt.length,Pt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(xt)}function ne(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let K={[tr]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[$0]:i.FUNC_REVERSE_SUBTRACT};K[Q0]=i.MIN,K[td]=i.MAX;let Mt={[ed]:i.ZERO,[tc]:i.ONE,[nd]:i.SRC_COLOR,[eu]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(V,tt,xt,Pt,kt,Xt,me,yt,we,le){if(V===Qs){p===!0&&(nt(i.BLEND),p=!1);return}if(p===!1&&(rt(i.BLEND),p=!0),V!==Ql){if(V!==g||le!==S){if((v!==tr||E!==tr)&&(i.blendEquation(i.FUNC_ADD),v=tr,E=tr),le)switch(V){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pe("WebGLState: Invalid blending: ",V);break}else switch(V){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",V);break}b=null,M=null,T=null,_=null,w.set(0,0,0),y=0,g=V,S=le}return}kt=kt||tt,Xt=Xt||xt,me=me||Pt,(tt!==v||kt!==E)&&(i.blendEquationSeparate(K[tt],K[kt]),v=tt,E=kt),(xt!==b||Pt!==M||Xt!==T||me!==_)&&(i.blendFuncSeparate(Mt[xt],Mt[Pt],Mt[Xt],Mt[me]),b=xt,M=Pt,T=Xt,_=me),(yt.equals(w)===!1||we!==y)&&(i.blendColor(yt.r,yt.g,yt.b,we),w.copy(yt),y=we),g=V,S=!1}function Lt(V,tt){V.side===Ze?nt(i.CULL_FACE):rt(i.CULL_FACE);let xt=V.side===Nn;tt&&(xt=!xt),Et(xt),V.blending===Qr&&V.transparent===!1?_t(Qs):_t(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Pt=V.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(V){A!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),A=V)}function ot(V){V!==Z0?(rt(i.CULL_FACE),V!==C&&(V===$h?i.cullFace(i.BACK):V===j0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),C=V}function ct(V){V!==P&&(D&&i.lineWidth(V),P=V)}function Tt(V,tt,xt){V?(rt(i.POLYGON_OFFSET_FILL),(U!==tt||O!==xt)&&(U=tt,O=xt,o.getReversed()&&(tt=-tt,xt=-xt),i.polygonOffset(tt,xt))):nt(i.POLYGON_OFFSET_FILL)}function Qt(V){V?rt(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function ee(V){V===void 0&&(V=i.TEXTURE0+z-1),Y!==V&&(i.activeTexture(V),Y=V)}function H(V,tt,xt){xt===void 0&&(Y===null?xt=i.TEXTURE0+z-1:xt=Y);let Pt=ht[xt];Pt===void 0&&(Pt={type:void 0,texture:void 0},ht[xt]=Pt),(Pt.type!==V||Pt.texture!==tt)&&(Y!==xt&&(i.activeTexture(xt),Y=xt),i.bindTexture(V,tt||At[V]),Pt.type=V,Pt.texture=tt)}function Oe(){let V=ht[Y];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function He(){try{i.texSubImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function N(){try{i.texStorage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function R(){try{i.texStorage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function q(){try{i.texImage2D(...arguments)}catch(V){pe("WebGLState:",V)}}function gt(){try{i.texImage3D(...arguments)}catch(V){pe("WebGLState:",V)}}function at(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function Dt(V,tt){u[V]!==tt&&(i.pixelStorei(V,tt),u[V]=tt)}function zt(V){k.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),k.copy(V))}function it(V){et.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function st(V,tt){let xt=c.get(tt);xt===void 0&&(xt=new WeakMap,c.set(tt,xt));let Pt=xt.get(V);Pt===void 0&&(Pt=i.getUniformBlockIndex(tt,V.name),i.uniformBlockBinding(tt,Pt,Pt),xt.set(V,Pt))}function Ut(V,tt,xt){let kt=c.get(tt).get(V);l[kt]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,kt,xt),l[kt]=xt)}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,ht={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,b=null,M=null,E=null,T=null,_=null,w=new Te(0,0,0),y=0,S=!1,A=null,C=null,P=null,U=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:nt,bindFramebuffer:Bt,getBoundFramebuffer:pt,drawBuffers:Kt,useProgram:ne,setBlending:_t,setMaterial:Lt,setFlipSided:Et,setCullFace:ot,setLineWidth:ct,setPolygonOffset:Tt,setScissorTest:Qt,activeTexture:ee,bindTexture:H,unbindTexture:Oe,compressedTexImage2D:ce,compressedTexImage3D:Ae,texImage2D:q,texImage3D:gt,pixelStorei:Dt,getParameter:at,updateUBOMapping:st,uniformBlockBinding:Ut,texStorage2D:N,texStorage3D:R,texSubImage2D:Ct,texSubImage3D:He,compressedTexSubImage2D:ie,compressedTexSubImage3D:ae,scissor:zt,viewport:it,reset:te}}function fM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return p?new OffscreenCanvas(N,R):zo("canvas")}function v(N,R,q){let gt=1,at=ae(N);if((at.width>q||at.height>q)&&(gt=q/Math.max(at.width,at.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Dt=Math.floor(gt*at.width),zt=Math.floor(gt*at.height);d===void 0&&(d=g(Dt,zt));let it=R?g(Dt,zt):d;return it.width=Dt,it.height=zt,it.getContext("2d").drawImage(N,0,0,Dt,zt),_e("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Dt+"x"+zt+")."),it}else return"data"in N&&_e("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),N;return N}function b(N){return N.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(N,R,q,gt,at,Dt=!1){if(N!==null){if(i[N]!==void 0)return i[N];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let zt;gt&&(zt=t.get("EXT_texture_norm16"),zt||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=R;if(R===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8),q===i.UNSIGNED_SHORT&&zt&&(it=zt.R16_EXT),q===i.SHORT&&zt&&(it=zt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),R===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8),q===i.UNSIGNED_SHORT&&zt&&(it=zt.RG16_EXT),q===i.SHORT&&zt&&(it=zt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),R===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),R===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),R===i.RGB&&(q===i.UNSIGNED_SHORT&&zt&&(it=zt.RGB16_EXT),q===i.SHORT&&zt&&(it=zt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),R===i.RGBA){let st=Dt?Bo:Ue.getTransfer(at);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=st===Ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&zt&&(it=zt.RGBA16_EXT),q===i.SHORT&&zt&&(it=zt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(N,R){let q;return N?R===null||R===Pi||R===nr?q=i.DEPTH24_STENCIL8:R===xi?q=i.DEPTH32F_STENCIL8:R===eo&&(q=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Pi||R===nr?q=i.DEPTH_COMPONENT24:R===xi?q=i.DEPTH_COMPONENT32F:R===eo&&(q=i.DEPTH_COMPONENT16),q}function w(N,R){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==Yn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function y(N){let R=new WeakRef(N);n.get(N).__ref=R,m.add(R),x.register(N,R,R)}function S(N){let R=n.get(N).__ref;R!==void 0&&(m.delete(R),x.unregister(R))}function A(N){P(N.target)}function C(N){U(N.target)}function P(N){N.removeEventListener("dispose",A),S(N),z(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function U(N){N.removeEventListener("dispose",C),S(N),W(N)}function O(){for(let N of m){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?U(R):P(R))}m.clear(),u.clear()}function z(N){let R=n.get(N);if(R.__webglInit===void 0)return;let q=N.source,gt=f.get(q);if(gt){let at=gt[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&D(N),Object.keys(gt).length===0&&f.delete(q)}n.remove(N)}function D(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let q=N.source,gt=f.get(q);delete gt[R.__cacheKey],o.memory.textures--}function W(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&P(q),N.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(R.__webglFramebuffer[at]))for(let Dt=0;Dt<R.__webglFramebuffer[at].length;Dt++)i.deleteFramebuffer(R.__webglFramebuffer[at][Dt]);else i.deleteFramebuffer(R.__webglFramebuffer[at]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[at])}else{if(Array.isArray(R.__webglFramebuffer))for(let at=0;at<R.__webglFramebuffer.length;at++)i.deleteFramebuffer(R.__webglFramebuffer[at]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let at=0;at<R.__webglColorRenderbuffer.length;at++)R.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[at]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let gt=N.textures;for(let at=0,Dt=gt.length;at<Dt;at++){let zt=n.get(gt[at]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(gt[at])}n.remove(N)}let G=0;function Y(){G=0}function ht(){return G}function vt(N){G=N}function Yt(){let N=G;return N>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function k(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function et(N,R){let q=n.get(N);if(N.isVideoTexture&&He(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let gt=N.image;if(gt===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(q,N,R);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+R)}function ut(N,R){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){_t(q,N,R);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+R)}function At(N,R){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){_t(q,N,R);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+R)}function rt(N,R){let q=n.get(N);if(N.version>0&&q.__version!==N.version){Lt(q,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+R)}let nt={[Ur]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},Bt={[an]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[hu]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[md]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},pt={[Md]:i.NEVER,[vu]:i.ALWAYS,[vd]:i.LESS,[xu]:i.LEQUAL,[yd]:i.EQUAL,[Mu]:i.GEQUAL,[bd]:i.GREATER,[Sd]:i.NOTEQUAL};function Kt(N,R){let q=R.magFilter,gt=R.minFilter;if(R.type===xi&&R.format!==qi&&R.format!==ji&&t.has("OES_texture_float_linear")===!1&&((q!==an||gt!==an&&gt!==ec)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=an,gt=gt!==an&&gt!==Yn&&R.mipmaps.length>0?ec:an),i.texParameteri(N,i.TEXTURE_WRAP_S,nt[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,nt[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,nt[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Bt[q]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Bt[gt]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,pt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===an||R.minFilter!==hu&&R.minFilter!==er||R.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ne(N,R){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",A),y(R));let gt=R.source,at=f.get(gt);at===void 0&&(at={},f.set(gt,at));let Dt=k(R);if(Dt!==N.__cacheKey){at[Dt]===void 0&&(at[Dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[Dt].usedTimes++;let zt=at[N.__cacheKey];zt!==void 0&&(at[N.__cacheKey].usedTimes--,zt.usedTimes===0&&D(R)),N.__cacheKey=Dt,N.__webglTexture=at[Dt].texture}return q}function K(N,R,q){return Math.floor(Math.floor(N/q)/R)}function Mt(N,R,q,gt){let Dt=N.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,q,gt,R.data);else{Dt.sort((te,V)=>te.start-V.start);let zt=0;for(let te=1;te<Dt.length;te++){let V=Dt[zt],tt=Dt[te],xt=V.start+V.count,Pt=K(tt.start,R.width,4),kt=K(V.start,R.width,4);tt.start<=xt+1&&Pt===kt&&K(tt.start+tt.count-1,R.width,4)===Pt?V.count=Math.max(V.count,tt.start+tt.count-V.start):(++zt,Dt[zt]=tt)}Dt.length=zt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let te=0,V=Dt.length;te<V;te++){let tt=Dt[te],xt=Math.floor(tt.start/4),Pt=Math.ceil(tt.count/4),kt=xt%R.width,Xt=Math.floor(xt/R.width),me=Pt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,kt,Xt,me,yt,q,gt,R.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function _t(N,R,q){let gt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(gt=i.TEXTURE_3D);let at=ne(N,R),Dt=R.source;e.bindTexture(gt,N.__webglTexture,i.TEXTURE0+q);let zt=n.get(Dt);if(Dt.version!==zt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let yt=Ue.getPrimaries(Ue.workingColorSpace),we=R.colorSpace===gs?null:Ue.getPrimaries(R.colorSpace),le=R.colorSpace===gs||yt===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let st=v(R.image,!1,s.maxTextureSize);st=ie(R,st);let Ut=r.convert(R.format,R.colorSpace),te=r.convert(R.type),V=T(R.internalFormat,Ut,te,R.normalized,R.colorSpace,R.isVideoTexture);Kt(gt,R);let tt,xt=R.mipmaps,Pt=R.isVideoTexture!==!0,kt=zt.__version===void 0||at===!0,Xt=Dt.dataReady,me=w(R,st);if(R.isDepthTexture)V=_(R.format===ji,R.type),kt&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,V,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,V,st.width,st.height,0,Ut,te,null));else if(R.isDataTexture)if(xt.length>0){Pt&&kt&&e.texStorage2D(i.TEXTURE_2D,me,V,xt[0].width,xt[0].height);for(let yt=0,we=xt.length;yt<we;yt++)tt=xt[yt],Pt?Xt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,tt.width,tt.height,Ut,te,tt.data):e.texImage2D(i.TEXTURE_2D,yt,V,tt.width,tt.height,0,Ut,te,tt.data);R.generateMipmaps=!1}else Pt?(kt&&e.texStorage2D(i.TEXTURE_2D,me,V,st.width,st.height),Xt&&Mt(R,st,Ut,te)):e.texImage2D(i.TEXTURE_2D,0,V,st.width,st.height,0,Ut,te,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Pt&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,V,xt[0].width,xt[0].height,st.depth);for(let yt=0,we=xt.length;yt<we;yt++)if(tt=xt[yt],R.format!==Li)if(Ut!==null)if(Pt){if(Xt)if(R.layerUpdates.size>0){let le=Pu(tt.width,tt.height,R.format,R.type);for(let Zt of R.layerUpdates){let Se=tt.data.subarray(Zt*le/tt.data.BYTES_PER_ELEMENT,(Zt+1)*le/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Zt,tt.width,tt.height,1,Ut,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,tt.width,tt.height,st.depth,Ut,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,V,tt.width,tt.height,st.depth,0,tt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,tt.width,tt.height,st.depth,Ut,te,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,V,tt.width,tt.height,st.depth,0,Ut,te,tt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Pt&&kt&&e.texStorage2D(i.TEXTURE_2D,me,V,xt[0].width,xt[0].height);for(let yt=0,we=xt.length;yt<we;yt++)tt=xt[yt],R.format!==Li?Ut!==null?Pt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,tt.width,tt.height,Ut,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,V,tt.width,tt.height,0,tt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?Xt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,tt.width,tt.height,Ut,te,tt.data):e.texImage2D(i.TEXTURE_2D,yt,V,tt.width,tt.height,0,Ut,te,tt.data)}else if(R.isDataArrayTexture)if(Pt){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,V,st.width,st.height,st.depth),Xt)if(R.layerUpdates.size>0){let yt=Pu(st.width,st.height,R.format,R.type);for(let we of R.layerUpdates){let le=st.data.subarray(we*yt/st.data.BYTES_PER_ELEMENT,(we+1)*yt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,st.width,st.height,1,Ut,te,le)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Ut,te,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,st.width,st.height,st.depth,0,Ut,te,st.data);else if(R.isData3DTexture)Pt?(kt&&e.texStorage3D(i.TEXTURE_3D,me,V,st.width,st.height,st.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Ut,te,st.data)):e.texImage3D(i.TEXTURE_3D,0,V,st.width,st.height,st.depth,0,Ut,te,st.data);else if(R.isFramebufferTexture){if(kt)if(Pt)e.texStorage2D(i.TEXTURE_2D,me,V,st.width,st.height);else{let yt=st.width,we=st.height;for(let le=0;le<me;le++)e.texImage2D(i.TEXTURE_2D,le,V,yt,we,0,Ut,te,null),yt>>=1,we>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==yt){yt.appendChild(st),u.add(R),yt.onpaint=Se=>{let ln=Se.changedElements;for(let ii of u)ln.includes(ii.image)&&(ii.needsUpdate=!0)},yt.requestPaint();return}let we;try{we=yt.getElementImageDefaultSize(st)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;yt.requestPaint();return}let le=Math.ceil(we.width),Zt=Math.ceil(we.height);if(le===0||Zt===0)return;(kt||N.__width!==le||N.__height!==Zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,le,Zt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=le,N.__height=Zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:le,height:Zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Pt&&kt){let yt=ae(xt[0]);e.texStorage2D(i.TEXTURE_2D,me,V,yt.width,yt.height)}for(let yt=0,we=xt.length;yt<we;yt++)tt=xt[yt],Pt?Xt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ut,te,tt):e.texImage2D(i.TEXTURE_2D,yt,V,Ut,te,tt);R.generateMipmaps=!1}else if(Pt){if(kt){let yt=ae(st);e.texStorage2D(i.TEXTURE_2D,me,V,yt.width,yt.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,te,st)}else e.texImage2D(i.TEXTURE_2D,0,V,Ut,te,st);b(R)&&R.mipmapsAutoUpdate===!0&&M(gt),zt.__version=Dt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Lt(N,R,q){if(R.image.length!==6)return;let gt=ne(N,R),at=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);let Dt=n.get(at);if(at.version!==Dt.__version||gt===!0){e.activeTexture(i.TEXTURE0+q);let zt=Ue.getPrimaries(Ue.workingColorSpace),it=R.colorSpace===gs?null:Ue.getPrimaries(R.colorSpace),st=R.colorSpace===gs||zt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ut=R.isCompressedTexture||R.image[0].isCompressedTexture,te=R.image[0]&&R.image[0].isDataTexture,V=[];for(let Zt=0;Zt<6;Zt++)!Ut&&!te?V[Zt]=v(R.image[Zt],!0,s.maxCubemapSize):V[Zt]=te?R.image[Zt].image:R.image[Zt],V[Zt]=ie(R,V[Zt]);let tt=V[0],xt=r.convert(R.format,R.colorSpace),Pt=r.convert(R.type),kt=T(R.internalFormat,xt,Pt,R.normalized,R.colorSpace),Xt=R.isVideoTexture!==!0,me=Dt.__version===void 0||gt===!0,yt=at.dataReady,we=w(R,tt);Kt(i.TEXTURE_CUBE_MAP,R);let le;if(R.isDepthTexture){if(kt=_(R.format===ji,R.type),me)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,kt,tt.width,tt.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,tt.width,tt.height,0,xt,Pt,null)}else if(Ut){Xt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,we,kt,tt.width,tt.height);for(let Zt=0;Zt<6;Zt++){le=V[Zt].mipmaps;for(let Se=0;Se<le.length;Se++){let ln=le[Se];R.format!==Li?xt!==null?Xt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se,0,0,ln.width,ln.height,xt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se,kt,ln.width,ln.height,0,ln.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se,0,0,ln.width,ln.height,xt,Pt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se,kt,ln.width,ln.height,0,xt,Pt,ln.data)}}}else{if(le=R.mipmaps,Xt&&me){le.length>0&&we++;let Zt=ae(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,we,kt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(te){Xt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,V[Zt].width,V[Zt].height,xt,Pt,V[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,V[Zt].width,V[Zt].height,0,xt,Pt,V[Zt].data);for(let Se=0;Se<le.length;Se++){let ii=le[Se].image[Zt].image;Xt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se+1,0,0,ii.width,ii.height,xt,Pt,ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se+1,kt,ii.width,ii.height,0,xt,Pt,ii.data)}}else{Xt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,xt,Pt,V[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,xt,Pt,V[Zt]);for(let Se=0;Se<le.length;Se++){let ln=le[Se];Xt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se+1,0,0,xt,Pt,ln.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Se+1,kt,xt,Pt,ln.image[Zt])}}}b(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Dt.__version=at.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Et(N,R,q,gt,at,Dt){let zt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),st=T(q.internalFormat,zt,it,q.normalized,q.colorSpace),Ut=n.get(R),te=n.get(q);if(te.__renderTarget=R,!Ut.__hasExternalTextures){let V=Math.max(1,R.width>>Dt),tt=Math.max(1,R.height>>Dt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Dt,st,V,tt,R.depth,0,zt,it,null):e.texImage2D(at,Dt,st,V,tt,0,zt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,at,te.__webglTexture,0,Ae(R)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,at,te.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(N,R,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let gt=R.depthTexture,at=gt&&gt.isDepthTexture?gt.type:null,Dt=_(R.stencilBuffer,at),zt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(R),Dt,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(R),Dt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,N)}else{let gt=R.textures;for(let at=0;at<gt.length;at++){let Dt=gt[at],zt=r.convert(Dt.format,Dt.colorSpace),it=r.convert(Dt.type),st=T(Dt.internalFormat,zt,it,Dt.normalized,Dt.colorSpace);Ct(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(R),st,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(R),st,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,st,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(N,R,q){let gt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(R.depthTexture);at.__renderTarget=R;let Dt=gt?R.depthTexture.image[0]:R.depthTexture.image;(!at.__webglTexture||Dt.width!==R.width||Dt.height!==R.height)&&(Dt.width=R.width,Dt.height=R.height,R.depthTexture.needsUpdate=!0),gt?rt(R.depthTexture,0):et(R.depthTexture,0);let zt=at.__webglTexture,it=Ae(R),st=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Ut=R.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===qi)Ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,st,zt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Ut,st,zt,0);else if(R.depthTexture.format===ji)Ct(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,st,zt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Ut,st,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(N){let R=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let gt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),gt){let at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,gt.removeEventListener("dispose",at)};gt.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=gt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let gt=0;gt<6;gt++)ct(R.__webglFramebuffer[gt],N,gt);else N.texture.mipmaps.length>0?ct(R.__webglFramebuffer[0],N,0):ct(R.__webglFramebuffer,N,0);else if(q){R.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[gt]),R.__webglDepthbuffer[gt]===void 0)R.__webglDepthbuffer[gt]=i.createRenderbuffer(),ot(R.__webglDepthbuffer[gt],N,!1);else{let at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=R.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Dt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ot(R.__webglDepthbuffer,N,!1);else{let at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(N,R,q){let gt=n.get(N);R!==void 0&&Et(gt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Tt(N)}function ee(N){let R=N.texture,q=n.get(N),gt=n.get(R);N.addEventListener("dispose",C),y(N);let at=N.textures,Dt=N.isWebGLCubeRenderTarget===!0,zt=at.length>1;if(zt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=R.version,o.memory.textures++),Dt){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(R.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let st=0;st<R.mipmaps.length;st++)q.__webglFramebuffer[it][st]=i.createFramebuffer()}else q.__webglFramebuffer[it]=i.createFramebuffer()}else{if(R.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<R.mipmaps.length;it++)q.__webglFramebuffer[it]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let it=0,st=at.length;it<st;it++){let Ut=n.get(at[it]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ct(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let st=at[it];q.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let Ut=r.convert(st.format,st.colorSpace),te=r.convert(st.type),V=T(st.internalFormat,Ut,te,st.normalized,st.colorSpace,N.isXRRenderTarget===!0),tt=Ae(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,V,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,q.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,R);for(let it=0;it<6;it++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)Et(q.__webglFramebuffer[it][st],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Et(q.__webglFramebuffer[it],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let it=0,st=at.length;it<st;it++){let Ut=at[it],te=n.get(Ut),V=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,te.__webglTexture),Kt(V,Ut),Et(q.__webglFramebuffer,N,Ut,i.COLOR_ATTACHMENT0+it,V,0),b(Ut)&&M(V)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,gt.__webglTexture),Kt(it,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)Et(q.__webglFramebuffer[st],N,R,i.COLOR_ATTACHMENT0,it,st);else Et(q.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,it,0);b(R)?M(it):R.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Tt(N)}function H(N){let R=N.textures;for(let q=0,gt=R.length;q<gt;q++){let at=R[q];if(b(at)&&at.mipmapsAutoUpdate===!0){let Dt=E(N),zt=n.get(at).__webglTexture;e.bindTexture(Dt,zt),M(Dt),e.unbindTexture()}}}let Oe=[];function ce(N){if(N.samples>0){if(Ct(N)===!1){let R=N.textures,q=N.width,gt=N.height,at=i.COLOR_BUFFER_BIT,Dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(N),it=R.length>1;if(it)for(let Ut=0;Ut<R.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ut=0;Ut<R.length;Ut++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);let te=n.get(R[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,q,gt,0,0,q,gt,at,i.NEAREST),l===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+Ut),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Oe.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Ut=0;Ut<R.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);let te=n.get(R[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ae(N){return Math.min(s.maxSamples,N.samples)}function Ct(N){let R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function He(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function ie(N,R){let q=N.colorSpace,gt=N.format,at=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Oo&&q!==gs&&(Ue.getTransfer(q)===Ye?(gt!==Li||at!==Qn)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",q)),R}function ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=Y,this.getTextureUnits=ht,this.setTextureUnits=vt,this.setTexture2D=et,this.setTexture2DArray=ut,this.setTexture3D=At,this.setTextureCube=rt,this.rebindTextures=Qt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Ct,this.dispose=O}function pM(i,t){function e(n,s=gs){let r,o=Ue.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===du)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===Li)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===_a||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===Mc||n===vc||n===yc||n===bc||n===Sc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===xa||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Xu,g={},v=e.getContextAttributes(),b=null,M=null,E=[],T=[],_=new lt,w=null,y=null,S=new Rn;S.viewport=new en;let A=new Rn;A.viewport=new en;let C=[S,A],P=new Kl,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let et=E[k];return et===void 0&&(et=new Vr,E[k]=et),et.getTargetRaySpace()},this.getControllerGrip=function(k){let et=E[k];return et===void 0&&(et=new Vr,E[k]=et),et.getGripSpace()},this.getHand=function(k){let et=E[k];return et===void 0&&(et=new Vr,E[k]=et),et.getHandSpace()};function z(k){let et=T.indexOf(k.inputSource);if(et===-1)return;let ut=E[et];ut!==void 0&&(ut.update(k.inputSource,k.frame,c||o),ut.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",W);for(let k=0;k<E.length;k++){let et=T[k];et!==null&&(T[k]=null,E[k].disconnect(et))}U=null,O=null,p.reset();for(let k in g)delete g[k];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),y!==null){let k=y.camera;k.fov=y.fov,k.zoom=y.zoom,k.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,At=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?ji:qi,At=v.stencil?nr:Pi);let nt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ci(d.textureWidth,d.textureHeight,{format:Li,type:Qn,depthTexture:new us(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ci(f.framebufferWidth,f.framebufferHeight,{format:Li,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(k){for(let et=0;et<k.removed.length;et++){let ut=k.removed[et],At=T.indexOf(ut);At>=0&&(T[At]=null,E[At].disconnect(ut))}for(let et=0;et<k.added.length;et++){let ut=k.added[et],At=T.indexOf(ut);if(At===-1){for(let nt=0;nt<E.length;nt++)if(nt>=T.length){T.push(ut),At=nt;break}else if(T[nt]===null){T[nt]=ut,At=nt;break}if(At===-1)break}let rt=E[At];rt&&rt.connect(ut)}}function G(k,et){et===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(et.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let et=k.near,ut=k.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),P.near=A.near=S.near=et,P.far=A.far=S.far=ut,(U!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,O=P.far),P.layers.mask=k.layers.mask|6,S.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let At=k.parent,rt=P.cameras;G(P,At);for(let nt=0;nt<rt.length;nt++)G(rt[nt],At);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),y===null&&k.isPerspectiveCamera&&(y={camera:k,fov:k.fov,zoom:k.zoom}),Y(k,P,At)};function Y(k,et,ut){ut===null?k.matrix.copy(et.matrixWorld):(k.matrix.copy(ut.matrixWorld),k.matrix.invert(),k.matrix.multiply(et.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(et.projectionMatrix),k.projectionMatrixInverse.copy(et.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=js*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(k){return g[k]};let ht=null;function vt(k,et){if(h=et.getViewerPose(c||o),m=et,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let At=!1;ut.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let pt=0;pt<ut.length;pt++){let Kt=ut[pt],ne=null;if(f!==null)ne=f.getViewport(Kt);else{let Mt=u.getViewSubImage(d,Kt);ne=Mt.viewport,pt===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let K=C[pt];K===void 0&&(K=new Rn,K.layers.enable(pt),K.viewport=new en,C[pt]=K),K.matrix.fromArray(Kt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Kt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ne.x,ne.y,ne.width,ne.height),pt===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(K)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let pt=u.getDepthInformation(ut[0]);pt&&pt.isValid&&pt.texture&&p.init(pt,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<ut.length;pt++){let Kt=ut[pt].camera;if(Kt){let ne=g[Kt];ne||(ne=new Zo,g[Kt]=ne);let K=u.getCameraImage(Kt);ne.sourceTexture=K}}}}for(let ut=0;ut<E.length;ut++){let At=T[ut],rt=E[ut];At!==null&&rt!==void 0&&rt.update(At,et,c||o)}ht&&ht(k,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let Yt=new rf;Yt.setAnimationLoop(vt),this.setAnimationLoop=function(k){ht=k},this.dispose=function(){}}},_M=new ze,mf=new ve;mf.set(-1,0,0,0,1,0,0,0,1);function xM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Eu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Nn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Nn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(mf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MM(i,t,e,n){let s={},r={};function o(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,b){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,_=M.length;T<_;T++){let w=M[T];if(Array.isArray(w))for(let y=0,S=w.length;y<S;y++)h(w[y],T,y,E);else h(w,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,M,E){if(d(v,b,M,E)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let y=0;y<_.length;y++){let S=_[y],A=x(S,!0);u(S,v.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function d(v,b,M,E){let T=v.value,_=b+"_"+M;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let w=E[_],y=!1;for(let S=0;S<T.length;S++)f(T[S],w,S)===!0&&(y=!0);return y}return f(T,E,_)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let E=b[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let b=v.uniforms,M=0,E=16;for(let _=0,w=b.length;_<w;_++){let y=Array.isArray(b[_])?b[_]:[b[_]];for(let S=0,A=y.length;S<A;S++){let C=y[S],P=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(b[_])||Array.isArray(C.value),O=M;for(let D=0,W=P.length;D<W;D++){let G=P[D],Y=x(G,U),ht=M%E,vt=ht%Y.boundary,Yt=ht+vt;M+=vt,Yt!==0&&E-Yt<Y.storage&&(M+=E-Yt),D===0&&(O=M),M+=Y.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((M-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function x(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var vM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function yM(){return Ji===null&&(Ji=new Il(vM,16,16,zs,Ii),Ji.name="DFG_LUT",Ji.minFilter=Yn,Ji.magFilter=Yn,Ji.wrapS=Wi,Ji.wrapT=Wi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Wc=class{constructor(t={}){let{canvas:e=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,p=new Set([ac,oc,rc]),g=new Set([Qn,Pi,eo,nr,ic,sc]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,_=[],w=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,C=null,P=null,U=null,O=null;this._outputColorSpace=Xn;let z=0,D=0,W=null,G=-1,Y=null,ht=new en,vt=new en,Yt=null,k=new Te(0),et=0,ut=e.width,At=e.height,rt=1,nt=null,Bt=null,pt=new en(0,0,ut,At),Kt=new en(0,0,ut,At),ne=!1,K=new Cs,Mt=new Ll,_t=!1,Lt=!1,Et=new ze,ot=new F,ct=new en,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ee(){return W===null?rt:1}let H=n;function Oe(I,X){return e.getContext(I,X)}let ce,Ae,Ct,He,ie,ae,N,R,q,gt,at,Dt,zt,it,st,Ut,te,V,tt,xt,Pt,kt,Xt;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),H===null){let X="webgl2";if(H=Oe(X,I),H===null)throw Oe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(I){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),pe("WebGLRenderer: "+I.message),I}function me(){ce=new L_(H),ce.init(),Pt=new pM(H,ce),Ae=new y_(H,ce,t,Pt),Ct=new dM(H,ce),Ae.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),P=H.createFramebuffer(),U=H.createFramebuffer(),O=H.createFramebuffer(),He=new U_(H),ie=new $x,ae=new fM(H,ce,Ct,ie,Ae,Pt,He),N=new I_(S),R=new Nm(H),kt=new M_(H,R),q=new D_(H,R,He,kt),gt=new O_(H,q,R,kt,He),V=new F_(H,Ae,ae),st=new b_(ie),at=new Kx(S,N,ce,Ae,kt,st),Dt=new xM(S,ie),zt=new tM,it=new oM(ce),te=new x_(S,N,Ct,gt,m,l),Ut=new uM(S,gt,Ae),Xt=new MM(H,He,Ae,Ct),tt=new v_(H,ce,He),xt=new N_(H,ce,He),He.programs=at.programs,S.capabilities=Ae,S.extensions=ce,S.properties=ie,S.renderLists=zt,S.shadowMap=Ut,S.state=Ct,S.info=He}x!==Qn&&(y=new z_(x,e.width,e.height,a,s,r));let yt=new qu(S,H);this.xr=yt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=ce.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ce.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(I){I===void 0||I===rt||(rt=I,this.setSize(ut,At,!1))},this.getSize=function(I){return I.set(ut,At)},this.setSize=function(I,X,$=!0){if(yt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=I,At=X,e.width=Math.floor(I*rt),e.height=Math.floor(X*rt),$===!0&&(e.style.width=I+"px",e.style.height=X+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(ut*rt,At*rt).floor()},this.setDrawingBufferSize=function(I,X,$){ut=I,At=X,rt=$,e.width=Math.floor(I*$),e.height=Math.floor(X*$),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(x===Qn){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ht)},this.getViewport=function(I){return I.copy(pt)},this.setViewport=function(I,X,$,j){I.isVector4?pt.set(I.x,I.y,I.z,I.w):pt.set(I,X,$,j),Ct.viewport(ht.copy(pt).multiplyScalar(ee()).round())},this.getScissor=function(I){return I.copy(Kt)},this.setScissor=function(I,X,$,j){I.isVector4?Kt.set(I.x,I.y,I.z,I.w):Kt.set(I,X,$,j),Ct.scissor(vt.copy(Kt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(I){Ct.setScissorTest(ne=I)},this.setOpaqueSort=function(I){nt=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,$=!0){let j=0;if(I){let J=!1;if(W!==null){let Gt=W.texture.format;J=p.has(Gt)}if(J){let Gt=W.texture.type,se=g.has(Gt),wt=te.getClearColor(),Ot=te.getClearAlpha(),he=wt.r,ge=wt.g,Pe=wt.b;se?(v[0]=he,v[1]=ge,v[2]=Pe,v[3]=Ot,H.clearBufferuiv(H.COLOR,0,v)):(b[0]=he,b[1]=ge,b[2]=Pe,b[3]=Ot,H.clearBufferiv(H.COLOR,0,b))}else j|=H.COLOR_BUFFER_BIT}X&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),y!==null&&y.dispose(),te.dispose(),zt.dispose(),it.dispose(),ae.dispose(),ie.dispose(),N.dispose(),gt.dispose(),q.dispose(),kt.dispose(),Xt.dispose(),at.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Mo),yt.removeEventListener("sessionend",Ba),es.stop()};function we(I){I.preventDefault(),Vo("WebGLRenderer: Context Lost."),A=!0}function le(){Vo("WebGLRenderer: Context Restored."),A=!1;let I=He.autoReset,X=Ut.enabled,$=Ut.autoUpdate,j=Ut.needsUpdate,J=Ut.type;me(),He.autoReset=I,Ut.enabled=X,Ut.autoUpdate=$,Ut.needsUpdate=j,Ut.type=J}function Zt(I){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Se(I){let X=I.target;X.removeEventListener("dispose",Se),ln(X)}function ln(I){ii(I),ie.remove(I)}function ii(I){let X=ie.get(I).programs;X!==void 0&&(X.forEach(function($){at.releaseProgram($)}),(I.isShaderMaterial||I.isNodeMaterial)&&at.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,$,j,J,Gt){X===null&&(X=Tt);let se=J.isMesh&&J.matrixWorld.determinantAffine()<0,wt=bo(I,X,$,j,J);Ct.setMaterial(j,se);let Ot=$.index,he=1;if(j.wireframe===!0){if(Ot=q.getWireframeAttribute($),Ot===void 0)return;he=2}let ge=$.drawRange,Pe=$.attributes.position,oe=ge.start*he,Ce=(ge.start+ge.count)*he;Gt!==null&&(oe=Math.max(oe,Gt.start*he),Ce=Math.min(Ce,(Gt.start+Gt.count)*he)),Ot!==null?(oe=Math.max(oe,0),Ce=Math.min(Ce,Ot.count)):Pe!=null&&(oe=Math.max(oe,0),Ce=Math.min(Ce,Pe.count));let nn=Ce-oe;if(nn<0||nn===1/0)return;kt.setup(J,j,wt,$,Ot);let Xe,qe=tt;if(Ot!==null&&(Xe=R.get(Ot),qe=xt,qe.setIndex(Xe)),J.isMesh)j.wireframe===!0?(Ct.setLineWidth(j.wireframeLinewidth*ee()),qe.setMode(H.LINES)):qe.setMode(H.TRIANGLES);else if(J.isLine){let _n=j.linewidth;_n===void 0&&(_n=1),Ct.setLineWidth(_n*ee()),J.isLineSegments?qe.setMode(H.LINES):J.isLineLoop?qe.setMode(H.LINE_LOOP):qe.setMode(H.LINE_STRIP)}else J.isPoints?qe.setMode(H.POINTS):J.isSprite&&qe.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))qe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let _n=J._multiDrawStarts,re=J._multiDrawCounts,wn=J._multiDrawCount,Ne=Ot?R.get(Ot).bytesPerElement:1,Bi=ie.get(j).currentProgram.getUniforms();for(let An=0;An<wn;An++)Bi.setValue(H,"_gl_DrawID",An),qe.render(_n[An]/Ne,re[An])}else if(J.isInstancedMesh)qe.renderInstances(oe,nn,J.count);else if($.isInstancedBufferGeometry){let _n=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,re=Math.min($.instanceCount,_n);qe.renderInstances(oe,nn,re)}else qe.render(oe,nn)};function xo(I,X,$,j){C!==null&&I.isNodeMaterial&&C.setObject(j,I),_t===!0&&st.setState(I,$,!1),I.transparent===!0&&I.side===Ze&&I.forceSinglePass===!1?(I.side=Nn,I.needsUpdate=!0,bs(I,X,j),I.side=Os,I.needsUpdate=!0,bs(I,X,j),I.side=Ze):bs(I,X,j)}this.compile=function(I,X,$=null){$===null&&($=I),C!==null&&C.renderStart(I,X,$),T=it.get($),T.init(X),w.push(T),$.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),I!==$&&I.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),Lt=this.localClippingEnabled,_t=st.init(this.clippingPlanes,Lt),_t===!0&&st.setGlobalState(this.clippingPlanes,X),C!==null&&Ut.render(T.state.shadowsArray,$,X);let j=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Gt=J.material;if(Gt)if(Array.isArray(Gt))for(let se=0;se<Gt.length;se++){let wt=Gt[se];xo(wt,$,X,J),j.add(wt)}else xo(Gt,$,X,J),j.add(Gt)}),T=w.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(I,X,$=null){let j=this.compile(I,X,$);return new Promise(J=>{function Gt(){if(j.forEach(function(se){let Ot=ie.get(se).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(se)}),j.size===0){J(I);return}setTimeout(Gt,10)}ce.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let hr=null;function ur(I){hr&&hr(I)}function Mo(){es.stop()}function Ba(){es.start()}let es=new rf;es.setAnimationLoop(ur),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(I){hr=I,yt.setAnimationLoop(I),I===null?es.stop():es.start()},yt.addEventListener("sessionstart",Mo),yt.addEventListener("sessionend",Ba),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(I,X);let $=yt.enabled===!0&&yt.isPresenting===!0,j=y!==null&&(W===null||$)&&y.begin(S,W);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(X),X=yt.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,X,W),T=it.get(I,w.length),T.init(X),T.state.textureUnits=ae.getTextureUnits(),w.push(T),Et.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Mt.setFromArrayCamera(X):K.setFromProjectionMatrix(Et,mi,X.reversedDepth),Lt=this.localClippingEnabled,_t=st.init(this.clippingPlanes,Lt),E=zt.get(I,_.length),E.init(),_.push(E),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let se=S.xr.getDepthSensingMesh();se!==null&&dr(se,X,-1/0,S.sortObjects)}dr(I,X,0,S.sortObjects),E.finish(),C!==null&&C.updateLights(T.state.lightsArray),S.sortObjects===!0&&E.sort(nt,Bt),Qt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Qt&&te.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),_t===!0&&st.beginShadows();let J=T.state.shadowsArray;if(Ut.render(J,I,X),_t===!0&&st.endShadows(),(j&&y.hasRenderPass())===!1){let se=E.opaque,wt=E.transmissive;if(T.setupLights(),X.isArrayCamera){let Ot=X.cameras;if(wt.length>0)for(let he=0,ge=Ot.length;he<ge;he++){let Pe=Ot[he];Gs(se,wt,I,Pe)}Qt&&te.render(I);for(let he=0,ge=Ot.length;he<ge;he++){let Pe=Ot[he];vo(E,I,Pe,Pe.viewport)}}else wt.length>0&&Gs(se,wt,I,X),Qt&&te.render(I),vo(E,I,X)}W!==null&&D===0&&(ae.updateMultisampleRenderTarget(W),ae.updateRenderTargetMipmap(W)),j&&y.end(S),I.isScene===!0&&I.onAfterRender(S,I,X),kt.resetDefaultState(),G=-1,Y=null,w.pop(),w.length>0?(T=w[w.length-1],ae.setTextureUnits(T.state.textureUnits),_t===!0&&st.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,C!==null&&C.renderEnd()};function dr(I,X,$,j){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let se=X.isArrayCamera?Mt:K;if(!I.frustumCulled||I.intersectsFrustum(se)){j&&ct.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Et);let wt=gt.update(I),Ot=I.material;Ot.visible&&E.push(I,wt,Ot,$,ct.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let se=X.isArrayCamera?Mt:K;if(!I.frustumCulled||I.intersectsFrustum(se)){let wt=gt.update(I),Ot=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ct.copy(I.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ct.copy(wt.boundingSphere.center)),ct.applyMatrix4(I.matrixWorld).applyMatrix4(Et)),Array.isArray(Ot)){let he=wt.groups;for(let ge=0,Pe=he.length;ge<Pe;ge++){let oe=he[ge],Ce=Ot[oe.materialIndex];Ce&&Ce.visible&&E.push(I,wt,Ce,$,ct.z,oe,X)}}else Ot.visible&&E.push(I,wt,Ot,$,ct.z,null,X)}}}let Gt=I.children;for(let se=0,wt=Gt.length;se<wt;se++)dr(Gt[se],X,$,j)}function vo(I,X,$,j){let{opaque:J,transmissive:Gt,transparent:se}=I;T.setupLightsView($),_t===!0&&st.setGlobalState(S.clippingPlanes,$),j&&Ct.viewport(ht.copy(j)),J.length>0&&si(J,X,$),Gt.length>0&&si(Gt,X,$),se.length>0&&si(se,X,$),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Gs(I,X,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let oe=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new ci(1,1,{generateMipmaps:!0,type:oe?Ii:Qn,minFilter:er,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let Gt=T.state.transmissionRenderTarget[j.id],se=j.viewport||ht;Gt.setSize(se.z*S.transmissionResolutionScale,se.w*S.transmissionResolutionScale);let wt=S.getRenderTarget(),Ot=S.getActiveCubeFace(),he=S.getActiveMipmapLevel();S.setRenderTarget(Gt),S.getClearColor(k),et=S.getClearAlpha(),et<1&&S.setClearColor(16777215,.5),S.clear(),Qt&&te.render($);let ge=S.toneMapping;S.toneMapping=Zi;let Pe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),_t===!0&&st.setGlobalState(S.clippingPlanes,j),si(I,$,j),ae.updateMultisampleRenderTarget(Gt),ae.updateRenderTargetMipmap(Gt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ce=0,nn=X.length;Ce<nn;Ce++){let Xe=X[Ce],{object:qe,geometry:_n,material:re,group:wn}=Xe;if(re.side===Ze&&qe.layers.test(j.layers)){let Ne=re.side;re.side=Nn,re.needsUpdate=!0,Oi(qe,$,j,_n,re,wn),re.side=Ne,re.needsUpdate=!0,oe=!0}}oe===!0&&(ae.updateMultisampleRenderTarget(Gt),ae.updateRenderTargetMipmap(Gt))}S.setRenderTarget(wt,Ot,he),S.setClearColor(k,et),Pe!==void 0&&(j.viewport=Pe),S.toneMapping=ge}function si(I,X,$){let j=X.isScene===!0?X.overrideMaterial:null;for(let J=0,Gt=I.length;J<Gt;J++){let se=I[J],{object:wt,geometry:Ot,group:he}=se,ge=se.material;ge.allowOverride===!0&&j!==null&&(ge=j),wt.layers.test($.layers)&&Oi(wt,X,$,Ot,ge,he)}}function Oi(I,X,$,j,J,Gt){C!==null&&J.isNodeMaterial&&C.setObject(I,J),I.onBeforeRender(S,X,$,j,J,Gt),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(S,X,$,j,I,Gt),J.transparent===!0&&J.side===Ze&&J.forceSinglePass===!1?(J.side=Nn,J.needsUpdate=!0,S.renderBufferDirect($,X,j,J,I,Gt),J.side=Os,J.needsUpdate=!0,S.renderBufferDirect($,X,j,J,I,Gt),J.side=Ze):S.renderBufferDirect($,X,j,J,I,Gt),I.onAfterRender(S,X,$,j,J,Gt)}function ks(I){let X=0;for(let $ of I)$.texture!==null&&X++;return X}function bs(I,X,$){X.isScene!==!0&&(X=Tt);let j=ie.get(I),J=T.state.lights,Gt=T.state.shadowsArray,se=J.state.version,wt=at.getParameters(I,J.state,Gt,X,$,T.state.lightProbeGridArray),Ot=at.getProgramCacheKey(wt),he=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let ge=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=N.get(I.envMap||j.environment,ge),j.envMapRotation=j.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,he===void 0&&(I.addEventListener("dispose",Se),he=new Map,j.programs=he,j.programVariants=new Map);let Pe=he.get(Ot);if(Pe!==void 0){if(j.currentProgram===Pe&&j.lightsStateVersion===se)return fr(I,wt),Pe}else wt.uniforms=at.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,$,wt),I.onBeforeCompile(wt,S),Pe=at.acquireProgram(wt,Ot),he.set(Ot,Pe),j.uniforms=wt.uniforms;let oe=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(oe.clippingPlanes=st.uniform),fr(I,wt),j.needsLights=Ss(I),j.lightsStateVersion=se,j.needsLights&&(oe.ambientLightColor.value=J.state.ambient,oe.sunLights.value=J.state.sun,oe.sunLightShadows.value=J.state.sunShadow,oe.directionalLights.value=J.state.directional,oe.directionalLightShadows.value=J.state.directionalShadow,oe.spotLights.value=J.state.spot,oe.spotLightShadows.value=J.state.spotShadow,oe.rectAreaLights.value=J.state.rectArea,oe.ltc_1.value=J.state.rectAreaLTC1,oe.ltc_2.value=J.state.rectAreaLTC2,oe.pointLights.value=J.state.point,oe.pointLightShadows.value=J.state.pointShadow,oe.hemisphereLights.value=J.state.hemi,oe.sunShadowMatrix.value=J.state.sunShadowMatrix,oe.sunShadowCascade.value=J.state.sunShadowCascade,oe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,oe.spotLightMatrix.value=J.state.spotLightMatrix,oe.spotLightMap.value=J.state.spotLightMap,oe.pointShadowMatrix.value=J.state.pointShadowMatrix),j.numLightProbeGrids=ks(T.state.lightProbeGridArray),j.currentProgram=Pe,j.uniformsList=null,Pe}function za(I,X,$,j,J){let Gt=ie.get(I),se=Gt.currentProgram.id+","+j+","+J,wt=Gt.programVariants.get(se);return wt===void 0?(wt=bs(I,X,$),Gt.programVariants.set(se,wt)):(Gt.currentProgram=wt,Gt.uniformsList=null,Gt.outputColorSpace=j,Gt.toneMapping=J),wt}function yo(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=no.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function fr(I,X){let $=ie.get(I);$.outputColorSpace=X.outputColorSpace,$.batching=X.batching,$.batchingColor=X.batchingColor,$.instancing=X.instancing,$.instancingColor=X.instancingColor,$.instancingMorph=X.instancingMorph,$.skinning=X.skinning,$.morphTargets=X.morphTargets,$.morphNormals=X.morphNormals,$.morphColors=X.morphColors,$.morphTargetsCount=X.morphTargetsCount,$.numClippingPlanes=X.numClippingPlanes,$.numIntersection=X.numClipIntersection,$.vertexAlphas=X.vertexAlphas,$.vertexTangents=X.vertexTangents,$.toneMapping=X.toneMapping}function bo(I,X,$,j,J){X.isScene!==!0&&(X=Tt),ae.resetTextureUnits();let Gt=X.fog,se=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,wt=W===null?S.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ue.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,he=N.get(j.envMap||se,Ot),ge=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Pe=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),oe=!!$.morphAttributes.position,Ce=!!$.morphAttributes.normal,nn=!!$.morphAttributes.color,Xe=Zi;j.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Xe=S.toneMapping);let qe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_n=qe!==void 0?qe.length:0,re=ie.get(j),wn=T.state.lights;if(_t===!0&&(Lt===!0||I!==Y)){let $e=I===Y&&j.id===G;st.setState(j,I,$e)}let Ne=!1,Bi=!1;j.version===re.__version?re.needsLights&&re.lightsStateVersion!==wn.state.version||J.isBatchedMesh&&re.batching===!1||!J.isBatchedMesh&&re.batching===!0||J.isBatchedMesh&&re.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&re.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&re.instancing===!1||!J.isInstancedMesh&&re.instancing===!0||J.isSkinnedMesh&&re.skinning===!1||!J.isSkinnedMesh&&re.skinning===!0||J.isInstancedMesh&&re.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&re.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&re.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&re.instancingMorph===!1&&J.morphTexture!==null||re.envMap!==he||j.fog===!0&&re.fog!==Gt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==st.numPlanes||re.numIntersection!==st.numIntersection)||re.vertexAlphas!==ge||re.vertexTangents!==Pe||re.morphTargets!==oe||re.morphNormals!==Ce||re.morphColors!==nn||re.morphTargetsCount!==_n||re.numLightProbeGrids!==ks(T.state.lightProbeGridArray)?Ne=!0:(re.outputColorSpace!==wt||re.toneMapping!==Xe)&&(Bi=!0):(Ne=!0,re.__version=j.version);let An=re.currentProgram;(Ne===!0||Bi===!0)&&(An=Bi===!0?za(j,X,J,wt,Xe):bs(j,X,J),C&&j.isNodeMaterial&&C.onUpdateProgram(j,An,re));let Hs=!1,zi=!1,Vi=!1,Be=An.getUniforms(),pn=re.uniforms;if(Ct.useProgram(An.program)&&(Hs=!0,zi=!0,Vi=!0),j.id!==G&&(G=j.id,zi=!0),Hs||Y!==I){Ct.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Be.setValue(H,"projectionMatrix",I.projectionMatrix),Be.setValue(H,"viewMatrix",I.matrixWorldInverse);let hn=Be.map.cameraPosition;hn!==void 0&&hn.setValue(H,ot.setFromMatrixPosition(I.matrixWorld)),Ae.logarithmicDepthBuffer&&Be.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Be.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),Y!==I&&(Y=I,zi=!0,Vi=!0)}if(re.needsLights&&(wn.state.sunShadowMap.length>0&&Be.setValue(H,"sunShadowMap",wn.state.sunShadowMap,ae),wn.state.directionalShadowMap.length>0&&Be.setValue(H,"directionalShadowMap",wn.state.directionalShadowMap,ae),wn.state.spotShadowMap.length>0&&Be.setValue(H,"spotShadowMap",wn.state.spotShadowMap,ae),wn.state.pointShadowMap.length>0&&Be.setValue(H,"pointShadowMap",wn.state.pointShadowMap,ae)),J.isSkinnedMesh){Be.setOptional(H,J,"bindMatrix"),Be.setOptional(H,J,"bindMatrixInverse");let $e=J.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Be.setValue(H,"boneTexture",$e.boneTexture,ae))}J.isBatchedMesh&&(Be.setOptional(H,J,"batchingTexture"),Be.setValue(H,"batchingTexture",J._matricesTexture,ae),Be.setOptional(H,J,"batchingIdTexture"),Be.setValue(H,"batchingIdTexture",J._indirectTexture,ae),Be.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&Be.setValue(H,"batchingColorTexture",J._colorsTexture,ae));let Kn=$.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&V.update(J,$,An),(zi||re.receiveShadow!==J.receiveShadow)&&(re.receiveShadow=J.receiveShadow,Be.setValue(H,"receiveShadow",J.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(pn.envMapIntensity.value=X.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=yM()),zi){if(Be.setValue(H,"toneMappingExposure",S.toneMappingExposure),re.needsLights&&So(pn,Vi),Gt&&j.fog===!0&&Dt.refreshFogUniforms(pn,Gt),Dt.refreshMaterialUniforms(pn,j,rt,At,T.state.transmissionRenderTarget[I.id]),re.needsLights&&re.numLightProbeGrids>0){let $e=M,hn=0;for(let ri of T.state.lightProbeGridArray)ri.texture!==null&&($e.textures[hn]=ri.texture,$e.min[hn]=ri.boundingBox.min,$e.max[hn]=ri.boundingBox.max,$e.resolution[hn]=ri.resolution,$e.intensity[hn]=ri.intensity,hn++);for(let ri in $e)$e[ri].length=hn;pn.probesSH.value=$e.textures,pn.probesMin.value=$e.min,pn.probesMax.value=$e.max,pn.probesResolution.value=$e.resolution,pn.probesIntensity.value=$e.intensity}no.upload(H,yo(re),pn,ae)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(no.upload(H,yo(re),pn,ae),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Be.setValue(H,"center",J.center),Be.setValue(H,"modelViewMatrix",J.modelViewMatrix),Be.setValue(H,"normalMatrix",J.normalMatrix),Be.setValue(H,"modelMatrix",J.matrixWorld),j.uniformsGroups!==void 0){let $e=j.uniformsGroups;for(let hn=0,ri=$e.length;hn<ri;hn++){let ns=$e[hn];Xt.update(ns,An),Xt.bind(ns,An)}}return An}function So(I,X){I.ambientLightColor.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Ss(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(I,X,$){let j=ie.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ie.get(I.texture).__webglTexture=X,ie.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let $=ie.get(I);$.__webglFramebuffer=X,$.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,$=0){W=I,z=X,D=$;let j=null,J=!1,Gt=!1;if(I){let wt=ie.get(I);if(wt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(H.FRAMEBUFFER,wt.__webglFramebuffer),ht.copy(I.viewport),vt.copy(I.scissor),Yt=I.scissorTest,Ct.viewport(ht),Ct.scissor(vt),Ct.setScissorTest(Yt),G=-1;return}else if(wt.__webglFramebuffer===void 0)ae.setupRenderTarget(I);else if(wt.__hasExternalTextures)ae.rebindTextures(I,ie.get(I.texture).__webglTexture,ie.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ge=I.depthTexture;if(wt.__boundDepthTexture!==ge){if(ge!==null&&ie.has(ge)&&(I.width!==ge.image.width||I.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(I)}}let Ot=I.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Gt=!0);let he=ie.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(he[X])?j=he[X][$]:j=he[X],J=!0):I.samples>0&&ae.useMultisampledRTT(I)===!1?j=ie.get(I).__webglMultisampledFramebuffer:Array.isArray(he)?j=he[$]:j=he,ht.copy(I.viewport),vt.copy(I.scissor),Yt=I.scissorTest}else ht.copy(pt).multiplyScalar(rt).round(),vt.copy(Kt).multiplyScalar(rt).round(),Yt=ne;if($!==0&&(j=P),Ct.bindFramebuffer(H.FRAMEBUFFER,j)&&Ct.drawBuffers(I,j),Ct.viewport(ht),Ct.scissor(vt),Ct.setScissorTest(Yt),J){let wt=ie.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,$)}else if(Gt){let wt=X;for(let Ot=0;Ot<I.textures.length;Ot++){let he=ie.get(I.textures[Ot]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ot,he.__webglTexture,$,wt)}}else if(I!==null&&$!==0){let wt=ie.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wt.__webglTexture,$)}G=-1};function pr(I){let X=ie.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=Ae.textureFormatReadable(I.format),X.__typeReadable=Ae.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,$,j,J,Gt,se,wt=0){if(!(I&&I.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&se!==void 0&&(Ot=Ot[se]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let he=Ct.getBoundFramebuffer(H.READ_FRAMEBUFFER);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Ot);try{let ge=I.textures[wt],Pe=ge.format,oe=ge.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let Ce=pr(ge);if(Ce.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-j&&$>=0&&$<=I.height-J&&H.readPixels(X,$,j,J,Pt.convert(Pe),Pt.convert(oe),Gt)}finally{Ct.bindFramebuffer(H.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(I,X,$,j,J,Gt,se,wt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&se!==void 0&&(Ot=Ot[se]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(X>=0&&X<=I.width-j&&$>=0&&$<=I.height-J){let he=Ct.getBoundFramebuffer(H.READ_FRAMEBUFFER);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Ot);let ge=I.textures[wt],Pe=ge.format,oe=ge.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let Ce=pr(ge);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nn),H.bufferData(H.PIXEL_PACK_BUFFER,Gt.byteLength,H.STREAM_READ),H.readPixels(X,$,j,J,Pt.convert(Pe),Pt.convert(oe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(H.READ_FRAMEBUFFER,he);let Xe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ad(H,Xe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Gt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(nn),H.deleteSync(Xe),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,$=0){let j=Math.pow(2,-$),J=Math.floor(I.image.width*j),Gt=Math.floor(I.image.height*j),se=X!==null?X.x:0,wt=X!==null?X.y:0;ae.setTexture2D(I,0),Ct.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,se,wt,J,Gt),Ct.unbindTexture()},this.copyTextureToTexture=function(I,X,$=null,j=null,J=0,Gt=0){let se,wt,Ot,he,ge,Pe,oe,Ce,nn,Xe=I.isCompressedTexture?I.mipmaps[Gt]:I.image;if($!==null)se=$.max.x-$.min.x,wt=$.max.y-$.min.y,Ot=$.isBox3?$.max.z-$.min.z:1,he=$.min.x,ge=$.min.y,Pe=$.isBox3?$.min.z:0;else{let Be=Math.pow(2,-J);se=Math.floor(I.width*Be),wt=Math.floor(I.height*Be),I.isDataArrayTexture?Ot=Xe.depth:I.isData3DTexture?Ot=Math.floor(Xe.depth*Be):Ot=1,he=0,ge=0,Pe=0}j!==null?(oe=j.x,Ce=j.y,nn=j.z):(oe=0,Ce=0,nn=0);let qe=Pt.convert(X.format),_n=Pt.convert(X.type),re;X.isData3DTexture?(ae.setTexture3D(X,0),re=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ae.setTexture2DArray(X,0),re=H.TEXTURE_2D_ARRAY):(ae.setTexture2D(X,0),re=H.TEXTURE_2D),Ct.activeTexture(H.TEXTURE0),Ct.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),Ct.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ct.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let wn=Ct.getParameter(H.UNPACK_ROW_LENGTH),Ne=Ct.getParameter(H.UNPACK_IMAGE_HEIGHT),Bi=Ct.getParameter(H.UNPACK_SKIP_PIXELS),An=Ct.getParameter(H.UNPACK_SKIP_ROWS),Hs=Ct.getParameter(H.UNPACK_SKIP_IMAGES);Ct.pixelStorei(H.UNPACK_ROW_LENGTH,Xe.width),Ct.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xe.height),Ct.pixelStorei(H.UNPACK_SKIP_PIXELS,he),Ct.pixelStorei(H.UNPACK_SKIP_ROWS,ge),Ct.pixelStorei(H.UNPACK_SKIP_IMAGES,Pe);let zi=I.isDataArrayTexture||I.isData3DTexture,Vi=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Be=ie.get(I),pn=ie.get(X),Kn=ie.get(Be.__renderTarget),$e=ie.get(pn.__renderTarget);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let hn=0;hn<Ot;hn++)zi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ie.get(I).__webglTexture,J,Pe+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ie.get(X).__webglTexture,Gt,nn+hn)),H.blitFramebuffer(he,ge,he+se,ge+wt,oe,Ce,oe+se,Ce+wt,H.DEPTH_BUFFER_BIT,H.NEAREST);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||ie.has(I)){let Be=ie.get(I),pn=ie.get(X);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,U),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let Kn=0;Kn<Ot;Kn++)zi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.__webglTexture,J,Pe+Kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Be.__webglTexture,J),Vi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pn.__webglTexture,Gt,nn+Kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pn.__webglTexture,Gt),J!==0?H.blitFramebuffer(he,ge,he+se,ge+wt,oe,Ce,oe+se,Ce+wt,H.COLOR_BUFFER_BIT,H.NEAREST):Vi?H.copyTexSubImage3D(re,Gt,oe,Ce,nn+Kn,he,ge,se,wt):H.copyTexSubImage2D(re,Gt,oe,Ce,he,ge,se,wt);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Vi?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(re,Gt,oe,Ce,nn,se,wt,Ot,qe,_n,Xe.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(re,Gt,oe,Ce,nn,Xe.width,Xe.height,Ot,qe,Xe.data):H.texSubImage3D(re,Gt,oe,Ce,nn,se,wt,Ot,qe,_n,Xe):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Gt,oe,Ce,se,wt,qe,_n,Xe.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Gt,oe,Ce,Xe.width,Xe.height,qe,Xe.data):H.texSubImage2D(H.TEXTURE_2D,Gt,oe,Ce,se,wt,qe,_n,Xe);Ct.pixelStorei(H.UNPACK_ROW_LENGTH,wn),Ct.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ne),Ct.pixelStorei(H.UNPACK_SKIP_PIXELS,Bi),Ct.pixelStorei(H.UNPACK_SKIP_ROWS,An),Ct.pixelStorei(H.UNPACK_SKIP_IMAGES,Hs),Gt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(re),Ct.unbindTexture()},this.initRenderTarget=function(I){ie.get(I).__webglFramebuffer===void 0&&ae.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ae.setTextureCube(I,0):I.isData3DTexture?ae.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ae.setTexture2DArray(I,0):ae.setTexture2D(I,0),Ct.unbindTexture()},this.resetState=function(){z=0,D=0,W=null,Ct.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var gf={type:"change"},Zu={type:"start"},xf={type:"end"},Yc=new Js,_f=new qn,bM=Math.cos(70*je.DEG2RAD),bn=new F,ti=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yu=1e-6,Zc=class extends la{constructor(t,e=null){super(t,e),this.state=We.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:Fs.ROTATE,TWO:Fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new li,this._lastTargetPosition=new F,this._quat=new li().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yi,this._sphericalDelta=new Yi,this._scale=1,this._panOffset=new F,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new F,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=TM.bind(this),this._onPointerDown=SM.bind(this),this._onPointerUp=wM.bind(this),this._onContextMenu=LM.bind(this),this._onMouseWheel=RM.bind(this),this._onKeyDown=CM.bind(this),this._onTouchStart=PM.bind(this),this._onTouchMove=IM.bind(this),this._onMouseDown=AM.bind(this),this._onMouseMove=EM.bind(this),this._interceptControlDown=DM.bind(this),this._interceptControlUp=NM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=We.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(gf),this.update(),this.state=We.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;bn.copy(e).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ti:n>Math.PI&&(n-=ti),s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),e.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=bn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Yc.origin.copy(this.object.position),Yc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yc.direction))<bM?this.object.lookAt(this.target):(_f.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yc.intersectPlane(_f,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yu||this._lastTargetPosition.distanceToSquared(this.target)>Yu?(this.dispatchEvent(gf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ti/60*this.autoRotateSpeed*t:ti/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){bn.setFromMatrixColumn(e,0),bn.multiplyScalar(-t),this._panOffset.add(bn)}_panUp(t,e){this.screenSpacePanning===!0?bn.setFromMatrixColumn(e,1):(bn.setFromMatrixColumn(e,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(t),this._panOffset.add(bn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bn.copy(s).sub(this.target);let r=bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function SM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function TM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xf),this.state=We.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function AM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=We.DOLLY;break;case Us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=We.ROTATE}break;case Us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(Zu)}function EM(i){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function RM(i){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(i.preventDefault(),this.dispatchEvent(Zu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xf))}function CM(i){this.enabled!==!1&&this._handleKeyDown(i)}function PM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fs.ROTATE:if(this.enableRotate===!1){this.state=We.NONE;break}this._handleTouchStartRotate(i),this.state=We.TOUCH_ROTATE;break;case Fs.PAN:if(this.enablePan===!1){this.state=We.NONE;break}this._handleTouchStartPan(i),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case Fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=We.TOUCH_DOLLY_PAN;break;case Fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(Zu)}function IM(i){switch(this._trackPointer(i),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=We.NONE}}function LM(i){this.enabled!==!1&&i.preventDefault()}function DM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function NM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Mf={inicio:[40,13,7.9],frente:[0,8,7.2],costado:[90,6,8.4],costadoDer:[-90,6,8.4],atras:[180,10,7.2],arriba:[180,87,14],conductor:[62,15,8.2],copiloto:[-62,15,8.2],puertasIzq:[74,18,8.4],puertasDer:[-74,18,8.4],atrasIzq:[135,15,9.2],atrasDer:[-135,15,9.2],maletera:[150,14,8],todas:[28,44,9.4],manejo:[157,21,8.2]},Sa=i=>[i==="arriba"?-.08:-.02,.72,0];function vf(i){let t=i.puerta_di===!0,e=i.puerta_ti===!0,n=i.puerta_dd===!0,s=i.puerta_td===!0,r=i.maletera===!0,o=a=>({vista:a,peso:2});return(t||e)&&(n||s)?o("todas"):t||e?o(r?"atrasIzq":e?"puertasIzq":"conductor"):n||s?o(r?"atrasDer":s?"puertasDer":"copiloto"):r?o("maletera"):i.freno===!0||typeof i.velocidad=="number"&&i.velocidad>2||["R","N","D","S"].includes(String(i.marcha))?{vista:"manejo",peso:1}:{vista:"inicio",peso:0}}var oo=(i,t,e,n,s)=>({u0:i,du:t,v0:e,dv:n,nv:s[0].length,c:s.flat().map(r=>r/1e3)}),yf={costado:oo(-2.4,.4,.15,.15,[[497,577,643,670,693,710,713,701,685,611,542,476,407],[577,664,733,760,784,802,808,776,706,628,565,503,436],[649,742,814,839,861,875,887,843,724,648,593,535,467],[674,769,840,860,873,886,895,849,743,677,621,561,492],[681,775,847,865,874,884,887,846,769,705,640,576,508],[681,776,848,867,874,881,880,844,782,719,654,589,521],[682,778,853,873,879,884,882,846,784,720,658,598,531],[681,779,854,874,881,886,886,850,788,716,655,602,537],[679,775,849,870,880,886,886,851,787,713,647,594,530],[680,776,849,872,886,891,883,834,773,711,641,577,509],[683,778,852,877,895,898,881,784,721,684,624,560,492],[681,776,850,877,897,896,900,758,682,655,607,548,481],[652,743,816,839,851,843,846,754,679,636,588,532,466],[585,666,728,746,749,744,734,699,682,628,573,515,449],[516,587,639,649,648,642,628,635,684,622,561,499,432]]),frente:oo(.15,.1,0,.16,[[1854,1861,1854,1846,1821,1767,1613,1209,1066],[1966,1974,1966,1955,1929,1879,1732,1334,1197],[2077,2086,2077,2062,2034,1987,1848,1458,1327],[2152,2162,2152,2133,2101,2057,1927,1545,1417],[2190,2199,2190,2179,2148,2092,1967,1591,1465],[2200,2208,2200,2199,2176,2100,1982,1610,1482],[2180,2189,2180,2175,2167,2114,1991,1603,1469],[2147,2161,2147,2120,2128,2118,1983,1570,1427],[2118,2137,2118,2064,2047,2029,1891,1493,1353],[2059,2081,2059,2006,1966,1922,1779,1384,1241],[1963,1982,1963,1921,1870,1805,1649,1242,1094],[1970,1984,1970,1935,1879,1800,1628,1209,1054]]),cola:oo(.15,.1,0,.16,[[-1982,-1988,-1982,-1977,-1963,-1913,-1744,-1257,-686],[-2120,-2127,-2120,-2113,-2098,-2049,-1882,-1398,-831],[-2265,-2273,-2265,-2254,-2236,-2188,-2024,-1545,-985],[-2348,-2359,-2348,-2330,-2307,-2260,-2098,-1630,-1080],[-2373,-2387,-2373,-2345,-2312,-2261,-2110,-1661,-1123],[-2363,-2378,-2363,-2332,-2295,-2249,-2119,-1678,-1137],[-2324,-2337,-2324,-2295,-2252,-2216,-2098,-1647,-1106],[-2302,-2313,-2302,-2284,-2248,-2168,-2017,-1590,-1071],[-2296,-2308,-2296,-2273,-2242,-2178,-2023,-1578,-1055],[-2295,-2309,-2295,-2259,-2218,-2162,-2016,-1575,-1046],[-2276,-2291,-2276,-2235,-2183,-2151,-1982,-1627,-1247],[-2249,-2263,-2249,-2228,-2170,-2124,-1865,-1728,-1731],[-2177,-2197,-2177,-2139,-2059,-1946,-1695,-1606,-1634],[-2097,-2121,-2097,-2034,-1945,-1821,-1549,-1463,-1504],[-2028,-2050,-2028,-1957,-1858,-1729,-1438,-1336,-1369],[-1938,-1957,-1938,-1877,-1789,-1658,-1344,-1219,-1236],[-1819,-1836,-1819,-1770,-1696,-1564,-1235,-1093,-1092],[-1805,-1821,-1805,-1768,-1702,-1571,-1234,-1077,-1061]]),cofre:oo(.5,.3,0,.15,[[1172,1168,1172,1187,1213,1246,1280,1307,1329],[1166,1163,1166,1180,1206,1243,1279,1299,1307],[1152,1151,1152,1158,1170,1193,1207,1171,1105],[1140,1139,1140,1143,1152,1168,1175,1105,1010],[1100,1101,1100,1106,1115,1125,1117,1014,910],[1052,1053,1052,1056,1066,1061,1023,914,805],[983,988,983,979,967,951,896,802,692],[847,852,847,836,820,786,725,637,531],[714,718,714,697,667,620,555,469,365]]),parabrisas:oo(1,.165,0,.15,[[1158,1164,1158,1175,1189,1188,1139,997],[1191,1196,1191,1209,1223,1222,1176,1034],[990,995,990,1008,1022,1017,974,830],[754,760,754,763,770,761,712,568],[477,490,477,470,461,447,390,237],[85,103,85,65,43,16,-57,-224],[-363,-346,-363,-387,-420,-464,-553,-731]]),techo:oo(-2.1,.35,0,.15,[[1533,1535,1533,1526,1514,1495,1470,1437],[1571,1573,1571,1564,1552,1534,1510,1477],[1607,1609,1607,1599,1587,1571,1546,1515],[1634,1636,1634,1625,1613,1596,1574,1545],[1652,1655,1652,1643,1629,1612,1593,1568],[1657,1660,1657,1648,1631,1617,1603,1581],[1654,1655,1654,1649,1625,1620,1610,1592],[1624,1626,1624,1621,1609,1608,1602,1586],[1588,1597,1588,1578,1572,1570,1564,1546],[1543,1550,1543,1532,1525,1519,1509,1490],[1497,1501,1497,1488,1478,1468,1455,1435]])};var rr=1.33,Tf=.785,Ta=.362,Ms=.341,lo=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.max(i,t)+n*n*e*.25},UM=(i,t,e)=>-lo(-i,-t,e),bf=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Sf=(i,t)=>Math.exp(-(i*i)/(2*t*t));function co({u0:i,du:t,v0:e,dv:n,nv:s,c:r},o,a){let l=r.length/s,c=Math.min(l-3.000001,Math.max(0,(o-i)/t)),h=Math.min(s-3.000001,Math.max(0,(a-e)/n)),u=Math.floor(c),d=Math.floor(h),f=c-u,m=h-d,x=(1-f)**3/6,p=(3*f**3-6*f*f+4)/6,g=f**3/6,v=1-x-p-g,b=(1-m)**3/6,M=(3*m**3-6*m*m+4)/6,E=m**3/6,T=1-b-M-E,_=y=>r[y]*b+r[y+1]*M+r[y+2]*T+r[y+3]*E,w=u*s+d;return _(w)*x+_(w+s)*p+_(w+2*s)*v+_(w+3*s)*g}var jc=[[-2.36,.48],[-2.2,.415],[-1.95,.38],[-1.7,.345],[-1.4,.295],[1.7,.25],[1.9,.255],[2.05,.275],[2.14,.36],[2.24,.48]];function FM(i){let t=0;for(;t<jc.length-2&&i>jc[t+1][0];)t++;let[e,n]=[jc[t],jc[t+1]];return e[1]+(n[1]-e[1])*Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0])))}var{costado:OM,frente:BM,cola:zM,cofre:VM,parabrisas:GM,techo:kM}=yf;function HM(i,t){let e=(s,r)=>Sf(Math.hypot(i-s,(t-.38)*1.15),r),n=co(OM,i,t);return n+=.03*e(rr,.33)+.032*e(-rr,.34),n-=.017*Sf(t-(.61-.03*i),.095)*bf(-1.1,-.62,i)*(1-bf(.5,1,i)),n}function sr(i,t,e){let n=Math.abs(e),s=n+.06*Math.exp(-n/.06),r=lo(n-HM(i,t),i-co(BM,t,s),.05);r=lo(r,co(zM,t,s)-i,.05);let o=lo((i-co(GM,t,s))*.52,t-co(kM,i,s),.085);return r=lo(r,UM((t-co(VM,i,s))*.95,o,.03),.075),lo(r,FM(i)-t,.04)}function Sn(i,t,e){let s=sr(i+.0015,t,e)-sr(i-.0015,t,e),r=sr(i,t+.0015,e)-sr(i,t-.0015,e),o=sr(i,t,e+.0015)-sr(i,t,e-.0015),a=Math.hypot(s,r,o)||1;return[s/a,r/a,o/a]}function ao(i,t,e,n){let s=h=>sr(i[0]+t[0]*h,i[1]+t[1]*h,i[2]+t[2]*h),r=e,o=s(r),a=r,l=o;for(;l>0&&a>n;)r=a,o=l,a-=Math.max(.012,Math.min(.08,l*.7)),l=s(a);for(let h=0;h<22&&Math.abs(r-a)>1e-6;h++){let u=h%3===2?(r+a)/2:r+(a-r)*o/(o-l);u<=r&&u>=a||(u=(r+a)/2);let d=s(u);d>0?(r=u,o=d):(a=u,l=d)}let c=(r+a)/2;return[i[0]+t[0]*c,i[1]+t[1]*c,i[2]+t[2]*c]}var ei={x:1.55,z:.36,r:.5},Di={x:-1.8,z:.4,r:.45},Jc=ei.z,ho=Jc+ei.r*Math.PI/2,Kc=ho+(ei.x-Di.x),wf=Kc+Di.r*Math.PI/2,wa=wf+Di.z,WM=i=>ho+(ei.x-i);var or=i=>wa-i;function Re(i,t,e){if(i==="arriba")return ao([t,0,e],[0,1,0],1.95,.2);if(t<=Jc)return ao([0,e,t],[1,0,0],2.7,.2);if(t<ho){let n=(t-Jc)/ei.r;return ao([ei.x,e,ei.z],[Math.cos(n),0,Math.sin(n)],1.25,0)}if(t<=Kc)return ao([ei.x-(t-ho),e,0],[0,0,1],1.15,.05);if(t<wf){let n=(t-Kc)/Di.r;return ao([Di.x,e,Di.z],[-Math.sin(n),0,Math.cos(n)],1.1,0)}return ao([0,e,wa-t],[-1,0,0],2.7,.2)}function Af([i,t,e]){let n=Math.abs(e);return i>=ei.x&&n<=ei.z?[n,t]:i>=ei.x?[Jc+ei.r*Math.atan2(n-ei.z,i-ei.x),t]:i>=Di.x?[WM(i),t]:n>=Di.z?[Kc+Di.r*Math.atan2(Di.x-i,n-Di.z),t]:[wa-n,t]}var xs={x:[.062,.03,-.027,-.128,-.38,-.633,-.887,-1.143,-1.4,-1.59,-1.65,-1.672],cima:[1.622,1.645,1.665,1.68,1.7,1.707,1.705,1.698,1.679,1.654,1.633,1.612]},$c=i=>.548-.092*Math.min(1,Math.max(0,(.08-i)/1.77))**1.35;function Qc(i){let t=0;for(;t<xs.x.length-2&&i<xs.x[t+1];)t++;let e=xs.x[t],n=xs.x[t+1],s=Math.min(1,Math.max(0,(i-e)/(n-e)));return xs.cima[t]+(xs.cima[t+1]-xs.cima[t])*s}var Aa=new F;function Mi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Aa.copy(t),Aa[n]=0,Aa.normalize();let c=.5*o/(o+a),h=1-Aa.angleTo(i)/l;return Math.sign(Aa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var jn=class i extends Pn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new F,p=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[v+0]=Mi(x,c,"z","y",r,n),f[v+1]=1-Mi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Mi(x,c,"z","y",r,n),f[v+1]=1-Mi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-Mi(x,c,"x","z",r,t),f[v+1]=Mi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Mi(x,c,"x","z",r,t),f[v+1]=1-Mi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Mi(x,c,"x","y",r,t),f[v+1]=1-Mi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=Mi(x,c,"x","y",r,t),f[v+1]=1-Mi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ve=11102230246251565e-32,gn=134217729,Ea=(3+8*Ve)*Ve;function ar(i,t,e,n,s){let r,o,a,l,c=t[0],h=n[0],u=0,d=0;h>c==h>-c?(r=c,c=t[++u]):(r=h,h=n[++d]);let f=0;if(u<i&&d<e)for(h>c==h>-c?(o=c+r,a=r-(o-c),c=t[++u]):(o=h+r,a=r-(o-h),h=n[++d]),r=o,a!==0&&(s[f++]=a);u<i&&d<e;)h>c==h>-c?(o=r+c,l=o-r,a=r-(o-l)+(c-l),c=t[++u]):(o=r+h,l=o-r,a=r-(o-l)+(h-l),h=n[++d]),r=o,a!==0&&(s[f++]=a);for(;u<i;)o=r+c,l=o-r,a=r-(o-l)+(c-l),c=t[++u],r=o,a!==0&&(s[f++]=a);for(;d<e;)o=r+h,l=o-r,a=r-(o-l)+(h-l),h=n[++d],r=o,a!==0&&(s[f++]=a);return(r!==0||f===0)&&(s[f++]=r),f}function Ra(i,t){let e=t[0];for(let n=1;n<i;n++)e+=t[n];return e}function bt(i){return new Float64Array(i)}var XM=(3+16*Ve)*Ve,qM=(2+12*Ve)*Ve,YM=(9+64*Ve)*Ve*Ve,uo=bt(4),Ef=bt(8),Rf=bt(12),Cf=bt(16),Jn=bt(4);function ZM(i,t,e,n,s,r,o){let a,l,c,h,u,d,f,m,x,p,g,v,b,M,E,T,_,w,y=i-s,S=e-s,A=t-r,C=n-r;M=y*C,d=gn*y,f=d-(d-y),m=y-f,d=gn*C,x=d-(d-C),p=C-x,E=m*p-(M-f*x-m*x-f*p),T=A*S,d=gn*A,f=d-(d-A),m=A-f,d=gn*S,x=d-(d-S),p=S-x,_=m*p-(T-f*x-m*x-f*p),g=E-_,u=E-g,uo[0]=E-(g+u)+(u-_),v=M+g,u=v-M,b=M-(v-u)+(g-u),g=b-T,u=b-g,uo[1]=b-(g+u)+(u-T),w=v+g,u=w-v,uo[2]=v-(w-u)+(g-u),uo[3]=w;let P=Ra(4,uo),U=qM*o;if(P>=U||-P>=U||(u=i-y,a=i-(y+u)+(u-s),u=e-S,c=e-(S+u)+(u-s),u=t-A,l=t-(A+u)+(u-r),u=n-C,h=n-(C+u)+(u-r),a===0&&l===0&&c===0&&h===0)||(U=YM*o+Ea*Math.abs(P),P+=y*h+C*a-(A*c+S*l),P>=U||-P>=U))return P;M=a*C,d=gn*a,f=d-(d-a),m=a-f,d=gn*C,x=d-(d-C),p=C-x,E=m*p-(M-f*x-m*x-f*p),T=l*S,d=gn*l,f=d-(d-l),m=l-f,d=gn*S,x=d-(d-S),p=S-x,_=m*p-(T-f*x-m*x-f*p),g=E-_,u=E-g,Jn[0]=E-(g+u)+(u-_),v=M+g,u=v-M,b=M-(v-u)+(g-u),g=b-T,u=b-g,Jn[1]=b-(g+u)+(u-T),w=v+g,u=w-v,Jn[2]=v-(w-u)+(g-u),Jn[3]=w;let O=ar(4,uo,4,Jn,Ef);M=y*h,d=gn*y,f=d-(d-y),m=y-f,d=gn*h,x=d-(d-h),p=h-x,E=m*p-(M-f*x-m*x-f*p),T=A*c,d=gn*A,f=d-(d-A),m=A-f,d=gn*c,x=d-(d-c),p=c-x,_=m*p-(T-f*x-m*x-f*p),g=E-_,u=E-g,Jn[0]=E-(g+u)+(u-_),v=M+g,u=v-M,b=M-(v-u)+(g-u),g=b-T,u=b-g,Jn[1]=b-(g+u)+(u-T),w=v+g,u=w-v,Jn[2]=v-(w-u)+(g-u),Jn[3]=w;let z=ar(O,Ef,4,Jn,Rf);M=a*h,d=gn*a,f=d-(d-a),m=a-f,d=gn*h,x=d-(d-h),p=h-x,E=m*p-(M-f*x-m*x-f*p),T=l*c,d=gn*l,f=d-(d-l),m=l-f,d=gn*c,x=d-(d-c),p=c-x,_=m*p-(T-f*x-m*x-f*p),g=E-_,u=E-g,Jn[0]=E-(g+u)+(u-_),v=M+g,u=v-M,b=M-(v-u)+(g-u),g=b-T,u=b-g,Jn[1]=b-(g+u)+(u-T),w=v+g,u=w-v,Jn[2]=v-(w-u)+(g-u),Jn[3]=w;let D=ar(z,Rf,4,Jn,Cf);return Cf[D-1]}function fo(i,t,e,n,s,r){let o=(t-r)*(e-s),a=(i-s)*(n-r),l=o-a,c=Math.abs(o+a);return Math.abs(l)>=XM*c?l:-ZM(i,t,e,n,s,r,c)}var k2=(7+56*Ve)*Ve,H2=(3+28*Ve)*Ve,W2=(26+288*Ve)*Ve*Ve,X2=bt(4),q2=bt(4),Y2=bt(4),Z2=bt(4),j2=bt(4),J2=bt(4),K2=bt(4),$2=bt(4),Q2=bt(4),tS=bt(8),eS=bt(8),nS=bt(8),iS=bt(4),sS=bt(8),rS=bt(8),oS=bt(16),aS=bt(12),lS=bt(192),cS=bt(192);var dS=(10+96*Ve)*Ve,fS=(4+48*Ve)*Ve,pS=(44+576*Ve)*Ve*Ve,mS=bt(4),gS=bt(4),_S=bt(4),xS=bt(4),MS=bt(4),vS=bt(4),yS=bt(4),bS=bt(4),SS=bt(8),TS=bt(8),wS=bt(8),AS=bt(8),ES=bt(8),RS=bt(8),CS=bt(8),PS=bt(8),IS=bt(8),LS=bt(4),DS=bt(4),NS=bt(4),US=bt(8),FS=bt(16),OS=bt(16),BS=bt(16),zS=bt(32),VS=bt(32),GS=bt(48),kS=bt(64),HS=bt(1152),WS=bt(1152);var ZS=(16+224*Ve)*Ve,jS=(5+72*Ve)*Ve,JS=(71+1408*Ve)*Ve*Ve,KS=bt(4),$S=bt(4),QS=bt(4),tT=bt(4),eT=bt(4),nT=bt(4),iT=bt(4),sT=bt(4),rT=bt(4),oT=bt(4),aT=bt(24),lT=bt(24),cT=bt(24),hT=bt(24),uT=bt(24),dT=bt(24),fT=bt(24),pT=bt(24),mT=bt(24),gT=bt(24),_T=bt(1152),xT=bt(1152),MT=bt(1152),vT=bt(1152),yT=bt(1152),bT=bt(2304),ST=bt(2304),TT=bt(3456),wT=bt(5760),AT=bt(8),ET=bt(8),RT=bt(8),CT=bt(16),PT=bt(24),IT=bt(48),LT=bt(48),DT=bt(96),NT=bt(192),UT=bt(384),FT=bt(384),OT=bt(384),BT=bt(768);var zT=bt(96),VT=bt(96),GT=bt(96),kT=bt(1152);var If=Math.pow(2,-52),th=new Uint32Array(512),lr=class i{static from(t,e=tv,n=ev){let s=t.length,r=new Float64Array(s*2);for(let o=0;o<s;o++){let a=t[o];r[2*o]=e(a),r[2*o+1]=n(a)}return new i(r)}constructor(t){let e=t.length>>1;if(e>0&&typeof t[0]!="number")throw new Error("Expected coords to contain numbers.");this.coords=t;let n=Math.max(2*e-5,0);this._triangles=new Uint32Array(n*3),this._halfedges=new Int32Array(n*3),this._hashSize=Math.ceil(Math.sqrt(e)),this._hullPrev=new Uint32Array(e),this._hullNext=new Uint32Array(e),this._hullTri=new Uint32Array(e),this._hullHash=new Int32Array(this._hashSize),this._ids=new Uint32Array(e),this._dists=new Float64Array(e),this.trianglesLen=0,this._cx=0,this._cy=0,this._hullStart=0,this.hull=this._triangles,this.triangles=this._triangles,this.halfedges=this._halfedges,this.update()}update(){let{coords:t,_hullPrev:e,_hullNext:n,_hullTri:s,_hullHash:r}=this,o=t.length>>1,a=1/0,l=1/0,c=-1/0,h=-1/0;for(let y=0;y<o;y++){let S=t[2*y],A=t[2*y+1];S<a&&(a=S),A<l&&(l=A),S>c&&(c=S),A>h&&(h=A),this._ids[y]=y}let u=(a+c)/2,d=(l+h)/2,f=0,m=0,x=0;for(let y=0,S=1/0;y<o;y++){let A=ju(u,d,t[2*y],t[2*y+1]);A<S&&(f=y,S=A)}let p=t[2*f],g=t[2*f+1];for(let y=0,S=1/0;y<o;y++){if(y===f)continue;let A=ju(p,g,t[2*y],t[2*y+1]);A<S&&A>0&&(m=y,S=A)}let v=t[2*m],b=t[2*m+1],M=1/0;for(let y=0;y<o;y++){if(y===f||y===m)continue;let S=$M(p,g,v,b,t[2*y],t[2*y+1]);S<M&&(x=y,M=S)}let E=t[2*x],T=t[2*x+1];if(M===1/0){for(let A=0;A<o;A++)this._dists[A]=t[2*A]-t[0]||t[2*A+1]-t[1];po(this._ids,this._dists,0,o-1);let y=new Uint32Array(o),S=0;for(let A=0,C=-1/0;A<o;A++){let P=this._ids[A],U=this._dists[P];U>C&&(y[S++]=P,C=U)}this.hull=y.subarray(0,S),this.triangles=new Uint32Array(0),this.halfedges=new Int32Array(0);return}if(fo(p,g,v,b,E,T)<0){let y=m,S=v,A=b;m=x,v=E,b=T,x=y,E=S,T=A}let _=QM(p,g,v,b,E,T);this._cx=_.x,this._cy=_.y;for(let y=0;y<o;y++)this._dists[y]=ju(t[2*y],t[2*y+1],_.x,_.y);po(this._ids,this._dists,0,o-1),this._hullStart=f;let w=3;n[f]=e[x]=m,n[m]=e[f]=x,n[x]=e[m]=f,s[f]=0,s[m]=1,s[x]=2,r.fill(-1),r[this._hashKey(p,g)]=f,r[this._hashKey(v,b)]=m,r[this._hashKey(E,T)]=x,this.trianglesLen=0,this._addTriangle(f,m,x,-1,-1,-1);for(let y=0,S=0,A=0;y<this._ids.length;y++){let C=this._ids[y],P=t[2*C],U=t[2*C+1];if(y>0&&Math.abs(P-S)<=If&&Math.abs(U-A)<=If||(S=P,A=U,C===f||C===m||C===x))continue;let O=0;for(let Y=0,ht=this._hashKey(P,U);Y<this._hashSize&&(O=r[(ht+Y)%this._hashSize],!(O!==-1&&O!==n[O]));Y++);O=e[O];let z=O,D;for(;D=n[z],fo(P,U,t[2*z],t[2*z+1],t[2*D],t[2*D+1])>=0;)if(z=D,z===O){z=-1;break}if(z===-1)continue;let W=this._addTriangle(z,C,n[z],-1,-1,s[z]);s[C]=this._legalize(W+2),s[z]=W,w++;let G=n[z];for(;D=n[G],fo(P,U,t[2*G],t[2*G+1],t[2*D],t[2*D+1])<0;)W=this._addTriangle(G,C,D,s[C],-1,s[G]),s[C]=this._legalize(W+2),n[G]=G,w--,G=D;if(z===O)for(;D=e[z],fo(P,U,t[2*D],t[2*D+1],t[2*z],t[2*z+1])<0;)W=this._addTriangle(D,C,z,-1,s[z],s[D]),this._legalize(W+2),s[D]=W,n[z]=z,w--,z=D;this._hullStart=e[C]=z,n[z]=e[G]=C,n[C]=G,r[this._hashKey(P,U)]=C,r[this._hashKey(t[2*z],t[2*z+1])]=z}this.hull=new Uint32Array(w);for(let y=0,S=this._hullStart;y<w;y++)this.hull[y]=S,S=n[S];this.triangles=this._triangles.subarray(0,this.trianglesLen),this.halfedges=this._halfedges.subarray(0,this.trianglesLen)}_hashKey(t,e){return Math.floor(JM(t-this._cx,e-this._cy)*this._hashSize)%this._hashSize}_legalize(t){let{_triangles:e,_halfedges:n,coords:s}=this,r=0,o=0;for(;;){let a=n[t],l=t-t%3;if(o=l+(t+2)%3,a===-1){if(r===0)break;t=th[--r];continue}let c=a-a%3,h=l+(t+1)%3,u=c+(a+2)%3,d=e[o],f=e[t],m=e[h],x=e[u];if(KM(s[2*d],s[2*d+1],s[2*f],s[2*f+1],s[2*m],s[2*m+1],s[2*x],s[2*x+1])){e[t]=x,e[a]=d;let g=n[u];if(g===-1){let b=this._hullStart;do{if(this._hullTri[b]===u){this._hullTri[b]=t;break}b=this._hullPrev[b]}while(b!==this._hullStart)}this._link(t,g),this._link(a,n[o]),this._link(o,u);let v=c+(a+1)%3;r<th.length&&(th[r++]=v)}else{if(r===0)break;t=th[--r]}}return o}_link(t,e){this._halfedges[t]=e,e!==-1&&(this._halfedges[e]=t)}_addTriangle(t,e,n,s,r,o){let a=this.trianglesLen;return this._triangles[a]=t,this._triangles[a+1]=e,this._triangles[a+2]=n,this._link(a,s),this._link(a+1,r),this._link(a+2,o),this.trianglesLen+=3,a}};function JM(i,t){let e=i/(Math.abs(i)+Math.abs(t));return(t>0?3-e:1+e)/4}function ju(i,t,e,n){let s=i-e,r=t-n;return s*s+r*r}function KM(i,t,e,n,s,r,o,a){let l=i-o,c=t-a,h=e-o,u=n-a,d=s-o,f=r-a,m=l*l+c*c,x=h*h+u*u,p=d*d+f*f;return l*(u*p-x*f)-c*(h*p-x*d)+m*(h*f-u*d)<0}function $M(i,t,e,n,s,r){let o=e-i,a=n-t,l=s-i,c=r-t,h=o*o+a*a,u=l*l+c*c,d=.5/(o*c-a*l),f=(c*h-a*u)*d,m=(o*u-l*h)*d;return f*f+m*m}function QM(i,t,e,n,s,r){let o=e-i,a=n-t,l=s-i,c=r-t,h=o*o+a*a,u=l*l+c*c,d=.5/(o*c-a*l),f=i+(c*h-a*u)*d,m=t+(o*u-l*h)*d;return{x:f,y:m}}function po(i,t,e,n){if(n-e<=20)for(let s=e+1;s<=n;s++){let r=i[s],o=t[r],a=s-1;for(;a>=e&&t[i[a]]>o;)i[a+1]=i[a--];i[a+1]=r}else{let s=e+n>>1,r=e+1,o=n;Ca(i,s,r),t[i[e]]>t[i[n]]&&Ca(i,e,n),t[i[r]]>t[i[n]]&&Ca(i,r,n),t[i[e]]>t[i[r]]&&Ca(i,e,r);let a=i[r],l=t[a];for(;;){do r++;while(t[i[r]]<l);do o--;while(t[i[o]]>l);if(o<r)break;Ca(i,r,o)}i[e+1]=i[o],i[o]=a,n-r+1>=o-e?(po(i,t,r,n),po(i,t,e,o-1)):(po(i,t,e,o-1),po(i,t,r,n))}}function Ca(i,t,e){let n=i[t];i[t]=i[e],i[e]=n}function tv(i){return i[0]}function ev(i){return i[1]}function Un(i,t=8){let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){let c=l/t,h=u=>.5*(2*r[u]+(o[u]-s[u])*c+(2*s[u]-5*r[u]+4*o[u]-a[u])*c*c+(3*r[u]-s[u]-3*o[u]+a[u])*c**3);e.push([h(0),h(1)])}}return e.push(i.at(-1)),e}var kn=(i,t,e,n,s,r=24)=>Array.from({length:r+1},(o,a)=>{let l=(n+(s-n)*a/r)*Math.PI/180;return[i+e*Math.cos(l),t+e*Math.sin(l)]});function Tn(i,t=0){return i.flatMap((e,n)=>{var d;let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length],o=(d=e[2])!=null?d:t;if(!o)return[[e[0],e[1]]];let a=Math.hypot(s[0]-e[0],s[1]-e[1]),l=Math.hypot(r[0]-e[0],r[1]-e[1]),c=Math.min(o,a*.48,l*.48),h=[e[0]+(s[0]-e[0])*c/a,e[1]+(s[1]-e[1])*c/a],u=[e[0]+(r[0]-e[0])*c/l,e[1]+(r[1]-e[1])*c/l];return Array.from({length:7},(f,m)=>{let x=m/6;return[0,1].map(p=>(1-x)**2*h[p]+2*x*(1-x)*e[p]+x*x*u[p])})})}var Df=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;function Ju(i,t,e){let n=i.filter((s,r)=>{let o=i[(r+1)%i.length];return Math.hypot(s[0]-o[0],s[1]-o[1])>1e-5});return Df(n)<0!==e&&n.reverse(),n.flatMap((s,r)=>{let o=n[(r+1)%n.length],a=Math.max(1,Math.ceil(Math.hypot(o[0]-s[0],o[1]-s[1])/t));return Array.from({length:a},(l,c)=>[s[0]+(o[0]-s[0])*c/a,s[1]+(o[1]-s[1])*c/a])})}function Fe(i,t){let e=Df(i)>0?1:-1,n=i.length;return i.map((s,r)=>{let o=i[(r+n-1)%n],a=i[(r+1)%n],l=[-(s[1]-o[1]),s[0]-o[0]],c=[-(a[1]-s[1]),a[0]-s[0]],h=Math.hypot(l[0],l[1])||1,u=Math.hypot(c[0],c[1])||1,d=[l[0]/h+c[0]/u,l[1]/h+c[1]/u],f=e*t*2/Math.max(.6,d[0]**2+d[1]**2);return[s[0]+d[0]*f,s[1]+d[1]*f]})}function Ni(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s],a=i[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}var rn=(i,t)=>Object.assign(e=>{let n=1-Math.min(1,e/t);return i*Math.sqrt(1-n*n)},{clave:`lomo ${i} ${t}`}),eh=(i,t)=>Object.assign(e=>{let n=Math.min(1,e/t);return-i*n*n*(3-2*n)},{clave:`pozo ${i} ${t}`}),Lf=new Map;function vs(i){var n,s;let t=JSON.stringify({...i,salto:String(i.salto),relieve:(n=i.relieve)==null?void 0:n.clave,lugar:(s=i.lugar)==null?void 0:s.clave}),e=Lf.get(t);return e||Lf.set(t,e=nv(i)),e}function nv({mapa:i="muro",borde:t,huecos:e=[],paso:n=.032,salto:s=0,canto:r=.012,relieve:o,anillos:a=[],guias:l=[],lugar:c}){var ht,vt,Yt;let h=[Ju(t,n*.8,!1),...e.map(k=>Ju(k,n*.8,!0))],u=h[0],d=h.slice(1),f=h.flat(),m=f.length,x=k=>i==="arriba"?k[1]<=0:k[0]<=0||k[0]>=wa,p=o?h.flatMap(k=>k.map((et,ut)=>[et,k[(ut+1)%k.length]])).filter(([k,et])=>!(x(k)&&x(et))):[],g=(k,et)=>{let ut=9;for(let[At,rt]of p){let nt=rt[0]-At[0],Bt=rt[1]-At[1],pt=Math.min(1,Math.max(0,((k-At[0])*nt+(et-At[1])*Bt)/(nt*nt+Bt*Bt)));ut=Math.min(ut,Math.hypot(k-At[0]-nt*pt,et-At[1]-Bt*pt))}return ut},v=u.map(k=>k[0]),b=u.map(k=>k[1]),M=Math.min(...v),E=Math.max(...v),T=Math.min(...b),_=Math.max(...b),w=(k,et)=>Ni(u,k,et)&&!d.some(ut=>Ni(ut,k,et)),y=o?a.flatMap(k=>h.flatMap((et,ut)=>Fe(et,ut?-k:k).filter(At=>w(At[0],At[1])&&Math.abs(g(At[0],At[1])-k)<k*.12))):[];f.push(...y);let S=new Map,A=(k,et)=>`${Math.floor(k/n)},${Math.floor(et/n)}`;for(let k of[...f.slice(0,m),...y]){let et=A(k[0],k[1]);S.set(et,[...(ht=S.get(et))!=null?ht:[],k])}let C=(k,et,ut=n*.62)=>{var At;for(let rt=-1;rt<2;rt++)for(let nt=-1;nt<2;nt++)for(let Bt of(At=S.get(A(k+rt*n,et+nt*n)))!=null?At:[])if(Math.hypot(Bt[0]-k,Bt[1]-et)<ut)return!1;return!0};for(let k of l.flatMap(et=>Ju(et,n*.7,!1)))if(w(k[0],k[1])&&C(k[0],k[1],.0028)){f.push(k);let et=A(k[0],k[1]);S.set(et,[...(vt=S.get(et))!=null?vt:[],k])}for(let k=0,et=T+n*.5;et<_;k++,et+=n*.866)for(let ut=M+k%2*n*.5;ut<E;ut+=n)w(ut,et)&&C(ut,et)&&f.push([ut,et]);let P=lr.from(f).triangles,U=[],O=[],z=[],D=[],W=[];for(let[k,et]of f){let ut=c?null:Re(i,k,et),[At,rt]=c?c(k,et):[ut,Sn(...ut)],nt=(typeof s=="function"?s(...At):s)+(o?o(g(k,et)):0),Bt=[At[0]+rt[0]*nt,At[1]+rt[1]*nt,At[2]+rt[2]*nt];D.push(Bt),W.push(rt),U.push(...Bt),O.push(...rt)}for(let k=0;k<P.length;k+=3){let[et,ut,At]=[P[k],P[k+1],P[k+2]],rt=(f[et][0]+f[ut][0]+f[At][0])/3,nt=(f[et][1]+f[ut][1]+f[At][1])/3;if(!w(rt,nt))continue;let Bt=D[et],pt=D[ut],Kt=D[At],ne=c?[0,0,-1]:W[et],K=pt[0]-Bt[0],Mt=pt[1]-Bt[1],_t=pt[2]-Bt[2],Lt=Kt[0]-Bt[0],Et=Kt[1]-Bt[1],ot=Kt[2]-Bt[2];(Mt*ot-_t*Et)*ne[0]+(_t*Lt-K*ot)*ne[1]+(K*Et-Mt*Lt)*ne[2]>=0?z.push(et,ut,At):z.push(et,At,ut)}let G=z.length;if(o){let k=((Yt=a[0])!=null?Yt:.004)/2,et=[...h.flatMap((rt,nt)=>Fe(rt,nt?-k:k)),...f.slice(m)],ut=8e-4,At=(rt,nt)=>o(g(rt,nt));for(let rt=0;rt<f.length;rt++){let[nt,Bt]=et[rt],pt=W[rt],Kt=(At(nt+ut,Bt)-At(nt-ut,Bt))/(2*ut),ne=(At(nt,Bt+ut)-At(nt,Bt-ut))/(2*ut),K=Math.hypot(pt[0],pt[2])||1,Mt=i==="arriba"?[1-pt[0]*pt[0],-pt[0]*pt[1],-pt[0]*pt[2]]:c?[pt[2]/K,0,-pt[0]/K]:[-pt[2]/K,0,pt[0]/K],_t=i==="arriba"?[-pt[2]*pt[0],-pt[2]*pt[1],1-pt[2]*pt[2]]:[-pt[1]*pt[0],K*K,-pt[1]*pt[2]],Lt=[0,1,2].map(ot=>pt[ot]-Kt*Mt[ot]-ne*_t[ot]);x(f[rt])&&(Lt[2]=0);let Et=Math.hypot(...Lt)||1;for(let ot=0;ot<3;ot++)O[rt*3+ot]=Lt[ot]/Et}}if(r){let k=0;for(let et of h){let ut=et.length,At=U.length/3;for(let rt=0;rt<=ut;rt++){let nt=D[k+rt%ut],Bt=W[k+rt%ut],pt=D[k+(rt+1)%ut],Kt=D[k+(rt+ut-1)%ut],ne=[pt[0]-Kt[0],pt[1]-Kt[1],pt[2]-Kt[2]],K=Math.hypot(...ne)||1,Mt=[(ne[1]*Bt[2]-ne[2]*Bt[1])/K,(ne[2]*Bt[0]-ne[0]*Bt[2])/K,(ne[0]*Bt[1]-ne[1]*Bt[0])/K],_t=c?[0,0,-1]:Bt;U.push(...nt,nt[0]-_t[0]*r,nt[1]-_t[1]*r,nt[2]-_t[2]*r),O.push(...Mt,...Mt)}for(let rt=0;rt<ut;rt++){if(Math.max(D[k+rt][2],D[k+(rt+1)%ut][2])<5e-4)continue;let nt=At+rt*2,Bt=[0,1,2].map(Lt=>U[nt*3+Lt]),pt=[0,1,2].map(Lt=>U[(nt+1)*3+Lt]),Kt=[0,1,2].map(Lt=>U[(nt+2)*3+Lt]),ne=pt.map((Lt,Et)=>Lt-Bt[Et]),K=Kt.map((Lt,Et)=>Lt-Bt[Et]),Mt=[ne[1]*K[2]-ne[2]*K[1],ne[2]*K[0]-ne[0]*K[2],ne[0]*K[1]-ne[1]*K[0]];Mt[0]*O[nt*3]+Mt[1]*O[nt*3+1]+Mt[2]*O[nt*3+2]>=0?z.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2):z.push(nt,nt+2,nt+1,nt+1,nt+2,nt+3)}k+=ut}}let Y=Fn(U,O,z);return Y.addGroup(0,G,0),Y.addGroup(G,z.length-G,1),Y}function Fn(i,t,e){let n=new un;return n.setAttribute("position",new Cn(new Float32Array(i),3)),n.setAttribute("normal",new Cn(new Float32Array(t),3)),n.setIndex(e),n}function En(i){var e;let t=new Map;for(let n of[...i.children]){if(!(n instanceof Nt)||n.name||n.children.length)continue;let s=n.material,r=Array.isArray(s)?s:[s];if(r.some(h=>"map"in h&&h.map))continue;let o=n.geometry;n.updateMatrix();let a=o.getAttribute("position").clone().applyMatrix4(n.matrix),l=o.getAttribute("normal").clone().applyNormalMatrix(new ve().getNormalMatrix(n.matrix)),c=(e=o.getIndex())==null?void 0:e.array;r.forEach((h,u)=>{var m,x,p;let d=(m=t.get(h))!=null?m:{pos:[],nor:[],tono:[],idx:[],n:0,sombra:n.castShadow,orden:n.renderOrder},f=r.length>1?o.groups[u]:{start:0,count:c?c.length:a.count};t.set(h,d),d.pos.push(a.array),d.nor.push(l.array),"vertexColors"in h&&h.vertexColors&&d.tono.push((p=(x=o.getAttribute("color"))==null?void 0:x.array)!=null?p:new Float32Array(a.count*3).fill(1));for(let g=f.start;g<f.start+f.count;g++)d.idx.push(d.n+(c?c[g]:g));d.n+=a.count,d.sombra||(d.sombra=n.castShadow)}),i.remove(n)}for(let[n,s]of t){let r=new un,o=l=>{let c=new Float32Array(s.n*3),h=0;for(let u of l)c.set(u,h),h+=u.length;return new Cn(c,3)};r.setAttribute("position",o(s.pos)),r.setAttribute("normal",o(s.nor)),s.tono.length&&r.setAttribute("color",o(s.tono)),r.setIndex(s.idx);let a=new Nt(r,n);a.castShadow=s.sombra,a.receiveShadow=!n.transparent,a.renderOrder=s.orden,i.add(a)}}function dn(i,t,e=!1){let n=i[0].length,s=i.flat(2),r=[];for(let c=0;c<i.length-1;c++)for(let h=0;h<(e?n:n-1);h++){let u=c*n+h,d=c*n+(h+1)%n;r.push(u,d,u+n,d,d+n,u+n)}let o=Fn(s,new Array(s.length).fill(0),r);o.computeVertexNormals();let a=o.getAttribute("normal"),l=0;for(let c=0;c<a.count;c++)l+=a.getX(c)*t[0]+a.getY(c)*t[1]+a.getZ(c)*t[2];if(l<0){for(let c=0;c<r.length;c+=3)[r[c+1],r[c+2]]=[r[c+2],r[c+1]];o.setIndex(r),o.computeVertexNormals()}return o}function mo(i,t){let e=[...i,i[0]],n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let s=0;return Array.from({length:t},(r,o)=>{let a=n.at(-1)*o/t;for(;n[s+1]<a;)s++;let l=(a-n[s])/(n[s+1]-n[s]||1),c=e[s],h=e[s+1];return[c[0]+(h[0]-c[0])*l,c[1]+(h[1]-c[1])*l]})}function $i(i){let t=i.clone(),e=t.getAttribute("position"),n=t.getAttribute("normal"),s=t.getIndex();for(let r=0;r<e.count;r++)e.setZ(r,-e.getZ(r)),n&&n.setZ(r,-n.getZ(r));if(s)for(let r=0;r<s.count;r+=3){let o=s.getX(r+1);s.setX(r+1,s.getX(r+2)),s.setX(r+2,o)}else for(let r of[e,n])for(let o=0;o<r.count;o+=3)for(let a of["X","Y","Z"]){let l=r[`get${a}`](o+1);r[`set${a}`](o+1,r[`get${a}`](o+2)),r[`set${a}`](o+2,l)}return t}var iv=[[.3,0],[.7,0],[1,.4],[1,1.6],[.7,2],[.3,2],[0,1.6],[0,.4],[.3,0]],sv={0:[iv],1:[[[.2,1.6],[.6,2],[.6,0]]],2:[[[0,1.6],[.3,2],[.7,2],[1,1.6],[1,1.25],[0,0],[1,0]]],3:[[[0,1.7],[.3,2],[.7,2],[1,1.7],[1,1.3],[.6,1.05],[1,.8],[1,.3],[.7,0],[.3,0],[0,.3]]],4:[[[.75,0],[.75,2],[0,.6],[1,.6]]],5:[[[.95,2],[.1,2],[.05,1.15],[.7,1.2],[1,.9],[1,.35],[.7,0],[.3,0],[0,.25]]],6:[[[.9,1.8],[.7,2],[.3,2],[0,1.6],[0,.4],[.3,0],[.7,0],[1,.35],[1,.8],[.7,1.15],[.3,1.15],[0,.85]]],7:[[[0,2],[1,2],[.4,0]]],8:[[[.5,1.08],[.12,1.3],[.08,1.7],[.3,2],[.7,2],[.92,1.7],[.88,1.3],[.5,1.08],[.95,.8],[1,.35],[.7,0],[.3,0],[0,.35],[.05,.8],[.5,1.08]]],F:[[[0,0],[0,2],[1,2]],[[0,1.05],[.8,1.05]]],E:[[[1,0],[0,0],[0,2],[1,2]],[[0,1.05],[.8,1.05]]],C:[[[1,1.7],[.7,2],[.3,2],[0,1.6],[0,.4],[.3,0],[.7,0],[1,.3]]],R:[[[0,0],[0,2],[.7,2],[1,1.7],[1,1.3],[.7,1],[0,1]],[[.5,1],[1,0]]],N:[[[0,0],[0,2],[1,0],[1,2]]],D:[[[0,0],[0,2],[.6,2],[1,1.5],[1,.5],[.6,0],[0,0]]],S:[[[1,1.7],[.7,2],[.3,2],[0,1.7],[0,1.3],[1,.75],[1,.3],[.7,0],[.3,0],[0,.3]]],"+":[[[0,1],[1,1]],[[.5,.5],[.5,1.5]]],"-":[[[0,1],[1,1]]],H:[[[0,0],[0,2]],[[1,0],[1,2]],[[0,1],[1,1]]],M:[[[0,0],[0,2],[.5,.8],[1,2],[1,0]]],P:[[[0,0],[0,2],[.7,2],[1,1.7],[1,1.3],[.7,1],[0,1]]]};function Nf(i,t,e,n,s,r=.0022,o=n){let a=Math.hypot(e[0]-t[0],e[1]-t[1])||1,l=-(e[1]-t[1])/a/2,c=(e[0]-t[0])/a/2;i.add(new Nt(new ps(new Mn([[t[0]+l*n,t[1]+c*n],[t[0]-l*n,t[1]-c*n],[e[0]-l*o,e[1]-c*o],[e[0]+l*o,e[1]+c*o]].map(([h,u])=>new lt(h,u)))).translate(0,0,r),s))}function Ku(i,t,e,n,s,r,o){let a=s/2,l=a*1.5,c=e-(l*(t.length-1)+a)/2,h=s*.17;[...t].forEach((u,d)=>{for(let f of sv[u])for(let m=1;m<f.length;m++){let x=([p,g])=>[c+d*l+p*a,n-a+g*a];Nf(i,x(f[m-1]),x(f[m]),h,r,o)}})}function Uf({negro:i,plata:t,claro:e,rojo:n,celeste:s}){let r=new xe;r.name="instrumentos";let o=(T,_)=>{r.add(new Nt(T,_))},a=(T,_,w,y)=>{let S=C=>C.map(([P,U])=>new lt(P,U)),A=new Mn(S(T));y&&A.holes.push(new ds(S(y))),o(new ps(A).translate(0,0,w),_)},l=(T,_,w,y,S,A)=>Nf(r,T,_,w,y,S,A),c=(T,_,w,y)=>{for(let S=1;S<T.length;S++)l(T[S-1],T[S],_,w,y)},h=(T,_,w,y,S=e,A)=>Ku(r,T,_,w,y,S,A),u=(T,_,w,y)=>[T+w*Math.cos(y*Math.PI/180),_+w*Math.sin(y*Math.PI/180)],d=(T,_,w,y)=>{l(u(T,_,.004,y),u(T,_,w,y),.0024,n,.0045,.001),o(new De(.0068,.0076,.005,24).rotateX(Math.PI/2).translate(T,_,.005),i)},f=[[-.118,-.04,.016],[.118,-.04,.016],[.108,.018,.03],[.06,.046,.02],[-.06,.046,.02],[-.108,.018,.03]];a([[-.148,-.05],[.148,-.05],[.14,.04],[.09,.066],[-.09,.066],[-.14,.04]],i,-.002),a(Tn(f.map(([T,_,w])=>[T*1.025,_*1.05,w])),t,4e-4,Tn(f)),a(Tn(f),i,0);let m=.05,x=.006;a(kn(0,x,m,0,360,64),i,.0014),o(new Ln(m,.0028,10,64).translate(0,x,.0016),t);let p=T=>225-T*225/140;for(let T=0;T<=28;T++){let _=p(T*5);if(l(u(0,x,m*(T%4?.87:.82),_),u(0,x,m*.93,_),T%4?6e-4:.0011,e),T%4===0){let w=u(0,x,m*.67,_);h(String(T*5),w[0],w[1],.0064)}}let g=T=>p(T/1.609);c(kn(0,x,m*.57,225,0,40),4e-4,e);for(let T=0;T<=220;T+=20){let _=g(T),w=u(0,x,m*.44,_);l(u(0,x,m*.53,_),u(0,x,m*.57,_),5e-4,e),T&&h(String(T),w[0],w[1],.0032)}h("MPH",.0355,x-.0095,.0032),d(0,x,m*.86,225),a([[-.01,-.031],[.0325,-.031],[.0405,-.0106],[-.01,-.0106]],s,.0024),h("C",-.006,-.0145,.003,i,.0028),h("H",.006,-.0145,.003,i,.0028),c([[-.007,-.017],[-.007,-.0195],[.007,-.0195],[.007,-.017]],4e-4,i,.0028);let v=-.0665,b=-.004,M=T=>223-T*19.3;c(kn(v,b,.026,225,M(8),30),5e-4,e),c(kn(v,b,.025,M(6.3),M(8),8),.0015,n);for(let T=0;T<=8;T++){l(u(v,b,.0225,M(T)),u(v,b,.026,M(T)),8e-4,e);let _=u(v,b,.0312,M(T));h(String(T),_[0],_[1],.0052)}d(v,b,.025,225);let E=.0665;c(kn(E,b,.026,-45,48,20),5e-4,e);for(let T of[-45,-22,1,24,48])l(u(E,b,.0225,T),u(E,b,.026,T),8e-4,e);for(let[T,_]of[["E",-45],["F",48]]){let w=u(E,b,.0312,_);h(T,w[0],w[1],.006)}return d(E,b,.025,-45),r}var Pa=je.smoothstep;function Ff(i,t=!0){let e=(A,C,P=0,U={})=>new ye({color:A,roughness:C,metalness:P,...U}),n=e(1908771,.85),s=e(2764081,.62),r=e(3422269,.7),o=e(789774,.5),a=e(9341571,.42,.7),l=e(659478,.08,.2,{emissive:1454666,emissiveIntensity:.55}),c=e(11844285,.8,0,{side:Ze}),h=e(14692378,.5),u=(A,C,P=i,U=[0,0,0])=>{let O=new Nt(A,C);return O.position.set(...U),P.add(O),O},d=(A,C,P,U,O,z=.03,D=0,W=i)=>{let G=u(new jn(A,C,P,3,Math.min(z,A*.49,C*.49,P*.49)),O,W,U);return G.rotation.z=D,G},f=(A,C,P=i)=>{let U=new xe;return U.position.set(...A),U.rotation.set(-C,-Math.PI/2,0,"YXZ"),P.add(U),U},m=(A,C,P,U,O=0,z=.002)=>{let D=new Mn(Tn(C).map(([W,G])=>new lt(W,G)));return u(new ui(D,{depth:P,bevelEnabled:z>0,bevelSize:z,bevelThickness:z,bevelSegments:4,bevelOffset:-z,curveSegments:4}),U,A,[0,0,O])},x=(A,C,P,U,O=.003)=>[[A-P/2,C-U/2,O],[A+P/2,C-U/2,O],[A+P/2,C+U/2,O],[A-P/2,C+U/2,O]],p=(A,C,P,U,O=()=>[0,0],z=[-1,.6,0])=>{let D=Un(A,5),W=Math.max(2,Math.ceil((P-C)/.03)),G=Array.from({length:W+1},(Y,ht)=>{let vt=C+(P-C)*ht/W,[Yt,k]=O(vt);return D.map(([et,ut])=>[et+Yt,ut+k,vt])});u(dn(G,z),U);for(let[Y,ht]of[[G[0],-1],[G[W],1]]){let vt=[0,1,2].map(Yt=>Y.reduce((k,et)=>k+et[Yt],0)/Y.length);u(dn([Y,Y.map(()=>vt)],[0,0,ht],!0),U)}};d(2.68,.06,1.44,[-.51,.36,0],n,.02),d(.03,.56,1.17,[.8,.64,0],n,.01);let g=.02,v=-.375,b=.685,M=A=>{let C=1-Pa(A,.16,.46);return[-.022*C,-.062*C]};p([[1,.97],[.9,1.035],[.76,1.056],[.66,1.046],[.628,1.028],[.64,.996]],-b,b,n),p([[.65,1.03],[.648,.99],[.655,.94],[.65,.86],[.655,.78],[.64,.7],[.68,.6],[.8,.5]],-b,b,n,void 0,[-1,0,0]);let E=[[.645,1.034],[.622,1.028],[.604,1.01],[.598,.992],[.606,.98],[.645,.978]];p(E,-.155,b-.01,a,void 0,[-1,.3,0]),p(E,-b+.01,-.565,a,void 0,[-1,.3,0]);let T=[[.665,.905],[.615,.902],[.575,.88],[.558,.848],[.57,.818],[.61,.8],[.665,.795]];p(T,-.165,b-.005,s,M,[-1,.2,0]),p(T,-b+.005,-.555,s,void 0,[-1,.2,0]);{let A=(C,P,U)=>u(new Ci(new Vn(Array.from({length:24},(O,z)=>{let D=C+(P-C)*z/23,[W,G]=U(D);return new F(.5585+W,.836+G,D)})),60,.0012,4),c);A(-.16,b-.01,M),A(-b+.01,-.56,()=>[0,0])}for(let A of[-.622,.622]){let C=f([.594,.948,A],0);u(new De(.06,.064,.07,36,1,!0).rotateX(Math.PI/2),n,C,[0,0,-.024]),u(new Ln(.0535,.007,12,40),a,C,[0,0,.011]),u(new In(.052,32),o,C);for(let P of[-.026,0,.026])d(.003,.094-Math.abs(P)*.7,.012,[P,0,.006],r,.001,0,C)}{let A=new xe;A.position.set(.765,1.0605,g),A.rotation.z=-.03,i.add(A),d(.052,.004,.3,[0,0,0],o,.002,0,A);for(let C of[-.012,.004])d(.002,.006,.28,[C,.001,0],r,9e-4,0,A)}{let A=f([.603,1.0075,g],.47);m(A,[[-.11,-.01,.004],[.11,-.01,.004],[.098,.013,.006],[-.098,.013,.006]],.003,o),m(A,x(-.084,.001,.03,.015),.003,r,.003),m(A,[[-.088,-.003],[-.08,-.003],[-.084,.0045]],6e-4,h,.0082,0),m(A,x(0,.001,.034,.012),6e-4,l,.005,0)}{let A=f([.588,.915,g],.16);m(A,[[-.198,-.056,.016],[-.125,-.073,.02],[.125,-.073,.02],[.198,-.056,.016],[.208,.057,.01],[-.208,.057,.01]],.03,a,-.025,.005);{let O=new xe;O.name="radio",O.userData={negro:o,vidrio:l,costura:r},A.add(O),m(O,x(0,.002,.206,.106,.005),.004,o,.008,.001),m(O,x(0,-.006,.136,.078,.002),6e-4,l,.0134,0),m(O,x(0,.043,.13,.004,.001),6e-4,r,.0134,0);for(let z of[-1,1]){u(new De(.0095,.0105,.01,24).rotateX(Math.PI/2),r,O,[z*.086,.04,.0175]);for(let D=0;D<3;D++)m(O,x(z*.086,.014-D*.021,.026,.017,.002),.002,r,.013,6e-4)}}for(let O of[-1,1]){m(A,[[O*.134,-.036,.008],[O*.187,-.036,.008],[O*.193,.047,.008],[O*.134,.047,.008]],8e-4,o,.0102,0);for(let z of[.149,.163,.177])d(.0028,.076,.01,[O*z,.0055,.013],r,.001,0,A);d(.008,.022,.01,[O*.163,.003,.017],r,.002,0,A)}let C=f([.553,.818,g],.42);m(C,[[-.094,-.031,.014],[.094,-.031,.014],[.13,.034,.006],[-.13,.034,.006]],.012,a,-.006,.003);for(let O of[-.074,0,.074])u(new De(.0215,.0235,.018,32).rotateX(Math.PI/2),o,C,[O,.002,.014]),u(new Ln(.0215,.0018,8,32),a,C,[O,.002,.023]),d(.0022,.012,.002,[O,.013,.0235],a,9e-4,0,C);let P=f([.632,.69,g],-.05);m(P,x(0,0,.23,.042,.006),.006,o,0,.0015);for(let O=0;O<5;O++)m(P,x(-.092+O*.03,0,.026,.03),.003,r,.006,.001);u(new De(.014,.014,.01,24).rotateX(Math.PI/2),r,P,[.09,0,.01]);let U=f([.632,.735,-.61],-.1);m(U,x(0,0,.11,.046,.006),.004,o,0,.0015),m(U,x(-.03,-.004,.032,.026,.008),.004,r,.005,.001);for(let O of[.008,.034])m(U,x(O,0,.022,.034),.003,r,.005,.001)}{let C=Tn([[-.158,-.075,.02],[.158,-.075,.02],[.15,.04,.05],[.092,.08,.04],[-.092,.08,.04],[-.15,.04,.05]]),P=(O,z,D=0)=>C.map(([W,G])=>[O-G*.12,1.04+G*z+D,v+W*z]);u(dn([P(.76,1.02,-.012),P(.64,1.19),P(.575,1.22),P(.566,1.205)],[-1,1,0],!0),n),u(dn([P(.5665,1.208),P(.557,1.185),P(.562,1.04),P(.572,1.01)],[-1,0,0],!0),a),u(dn([P(.566,1.01),P(.628,.97)],[-1,0,0],!0),o);let U=Uf({negro:o,plata:a,claro:c,rojo:h,celeste:e(3114692,.6,0,{emissive:3114692,emissiveIntensity:.3})});U.position.set(.622,1.04,v),U.rotation.set(-.12,-Math.PI/2,0,"YXZ"),i.add(U)}{let A=[[.6,.4],[.6,.64,.02],[.47,.668,.03],[.1,.662,.03],[-.02,.7,.04],[-.4,.7,.03],[-.4,.4]];for(let W of[-1,1])m(i,A,.012,n,W*.106-.006,.005);d(.5,.24,.205,[.265,.535,0],n,.01),d(.44,.22,.205,[-.19,.505,0],n,.01);let C=new xe;C.position.set(.295,.6585,0),C.rotation.set(-Math.PI/2,0,-Math.PI/2,"XYZ"),i.add(C),m(C,[[-.096,.215,.02],[.06,.215,.03],[.096,.15,.03],[.096,-.13,.03],[.06,-.215,.02],[-.03,-.215,.01],[-.03,-.08,.02],[-.096,-.04,.02]],.002,o,-.001,.001);let P=new Pn(1,.003,.0012);for(let W=0;W<68;W++){let G=-.208+W*.0062,Y=G<-.13?.092-(-.13-G)*.036/.085:G>.15?.092-(G-.15)*.036/.065:.092,ht=G<-.062?-.027:-.092,vt=u(P,r,C,[(Y+ht)/2,G,.0022]);vt.scale.x=Y-ht}{let W=d(.034,.215,.014,[.59,.7,g-.14],a,.005,-.3);W.rotation.x=-.28}d(.085,.004,.17,[.545,.64,0],o,.0019);{let[W,G]=[.462,-.034];u(new Ln(.0455,.0038,10,44).rotateX(Math.PI/2),a,i,[W,.6635,G]),u(new In(.0445,36).rotateX(-Math.PI/2),o,i,[W,.6632,G]),u(new Ln(.036,.0012,6,36).rotateX(Math.PI/2),n,i,[W,.6636,G])}let U=new xe;U.position.set(.026,0,.0022),C.add(U),m(U,[[-.014,.069,.004],[.044,.061,.012],[.046,-.026,.01],[.036,-.04,.01],[-.026,-.078,.006],[-.036,.015,.006],[-.018,.027,.006]],.0035,a,0,.0012),m(U,[[-.006,.056,.003],[.035,.052,.006],[.0385,.012,.003],[.03,.008,.002],[.032,-.012,.003],[.021,-.016,.002],[.02,-.033,.003],[.006,-.036,.002],[.001,-.051,.003],[-.022,-.055,.004],[-.029,.005,.004],[-.014,.013,.003],[-.008,.006,.002],[0,.012,.002],[.002,.022,.002],[-.005,.034,.003]],5e-4,o,.005,0),m(U,[[-.078,.052,.004],[-.048,.052,.004],[-.044,-.05,.004],[-.074,-.05,.004]],.0015,o,.0016,8e-4);for(let[W,G,Y,ht]of[["P",-.062,.04,c],["R",-.06,.016,h],["N",-.059,-.004,c],["+",-.068,-.022,c],["S",-.067,-.031,h],["-",-.066,-.04,c],["D",-.053,-.031,c]])Ku(U,W,G,Y,.0085,ht,.0042);let O=new xe;O.position.set(.339,.662,.04),O.rotation.z=-.1,i.add(O),u(new De(.0085,.006,.05,14),a,O,[0,.028,0]),u(new De(.015,.0115,.04,20),a,O,[0,.07,0]),u(new fs(Un([[.015,.09],[.0185,.112],[.025,.14],[.025,.16],[.018,.172]],5).map(([W,G])=>new lt(W,G)),24),s,O),u(new Is(.0195,20,10,0,Math.PI*2,0,Math.PI/2).scale(1,.45,1),a,O,[0,.1705,0]);let z=new xe;z.position.set(.075,.655,-.068),z.rotation.z=-.95,i.add(z);let D=Array.from({length:20},(W,G)=>G/20*Math.PI*2);u(dn([[.062,.02,.0135,.0125],[.12,0,.015,.013],[.18,-.002,.0165,.014],[.212,0,.0155,.0135],[.222,0,.009,.009]].map(([W,G,Y,ht])=>D.map(vt=>[G*.2+Math.cos(vt)*Y,W,Math.sin(vt)*ht])),[0,1,0],!0),s,z),u(new De(.0062,.0062,.022,14),a,z,[0,.229,0]),u(dn([[.655,.058,.03,.09],[.672,.05,.027,.092],[.69,.03,.021,.11],[.702,.019,.016,.13]].map(([W,G,Y,ht])=>D.map(vt=>[ht+Math.cos(vt)*G,W+0,-.068+Math.sin(vt)*Y])),[0,1,0],!0),s),m(C,[[0,-.235,.02],[.088,-.235,.02],[.088,-.33,.02],[0,-.33,.02]],8e-4,o,.001,0),d(.36,.085,.215,[-.225,.735,0],s,.036);for(let W of[-1,1])d(.03,.075,.022,[-.19,.665,W*.136],o,.005),d(.026,.012,.018,[-.19,.704,W*.136],h,.004)}d(.02,.06,.09,[.7,.5,-.3],o,.008,-.5),d(.016,.13,.045,[.72,.48,-.205],o,.006,-.5),d(.016,.19,.06,[.69,.47,-.57],r,.006,-.6);let _=(A,C,P,U,O,z)=>{let D=Un(A,8),W=44,G=(nt,Bt)=>Math.sign(nt)*Math.abs(nt)**Bt,Y=D.map(([nt,Bt],pt)=>{let Kt=pt/(D.length-1),ne=Math.min(1,Math.min(Kt,1-Kt)/.13),K=Math.sqrt(Math.max(0,1-(1-ne)**2.4));return Array.from({length:W},(Mt,_t)=>{let Lt=_t/W*Math.PI*2,Et=G(Math.cos(Lt),.55),ot=G(Math.sin(Lt),.6),ct=ot>0?O(Kt)*Pa(Math.abs(Et),.52,.86)*ot:0,Tt=(ot*U+ct)*(.25+.75*K);return[nt+C[0]*Tt,Bt+C[1]*Tt,z+Et*P(Kt)*(.8+.2*K)]})});for(let nt of[Y[0],Y.at(-1)]){let Bt=[0,1,2].map(ne=>nt.reduce((K,Mt)=>K+Mt[ne],0)/W),pt=Y[Y.length>>1],Kt=[0,1].map(ne=>Bt[ne]-pt.reduce((K,Mt)=>K+Mt[ne],0)/W);u(dn([nt,nt.map(()=>Bt)],[Kt[0],Kt[1],0],!0),s)}let ht=dn(Y,[0,0,1],!0),vt=ht.getAttribute("normal");{let nt=(Y.length>>1)*W+W/4;if(vt.getX(nt)*C[0]+vt.getY(nt)*C[1]<0){let Bt=ht.getIndex();for(let pt=0;pt<Bt.count;pt+=3){let Kt=Bt.getX(pt+1);Bt.setX(pt+1,Bt.getX(pt+2)),Bt.setX(pt+2,Kt)}ht.computeVertexNormals()}}u(ht,s);let Yt=new De(.0034,.0034,1,5,1,!0).rotateX(Math.PI/2),k=D[0],et=D.at(-1),ut=Math.hypot(et[0]-k[0],et[1]-k[1]),At=Math.floor(ut*.72/.0105),rt=nt=>{let Bt=nt*(D.length-1),pt=Math.min(D.length-2,Math.floor(Bt)),Kt=Bt-pt;return[D[pt][0]+(D[pt+1][0]-D[pt][0])*Kt+C[0]*(U-.0012),D[pt][1]+(D[pt+1][1]-D[pt][1])*Kt+C[1]*(U-.0012)]};for(let nt=0;nt<=At;nt++){let Bt=.14+.72*nt/At;if(Math.abs(Bt-.55)<.012)continue;let[pt,Kt]=rt(Bt);u(Yt,r,i,[pt,Kt,z]).scale.z=P(Bt)*.98}for(let nt of[-1,1])u(new Ci(new Vn(Array.from({length:9},(Bt,pt)=>{let Kt=.13+.74*pt/8,[ne,K]=rt(Kt);return new F(ne,K,z+nt*P(Kt)*.5)})),16,.0026,5),o)};for(let A of[.36,-.36]){_([[.285,.612],[.15,.612],[-.05,.59],[-.27,.565]],[-Math.sin(.1),Math.cos(.1)],C=>.25-.012*(1-C),.07,C=>.04*Pa(C,.02,.4),A),_([[-.25,.6],[-.292,.78],[-.335,.98],[-.385,1.215]],[Math.cos(.21),Math.sin(.21)],C=>.248-.06*Pa(C,.45,1),.062,C=>.052*(1-Pa(C,.55,.95)),A),d(.095,.175,.26,[-.42,1.315,A],s,.045,.12);for(let C of[1,-1])u(new De(.006,.006,.12,8),a,i,[-.395,1.225,A+C*.055]).rotation.z=.15;d(.42,.1,.4,[0,.47,A],n,.03)}d(.5,.15,1.17,[-.92,.62,0],s,.06,.08);for(let[A,C]of[[.335,.55],[-.28,.65]])d(.14,.56,C,[-1.2,.92,A],s,.06,.24);for(let A of[.4,0,-.4])d(.075,A?.145:.09,.22,[-1.29,A?1.245:1.205,A],s,.04,.15);d(.7,.05,1.02,[-1.72,.7,0],n,.02),d(.42,.012,1,[-1.52,1.045,0],n,.005);let w=new xe;w.name="volante",w.position.set(.4,.955,v),w.rotation.set(0,0,-.4,"ZYX"),i.add(w);{u(new Ln(.183,.0165,14,56).rotateY(Math.PI/2),s,w),u(new De(.05,.06,.2,24).rotateZ(Math.PI/2),o,w,[.13,-.004,0]);let A=f([0,0,0],0,w),C=U=>[U,U.map(([O,z,D])=>[-O,z,D])];for(let U of C([[.05,.034,.01],[.176,.026,.006],[.172,-.036,.006],[.06,-.058,.01]]))m(A,U,.014,n,-.012,.004);m(A,[[-.068,.046,.03],[.068,.046,.03],[.076,-.004,.03],[.04,-.098,.03],[-.04,-.098,.03],[-.076,-.004,.03]],.018,s,-.006,.01),m(A,[[-.09,-.022],[-.08,-.022],[-.044,-.104,.01],[.044,-.104,.01],[.08,-.022],[.09,-.022],[.052,-.12,.02],[.036,-.172],[-.036,-.172],[-.052,-.12,.02]],.01,a,-.008,.003);for(let U of[-1,1])u(new De(.0168,.0178,.006,28).rotateX(Math.PI/2),o,A,[U*.112,.008,.008]),u(new Ln(.0085,8e-4,6,24),a,A,[U*.112,.008,.0112]),m(A,x(U*.114,-.0265,.034,.013),.003,o,.005,.001);let P=(U,O,z)=>u(new Ln(1,.09,8,36),a,A,[0,.004+z,.0225]).scale.set(U,O,.02);P(.0325,.0218,0),t&&(P(.0105,.02,0),P(.023,.0085,.0095))}for(let A of[-1,1]){let C=u(new Ps(.0085,.085,4,12).rotateX(Math.PI/2),o,i,[.468,.962,v+A*.115]);C.rotation.x=A*-.22}{let A=u(new Ps(.03,.17,6,16),o,i,[.385,1.425,0]);A.rotation.x=Math.PI/2,A.scale.set(.45,1,1),u(new De(.007,.007,.08,8),o,i,[.415,1.47,0]).rotation.z=-.6}let y=new Vn([new F(-.36,1.335,-.655),new F(-.3,1.2,-.555),new F(-.165,.96,-.36),new F(-.1,.72,-.17)]),S=u(new Ci(y,24,.009,6),c);return S.name="cinturon",{volante:w,cinturon:S}}function Qi(i,t,e,{relleno:n="#d5dadd",contorno:s="#15191c",letra:r="italic 800",metal:o=.4}={}){let a=document.createElement("canvas");a.width=512,a.height=Math.round(512*e/t);let l=a.getContext("2d"),c=a.height;l.font=`${r} ${Math.round(c*.98)}px Arial, sans-serif`,l.textAlign="center",l.textBaseline="middle";let h=492/l.measureText(i).width;l.setTransform(h,0,0,1,256,c*.54),s&&(l.lineJoin="round",l.lineWidth=9,l.strokeStyle=s,l.strokeText(i,0,0)),l.fillStyle=n,l.fillText(i,0,0);let u=new Ri(a);u.colorSpace=Xn,u.anisotropy=8;let d=new Nt(new $n(t,e),new ye({map:u,transparent:!0,metalness:o,roughness:.35,depthWrite:!1}));return d.renderOrder=3,d}function nh(i,t,e){let n=new xe,s=(a,l,c,h,u,d)=>{let f=new Nt(new Pn(a,l,.003),c);f.position.set(h,u,d),n.add(f)};n.name=i,n.add(new Nt(new jn(.322,.168,.01,2,.004),t));let r=new ye({color:14672608,roughness:.5}),o=new ye({color:12850716,roughness:.5});s(.3,.148,r,0,0,.0055);for(let a of[-.1335,-.1115])s(.011,.022,o,a,.056,.0062);if(e)for(let[a,l,c,h]of[["PERU",.094,.022,.056],[e,.27,.088,-.012]]){let u=Qi(a,l,c,{relleno:"#101214",contorno:null,letra:"bold",metal:0});u.position.set(0,h,.0085),n.add(u)}return n}var On=(i,t,e=96)=>{let n=new fs(i.map(([r,o])=>new lt(r,o)),e);n.rotateX(Math.PI/2);let s=new Nt(n,t);return s.castShadow=!0,s},Na=.227,r0=(i,t)=>{let e=i*.754;return n=>{let s=(-n-e)/(i-e);return s>0?-e-(t-e)*s*(1.31-.31*s):n}};function kf(i,t){let e=new xe,n=Ta,r=[...[[0,.096],[.08,.106],[.21,.1115],[.44,.114],[.65,.113],[.8,.1085],[.895,.103],[.955,.095]].map(([f,m])=>[Na+(n-Na)*f,m]),[n-.0025,.083],[n,.068],[n,.051],[n-.008,.049],[n-.008,.043],[n,.041],[n,.018],[n-.008,.016],[n-.008,.01],[n,.008]],o=r0(n,Ms),a=On([...r.map(([f,m])=>[f,-m]),...[...r].reverse()],i,120),l=a.geometry.getAttribute("position");for(let f=0;f<l.count;f++){let m=l.getY(f);l.setZ(f,l.getZ(f)*(1+.05*je.smoothstep(-m,.24,Ms))),l.setY(f,o(m))}e.add(a);let c=[],h=[],u=[],d=76;for(let f=0;f<d;f++)for(let m of[1,-1]){let x=(f+(m>0?0:.5))*Math.PI*2/d,p=c.length/3;for(let[g,v,b]of[[-.006,.056,n+6e-4],[.006,.056,n+6e-4],[.012,.089,n-.0035],[0,.089,n-.0035]])c.push(Math.cos(x+g)*b,o(Math.sin(x+g)*b),m*v),h.push(Math.cos(x),Math.sin(x),0);m>0?u.push(p,p+1,p+2,p,p+2,p+3):u.push(p,p+2,p+1,p,p+3,p+2)}return e.add(new Nt(Fn(c,h,u),t)),e}var ue={borde:.2336,ventana:Math.hypot(.2185,.0666),tuerca:.05715,hoyo:.0176,centro:.0308,alto:.1048,labio:.1908},ih=Math.PI*2/5,_o=(...i)=>i.map(t=>t.map(e=>e/1e3)),rv=_o([55.5,0],[57,4],[65,14],[83,27.5],[104.6,41.3],[130,57],[159.5,74.9],[185,91],[192.3,93.8],[198.5,89],[218.5,66.6]),ov=_o([68,0],[69,5],[73,12],[84,22],[103.6,34.5],[129,47.8],[160.5,61.5],[181.9,68.3],[190,69],[198,68.8],[218.5,66.6]),Of=[[79,0,-55],[80,5,-54],[83,10,-50],[91.3,18.1,-41.5],[108.4,27.5,-34],[132,40.3,-29],[159,54.5,-25.3],[177,61.8,-23],[185,64.3,-21],[198,66.4,-12],[218.5,66.6,0]].map(i=>i.map(t=>t/1e3)),i0=_o([20,-23],[31,-22.6],[45,-21.8],[57,-19.7],[70,-16],[88,-10],[113,-4.2],[142,-.2],[176,1.6],[214,1.7],[240,.8]),Hf=_o([60,-25],[84,-25],[103.6,-22],[129,-16.6],[160.5,-11.5],[181.9,-8],[198,-4.5],[218.5,1]),Bf=_o([30,-57],[75,-57],[91,-44],[110,-36],[135,-31],[165,-27],[195,-24],[240,-23]),Ua=_o([190.8,-22.4],[191.8,-18.6],[193.5,-15.2],[196,-11.9],[201,-7.6],[206,-4.5],[211,-2.1],[216,-.4],[221,.7],[226,1.1],[230,1.1],[236,.9]),vi=(i,t)=>{let e=i.length,n=0;for(;n<e-2&&t>i[n+1][0];)n++;let s=i[n],r=i[n+1],o=r[0]-s[0],a=Math.min(1,Math.max(0,(t-s[0])/o)),l=c=>{let h=i[Math.max(0,c-1)],u=i[Math.min(e-1,c+1)];return(u[1]-h[1])/(u[0]-h[0])*o};return s[1]*(1+2*a)*(1-a)**2+l(n)*a*(1-a)**2+r[1]*a*a*(3-2*a)+l(n+1)*a*a*(a-1)},Wf=i=>[...[...i].reverse().map(([t,e])=>[t,-e]),...i.slice(1)],go=Wf(Un(rv,3)),Ia=Wf(Un(ov,3)),Da=Math.atan2(.0666,.2185),zf=(()=>{let i=Un(Of.map(([n,s])=>[n,s]),3),t=Un(Of.map(([,,n],s)=>[s,n]),3),e=i.map(([n,s],r)=>[n,s,t[r][1]]);return[...[...e].reverse().map(([n,s,r])=>[n,-s,r]),...e.slice(1)]})(),ts=(()=>{let i=go.length,t=[0],e=116;for(let n=1;n<i;n++)t.push(t[n-1]+(Math.hypot(go[n][0]-go[n-1][0],go[n][1]-go[n-1][1])+Math.hypot(Ia[n][0]-Ia[n-1][0],Ia[n][1]-Ia[n-1][1]))/2);return Array.from({length:e+1},(n,s)=>{let r=t.at(-1)*s/e,o=0;for(;o<i-2&&t[o+1]<r;)o++;let a=(r-t[o])/(t[o+1]-t[o]),l=u=>[u[o][0]+(u[o+1][0]-u[o][0])*a,u[o][1]+(u[o+1][1]-u[o][1])*a],c=zf[o],h=zf[o+1];return[l(go),l(Ia),[c[0]+(h[0]-c[0])*a,c[1]+(h[1]-c[1])*a,c[2]+(h[2]-c[2])*a]]})})(),La=ts.map(([i],t)=>{let e=ts[Math.max(0,t-1)][0],n=ts[Math.min(ts.length-1,t+1)][0],s=Math.hypot(n[0]-e[0],n[1]-e[1])||1,r=.0032*Math.min(1,Math.min(t,ts.length-1-t)/7);return[i[0]+(n[1]-e[1])/s*r,i[1]-(n[0]-e[0])/s*r]}),Vf=[...La,[.235,.0716],[.262,0],[.235,-.0716]],av=(i,t,e)=>{let n=9;for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1],a=o[0]-r[0],l=o[1]-r[1],c=Math.min(1,Math.max(0,((t-r[0])*a+(e-r[1])*l)/(a*a+l*l||1)));n=Math.min(n,Math.hypot(t-r[0]-a*c,e-r[1]-l*c))}return n},sh=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(t,i)-306*Math.PI/180,s=n-Math.round(n/ih)*ih;return[e*Math.cos(s),e*Math.sin(s)]},s0=(i,t)=>{let[e,n]=sh(i,t);return Math.hypot(e-ue.tuerca*Math.cos(Math.PI/5),Math.abs(n)-ue.tuerca*Math.sin(Math.PI/5))};function Ui(i,t){let e=Math.hypot(i,t),{smoothstep:n}=je,[s,r]=sh(i,t),o=(u,d,f)=>f*Math.max(0,1-Math.max(0,u)/d)**2,a=Math.PI/5,l=(Math.abs(r)*Math.cos(a)-s*Math.sin(a))/.036,c=1-n(Math.abs(Math.atan2(r,s)),Da-.05,Da),h=vi(i0,e);return ue.alto+h+(e>.224?c*(vi(Ua,e)-h):0)-o(ue.borde-e,.0026,.002)-.0036*Math.max(0,1-l*l)**2*n(e,.075,.13)*(1-n(e,.175,.215))-o(s0(i,t)-ue.hoyo,.0026,.0014)-o(e-ue.centro,.0024,.0012)}var Fa=(i,t)=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let[n,s]=[i[e],i[e+1]];return n[1]+(s[1]-n[1])*Math.min(1,Math.max(0,(t-n[0])/(s[0]-n[0])))},Gf=[[.055,.55],[.075,.6],[.1,.68],[.13,.77],[.178,.94],[.198,1],[.2185,1]],Xf=[[.1908,.52],[.203,.56],[.209,.68],[.215,.88],[.22,.98],[.224,1]],$u=(i,t)=>.9+.1*je.smoothstep(Math.hypot(i,t),.05,.09),rh=(i,t)=>(i.setAttribute("color",new Cn(new Float32Array(t.flatMap(e=>[e,e,e])),3)),i),Qu=null;function lv(){if(Qu)return Qu;let i=([y,S],A)=>[y*Math.cos(A)-S*Math.sin(A),y*Math.sin(A)+S*Math.cos(A)],t=Array.from({length:5},(y,S)=>306*Math.PI/180+S*ih),e=t.map(y=>i([ue.tuerca,0],y-Math.PI/5)),n=[],s=[],r=[],o=[],a=[],l=8e-4,c=(y,S)=>new F(Ui(y-l,S)-Ui(y+l,S),Ui(y,S-l)-Ui(y,S+l),2*l).normalize(),h=(y,S,A)=>{s.push(y.x,y.y,y.z),r.push(S.x,S.y,S.z),o.push(A)},u=(y,S,A,C)=>{for(let P=0;P<A-1;P++)for(let U=0;U<C-1;U++){let O=S+P*C+U;y.push(O,O+1,O+C,O+C,O+1,O+C+1)}},d=[...Array.from({length:240},(y,S)=>S*Math.PI/120),...t.flatMap(y=>[y-Da,y+Da])].map(y=>(y%(Math.PI*2)+Math.PI*2)%(Math.PI*2)).sort((y,S)=>y-S).filter((y,S,A)=>!S||y-A[S-1]>1e-6),f=y=>Math.abs(Math.atan2(...[...sh(Math.cos(y),Math.sin(y))].reverse()))<Da-1e-5,m=t.map(y=>Vf.map(S=>i(S,y)));for(let y of t)for(let S of La)n.push(i(S,y));for(let y of d)f(y)||n.push([ue.ventana*Math.cos(y),ue.ventana*Math.sin(y)]);let x=(y,S,A)=>{let C=sh(y,S);return!Ni(Vf,...C)&&av(La,...C)>A};for(let y of[.213,.2172,.2212,.225])for(let S of kn(0,0,y,0,360,170).slice(1))x(...S,.003)&&n.push(S);for(let y of e)for(let[S,A]of[[0,32],[.0012,32],[.0027,28]])for(let[C,P]of kn(y[0],y[1],ue.hoyo+S,0,360,A).slice(1))n.push([C,P]);for(let[y,S]of[[ue.centro,56],[ue.centro+.0012,56],[ue.centro+.0026,44]])n.push(...kn(0,0,y,0,360,S).slice(1));let p=.007;for(let y=-36,S=y*p*.866;y<=36;y++,S=y*p*.866)for(let A=-.224+(y&1)*p*.5;A<.224;A+=p){let C=Math.hypot(A,S);C>ue.centro+.006&&C<.2095&&s0(A,S)>ue.hoyo+.0065&&x(A,S,.0042)&&n.push([A,S])}let g=lr.from(n).triangles;for(let[y,S]of n)h(new F(y,S,Ui(y,S)),c(y,S),$u(y,S));for(let y=0;y<g.length;y+=3){let[S,A,C]=[g[y],g[y+1],g[y+2]],P=n[S],U=n[A],O=n[C],z=(P[0]+U[0]+O[0])/3,D=(P[1]+U[1]+O[1])/3;Math.hypot(z,D)<ue.centro||s0(z,D)<ue.hoyo-2e-4||m.some(W=>Ni(W,z,D))||((U[0]-P[0])*(O[1]-P[1])-(U[1]-P[1])*(O[0]-P[0])>0?a.push(S,A,C):a.push(S,C,A))}let v=[...n].flatMap(([y,S])=>[y,S,ue.alto+vi(Bf,Math.hypot(y,S))]),b=a.flatMap((y,S)=>S%3?[]:[a[S],a[S+2],a[S+1]]);{let y=[0,.15,.32,.5,.68,.84,1].map(U=>ue.ventana+(ue.borde-ue.ventana)*U),S=s.length/3,A=[...d,d[0]+Math.PI*2],C=Ui(ue.ventana*Math.cos(t[0]),ue.ventana*Math.sin(t[0]))-6e-4;for(let U of A){let O=new F(ue.ventana*Math.cos(U),ue.ventana*Math.sin(U),0);h(O.clone().setZ(Math.min(C,Ui(O.x,O.y))),c(O.x,O.y),1);for(let z of y){let D=z*Math.cos(U),W=z*Math.sin(U);h(new F(D,W,Ui(D,W)),c(D,W),1)}}let P=[];u(P,S,A.length,y.length+1);for(let U=0;U<P.length;U+=3)a.push(P[U],P[U+1],P[U+2])}let M=ts.length,E=[-9,-1,-.66,-.33,0,.33,.66,1,2,3,4],T=[0,.06,.25,.5,.75,.94,1];for(let y of t){let S=new ze().makeRotationZ(y),A=D=>D.applyMatrix4(S),C=(D,W)=>{let[G,Y]=ts[D],ht=La[D],vt=Math.hypot(Y[0]-G[0],Y[1]-G[1]),Yt=Math.min(.0011,vt*.3,.003*Math.min(1,Math.min(D,M-1-D)/7)),k=W===-9?-9:W<=1?W*Yt:Yt+(vt-Yt)*(W-1)/3,et=Math.hypot(ht[0]-G[0],ht[1]-G[1])||1,ut=k===-9?ht[0]:k<0?G[0]-(ht[0]-G[0])/et*k:G[0]+(Y[0]-G[0])*k/(vt||1),At=k===-9?ht[1]:k<0?G[1]-(ht[1]-G[1])/et*k:G[1]+(Y[1]-G[1])*k/(vt||1),rt=Ui(...i([ut,At],y)),nt=k<=-Yt?0:k<Yt?(k+Yt)**2/(4*Yt||1):k,Bt=Ui(...i(Y,y))-ue.alto-vi(Hf,Y[0]);return new F(ut,At,rt-(vt>4e-4?Math.max(0,Bt)*(nt/vt):0))},P=s.length/3,U=[];for(let D=0;D<M;D++)E.forEach((W,G)=>{let Y=C(D,W),ht=C(Math.min(M-1,D+1),W).sub(C(Math.max(0,D-1),W)),vt=C(D,E[Math.min(E.length-1,G+1)]).sub(C(D,E[Math.max(1,G-1)])),Yt=vt.cross(ht);Yt.z<0&&Yt.negate(),(W<=-1||Yt.length()<1e-9||D<2||D>M-3)&&Yt.copy(c(...i([Y.x,Y.y],y)).applyMatrix4(new ze().makeRotationZ(-y))),Yt.normalize();let k=$u(Y.x,Y.y)*(W<=-1?1:1-(1-Fa(Gf,Y.x))*Math.min(1,(W+1)/2));G===E.length-1&&U.push(Y.clone()),h(A(Y),Yt.transformDirection(S),k)});u(a,P,M,E.length),P=s.length/3;let O=(D,W)=>{let G=ts[D][2];return U[D].clone().lerp(new F(G[0],G[1],ue.alto+G[2]),W)};for(let D=0;D<M;D++){let W=O(Math.min(M-1,D+1),.5).sub(O(Math.max(0,D-1),.5)),G=O(D,1).sub(O(D,0)).cross(W),Y=ts[D][1];G.length()<1e-9&&G.set(0,0,1),G.normalize(),G.x*(.15-Y[0])-G.y*Y[1]<0&&G.negate();for(let ht of T)h(A(O(D,ht)),G.clone().add(new F(0,0,ht===0?.35:0)).normalize().transformDirection(S),$u(...Y)*Fa(Gf,Y[0])*(.9-.45*ht))}u(a,P,M,T.length);let z=v.length/3;for(let D=0;D<M;D++){let W=i(La[D],y),G=ts[D][2],Y=i([G[0],G[1]],y);v.push(...W,ue.alto+vi(Bf,Math.hypot(...W)),...Y,ue.alto+G[2])}for(let D=0;D<M-1;D++){let W=z+D*2;b.push(W,W+2,W+1,W+1,W+2,W+3)}}let _=(y,S,A)=>{let C=P=>new F(S[P*3],S[P*3+1],S[P*3+2]);for(let P=0;P<y.length;P+=3){let U=C(y[P]);C(y[P+1]).sub(U).cross(C(y[P+2]).sub(U)).dot(A(y[P]).add(A(y[P+1])).add(A(y[P+2])))<0&&([y[P+1],y[P+2]]=[y[P+2],y[P+1]])}};_(a,s,y=>new F(r[y*3],r[y*3+1],r[y*3+2])),_(b,v,()=>new F(0,0,-1));let w=Fn(v,new Array(v.length).fill(0),b);return w.computeVertexNormals(),Qu={frente:rh(Fn(s,r,a),o),reverso:rh(w,new Array(v.length/3).fill(.5))}}var t0={radio:.2185,ancho:.0052,fuerza:.55};function cv(){let i=[],t=[],e=[],{smoothstep:r}=je,o=ue.alto;for(let l=0;l<5;l++){let c=306*Math.PI/180+l*ih,h=Math.cos(c),u=Math.sin(c),d=i.length/3;for(let f=0;f<33;f++)for(let m=0;m<29;m++){let x=f?ue.ventana+(ue.labio-ue.ventana)*Math.sin((f-1)/31*(Math.PI/2)):ue.ventana+.0012,p=Math.sin((m/28*2-1)*(Math.PI/2)),g=Math.sqrt(x*x-.0668**2),v=Fa([[.19,.069],[.198,.0688],[.2185,.0666]],g),b=p*v,M=Math.sqrt(x*x-b*b),E=M*h-b*u,T=M*u+b*h,_=o+vi(Ua,x),w=Math.max(1,ue.ventana/x),y=Math.max(x,ue.ventana),S=Ui(E*w,T*w)-o-vi(Ua,y),A=r(Math.abs(b),v-.0085,v),C=Math.min(_,o+vi(Hf,g)-.001*(1-r(x,.216,ue.ventana)));i.push(E,T,_+(C-_)*A+S*r(x,.221,ue.ventana)),t.push(Fa(Xf,x)*(1+t0.fuerza*Math.exp(-(((x-t0.radio)/t0.ancho)**2))*(1-p*p)**.6)*(1-.14*A*(1-r(x,.216,ue.ventana))))}for(let f=0;f<32;f++)for(let m=0;m<28;m++){let x=d+f*29+m;e.push(x,x+1,x+29,x+29,x+1,x+29+1)}}let a=Fn(i,new Array(i.length).fill(0),e);return a.computeVertexNormals(),rh(a,t)}var hv=new ye({color:11118237,metalness:.35,roughness:.5}),e0=new ye({color:14672612,metalness:.9,roughness:.16}),n0=new ye({color:11560492,metalness:.75,roughness:.32});function oh(i,t,e,n=!0,s=!1){let r=new xe,o=(f,m)=>{let x=new Nt(f,m);return x.castShadow=!0,r.add(x),x},{frente:a,reverso:l}=lv(),c=ue.alto,h=c+vi(i0,ue.tuerca),u=c+vi(i0,ue.centro),d=[...Array.from({length:33},(f,m)=>{let x=ue.ventana+1e-4+(ue.labio-ue.ventana)*Math.sin(m/32*(Math.PI/2));return[x,c+vi(Ua,x)]}),[.1905,c-.0236],[.1915,c-.0252],[.196,c-.03],[.2,c-.038],[.203,.03],[.204,-.03],[.208,-.07],[.226,-.096],[.229,-.1]];o(cv(),i);for(let f of[On(d.slice(32),i,120),...s?[On([...d].reverse(),i,72)]:[]]){let m=f.geometry.getAttribute("position");rh(f.geometry,Array.from({length:m.count},(x,p)=>m.getZ(p)<c-.024?.3:Fa(Xf,Math.hypot(m.getX(p),m.getY(p))))),r.add(f)}r.add(On([[.229,.092],[.233,.0975],[ue.borde,c-.0012]],i,200)),o(a,i),s&&o(l,i),r.add(On([[ue.centro,u-.001],[.0305,u-.0045],[.03,u-.0045]],e,64),On([[.0302,u-.0045],[.03,u-6e-4],[.0292,u+2e-4],[.024,u+8e-4],[2e-5,u+.0011]],i,64));{let f=(m,x,p,g)=>{let v=new Nt(new Ln(1,g,10,56),e0);v.scale.set(m,x,.015),v.position.set(0,p,u+.0011),r.add(v)};n?(f(.0226,.0149,0,.105),f(.0158,.0053,.0071,.13),f(.0055,.014,0,.19)):f(.0205,.0205,0,.085)}for(let f=0;f<5;f++){let m=(270+f*72)*Math.PI/180,x=Math.cos(m)*ue.tuerca,p=Math.sin(m)*ue.tuerca,g=E=>{E.position.x=x,E.position.y=p,r.add(E)},v=h-.0185;if(g(On([[ue.hoyo,h-.0014],[ue.hoyo-4e-4,h-.006],[ue.hoyo-.0012,v+.001],[ue.hoyo-.0022,v],[.0132,v-4e-4],[.012,v-.003],[.0112,v-.0034],[.01,v-.011]],hv,40)),g(On([[.0101,v-.01],[2e-5,v-.01]],e,20)),s&&f!==0&&f!==2&&f!==3)continue;let b=s&&f!==3,M=h-(b?.001:.008);g(new Nt(new De(.0098,.0102,.02,6).rotateX(Math.PI/2).translate(0,0,v-.003),e0)),g(On(b?[[.0082,v],[.0082,M-.0012],[.0074,M-2e-4],[2e-5,M]]:[[.0088,v],[.0086,M-.0052],[.007,M-.002],[.0042,M-4e-4],[2e-5,M]],e0,24))}{let f=(s?90:162)*Math.PI/180,m=new xe,x=(p,g,v,b,M)=>m.add(new Nt(new De(p,g,b-v,20).rotateX(Math.PI/2).translate(0,0,(v+b)/2),M));m.add(new Nt(new De(.0086,.0086,.002,28).rotateX(Math.PI/2).rotateY(-.25).translate(0,0,6e-4),e)),x(.0048,.0048,0,.02,n0),x(.0056,.0056,.011,.019,n0),x(.003,.0056,.019,.0215,n0),m.rotation.set(0,-.42,f,"ZYX"),m.position.set(.2055*Math.cos(f),.2055*Math.sin(f),c+vi(Ua,.2055)-.001),m.updateMatrix();for(let p of[...m.children])p.geometry.applyMatrix4(m.matrix),r.add(p)}return s||(r.add(new Nt(new De(.148,.148,.024,56).rotateX(Math.PI/2).translate(0,0,.004),t)),r.add(new Nt(new In(.202,48).translate(0,0,-.03),e))),r}function qf(i,t,e){let n=new xe,s=e?.62:.33,r=e?.098:.108,o=e?.176:.168;n.name="mordaza";let a=(l,c,h,u,d,f)=>{let m=new Mn;m.absarc(0,0,h,-l,l,!1),m.absarc(0,0,c,l,-l,!0),m.closePath(),n.add(new Nt(new ui(m,{depth:d,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:18}).translate(0,0,u),f))};a(s,r+.012,o,-.024,.042,i),a(s*.72,r,o-.01,.016,.006,i),a(s*.05,r+.01,o+.001,.0195,.004,t);for(let l of e?[-.4,.4]:[0]){let c=new De(.015,.0165,.006,24).rotateX(Math.PI/2),h=(r+o)/2-.004;n.add(new Nt(c.translate(Math.cos(s*l)*h,Math.sin(s*l)*h,.029),i))}return n}var Jt=(...i)=>Array.from({length:i.length/2},(t,e)=>[i[e*2]/1e3,i[e*2+1]/1e3]),cr={cofreFrente:Jt(599,957,544,951,491,944,440,938,386,931,331,924,276,917,226,911,173,906,117,903,65,902,2,902),faroArriba:Jt(1066,990,1022,995,974,991,922,985,872,980,821,976,769,971,716,967,666,962,615,957,564,953,510,948,456,941),faroDentro:Jt(456,941,424,899,390,855,359,815,335,785),faroAbajo:Jt(335,785,387,792,441,800,496,809,546,817,600,826,651,832,702,828,753,836,803,857,858,885),faroAtras:Jt(858,885,905,909,952,936,997,959,1043,980,1066,990),parrillaPico:Jt(159,898,151,841,124,794,110,764),parrillaAbajo:Jt(110,764,160,771,211,780,263,790,313,800,332,803),barraArriba:Jt(403,881,351,874,299,866,245,856,193,847,140,834,119,824),barraAbajo:Jt(119,822,174,828,224,834,277,841,331,849,382,856),bocaTecho:Jt(3,674,58,675,112,677,162,679,216,682,271,687,326,693,377,698,432,703,445,704),cuerno:Jt(445,704,463,706,482,705,502,696,530,653,555,604,582,556,611,508,641,461,666,431,716,408,749,404),esquinaNegra:Jt(713,408,764,407,815,409,869,413,924,418,948,422),bocaPiso:Jt(445,704,420,655,398,624,381,610,328,600,272,597,221,595,167,594,111,593,57,593,3,593),boca2Techo:Jt(4,476,54,475,105,475,155,474,207,474,263,473,315,473,366,472,420,463,443,454,462,440,481,412),boca2Piso:Jt(481,412,425,411,374,410,322,409,266,409,212,408,157,408,101,408,50,408,5,408),molduraA:Jt(5,405,56,405,107,405,164,406,219,406,273,406,328,407,379,408,430,408,481,404,509,387),molduraB:Jt(509,387,496,376,443,369,390,365,339,361,286,359,231,358,181,357,128,356,72,354,21,353,5,353),faldon:Jt(1e3,324,954,304,935,294,885,286,833,285,781,283,726,279,679,276),nicho:Jt(817,590,764,602,739,602,688,600,638,595,593,585,619,536,646,488,662,470,682,458,733,449,790,453,815,457,834,468,840,489,830,538,817,590),tapon:Jt(484,555),niebla:Jt(712,532),emblema:Jt(2,822),proyector:Jt(831,915),proyector28:Jt(762,904),reflectorF:Jt(602,891),reflector31:Jt(665,890),dia:Jt(594,947,458,937,418,892,536,903,594,947),franja:Jt(536,901,417,889,391,868,503,876,536,901),ambar:Jt(512,874,394,863,351,795,446,814,535,834,512,874),ambarAtras:Jt(937,986,897,948,866,907,854,887),juntaAla:Jt(860,879,910,866,963,851,1017,836,1066,820,1110,792,1154,764,1167,757),juntaCofre:Jt(1692,765,1639,760,1586,755,1533,750,1482,746,1431,743,1376,742,1321,740,1267,735,1213,732,1159,729,1107,725,1052,722),pilarPie:Jt(1802,1210,1838,1174,1854,1158),parabrisasLado:Jt(344,597,395,611,447,625,500,639,554,653,603,665,656,678,707,691,757,705,806,719,857,732,911,745),parabrisasArriba:Jt(337,594,338,542,335,490,331,434,329,382,329,331,329,280,333,225,338,170,342,119,346,66,350,2),cofreAtras:Jt(1056,724,1108,718,1157,701,1196,667,1228,627,1249,580,1252,529,1241,475,1225,424,1210,375,1199,320,1194,265,1191,201),puertaFrente:Jt(1868,1166,1855,1117,1841,1069,1826,1018,1815,965,1808,910,1804,855,1803,801,1804,747,1809,692,1817,639,1829,589,1843,536,1856,487,1868,437,1873,411),marcoFrente:Jt(1868,1168,1910,1198,1954,1229,1998,1261,2040,1294,2084,1327,2128,1357,2175,1387,2222,1416,2270,1442,2318,1466,2367,1488,2417,1509,2468,1526,2519,1542,2571,1554,2623,1563,2675,1571,2726,1577,2780,1582,2836,1586,2891,1588,2944,1590,2986,1592),marcoTras:Jt(2986,1592,3038,1593,3090,1595,3146,1596,3201,1596,3254,1596,3309,1596,3364,1595,3418,1594,3473,1593,3527,1591,3581,1589,3637,1584,3690,1578,3744,1570,3796,1562,3830,1557),marcoFijo:Jt(3830,1557,3880,1551,3935,1545,3987,1539,4037,1532,4092,1524,4145,1515,4194,1506,4244,1495,4280,1483),pilarB:Jt(2986,1592,2977,1542,2968,1491,2959,1437,2950,1385,2941,1336,2932,1285,2923,1230,2914,1180,2905,1129,2896,1079,2888,1026,2881,976,2875,922,2872,871,2873,821,2875,767,2879,716,2883,662,2888,609,2893,554,2897,500,2903,437),puertaTras:Jt(3830,1557,3846,1507,3862,1457,3879,1404,3895,1353,3908,1305,3924,1254,3948,1209,3966,1161,3968,1110,3966,1056,3960,1e3,3953,945,3947,895,3944,873),arcoT:Jt(3538,462,3564,507,3590,555,3615,604,3638,648,3667,696,3700,739,3738,777,3778,810,3823,838,3872,858,3923,871,3977,879,4030,882,4084,879,4136,871,4188,856,4240,837,4288,812,4333,779,4372,743,4405,702,4442,668),arcoTd:Jt(3596,290,3595,342,3597,398,3607,450,3625,502,3646,552,3669,597,3699,643,3733,685,3772,723,3815,757,3861,787,3911,807,3965,820,4018,826,4072,826,4123,817,4173,801,4222,776,4267,746,4309,711,4345,671,4374,625,4396,576,4412,527,4425,479,4437,427,4449,375,4458,336),arcoF:Jt(927,425,943,474,960,525,978,572,1002,621,1031,667,1064,712,1100,752,1141,786,1188,814,1240,836,1293,850,1348,855,1403,855,1458,848,1510,836,1561,818,1607,793,1651,761,1690,724,1725,681,1755,636,1781,589,1802,540,1819,490,1832,441,1838,419),arcoFd:Jt(932,297,950,350,962,403,971,454,984,502,1003,553,1028,599,1055,644,1087,688,1122,727,1160,762,1207,789,1258,802,1307,809,1362,812,1417,809,1471,797,1521,779,1569,753,1613,720,1651,683,1686,640,1715,595,1739,545,1758,494,1772,440,1781,385,1787,331,1789,291),estribo:Jt(1838,417,1892,416,1945,416,2002,416,2056,417,2107,418,2162,419,2215,420,2271,422,2323,423,2374,425,2425,426,2480,427,2535,429,2591,430,2641,431,2697,432,2752,434,2806,435,2857,436,2907,437,2959,438,3015,438,3067,439,3118,440,3170,441,3225,443,3277,445,3332,448,3388,451,3441,454,3492,457,3538,460),cromo:Jt(1756,1058,1809,1064,1862,1069,1914,1076,1965,1083,2019,1093,2072,1100,2127,1104,2181,1108,2232,1111,2284,1115,2335,1118,2389,1123,2442,1129,2496,1134,2550,1140,2603,1145,2657,1150,2712,1155,2767,1160,2821,1164,2873,1168,2925,1172,2979,1176,3030,1180,3081,1184,3137,1188,3188,1192,3239,1196,3292,1201,3347,1205,3398,1210,3448,1214,3503,1218,3554,1222,3608,1227,3660,1231,3715,1235,3769,1240,3820,1245,3871,1251,3920,1259),cromoFijo:Jt(3920,1259,3976,1267,4026,1276,4075,1294,4121,1319,4163,1353,4201,1388,4239,1423,4279,1459,4280,1483),ventanaD:Jt(2012,1101,2013,1214,2044,1255,2083,1291,2125,1322,2168,1351,2211,1377,2258,1405,2306,1430,2355,1452,2405,1474,2455,1493,2506,1510,2558,1523,2610,1533,2663,1542,2717,1548,2770,1553,2826,1557,2880,1560,2914,1561,2903,1510,2892,1459,2881,1406,2870,1355,2859,1302,2848,1249,2837,1197,2832,1173,2777,1169,2726,1165,2676,1160,2624,1156,2569,1151,2517,1146,2462,1141,2412,1136,2360,1131,2305,1127,2252,1122,2196,1117,2141,1112,2091,1108,2039,1103,2012,1101),ventanaT:Jt(3004,1187,3009,1240,3014,1293,3020,1348,3025,1399,3031,1453,3037,1507,3044,1571,3098,1575,3154,1577,3206,1577,3259,1577,3310,1577,3361,1576,3416,1575,3471,1573,3526,1571,3579,1568,3635,1563,3690,1556,3742,1549,3805,1539,3822,1490,3841,1438,3859,1388,3878,1336,3896,1285,3902,1269,3848,1262,3798,1255,3743,1248,3690,1242,3637,1236,3584,1232,3530,1228,3477,1225,3423,1221,3372,1217,3320,1212,3264,1208,3214,1204,3157,1200,3105,1196,3054,1191,3004,1187),ventanaC:Jt(3849,1544,3899,1539,3953,1534,4004,1528,4054,1521,4108,1513,4164,1505,4216,1496,4244,1490,4262,1479,4263,1462,4227,1422,4189,1387,4147,1351,4102,1320,4055,1298,4003,1284,3952,1277,3933,1275,3916,1323,3899,1374,3884,1424,3868,1476,3853,1528,3849,1544),divisor:Jt(3725,1551,3678,1239),tapaGas:Jt(4234,1062),manijaD:Jt(2724,999),manijaT:Jt(3752,1041),triangulo:Jt(1756,1060,1763,1081,1800,1116,1841,1151,1861,1168,1850,1117,1830,1060,1756,1060),stopArriba:Jt(4380,1117,4376,1138,4388,1153,4442,1165,4496,1170,4550,1175,4601,1178,4656,1181,4711,1184,4763,1186,4814,1187,4868,1189,4897,1190),stopAbajo:Jt(4380,1117,4436,1116,4490,1114,4543,1110,4595,1099,4640,1070,4666,1045,4685,1035,4739,1028,4790,1027,4843,1026,4894,1026,4908,1025),stop2Arriba:Jt(4897,1190,4948,1188,5002,1186,5054,1184,5109,1181,5164,1178,5220,1172,5274,1165,5329,1157),stop2Punta:Jt(5329,1157,5297,1111,5280,1088),stop2Abajo:Jt(5280,1088,5226,1085,5170,1080,5116,1070,5064,1054,5015,1034,4966,1020,4947,1019,4908,1021),ambarT:Jt(4706,1099,4886,1103,4889,1046,4726,1044,4706,1099),frenoF:Jt(4665,1175,4877,1179,4886,1108,4702,1104,4665,1175),frenoD:Jt(4913,1181,5163,1173,5106,1100,4918,1092,4913,1181),reversa:Jt(5172,1171,5312,1154,5275,1103,5120,1099,5172,1171),lunetaLado:Jt(4472,1461,4509,1423,4548,1385,4590,1350,4634,1316,4676,1280,4713,1241,4732,1219),lunetaAbajo:Jt(4732,1219,4784,1217,4836,1215,4891,1213,4946,1211,5e3,1209,5053,1207,5107,1205,5160,1203,5213,1200,5267,1198,5321,1196,5372,1194,5425,1193,5477,1192,5529,1190,5543,1189),portonLado:Jt(4908,1025,4909,971,4911,917,4912,863,4913,810,4915,755,4916,701,4916,680),portonAbajo:Jt(4916,680,4959,645,4997,613,5030,588,5080,576,5132,574,5186,573,5241,572,5295,572,5346,571,5398,571,5454,571,5507,571,5569,570),parachT:Jt(4467,662,4520,669,4574,676,4624,681,4674,685,4728,688,4782,688,4835,686,4887,682,4916,680),parachBajo:Jt(4458,331,4512,341,4565,352,4620,363,4676,373,4726,380,4775,386),nichoPlaca:Jt(5273,1084,5281,1033,5290,981,5301,929,5313,877,5320,843),nichoPlaca2:Jt(5320,843,5372,842,5428,841,5480,841,5534,841,5598,840),letras:Jt(5126,802,5275,804),version:Jt(5244,799,5103,799),reflT:Jt(4821,623,4972,615,5014,563,4842,567,4821,623)};var uv=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},o0=(i,t)=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let[n,s]=[i[e],i[e+1]];return n[1]+(s[1]-n[1])*Math.min(1,Math.max(0,(t-n[0])/(s[0]-n[0])))},a0=i=>o0(cr.cromo,i)+.002,dv={clave:"delantera",canto:.098,cojin:[[668,449,.012],[684,452,.008],[681,485,.03],[650,562,.02],[606,604,.006],[594,582,.008],[636,488,.03]],marcos:{conductor:[[[676,570],[742,566],[736,597],[670,600]],[[744,566],[806,562],[800,592],[738,596]],[[812,561],[858,558],[855,586],[809,588]]],otros:[[[738,567],[806,562],[800,592],[733,597]]]},de:1.9,hasta:2.84,a:(i,t)=>{let e=2.86-(i-50)*943e-6,n=272+.05*(i-50);return[e,.455+(1045-t)/(1045-n)*(a0(e)-.455)]},borde:[[50,272,.01],[230,281],[410,290],[590,299],[770,308],[940,316],[1110,325,.01],[1100,600],[1079,895,.04],[1042,975,.05],[950,1013,.05],[700,1036],[330,1045,.04],[232,968,.05],[200,880,.04],[150,610,.05],[85,430,.05]],inserto:[[97,322,.04],[380,336],[640,352,.01],[492,662,.005],[340,690],[197,716,.02],[160,600,.03]],codo:[[60,585],[595,570],[520,700],[130,735]],agarre:[[705,430,.03],[640,575,.03],[570,645,.03],[655,470,.03]],panelAlto:[[735,346,.03],[1085,330],[1085,690,.02],[905,690,.02],[885,560,.03],[700,560,.03]],mandos:[[556,656,.004],[645,570,.01],[896,552,.008],[884,606,.008]],hueco:[[655,690,.05],[885,632,.04],[915,680,.03],[868,800,.03],[1048,845,.01],[1048,930],[640,930],[605,850,.04]],bolsillo:[[560,846],[630,848,.01],[652,870,.02],[715,882,.02],[840,888],[1052,893,.006],[1050,955,.04],[930,1012,.05],[560,1010]],rejilla:[[905,690,.03],[1076,668,.006],[1070,846,.006],[850,848,.01],[872,755,.03]],parlante:[958,766,.078],moldura:[[690,313,.008],[938,322,.006],[925,344,.01],[738,350,.03],[690,400,.05],[536,658,.004],[491,663,.004],[652,352,.02]],manija:[[737,364,.008],[896,372,.014],[866,438,.012],[741,432,.008]],costura:[[490,664],[325,1042]],ranuras:[[648,703,935],[714,748,918],[735,858,939],[875,1034,925],[850,928,959],[778,838,972]],botones:{conductor:[[[684,575],[712,573],[708,593],[680,595]],[[716,573],[738,571],[734,591],[712,593]],[[750,570],[776,568],[772,588],[746,590]],[[780,568],[802,566],[798,586],[776,588]],[[816,565],[831,564],[829,583],[814,584]],[[840,563],[855,562],[853,581],[838,582]]],otros:[[[745,570],[772,568],[768,590],[741,592]],[[776,568],[802,566],[798,588],[772,590]]]}},fv={clave:"trasera",canto:.072,cojin:[[806,346,.008],[818,350,.006],[784,425,.02],[692,522,.01],[686,515,.006],[742,436,.03]],marcos:{conductor:[],otros:[[[796,449],[848,442],[853,466],[801,472]]]},de:2.96,hasta:3.6,a:(i,t)=>{let e=2.945+(1085-i)*95e-5,n=165+.024*(1085-i);return[e,.475+(760-t)/(760-n)*(a0(e)-.475)]},borde:[[50,190,.01],[250,185],[450,180],[650,175],[850,171],[1085,165,.01],[1068,400],[1056,690,.04],[1010,752,.05],[800,760],[610,760,.05],[530,665,.04],[440,596,.04],[352,530,.04],[105,335,.05]],inserto:[[108,264,.03],[430,262],[738,260,.01],[594,556,.005],[442,590,.02],[362,520,.03],[200,385]],codo:[[240,478],[685,450],[625,585],[400,625]],agarre:[[830,335,.03],[790,430,.03],[680,535,.02],[740,430,.03]],panelAlto:[[850,232,.03],[1062,200],[1050,560,.02],[940,560,.02],[925,430,.03],[800,430,.03]],mandos:[[672,541,.004],[790,433,.01],[929,422,.008],[920,486,.008]],hueco:[[800,545,.04],[918,508,.03],[945,560,.03],[870,660,.03],[1018,676,.01],[1018,722],[740,722],[742,640,.04]],bolsillo:[[690,694],[742,692],[1022,684],[1022,735],[985,748],[690,750]],rejilla:[[925,572,.02],[1050,548,.006],[1034,672,.006],[862,689,.01],[885,612,.03]],parlante:[965,622,.064],moldura:[[808,174,.008],[1044,169,.006],[1030,196,.01],[900,211,.03],[845,250,.05],[646,553,.004],[607,556,.004],[782,262,.03]],manija:[[850,252,.008],[996,248,.014],[966,308,.012],[843,313,.008]],costura:[[592,560],[540,664]],ranuras:[[742,790,729],[752,846,737],[782,826,745]],botones:{conductor:[],otros:[[[802,451],[825,448],[828,466],[805,469]],[[828,448],[848,445],[851,463],[831,466]]]}};function pv(i,t,e,n,s){let r=ot=>Tn(ot.map(([ct,Tt,Qt])=>[...i.a(ct,Tt),Qt])),o=(ot,ct=700)=>i.a(ct,ot)[1],a=Un(Array.from({length:23},(ot,ct)=>{let Tt=.42+ct*.04;return[Tt,Math.min(...Array.from({length:5},(Qt,ee)=>Re("muro",i.de+(i.hasta-i.de)*ee/4,Tt)[2]))-.105]}),6),l=(ot,ct,Tt=!1)=>{let Qt=Tt?.5:0,ee=r(ot),H=ee.map(ie=>ie[0]),Oe=ee.map(ie=>ie[1]),ce=Math.min(...H)-ct,Ae=Math.max(...H)+ct,Ct=Math.min(...Oe)-ct,He=Math.max(...Oe)+ct;if(ot!==i.bolsillo)for(let ie of[-.5,-.25,0,.25,.5])c.push(Fe(ee,(ie-Qt)*ct));return(ie,ae)=>{if(ie<ce||ie>Ae||ae<Ct||ae>He)return 0;let N=9;for(let R=0;R<ee.length;R++){let q=ee[R],gt=ee[(R+1)%ee.length],at=gt[0]-q[0],Dt=gt[1]-q[1],zt=Math.min(1,Math.max(0,((ie-q[0])*at+(ae-q[1])*Dt)/(at*at+Dt*Dt||1)));N=Math.min(N,Math.hypot(ie-q[0]-at*zt,ae-q[1]-Dt*zt))}return uv(.5+Qt+(Ni(ee,ie,ae)?N:-N)/ct)}},c=[],h=l(i.inserto,.02,!0),u=l(i.codo,.08),d=l(i.agarre,.018),f=l(i.panelAlto,.035),m=l(i.mandos,.014,!0),x=l(i.hueco,.034),p=l(i.moldura,.022,!0),g=l(i.rejilla,.016,!0),v=l(i.bolsillo,.024),b=i.mandos.map(([ot,ct])=>i.a(ot,ct)[1]),M=Math.min(...b),E=Math.max(...b),T=o(i.borde.reduce((ot,ct)=>Math.max(ot,ct[1]),0)),_=(ot,ct,Tt)=>ot+(ct-ot)*Tt,w=ot=>o0([[T,.01],[T+.06,.026],[T+.15,.044],[T+.4,.04],[T+.6,.024],[T+.7,.02]],ot),y=(ot,ct)=>{let Tt=w(ct),Qt=a0(ot)-ct;return Qt<.022&&(Tt-=.02*(1-Math.sqrt(Math.max(0,1-(1-Math.max(0,Qt)/.022)**2)))),Tt=_(Tt,.018,f(ot,ct)),Tt=_(Tt,.006,h(ot,ct)),Tt=_(Tt,.052,u(ot,ct)),Tt=_(Tt,.002,x(ot,ct)),Tt=_(Tt,.02,g(ot,ct)),Tt=_(Tt,.004,d(ot,ct)),Tt=_(Tt,.046,p(ot,ct)),_(Tt,_(.06,.026,(ct-M)/(E-M)),m(ot,ct))},S=(ot,ct)=>w(ct)+.0015-.018*(1-v(ot,ct-.014)),A=(ot,ct,Tt=0)=>Object.assign((Qt,ee)=>{let H=(He,ie)=>o0(a,ie)-ct(He,ie),ce=[-(H(Qt+.002,ee)-H(Qt-.002,ee))/.004,(H(Qt,ee+.002)-H(Qt,ee-.002))/.004,-1],Ae=Math.hypot(...ce),Ct=ce.map(He=>He/Ae);return[[1.55-(Qt-ho)+Ct[0]*Tt,ee+Ct[1]*Tt,H(Qt,ee)+Ct[2]*Tt],Ct]},{clave:`${i.clave} ${ot} ${Tt}`}),C=(ot,ct,Tt,Qt={},ee)=>n({borde:ot,lugar:A("panel",y,ct),canto:.006,paso:.012,...Qt},Tt,ee),P=(ot,ct)=>{let Tt=Qt=>ot.map(([ee,H],Oe)=>{let ce=ot[Math.max(0,Oe-1)],Ae=ot[Math.min(ot.length-1,Oe+1)],Ct=Math.hypot(Ae[0]-ce[0],Ae[1]-ce[1])||1;return[ee-(Ae[1]-ce[1])/Ct*Qt,H+(Ae[0]-ce[0])/Ct*Qt]});return[...Tt(ct/2),...Tt(-ct/2).reverse()]},U=r(i.manija),O=A("lata",()=>-.014),z=Fe(t,.008);n({borde:z,lugar:O,canto:0,paso:.05},e.pintura);let D=mo(t,220),W=Fe(D,.008),G=(ot,ct)=>ot.map(([Tt,Qt])=>{let ee=O(Tt,Qt)[0];return[ee[0],ee[1],ee[2]+ct]}),Y=[D.map(([ot,ct])=>{let Tt=Re("muro",ot,ct),Qt=Sn(...Tt);return Tt.map((ee,H)=>ee-Qt[H]*.003)}),G(D,.03),G(D,.008),G(Fe(D,.0025),.0025),G(W,0)],ht=dn(Y,[0,0,-1],!0);s(ht,e.pintura),s(new Ci(new Vn(G(Fe(D,.02).filter((ot,ct)=>ct%2===0),-.003).map(ot=>new F(...ot)),!0),160,.0075,6,!0),e.negro),n({borde:r(i.borde),huecos:[U],lugar:A("panel",y),canto:i.canto,paso:.016,guias:c},e.duro),C(r(i.inserto),.0022,e.cuero,{relieve:rn(.0022,.006),anillos:[.002,.006]}),C(r(i.moldura),.002,e.plata,{relieve:rn(.005,.01),anillos:[.003,.007,.01]}),C(P(r(i.costura),.0028),6e-4,e.costura,{canto:0});let[vt,Yt]=i.manija[0],k=i.manija[1][0]-vt,et=i.manija[3][1]-Yt,ut=ot=>ot.map(([ct,Tt,Qt])=>[vt+ct*k,Yt+Tt*et,Qt]);C(U,0,e.negro,{canto:0,paso:.01,relieve:eh(.02,.012),anillos:[.004,.008,.012]}),C(r(ut([[.05,.1,.003],[.28,.1,.003],[.3,.46,.003],[.05,.46,.003]])),-.004,e.costura,{canto:.014,relieve:rn(.002,.004),anillos:[.002,.004]}),C(r(ut([[.02,.46,.003],[.22,.45,.012],[.4,.76,.02],[.85,.83,.003],[.83,.97,.003],[.02,.96,.003]])),.001,e.cromo,{canto:.01,paso:.006,relieve:rn(.005,.007),anillos:[.002,.005]}),C(r(i.cojin),.002,e.cuero,{canto:.01,paso:.01,relieve:rn(.01,.014),anillos:[.003,.008,.014]});for(let[ot,ct]of[["conductor",!0],["otros",!1]])for(let Tt of i.marcos[ot].length?i.marcos[ot]:i.marcos.otros)C(r(Tt.map(([Qt,ee])=>[Qt,ee,.003])),.0036,e.negro,{canto:.003,paso:.01},ct);C(r(i.mandos),.0018,e.costura,{relieve:rn(.0015,.004),anillos:[.002,.004]});for(let[ot,ct]of[["conductor",!0],["otros",!1]])for(let Tt of i.botones[ot].length?i.botones[ot]:i.botones.otros)C(r(Tt.map(([Qt,ee])=>[Qt,ee,.003])),.0042,e.costura,{canto:.004,paso:.008,relieve:rn(.003,.006),anillos:[.002,.005]},ct);let At=A("pared",S),rt=r(i.bolsillo);n({borde:rt,lugar:At,canto:.004,paso:.0135},e.duro);for(let[ot,ct,Tt]of i.ranuras)n({borde:r([[ot,Tt-3],[ct,Tt-3],[ct,Tt+3],[ot,Tt+3]]),lugar:A("pared",(Qt,ee)=>Math.max(S(Qt,ee),y(Qt,ee)),.0012),canto:0,paso:.012},e.negro);let nt=r(i.rejilla);C(nt,.0015,e.duro,{relieve:rn(.0015,.004),anillos:[.002,.004]});let[Bt,pt]=i.a(i.parlante[0],i.parlante[1]),Kt=A("panel",y,.0034),ne=[],K=[],Mt=[],_t=.0078,Lt=nt.map(ot=>ot[0]),Et=nt.map(ot=>ot[1]);for(let ot=0,ct=Math.min(...Et);ct<Math.max(...Et);ot++,ct+=_t*.866)for(let Tt=Math.min(...Lt)+ot%2*_t*.5;Tt<Math.max(...Lt);Tt+=_t){if(![[1,0],[-1,0],[0,1],[0,-1]].every(([ce,Ae])=>Ni(nt,Tt+ce*.006,ct+Ae*.006)))continue;let Qt=Math.hypot(Tt-Bt,ct-pt)<i.parlante[2]?.0031:.0021,[ee,H]=Kt(Tt,ct),Oe=ne.length/3;for(let[ce,Ae]of kn(0,0,Qt,0,300,5))ne.push(ee[0]-ce,ee[1]+Ae,ee[2]+(-H[0]*ce+H[1]*Ae)),K.push(...H);for(let ce=1;ce<5;ce++)Mt.push(Oe,Oe+ce,Oe+ce+1)}s(Fn(ne,K,Mt),e.negro)}function Yf(i,t,e,n,s){for(let[r,{lata:o,lados:[a,l]}]of[[dv,t],[fv,e]])pv(r,o,i,(h,u,d)=>{let f=vs(h);d!==!0&&n(f,u,a),d!==!1&&n(s(f),u,l)},(h,u)=>{n(h,u,a),n(s(h),u,l)})}var mv=["cofreFrente","faroArriba","faroAbajo","bocaTecho","cuerno","esquinaNegra","bocaPiso","boca2Techo","boca2Piso","molduraA","juntaAla","juntaCofre","parabrisasLado","parabrisasArriba","puertaFrente","marcoFrente","marcoTras","marcoFijo","pilarB","puertaTras","arcoT","arcoTd","arcoF","arcoFd","cromo","cromoFijo","stopArriba","stopAbajo","stop2Arriba","stop2Abajo","lunetaLado","lunetaAbajo","portonAbajo","parachT","parachBajo"],Q={...cr};for(let i of mv)Q[i]=Un(cr[i],3);Q.parabrisasArriba=Array.from({length:13},(i,t)=>{let e=.594*(1-t/12);return[.349-.036*e*e,e]});var Fi=.0026,ni=-Fi,fn=or(ni),Me=i=>[...i].reverse(),be=(i,t)=>i.filter(([e,n])=>t(e,n));function ah({marcas:i=!0,placa:t}={}){let e=new Dn({color:14936039,metalness:0,roughness:.46,clearcoat:1,clearcoatRoughness:.04}),n=new ye({color:3027252,roughness:.68}),s=new ye({color:526602,roughness:.6}),r=new ye({color:526602,roughness:.6}),o=new Dn({color:723982,roughness:.28,clearcoat:1,clearcoatRoughness:.08}),a=new Dn({color:791575,roughness:.03,metalness:0,transparent:!0,opacity:.1,clearcoat:1,clearcoatRoughness:0,side:Ze,depthWrite:!1}),l=a.clone();l.opacity=.8;let c=a.clone(),h=l.clone();c.opacity=.62;for(let L of[c,h])L.clearcoat=0,L.specularIntensity=.4;Object.assign(a,{name:"parabrisas",clearcoat:0,specularIntensity:.6,blending:Ql,blendSrc:tc,blendDst:ca});let u=new ye({color:15856885,metalness:.86,roughness:.2,emissive:3817282,emissiveIntensity:.5}),d=new ye({color:13225681,metalness:.85,roughness:.34}),f=new ye({color:new Te(.8,.83,.86),metalness:.3,roughness:.38,emissive:1711134,vertexColors:!0}),m=new ye({color:10133410,metalness:.55,roughness:.42}),x=new ye({color:1382426,roughness:.95,side:Nn}),p=new ye({color:1776670,roughness:.9}),g=new ye({color:9146514,metalness:.85,roughness:.42}),v=new Dn({color:9676208,roughness:.02,transparent:!0,opacity:.09,clearcoat:1,clearcoatRoughness:0,depthWrite:!1}),b=new ye({color:13489110,metalness:.9,roughness:.24}),M=new ye({color:3817541,metalness:.7,roughness:.4}),E=(L,B,Z=L,dt=.18)=>new Dn({color:Z,emissive:L,emissiveIntensity:0,roughness:dt,clearcoat:1,clearcoatRoughness:.05,userData:{brillo:B}}),T=new Ei({color:329223}),_={baja:E(16054527,9,2831420,.03),alta:E(16054527,5,12897488,.16),dia:E(16777215,5,11186871),posicion:E(16777215,5,11186871),niebla:E(16774882,5,12897488,.16),giroIzq:E(16747008,6,13208140),giroDer:E(16747008,6,13208140),cola:E(16718354,.9,7472651),freno:E(16716812,2.8,10226706),reversa:E(16777215,5,14344161),tercera:E(16716812,2.8,8002076)};for(let L of[_.alta,_.niebla])L.metalness=.85,L.flatShading=!0,L.side=Ze;let w={},y=new xe,S=(L,B=y,Z=[0,0,0])=>{let dt=new xe;return dt.name=L,dt.position.set(...Z),B.add(dt),dt},A=(L,B,Z=y,dt=!1)=>{let ft=new Nt(L,L.groups.length&&B===e&&Z===y?[B,T]:B);if(ft.castShadow=!B.transparent,ft.receiveShadow=!B.transparent,B.transparent&&(ft.renderOrder=2),ft.position.copy(Z.position).negate(),Z.add(ft),dt){let St=new Nt(L,x);St.position.copy(ft.position),St.castShadow=!0,Z.add(St)}return ft},C=(L,B,Z=[y,y],dt=!1)=>{let ft=vs(L),[St,Wt]=Array.isArray(B)?B:[B,B];return[A(ft,St,Z[0],dt),A($i(ft),Wt,Z[1],dt)]},P=(L,B,Z=[y,y])=>{let[dt,ft]=Array.isArray(B)?B:[B,B];A(L,dt,Z[0]),A($i(L),ft,Z[1])},U=(L,B={},Z=e,dt)=>C({borde:Fe(L,Fi),...B,...B.huecos&&{huecos:B.huecos.map(ft=>Fe(ft,-Fi))}},Z,dt,Z===e||Z===n),O=(L,B)=>[(L[0]+B[0])/2,(L[1]+B[1])/2],z=L=>L.map(([B,Z])=>{let dt=Re("muro",B,Z);return[dt[0],dt[2]]}),D=(L,B,Z,dt={},ft)=>{let St=L.length,Wt=L.map((mt,Ht)=>{let qt=L[Math.max(0,Ht-1)],Ft=L[Math.min(St-1,Ht+1)],Rt=Math.hypot(Ft[0]-qt[0],Ft[1]-qt[1])||1;return[-(Ft[1]-qt[1])/Rt,(Ft[0]-qt[0])/Rt]}),Vt=mt=>L.map((Ht,qt)=>[Ht[0]+Wt[qt][0]*mt,Ht[1]+Wt[qt][1]*mt]);return C({borde:[...Vt(B/2),...Me(Vt(-B/2))],paso:Math.max(.014,B),canto:.006,...dt},Z,ft)},W=(L,B)=>{let Z=B;for(;Z<1.66&&Sn(...Re("muro",L,Z))[1]<.72;)Z+=.004;return Z},G=[...be(Q.faroArriba,L=>L<=.9745).slice(1),...be(Q.cofreFrente,L=>L<.45&&L>.01),[ni,.902]],Y=[...be(Q.juntaAla,L=>L<1.115),[1.128,.78]],ht=[...be(Q.arcoF,L=>L<1.11),[1.128,.78]],vt=[[1.128,.78],...be(Q.arcoF,L=>L>1.135)],Yt=[[ni,.674],...be(Q.bocaTecho,L=>L>.01),...Q.cuerno.slice(1,-1),...be(Q.esquinaNegra,L=>L>.75&&L<.92),[.927,.425]],k=be(Q.arcoT,L=>L<3.93),et=[[3.944,.873],...be(Q.arcoT,L=>L>3.95)],ut=[...be(Q.puertaTras,(L,B)=>B>.88),[3.944,.873]],At=[[.336,.594],[.2,.571],[0,.555],[-.4,.541],[-.9,.525],[-1.3,.505],[-1.6,.482],[-1.748,.466]],rt=L=>{let B=Q.parabrisasLado,Z=0;for(;Z<B.length-2&&L>B[Z+1][0];)Z++;let[dt,ft]=[B[Z],B[Z+1]];return dt[1]+(ft[1]-dt[1])*Math.min(1,Math.max(0,(L-dt[0])/(ft[0]-dt[0])))},nt=(L,B)=>{for(;;){let Z=Re("muro",L,B);if(Z[0]<.337||Z[2]>rt(Z[0])+.007||B<1.1)return B;B-=.004}},Bt=[[1.803,nt(1.803,1.2)],...Q.pilarPie.slice(1)],pt=[];for(let L of[1.02,1.07,1.12,1.17,1.22,1.27,1.32,1.37,1.42,1.47,1.52,1.57,1.62,1.67,1.71,1.745,1.775,1.797])pt.push([L,nt(L,W(L,.93))]);U([...Q.puertaFrente,...Me(vt),...Me(Y),...be(Q.faroAtras,L=>L>.87),[1.022,.995],[.985,.992],...pt,...Bt],{canto:0});let Kt=Q.juntaCofre,ne=Kt.at(-1),K=z(pt);C({mapa:"arriba",borde:[...Kt.map(([L,B])=>[L,B+Fi]),[.985,.734],[.912,.7455],...Me(K).map(([L,B])=>[L,B+.012])],salto:.0012,paso:.016,canto:0},e,void 0,!0);let Mt=[[1.165,ni],[1.163,.12],[1.157,.27],[1.146,.42],[1.128,.56],[1.104,.65],[1.08,.7],ne],_t=S("cofre",y,[1.02,1.11,0]),Lt=z(G);U([...Mt,...Me(Kt).slice(1),...Lt.slice(1)],{mapa:"arriba",canto:.02,paso:.028},e,[_t,_t]),D([[.974,.99],...G.slice(1)],.007,s,{salto:8e-4,canto:0});let Et=[[1.075,0],[1.07,.15],[1.055,.32],[1.03,.48],[.995,.61],[.955,.7],[.911,.744]];C({mapa:"arriba",borde:[...Mt.map(([L,B])=>[L+.012,B]),[.985,.732],[.918,.741],...Me(Et).map(([L,B])=>[L-.008,B])],salto:-.0015,canto:0,paso:.03},s);let ot=Tn(Fe(Q.nicho.slice(0,-1),0),.014);U([[ni,.902],...Me(be(Q.cofreFrente,L=>L>.01&&L<.15)),...Q.parrillaPico,...Q.parrillaAbajo.slice(1,-1),...Q.faroAbajo,...Y.slice(1),...Me(ht).slice(1),...Me(Yt).slice(1)],{huecos:[ot],canto:.02,paso:.026});let ct=be(Q.bocaPiso,L=>L>.01),Tt=be(Q.boca2Techo,L=>L>.01),Qt=be(Q.boca2Piso,L=>L>.01),ee=[[.932,.297],[.88,.284],[.8,.28],[.72,.278],[.66,.284],[.6,.305],[.545,.34],[.4,.346],[.2,.346],[ni,.346]];U([...Yt.slice(Yt.findIndex(([L])=>L>.44)),...ee,[ni,.408],...Me(Qt),...Me(Tt).slice(1),[ni,.476],[ni,.593],...Me(ct)],{salto:-.003,canto:.03,paso:.02,relieve:rn(.004,.01),anillos:[.002,.005,.01]},n);for(let[L,B,Z]of[[.52,.56,.725],[.58,.385,.5]])P(dn(Array.from({length:5},(dt,ft)=>Array.from({length:25},(St,Wt)=>{let Vt=Re("muro",L*Wt/24,B+(Z-B)*ft/4),mt=Sn(...Vt);return[Vt[0]-mt[0]*.055,Vt[1]-mt[1]*.055,Wt?Vt[2]-mt[2]*.055:-.001]})),[1,0,0]),T);let H=(L,B,Z=0)=>D([[ni,L],[B/2,L+Z*.3],[B,L+Z]],.005,n,{salto:-.014,canto:.014,paso:.03});for(let[L,B]of[[.623,.37],[.637,.39],[.651,.405],[.664,.415]])H(L,B,.01);for(let[L,B]of[[.424,.47],[.44,.455],[.457,.43]])H(L,B,.001);for(let L of[.1,.27])for(let[B,Z,dt]of[[.594,.68,0],[.41,.474,0]])D([[L,B+dt],[L,Z]],.004,n,{salto:-.017,canto:.012});C({borde:[[ni,.405],...be(Q.molduraA,L=>L>.01),...Q.molduraB.slice(1).filter(([L])=>L>.01),[ni,.353]],salto:-.004,canto:.03,paso:.016,relieve:rn(.012,.018),anillos:[.003,.008,.015]},m);{let[L,B]=Q.tapon[0];D(kn(L,B,.035,0,360,32),.0022,T,{salto:.0016,canto:0})}{let L=new Nt(new jn(.3,.09,1,3,.03),s);L.position.set(1.8,.295,0),L.rotation.z=.16,y.add(L)}let Oe=[...Me(be(Q.cofreFrente,L=>L>.15&&L<.455)).map(([L,B])=>[L,B-.004]),...be(Q.faroDentro,()=>!0),...Me(Q.parrillaAbajo).slice(1),...Me(Q.parrillaPico).slice(1)];C({borde:Oe,salto:-.034,canto:0},T);{let L=[],B=[],Z=[],St=Fe(Oe,.001);for(let mt=0,Ht=.762;Ht<.945;mt++,Ht+=.0185*.76)for(let qt=.1+mt%2*.0345*.5;qt<.46;qt+=.0345){if(!Ni(St,qt,Ht))continue;let Ft=(jt,de)=>{for(let fe=1;fe>0;fe-=.1){let Ge=[qt+(jt-qt)*fe,Ht+(de-Ht)*fe];if(Ni(Oe,...Ge))return Ge}return[qt,Ht]},Rt=L.length/3,It=jt=>[[-.5,-.27],[-.5,.27],[0,.52],[.5,.27],[.5,-.27],[0,-.52]].map(([de,fe])=>Ft(qt+de*.0345*jt,Ht+fe*.0185*jt));for(let[jt,de]of[[It(1),-.011],[It(.8),-.011],[It(.72),-.03]])for(let[fe,Ge]of jt){let Qe=Re("muro",Math.max(5e-4,fe),Ge),ke=Sn(...Qe);L.push(Qe[0]+ke[0]*de,Qe[1]+ke[1]*de,Qe[2]+ke[2]*de),B.push(...ke)}for(let jt=0;jt<6;jt++){let de=(jt+1)%6;for(let fe of[0,6])Z.push(Rt+fe+jt,Rt+fe+de,Rt+fe+6+jt,Rt+fe+de,Rt+fe+6+de,Rt+fe+6+jt)}}let Wt=Fn(L,B,Z),Vt=new ye({color:1908770,roughness:.5,side:Ze});Wt.computeVertexNormals(),P(Wt,Vt)}C({borde:[...Q.barraArriba,...Q.barraAbajo],salto:-.002,canto:.03,paso:.012,relieve:rn(.006,.005),anillos:[.002,.005]},u),D([...Q.parrillaAbajo.slice(1)],.004,o,{salto:-.002,canto:.02});let ce=(L,B,Z,dt,ft,St)=>{let Wt=Re("muro",L,B),Vt=Sn(Wt[0],Wt[1],0),mt=S("emblema",ft,[Wt[0]+Vt[0]*Z,Wt[1]+Vt[1]*Z,0]);mt.position.sub(ft.position),mt.rotation.order="YXZ",mt.rotation.set(-Math.atan2(Vt[1],Math.abs(Vt[0])),Vt[0]>0?Math.PI/2:-Math.PI/2,0);let Ht=(Ft,Rt,It,jt)=>{let de=new Nt(new Ln(1,jt/Ft,10,56),u);de.scale.set(Ft*dt,Rt*dt,Ft*.7*dt),de.position.y=It*dt,mt.add(de)};Ht(.073,.0495,0,.0066),Ht(.045,.0165,.0225,.0052),Ht(.0175,.044,.001,.0048);let qt=new Nt(new De(1,1,.014,48).rotateX(Math.PI/2),St);qt.scale.set(.072*dt,.0485*dt,1),qt.position.z=-.0085,mt.add(qt)};i&&ce(0,.822,.006,1,y,o);let Ae=new ye({color:2764595,metalness:.55,roughness:.42,side:Ze}),Ct=[...Q.faroAtras.slice(0,-1),...Q.faroArriba,...Q.faroDentro.slice(1),...Q.faroAbajo.slice(1)];C({borde:Fe(Ct,.002),salto:-.08,canto:-.079},Ae),C({borde:Fe(Ct,.0025),salto:.002,canto:.045,relieve:rn(.004,.012),anillos:[.004,.012],paso:.026},v),D(Q.faroAtras.slice(0,-1),.004,s,{salto:.001,canto:.02}),D(be(Q.faroArriba,L=>L<.95),.004,s,{salto:.001,canto:.02}),D(Q.faroDentro,.007,s,{salto:.002,canto:.03}),D(Q.faroAbajo,.005,s,{salto:.001,canto:.02});let He=b.clone();He.side=Ze;let ie=(L,B,Z,dt)=>{let ft=Re("muro",L,B),St=Sn(...ft),Wt=new F(1,St[1]*.35,St[2]*dt).normalize(),Vt=new F(...ft).addScaledVector(new F(...St),-Z),mt=new F(0,1,0).cross(Wt).normalize();return{c:Vt,d:Wt,a:mt,b:Wt.clone().cross(mt)}},ae=(L,B,Z)=>{L.applyMatrix4(new ze().makeBasis(B.a,B.b,B.d).setPosition(B.c)),P(L,Z)},N=(L,B=48)=>new fs(L.map(([Z,dt])=>new lt(Z,dt)),B).rotateX(Math.PI/2),R=L=>[L.x,L.y,L.z];{let L=ie((Q.proyector[0][0]+Q.proyector28[0][0])/2,(Q.proyector[0][1]+Q.proyector28[0][1])/2,.04,.42);ae(N([[.0345,-.03],[.0345,-.012],[.0375,-.004],[.05,.006],[.0535,.006],[.055,0],[.055,-.04]]),L,He),ae(new Is(.044,36,16,0,Math.PI*2,0,Math.PI/3.6).rotateX(Math.PI/2).translate(0,0,-.036),L,_.baja),ae(N([[.035,-.026],[.033,-.012],[.0318,-.01]]),L,s),w.baja=[R(L.c)]}{let L=[[.728,.95],[.675,.946],[.622,.93],[.578,.896],[.56,.862],[.574,.834],[.62,.83],[.668,.837],[.69,.888]],B=mo(Tn(L,.012),36),Z=ie(.64,.884,.05,.35),dt=[];for(let ft=0;ft<=5;ft++){let St=ft/5;dt.push(B.map(([Wt,Vt],mt)=>{let Ht=Re("muro",Wt,Vt),qt=Sn(...Ht),Ft=new F(Ht[0]-qt[0]*.018,Ht[1]-qt[1]*.018,Ht[2]-qt[2]*.018),Rt=Z.c.clone().addScaledVector(Z.d,-.022),It=Ft.lerp(Rt,St*.8);return It.addScaledVector(Z.d,-.026*Math.sin(St*Math.PI/2)-((ft+mt)%2&&ft>0?.0035:0)),R(It)}))}P(dn(dt,R(Z.d),!0),_.alta),ae(N([[1e-4,.006],[.0085,.004],[.0105,-.002],[.0105,-.045]],24),Z,b),ae(N([[.0125,-.02],[.019,-.016],[.0205,-.022],[.0205,-.05]],28),Z,M),w.alta=[R(Z.c)]}let q=L=>{let B=L.slice(0,-1),Z=B.reduce((ft,St)=>ft+St[0],0)/B.length,dt=B.reduce((ft,St)=>ft+St[1],0)/B.length;return Re("muro",Z,dt)};C({borde:Tn(Q.dia.slice(0,-1),.006),salto:-.016,canto:.02},_.posicion),w.posicion=w.dia=[q(Q.dia)];for(let L=1;L<7;L++){let[B,Z,dt,ft]=Q.dia,St=L/7;D([[B[0]+(Z[0]-B[0])*St,B[1]+(Z[1]-B[1])*St-.004],[ft[0]+(dt[0]-ft[0])*St,ft[1]+(dt[1]-ft[1])*St+.004]],.0018,M,{salto:-.0155,canto:0})}C({borde:Fe(Q.franja.slice(0,-1),-.0025),salto:-.011,canto:.02,relieve:rn(.003,.005),anillos:[.002,.005],paso:.014},u),C({borde:Tn(Q.ambar.slice(0,-1),.005),salto:-.02,canto:.02},[_.giroDer,_.giroIzq]);for(let L=1;L<6;L++){let B=.795+L*.013;D([[.352+L*.008,B],[.44+L*.012,B+.01],[.525,B+.022]],.0014,b,{salto:-.0192,canto:0})}{let L=[...Q.faroAtras.slice(1,-1),...be(Q.faroArriba,B=>B>.94),...Q.ambarAtras.slice(1)];C({borde:Fe(L,.005),salto:-.012,canto:.02},new Dn({color:13660188,roughness:.18,clearcoat:1,clearcoatRoughness:.05})),D(Q.ambarAtras,.01,b,{salto:-.01,canto:.02})}{let L=Un([[.93,.972],[.8,.96],[.705,.953],[.645,.941],[.594,.92],[.562,.901],[.536,.891],[.512,.888]],4);D(L,.011,u,{salto:-.01,canto:.03,relieve:rn(.003,.005),paso:.012})}{let[L,B]=Q.niebla[0],Z=ie(L,B,.03,.4),dt=.0595,ft=72,St=[],Wt=mo(Fe(ot,-Fi-8e-4),ft).map(([Ht,qt])=>new F(...Re("muro",Ht,qt))),Vt=mo(Fe(ot,-Fi-8e-4),ft).map(([Ht])=>L-Ht),mt=Wt.map(Ht=>{let qt=Ht.clone().sub(Z.c),Ft=qt.dot(Z.a),Rt=qt.dot(Z.b),It=Math.hypot(Ft,Rt);return Z.c.clone().addScaledVector(Z.a,Ft/It*dt).addScaledVector(Z.b,Rt/It*dt)});for(let Ht=0;Ht<=10;Ht++){let qt=Ht/10,Ft=Math.sin(Math.min(1,qt*1.25)*Math.PI/2),Rt=qt*qt*(3-2*qt);St.push(Wt.map((It,jt)=>{let de=Ft+(Rt-Ft)*je.smoothstep(Vt[jt],.02,.09),fe=mt[jt].clone().sub(It),Ge=fe.dot(Z.d);return fe.addScaledVector(Z.d,-Ge),R(It.clone().addScaledVector(fe,qt).addScaledVector(Z.d,Ge*de-.004*Math.sin(qt*Math.PI)))}))}P(dn(St,R(Z.d),!0),e),ae(N([[.06,-.003],[.0582,-.006]]),Z,s),ae(N([[.0586,-.005],[.053,-.017],[.043,-.027],[.029,-.034],[.007,-.037]],18),Z,_.niebla),ae(N([[1e-4,-.02],[.005,-.022],[.007,-.027],[.007,-.04]],24),Z,b),ae(N([[1e-4,.009],[.02,.008],[.042,.004],[.0592,-.003]],40),Z,v),w.niebla=[R(Z.c)]}let gt={salto:5e-4,canto:.045,paso:.018,relieve:rn(.0075,.016),anillos:[.004,.01,.016]};C({borde:[...Q.arcoF,[1.846,.3],...Me(be(Q.arcoFd,(L,B)=>B>.3))],...gt},n,void 0,!0);let at=Q.arcoT.at(-1),Dt=be(Q.arcoTd,(L,B)=>B>.3&&(L<4.35||B>.66));C({borde:[...Q.arcoT,...Me(Dt),[3.538,.3]],...gt},n,void 0,!0);let zt=[at,...be(Q.parachT,L=>L>4.46),...Q.portonAbajo.slice(1,-1),[fn,.57]],it=Q.reflT.slice(0,-1);U([...zt,[fn,.392],[5.3,.392],[5,.39],...Me(Q.parachBajo),...Me(be(Q.arcoTd,(L,B)=>L>4.37&&B<.63&&B>.34))],{canto:.03,paso:.024,huecos:[it],salto:-.003,relieve:rn(.004,.01),anillos:[.002,.005,.01]},n),C({borde:Fe(it,.0015),salto:-.001,canto:.01},new Dn({color:9179158,roughness:.25,clearcoat:1}));let st=new Nt(new Pn(1.75,.08,1.4),s);st.position.set(0,.315,0),y.add(st);for(let[L,B,Z,dt]of[[-1.35,1,.36,1],[-1.96,.36,.45,1.2],[1.33,.95,.34,1]]){let ft=new Nt(new Pn(B,.08,dt),s);ft.position.set(L,Z,0),y.add(ft)}{let L=new Nt(new De(.03,.032,.26,28,1,!0),new ye({color:3948354,metalness:.9,roughness:.45,side:Ze}));L.rotation.set(0,.42,Math.PI/2+.22),L.position.set(-1.98,.368,.645),y.add(L)}let Ut=[...Q.marcoFrente,...Q.marcoTras.slice(1),...Q.marcoFijo.slice(1)],te=Ut[0][0],V=Ut.at(-1)[0],tt=L=>{let B=0;for(;B<Ut.length-2&&L>Ut[B+1][0];)B++;let[Z,dt]=[Ut[B],Ut[B+1]];return Z[1]+(dt[1]-Z[1])*(L-Z[0])/(dt[0]-Z[0])},xt=L=>{let B=nt(L,W(L,L<1.9?1.2:1.25));return L>te&&L<V?Math.max(B,tt(L)+.014):B},Pt=[];for(let L=0;L<=98;L++){let B=1.803+2.644*L/98;Pt.push([B,xt(B)])}let kt=(L,B,Z,dt)=>{let ft=vs({borde:L,salto:B,canto:0,paso:.02}).clone(),St=ft.getAttribute("normal"),Wt=ft.getAttribute("position"),Vt=new F;for(let mt=0;mt<St.count;mt++){let Ht=Af([Wt.getX(mt),Wt.getY(mt),Wt.getZ(mt)])[0],qt=1.06+.095*(Ht-1.85);Vt.set(...Sn(...Re("muro",Ht,qt))),Vt.y+=.3*(Wt.getY(mt)-qt),Vt.normalize(),St.setXYZ(mt,Vt.x,Vt.y,Vt.z)}P(ft,Z,dt)},Xt=(L,B,Z,dt=0,ft=4,St=!1)=>{let Wt=[],Vt=[],mt=[];L.forEach((Rt,It)=>{for(let jt=0;jt<=ft;jt++){let de=jt/ft,fe=Re("muro",Rt[0]+(B[It][0]-Rt[0])*de,Rt[1]+(B[It][1]-Rt[1])*de),Ge=Sn(...fe);Wt.push(fe[0]+Ge[0]*dt,fe[1]+Ge[1]*dt,fe[2]+Ge[2]*dt),Vt.push(...Ge)}});for(let Rt=0;Rt<L.length-1;Rt++)for(let It=0;It<ft;It++){let jt=Rt*(ft+1)+It;mt.push(jt,jt+ft+1,jt+1,jt+1,jt+ft+1,jt+ft+2)}let Ht=Fn(Wt,Vt,mt),qt=Rt=>new F(Wt[Rt*3],Wt[Rt*3+1],Wt[Rt*3+2]),Ft=qt(mt[0]);if(qt(mt[1]).sub(Ft).cross(qt(mt[2]).sub(Ft)).dot(new F(Vt[0],Vt[1],Vt[2]))<0)for(let Rt=0;Rt<mt.length;Rt+=3)[mt[Rt+1],mt[Rt+2]]=[mt[Rt+2],mt[Rt+1]];Ht.setIndex(mt),A(Ht,Z,y,St),A($i(Ht),Z,y,St)},me=[[4.472,1.461],[4.46,1.498],[4.452,1.53]],yt=[...Q.parachT.filter(([L])=>L>4.46),...Me(Q.portonLado).slice(1),...Me(Q.stopAbajo).slice(1),...be(Q.stopArriba,L=>L<4.735).slice(1),...Me(Q.lunetaLado),...me.slice(1)],we=Array.from({length:181},(L,B)=>te-.001+(V-te+.002)*B/180),le=L=>we.map(B=>{let dt=(tt(B+.01)-tt(B-.01))/.02;return[B,tt(B)+L*Math.hypot(1,dt)]});Xt(le(Fi),we.map(L=>[L,xt(L)]),e,0,5,!0),Xt(le(-.011),le(.0035),r,.001,3),U([...Bt,Q.marcoFrente[0],[te+.004,tt(te+.004)],...Me([...be(Pt,L=>L<te),[te+.004,xt(te+.004)]])],{paso:.014,canto:0}),U([[V-.004,xt(V-.004)],[V-.004,tt(V-.004)],...Me(Q.cromoFijo),...be(ut,(L,B)=>B<1.255),...et.slice(1),...yt,...Me(be(Pt,L=>L>V))],{paso:.03,canto:0});let Zt=z(Pt),Se=Q.parabrisasLado,ln=[[.89,rt(.89)],...Me(Se.filter(([L])=>L<.885)),...At.slice(1)];C({mapa:"arriba",borde:[...Zt.map(([L,B],Z)=>[L,B+(Pt[Z][0]>te&&Pt[Z][0]<V?.005:.014)]),...Me(ln).map(([L,B])=>[L,B+.003])],salto:4e-4,paso:.016,canto:0},e,void 0,!0),C({mapa:"arriba",borde:Tn([[.94,.744],[.936,.768],[.898,.78],[.862,.778],[.868,rt(.868)+.004],[.905,rt(.905)+.002]],.006),salto:.0022,canto:.004,paso:.012},e),C({mapa:"arriba",borde:[[.965,.735],[.955,.83],[.8,.83],[.82,.735]],salto:-.008,canto:0},s);let ii=[...Q.marcoFijo,...Me(Q.cromoFijo).slice(1),...Me(be(Q.puertaTras,(L,B)=>B>1.255))],xo=Q.ventanaC.slice(0,-1);C({borde:Fe(ii,.001),huecos:[Fe(xo,.004)],salto:0,canto:.01,paso:.011},r),kt(xo,-.003,h),D(Q.cromoFijo,.01,u,{salto:.001,canto:.008,relieve:rn(.003,.005),paso:.012}),C({borde:Q.triangulo.slice(0,-1),salto:.0015,canto:0,paso:.02},r),D(Q.triangulo.slice(0,4),.004,u,{salto:.002,canto:0});let hr=L=>C({borde:Fe(L,-.004),huecos:[Fe(L,.055)],salto:-.05,canto:.05,paso:.03},r,void 0,!0),ur=.306,Mo=be(Q.estribo,L=>L>1.875&&L<2.89),Ba=[[2.905,ur],[1.88,ur],...Me(Q.puertaFrente),...Q.marcoFrente.slice(1),...Q.pilarB.slice(1)],es=[[3.545,ur],[2.905,ur],...Me(Q.pilarB),...Q.marcoTras.slice(1),...ut.slice(1),...Me(k)];hr(Ba),hr(es);{let L=be(Q.pilarB,(Z,dt)=>dt<1.52),B=Z=>L.map(([dt,ft])=>[dt+Z,ft]);C({borde:[...B(-.045),...Me(B(.066))],salto:-.118,canto:-.012,paso:.03},r,void 0,!0)}{let[L,B]=Q.tapaGas[0],Z=[new xe,y];D(kn(L,B,.079,0,360,48),.0036,T,{salto:6e-4,canto:0,paso:.02},Z)}{let L=new Nt(new jn(1.66,.16,.1,3,.03),n);for(let B of[.795,-.795]){let Z=L.clone();Z.position.set(-.03,.395,B*.975),Z.castShadow=!0,y.add(Z)}}{let L=(Z,dt,ft,St,Wt,Vt=.03)=>{let mt=new Nt(new jn(Z,dt,ft,3,Vt),Wt);return mt.position.set(...St),y.add(mt),mt};L(1.05,.05,1.1,[1.47,.62,0],s),L(.42,.24,.6,[1.5,.78,-.02],n,.05),L(.36,.03,.46,[1.5,.912,-.02],M,.012);for(let Z of[-.15,-.05,.05])L(.28,.012,.022,[1.5,.93,Z],s,.005);L(.19,.18,.25,[1.33,.88,-.47],s,.015),L(.17,.02,.23,[1.33,.978,-.47],n,.008);for(let Z of[-.075,.075])L(.022,.026,.022,[1.33,.995,-.47+Z],d,.006);L(.3,.16,.24,[1.38,.88,.45],n,.04),L(.1,.11,.16,[1.12,.93,-.5],new ye({color:14672608,roughness:.5}),.02),L(.09,.05,1.05,[1.98,.8,0],s,.02);let B=new Nt(new De(.03,.03,.022,24),new ye({color:13804060,roughness:.6}));B.position.set(1.62,.935,.12),y.add(B)}let dr=.8,vo=-.28,Gs=.83,si={puerta_dd:S("puerta_dd",y,[dr,0,Gs]),puerta_di:S("puerta_di",y,[dr,0,-Gs]),puerta_td:S("puerta_td",y,[vo,0,Gs]),puerta_ti:S("puerta_ti",y,[vo,0,-Gs])},Oi=[si.puerta_dd,si.puerta_di],ks=[si.puerta_td,si.puerta_ti],bs=([L,B])=>kn(0,0,1,0,360,48).slice(0,-1).map(([Z,dt])=>[L+Z*.066,B-.002+dt*.05]),za=(L,B)=>L.map(([Z,dt])=>[Z,dt-B]),yo=(L,B,Z,dt,ft,St,Wt,Vt)=>(C({borde:Fe(L,Fi),huecos:[bs(Vt)],canto:.005},e,St),C({borde:Fe(B,Fi),salto:.001,canto:.055,paso:.026,relieve:rn(.009,.014),anillos:[.004,.01]},n,St,!0),C({borde:Fe(Z,Fi),huecos:[dt],salto:-.003,canto:.045,paso:.012},r,St,!0),kt(Fe(dt,-.003),-.01,Wt,St),D(ft,.011,u,{salto:.001,canto:.012,relieve:rn(.004,.0055),paso:.013},St),Fe(L,Fi)),fr=be(Q.cromo,L=>L>1.9&&L<2.9),bo=be(Q.cromo,L=>L>2.92&&L<3.915),So=L=>[1.852,1.068-L],Ss=L=>[2.9115,1.1705-L],pr=L=>[3.922,1.259-L],I=yo([...be(Q.puertaFrente,(L,B)=>B<1.062),...Mo,...Me(be(Q.pilarB,(L,B)=>B<1.163)),Ss(.006),...Me(za(fr,.006)),So(.006)],[[1.873,.411],...Mo,[2.903,.437],[2.905,.318],[1.88,.318]],[...Me(be(Q.puertaFrente,(L,B)=>B>1.07)),...Q.marcoFrente.slice(1),...be(Q.pilarB,(L,B)=>B>1.18).slice(1),Ss(0),...Me(fr),So(0)],Tn(Q.ventanaD.slice(0,-1),.012),[So(0),...fr,Ss(0)].slice(1),Oi,c,Q.manijaD[0]),X=yo([...be(Q.pilarB,(L,B)=>B<1.163).slice(0,-1),[2.903,.437],...be(Q.estribo,L=>L>2.92),...k.slice(1),...Me(be(ut,(L,B)=>B<1.25)),pr(.006),...Me(za(bo,.006)),Ss(.006)],[[2.903,.437],...be(Q.estribo,L=>L>2.92),[3.545,.318],[2.905,.318]],[...Me(be(Q.pilarB,(L,B)=>B>1.18)),...Q.marcoTras.slice(1),...be(Q.puertaTras,(L,B)=>B>1.262).slice(1),pr(0),...Me(bo),Ss(0)],Tn(Q.ventanaT.slice(0,-1),.01),[Ss(0),...bo,pr(0)],ks,h,Q.manijaT[0]);D([[Q.divisor[0][0],Q.divisor[0][1]],[Q.divisor[1][0],Q.divisor[1][1]]],.02,r,{salto:-.006,canto:.004},ks);let $=([L,B],Z)=>{let Wt=[],Vt=[],mt=Ft=>Re("muro",L-Ft,B)[2];for(let Ft=0;Ft<=28;Ft++){let Rt=Ft/28,It=-.13+2*.13*Rt,jt=Math.sqrt(Math.max(0,1-Math.max(0,(Math.abs(2*Rt-1)-.8)/.2)**2)),de=(.0125+.009*je.smoothstep(1-Rt,0,.55))*(.25+.75*jt),fe=.034-.02*Math.abs(2*Rt-1)**3,Ge=B-.006+.012*(1-Rt);for(let Qe=0;Qe<14;Qe++){let ke=Qe/14*Math.PI*2,Je=Math.cos(ke),xn=Math.sin(ke);Wt.push(Re("muro",L,B)[0]+It,Ge+Math.sign(xn)*Math.abs(xn)**.75*de,mt(It)+fe+(Je>0?Je*.011:Je*.008)*(.3+.7*jt))}}for(let Ft=0;Ft<28;Ft++)for(let Rt=0;Rt<14;Rt++){let It=Ft*14+Rt,jt=Ft*14+(Rt+1)%14;Vt.push(It,It+14,jt,jt,It+14,jt+14)}for(let[Ft,Rt]of[[0,1],[392,-1]])for(let It=1;It<13;It++)Rt>0?Vt.push(Ft,Ft+It,Ft+It+1):Vt.push(Ft,Ft+It+1,Ft+It);let Ht=Fn(Wt,new Array(Wt.length).fill(0),Vt);Ht.computeVertexNormals(),P(Ht,e,Z);let qt=new Ps(.011,.03,4,10);for(let Ft of[-.105,.105]){let Rt=qt.clone();Rt.rotateX(Math.PI/2),Rt.translate(Re("muro",L,B)[0]+Ft,B-.006+.012*(Ft>0?.2:.8),mt(Ft)+.006),P(Rt,e,Z)}C({borde:bs([L,B]),canto:0,paso:.012,relieve:eh(.017,.036),anillos:[.005,.011,.018,.026,.035]},e,Z)};$(Q.manijaD[0],Oi),$(Q.manijaT[0],ks),Yf({duro:p,cuero:n,costura:n,plata:m,cromo:u,negro:s,pintura:e},{lata:I,lados:Oi},{lata:X,lados:ks},A,$i);{let B=(mt,Ht)=>Math.sign(mt)*Math.abs(mt)**Ht,Z=mt=>1.162+.018*mt,dt=(mt,Ht,qt)=>{let Ft=Math.sqrt(Math.max(0,1-Math.max(0,(mt-.72)/.28)**2.4))*Math.min(1,.72+mt*2.2),Rt=1.27-.006*mt-.03*mt**3,It=1.108+.004*mt+.055*mt**2.2,jt=(Rt+It)/2-.004,de=(Rt-It)/2*(.18+.82*Ft),fe=.768-.05*mt**2.2,Ge=.606-.016*mt,Qe=Math.sqrt(Math.max(0,1-Ht*Ht)),ke=(fe+Ge)/2-.045;return[qt?ke+(fe-ke)*B(Qe,.72)*(.55+.45*Ft)*(1-.2*Math.max(0,Ht)**1.5):ke+(ke-Ge)*-B(Qe,.35),jt+B(Ht,.8)*de,.818+.212*mt]},ft=(mt,Ht)=>{let qt=-1,Ft=1;for(let Rt=0;Rt<24;Rt++){let It=(qt+Ft)/2;dt(mt,It,!0)[1]<Z(mt)+Ht?qt=It:Ft=It}return(qt+Ft)/2},St=(mt,Ht,qt,Ft,Rt=12,It=0,jt=1,de=0)=>P(dn(Array.from({length:31},(fe,Ge)=>Array.from({length:Rt+1},(Qe,ke)=>{let Je=It+(jt-It)*Ge/30,xn=mt(Je),Gi=Ht(Je),dh=Math.asin(xn)+(Math.asin(Gi)-Math.asin(xn))*ke/Rt,mr=dt(Je,Math.sin(dh),qt);return[mr[0]+de,mr[1],mr[2]+de*Je]})),[qt?1:-1,0,0]),Ft,Oi);St(mt=>ft(mt,.002),()=>1,!0,e),St(()=>-1,mt=>ft(mt,-.002),!0,o),St(mt=>ft(mt,-.003),mt=>ft(mt,.003),!0,s,2,0,1,-.002),St(()=>-1,()=>1,!1,o,20),St(mt=>ft(mt,-.017+.01*(1-mt)),mt=>ft(mt,-.005),!0,[_.giroDer,_.giroIzq],3,.46,.985,.0012);let Wt=new jn(.105,.046,.15,3,.018);Wt.translate(.69,1.116,.868),P(Wt,o,Oi),P(vs({borde:Tn([[2,1.09],[1.905,1.08],[1.93,1.15],[2.006,1.205]],.012),salto:.004,canto:.012}),o,Oi);let Vt=new In(1,40);Vt.scale(.084,.062,1),Vt.rotateY(-Math.PI/2-.08),Vt.translate(.5945,1.19,.912),P(Vt,new ye({color:11450814,metalness:1,roughness:.04,side:Ze}),Oi)}let j=[[.349,ni],...Me(Q.parabrisasArriba.slice(0,-1))],J=-1.752;C({mapa:"arriba",borde:[...j.map(([L,B])=>[L-.004,B]),...At.slice(1).map(([L,B])=>[L,B-.003]),[J,.3],[J,ni]],paso:.034,canto:0},e,void 0,!0),D(At,.009,s,{mapa:"arriba",salto:8e-4,canto:0,paso:.03});let Gt=[...Et,...Me(Se).slice(1),...Me(j).slice(1,-1),[.349,0]];C({mapa:"arriba",borde:Gt,salto:-.006,canto:0,paso:.028},a),C({mapa:"arriba",borde:[...Gt,[.378,0],[.374,.3],[.365,.56],...Se.slice(1,-1).map(([L,B])=>[L-.006,B-.03]),[.88,.69],[.935,.59],[.975,.47],[1,.32],[1.015,.15],[1.02,0]],salto:-.005,canto:0,paso:.024},s),D(Me(Se.filter(([L])=>L<.905)),.012,o,{mapa:"arriba",salto:.002,canto:.008}),D(j,.01,o,{mapa:"arriba",salto:.002,canto:.008});{let L=(B,Z,dt)=>{let ft=Array.from({length:9},(Wt,Vt)=>{let mt=Vt/8,Ht=B[0]+(Z[0]-B[0])*mt+.02*Math.sin(Math.PI*mt),qt=B[1]+(Z[1]-B[1])*mt,Ft=Re("arriba",Ht,Math.abs(qt));return new F(Ht,Ft[1]+.008+dt*Math.sin(Math.PI*Math.min(1,mt*1.4)),qt)}),St=new Nt(new Ci(new Vn(ft),24,.0075,6),s);y.add(St)};L([1.055,-.52],[1.065,.12],.012),L([1.07,.1],[.985,.62],.01)}for(let L of[1,-1]){let{x:B,cima:Z}=xs,dt=$c,ft=10,St=[],Wt=[],Vt=new Vn(B.map((Ft,Rt)=>new F(Ft,Z[Rt],0))),mt=70;for(let Ft=0;Ft<=mt;Ft++){let Rt=Vt.getPointAt(Ft/mt),It=Math.min(1,Ft/5,(mt-Ft)/5),jt=.017*(.35+.65*It),de=.034*(.45+.55*It);for(let fe=0;fe<ft;fe++){let Ge=fe/ft*Math.PI*2,Qe=Math.cos(Ge),ke=Math.sin(Ge);St.push(Rt.x,Rt.y-de/2+Math.sign(ke)*Math.abs(ke)**.7*de/2,L*(dt(Rt.x)+Math.sign(Qe)*Math.abs(Qe)**.8*jt))}}for(let Ft=0;Ft<mt;Ft++)for(let Rt=0;Rt<ft;Rt++){let It=Ft*ft+Rt,jt=Ft*ft+(Rt+1)%ft;L>0?Wt.push(It,jt,It+ft,jt,jt+ft,It+ft):Wt.push(It,It+ft,jt,jt,It+ft,jt+ft)}let Ht=Fn(St,new Array(St.length).fill(0),Wt);Ht.computeVertexNormals();let qt=new Nt(Ht,d);qt.castShadow=!0,y.add(qt);for(let[Ft,Rt]of[[.088,-.215],[-1.43,-1.69]]){let It=[],jt=[];for(let Qe=0;Qe<=14;Qe++){let ke=Ft+(Rt-Ft)*Qe/14,Je=Qe/14,xn=Vt.points.length&&je.clamp(Je,0,1),Gi=Re("arriba",ke,dt(ke))[1]-.012,dh=Qc(ke)-.012,mr=Ft>-1?1-je.smoothstep(xn,.55,1):je.smoothstep(xn,0,.45),c0=Gi+(Math.max(Gi+.012,dh)-Gi)*(Ft>-1,Math.max(.15,mr));for(let[op,ap]of[[Gi,.024],[c0,.015],[c0,-.015],[Gi,-.024]])It.push(ke,op,L*(dt(ke)+ap))}for(let Qe=0;Qe<14;Qe++)for(let ke=0;ke<3;ke++){let Je=Qe*4+ke;jt.push(Je,Je+1,Je+4,Je+1,Je+5,Je+4)}jt.push(0,1,2,0,2,3);let fe=56;jt.push(fe,fe+2,fe+1,fe,fe+3,fe+2);let Ge=Fn(It,new Array(It.length).fill(0),jt);Ge.computeVertexNormals(),y.add(new Nt(Ge,new ye({color:1316376,roughness:.6,side:Ze})))}}{let L=Re("arriba",-1.6,0),B=new Nt(new De(.002,.0036,.221,8),s);B.position.set(-1.6655,1.703,0),B.rotation.z=.634,S("antena").add(B);let dt=new Nt(new Is(.03,20,12),o);dt.scale.set(1.5,.6,.75),dt.position.set(L[0]+.006,L[1]+.004,0),y.add(dt)}let se=[-1.79,1.6,0],wt=S("maletera",y,se),Ot=[wt,wt],he=[[fn,1.073],[5.42,1.076],...Q.nichoPlaca,...be(Q.nichoPlaca2,L=>L>5.33&&L<5.59),[fn,.84]],ge=be(Q.stopArriba,L=>L>4.735),Pe=[...Q.stop2Arriba,...Q.stop2Punta.slice(1),...Q.stop2Abajo.slice(1)],oe=[...be(Q.lunetaAbajo,L=>L<5.54),[fn,1.189]];U([...ge,...Pe.slice(1),...Q.portonLado.slice(1),...Q.portonAbajo.slice(1,-1).map(([L,B])=>[L,B+.003]),[fn,.573],[fn,.84],...Me(he).slice(1),[fn,1.189],...Me(oe).slice(1)],{canto:.04,paso:.026},e,Ot);{let L=Un(Q.nichoPlaca,5),B=Q.nichoPlaca2.slice(1,-1),Z=[...L,...B,[fn,.84]],dt=Z.length,ft=L.length,St=mt=>{let[Ht,qt]=Z[mt],Ft=.84+.048,Rt=je.clamp((qt-.84)/.24,0,1);return mt<ft?[Ht+.05+.004*(1-Rt),Ft+(1.066-Ft)*Rt]:[Math.max(Ht,5.374+.05*((Ht-5.32)/.28)*(1-(Ht-5.32)/.28)),Ft]},Wt=Array.from({length:12},(mt,Ht)=>{let qt=Ht/11,Ft=qt*qt*(3-2*qt);return Array.from({length:dt},(Rt,It)=>{let jt=Z[It],de=St(It),fe=Re("muro",Math.min(fn,jt[0]+(de[0]-jt[0])*qt),jt[1]+(de[1]-jt[1])*qt),Ge=Sn(...fe);return[fe[0]-Ge[0]*.034*Ft,fe[1]-Ge[1]*.034*Ft,fe[2]-Ge[2]*.034*Ft]})});Wt.unshift(Z.map(([mt,Ht],qt)=>{let Ft=Math.min(fn,qt<ft?mt-.006:mt),Rt=qt<ft-1?Ht:Ht-.006,It=Re("muro",Ft,Rt),jt=Sn(...It);return It.map((de,fe)=>de-jt[fe]*.0012)}));let Vt=dn(Wt,[-1,0,0]);A(Vt,e,wt,!0),A($i(Vt),e,wt,!0),C({borde:[...Array.from({length:dt-ft+1},(mt,Ht)=>St(ft-1+Ht)),[fn,1.066],St(0),St(Math.floor(ft/2))],salto:-.034,canto:0,paso:.03},e,Ot),C({borde:[[5.285,1.077],[5.36,1.066],[fn,1.063],[fn,1.073],[5.42,1.076]],salto:-.036,canto:-.036},s,Ot)}D([...Q.nichoPlaca.slice(0,1),[5.42,1.076],[fn,1.073]],.012,s,{salto:-.001,canto:.01},Ot);let Ce=[...Q.lunetaLado,...oe.slice(1),[fn,1.545],[5.3,1.542],[5,1.53],[4.75,1.512],[4.58,1.492]];C({borde:Fe(Ce,.002).map(([L,B])=>[L>5.59?or(0):L,B]),salto:-.002,canto:0},l,Ot);{let L=Q.lunetaLado.length+oe.length-2,B=dt=>[...dt.slice(L+1),...dt.slice(0,L+1)],Z=dt=>dt.map(([ft,St],Wt)=>[Wt&&Wt<dt.length-1?ft:fn,St]);C({borde:[...Z(B(Fe(Ce,.002))),...Me(Z(B(Fe(Ce,.034))))],salto:-.001,canto:.02},o,Ot)}{let L=new ye({name:"desempanador",color:10103836,roughness:.7,emissive:5903370,emissiveIntensity:.2,transparent:!0,opacity:.4,depthWrite:!1}),B=Q.lunetaLado,Z={salto:-6e-4,canto:0,paso:.03},dt=Wt=>{for(let Vt of Wt)Vt.renderOrder=3},ft=Wt=>{let Vt=0;for(;Vt<B.length-2&&Wt<B[Vt+1][1];)Vt++;let[mt,Ht]=[B[Vt],B[Vt+1]];return mt[0]+(Ht[0]-mt[0])*(mt[1]-Wt)/(mt[1]-Ht[1])+.062},St=[];for(let Wt=0;Wt<8;Wt++){let Vt=1.243+Wt*.033,mt=ft(Vt);St.push([mt,Vt]),dt(D(Array.from({length:13},(Ht,qt)=>{let Ft=qt/12;return[mt+(fn-mt)*Ft,Vt+.01*Math.sin(Ft*Math.PI/2)]}),.0016,L,Z,Ot))}dt(D(St,.003,L,Z,Ot))}D([[-1.752,0],[-1.752,.12],[-1.752,.25],[-1.752,.36],[-1.752,.44]],.004,s,{mapa:"arriba",salto:.0032,canto:0,paso:.02});{let L=Rt=>new Vn(Rt.map(It=>new F(...It)),!1,"centripetal"),B=Re("muro",4.475,1.4615),Z=[0,.12,.25,.36,.44].map(Rt=>Re("arriba",-1.754,Rt)),dt=[Pt.at(-1),[4.454,1.53],[4.462,1.498]].map(([Rt,It])=>Re("muro",Rt+.002,It)),ft=L([...Z,...dt,B]),St=L([[-2.096,1.569,0],[-2.09,1.568,.14],[-2.068,1.565,.27],[-2.03,1.56,.38],[-1.976,1.5515,.462],[-1.93,1.518,.5],[-1.88,1.48,.535],[B[0]-.004,B[1],B[2]+.001]]),Wt=L([[-1.93,1.522,0],[-1.92,1.518,.16],[-1.9,1.508,.3],[-1.872,1.494,.4],[-1.85,1.482,.47],[-1.835,1.474,.515],[B[0],B[1]-.002,B[2]-.006]]),Vt=.8,mt=48,Ht=[];for(let Rt=0;Rt<=mt;Rt++){let It=Rt/mt,jt=ft.getPointAt(It),de=St.getPointAt(It).lerp(jt,1-Vt),fe=Wt.getPointAt(It),Ge=1-je.smoothstep(It,.86,1),Qe=.017*Ge+.001,ke=[];for(let Je=0;Je<=10;Je++){let xn=Je/10,Gi=jt.clone().lerp(de,xn);Gi.y+=.012*Math.sin(Math.PI*xn)*Ge*(1-It)+.0012*(1-xn),ke.push(R(Gi))}for(let Je=1;Je<=4;Je++){let xn=Je/4;ke.push([de.x-.0035*Math.sin(Math.PI*xn)*Ge,de.y-Qe*xn,de.z])}for(let Je=1;Je<=7;Je++){let xn=Je/7;ke.push([de.x+(fe.x-de.x)*xn,de.y-Qe+(fe.y-de.y+Qe)*xn,de.z+(fe.z-de.z)*xn])}Ht.push(ke)}let qt=dn(Ht,[0,1,0]);{if(qt.getAttribute("normal").getY(5)<0){let It=qt.getIndex();for(let jt=0;jt<It.count;jt+=3){let de=It.getX(jt+1);It.setX(jt+1,It.getX(jt+2)),It.setX(jt+2,de)}qt.computeVertexNormals()}for(let It=0;It<Ht[0].length;It++){let jt=qt.getAttribute("normal"),de=Math.hypot(jt.getX(It),jt.getY(It))||1;jt.setXYZ(It,jt.getX(It)/de,jt.getY(It)/de,0)}}A(qt,e,wt,!0),A($i(qt),e,wt,!0);let Ft=new Pn(.034,.02,.27);Ft.rotateZ(-.38),Ft.translate(-2,1.548,0),A(Ft,_.tercera,wt),w.tercera=[[-2.018,1.546,0]];for(let Rt=-4;Rt<5;Rt++){let It=new Pn(.0346,.0204,.0022);It.rotateZ(-.38),It.translate(-2.0002,1.548,Rt*.0295),A(It,o,wt)}}{let L=Re("muro",or(.03),1.245),B=new jn(.034,.036,.15,3,.013);B.rotateX(-.04),B.translate(L[0]-.022,1.256,-.012),A(B,s,wt);let Z=new jn(.012,.02,.3,2,.005);Z.rotateX(-.04),Z.translate(L[0]-.008,1.25,-.19),A(Z,s,wt)}i&&ce(or(0),1.146,.006,.93,wt,e);{let L=Re("muro",fn,.985),B=nh("placa_trasera",n,t);B.rotation.set(.07,-Math.PI/2,0,"YXZ"),B.position.set(L[0]+.026-se[0],.985-se[1],0),wt.add(B)}let nn=(L,[B,Z],dt)=>{let ft=Re("muro",B,Z),St=Sn(...ft);L.position.set(ft[0]+St[0]*.004-wt.position.x,Z-wt.position.y,dt*(ft[2]+St[2]*.004)),wt.add(L),L.lookAt(L.getWorldPosition(new F).add(new F(St[0],St[1],St[2]*dt)))};if(C({borde:[[4.965,.64],[4.955,.99],[4.985,1.15],[fn,1.15],[fn,.62],[5.05,.62]],salto:-.06,canto:-.03,paso:.05},n,Ot,!0),wt.updateMatrixWorld(!0),i){let[L,B]=Q.letras,[Z,dt]=Q.version;nn(Qi("TOYOTA",.17,.026,{letra:"800"}),O(L,B),-1),nn(Qi("RAV4",.152,.03),O(Z,dt),1)}let Xe=(L,B)=>.004+.018*je.smoothstep(B,1.06,1.14)*je.smoothstep(-L,1.6,1.8)*(1-je.smoothstep(-L,2.16,2.26)),qe=(L,B,Z)=>C({borde:Fe(L,.003),salto:Xe,canto:.03,paso:.022,relieve:rn(.008,.016),anillos:[.003,.008,.016]},B,Z),_n=[...Me(Q.stopAbajo),...Q.stopArriba.slice(1)];C({borde:Fe(_n,-.012),salto:-.014,canto:0},s),C({borde:Fe(Pe,-.012),salto:-.014,canto:0},s,Ot);let re=_.cola.clone(),wn=_.freno.clone();re.userData={},wn.userData={},qe(_n,re),qe(Pe,re,Ot);let Ne=(L,B,Z)=>C({borde:Fe(Tn(L.slice(0,-1),.007),.002),salto:(dt,ft)=>Xe(dt,ft)+.007,canto:.004,paso:.02,relieve:rn(.0025,.006),anillos:[.003,.006]},B,Z);Ne(Q.frenoF,_.freno),Ne(Q.ambarT,[_.giroDer,_.giroIzq]),Ne(Q.frenoD,wn,Ot),Ne(Q.reversa,_.reversa,Ot);{let[L,B,Z,dt]=Q.reversa,ft=(St,Wt,Vt)=>[St[0]+(Wt[0]-St[0])*Vt,St[1]+(Wt[1]-St[1])*Vt];for(let St=1;St<9;St++)D([ft(ft(L,B,St/9),ft(dt,Z,St/9),.1),ft(ft(L,B,St/9),ft(dt,Z,St/9),.9)],.0016,M,{salto:(Wt,Vt)=>Xe(Wt,Vt)+.0098,canto:0},Ot)}w.freno=[q(Q.frenoF)],w.cola=[q(Q.frenoF)],w.reversa=[q(Q.reversa)],w.giro=[q(Q.ambar),q(Q.ambarT)];let Bi=oh(f,g,s,i),An=kf(p,s);En(Bi);let Hs=[],zi=new ye({color:10791340,metalness:.4,roughness:.5}),Vi=new ye({color:658188,roughness:1,side:Ze});for(let[L,B]of[[rr,1],[rr,-1],[-rr,1],[-rr,-1]]){let Z=new Nt(new De(.502,.502,.232,48,1,!0,Math.PI*.5,Math.PI),Vi);Z.rotation.x=Math.PI/2,Z.position.set(L,Ms,B*.712),y.add(Z);let dt=new Nt(new In(.502,48,0,Math.PI),Vi);dt.position.set(L,Ms,B*.596),y.add(dt);let ft=S(`rueda_${L>0?"d":"t"}${B>0?"d":"i"}`,y,[L,Ms,B*Tf]),St=new xe,Wt=Bi.clone();B<0&&(Wt.rotation.y=Math.PI);let Vt=new xe,mt=qf(zi,s,L>0),Ht=An.clone();mt.rotation.z=L>0?.42:Math.PI-.18,mt.scale.z=B,Ht.name="neumatico",Vt.name="quieto",Vt.add(Ht,mt),Vt.updateMatrix=()=>{Vt.rotation.z=-St.rotation.z,cn.prototype.updateMatrix.call(Vt)},St.add(Wt,Vt),ft.add(St),Hs.push(St)}let{volante:Be,cinturon:pn}=Ff(S("interior"),i),Kn=[];y.traverse(L=>{L instanceof Nt||Kn.push(L)});for(let L of Kn)En(L);let $e=y.children.filter(L=>L instanceof Nt),hn=$e.filter(L=>[_.baja,_.alta,_.dia,_.giroDer,_.giroIzq,_.posicion].includes(L.material)),ri=Nt.prototype.raycast;for(let L of $e)(L.material===b||L.material===M)&&(L.raycast=()=>{}),L.material===v&&(L.raycast=(B,Z)=>{let dt=[],ft=[];if(ri.call(L,B,dt),!!dt.length){for(let St of hn)ri.call(St,B,ft);ft.sort((St,Wt)=>St.distance-Wt.distance);for(let St of dt){let Wt=ft.find(Vt=>Vt.distance>St.distance-.01&&Vt.distance<St.distance+.16);Z.push(Wt?{...Wt,distance:St.distance}:St)}}});let ns=Math.PI;return{raiz:y,ruedas:Hs,luces:_,focos:w,cinturon:pn,pintura:e,volante:Be,mica:v,materiales:{plastico:n,negro:s,goma:p,aluminio:d,disco:g,cromo:u,plata:m,aro:f},puertas:{puerta_dd:{nodo:si.puerta_dd,eje:"y",abierta:ns*.33},puerta_di:{nodo:si.puerta_di,eje:"y",abierta:-ns*.33},puerta_td:{nodo:si.puerta_td,eje:"y",abierta:ns*.35},puerta_ti:{nodo:si.puerta_ti,eje:"y",abierta:-ns*.35},maletera:{nodo:wt,eje:"z",abierta:-ns*.43},cofre:{nodo:_t,eje:"z",abierta:ns*.28}}}}function tn(i,t,[e,n,s],r,o=.004){let a=new Nt(new jn(e,n,s,2,Math.min(o,e*.45,n*.45,s*.45)),t);return a.position.set(...r),a.castShadow=a.receiveShadow=!0,i.add(a),a}function ys(i,t,e,n,s,r=s){let o=new F(...e),a=new F(...n),l=a.clone().sub(o),c=l.clone().normalize(),h=Math.abs(c.y)>.95?new F(1,0,0):new F(0,1,0).cross(c).normalize(),u=c.clone().cross(h).normalize(),d=tn(i,t,[r,s,l.length()],[0,0,0]);return h.copy(u).cross(c).normalize(),d.quaternion.setFromRotationMatrix(new ze().makeBasis(h,u,c)),d.position.copy(o.add(a).multiplyScalar(.5)),d}function Hn(i,t,e,n,s,r=s,o=24){let a=new F(...e),l=new F(...n),c=l.clone().sub(a),h=new Nt(new De(r,s,c.length(),o),t);return h.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),h.position.copy(a.add(l).multiplyScalar(.5)),h.castShadow=h.receiveShadow=!0,i.add(h),h}var lh=new ye({color:2566186,roughness:.92}),Ke=new ye({color:1250326,metalness:.35,roughness:.5});var Zf={x:[-.33,-1.33],largo:1.27};function gv(i){let t=new xe,{aluminio:e,negro:n,disco:s}=i.materiales;t.name="barras_techo";let r=o=>{let a=new Mn;return a.moveTo(.04*o,0),a.bezierCurveTo(.04*o,.016*o,.01,.017*o,-.005,.0145*o),a.lineTo(-.04*o,.001),a.lineTo(-.04*o,-.003),a.lineTo(-.01,-.0105*o),a.bezierCurveTo(.012,-.014*o,.04*o,-.013*o,.04*o,0),a};for(let o of Zf.x){let a=Qc(o)+.06,l=$c(o),c=Zf.largo,h=new Nt(new ui(r(1),{depth:c,bevelEnabled:!1,curveSegments:10}).translate(0,0,-c/2),e);h.position.set(o,a,0),h.castShadow=!0,t.add(h),tn(t,n,[.012,.002,c-.02],[o+.008,a+.0155,0],5e-4);for(let u of[1,-1]){let d=new Nt(new ui(r(1.05),{depth:.016,bevelEnabled:!0,bevelSize:.0015,bevelThickness:.004,bevelSegments:2,curveSegments:10}).translate(0,0,-.008),n);d.position.set(o,a,u*(c/2+.004)),t.add(d),tn(t,Ke,[.092,.044,.078],[o,a-.03,u*l],.014),tn(t,Ke,[.07,.062,.016],[o,a-.066,u*(l+.028)],.006),tn(t,Ke,[.06,.05,.014],[o,a-.066,u*(l-.028)],.006),Hn(t,s,[o-.018,a-.032,u*(l+.034)],[o-.018,a-.032,u*(l+.041)],.0085)}}En(t),i.raiz.add(t)}function _v(i,t,e){let{cromo:n,plastico:s,negro:r,plata:o}=i.materiales,a=new xe;a.name="frente_custom",o.color.copy(s.color),o.metalness=0,o.roughness=s.roughness,((u,d)=>{let f=vs({borde:u,salto:.004,canto:.02,paso:.012,relieve:rn(.014,.008),anillos:[.002,.005,.008]});a.add(new Nt(f,d),new Nt($i(f),d))})([[-.0026,.59],[.1,.591],[.2,.594],[.29,.599],[.322,.606],[.326,.6],[.3,.582],[.2,.572],[.1,.568],[-.0026,.567]],n);let c=Re("muro",.001,.49)[0];tn(a,s,[.03,.07,.56],[c+.004,.524,0],.008),tn(a,r,[.03,.1,.2],[c+.005,.485,0],.006);let h=nh("placa_delantera",s,e);if(h.rotation.y=Math.PI/2,h.position.set(c+.03,.487,0),En(h),t){let u=Re("muro",.366,.556),d=Sn(...u),f=Qi("RAV4",.118,.024,{relleno:"#b9a98c"});f.position.set(u[0]+d[0]*.006,u[1],-u[2]-d[2]*.006),f.lookAt(f.position.clone().add(new F(d[0],d[1],-d[2]))),a.add(f)}En(a),i.raiz.add(a,h)}function xv(i){i.raiz.getObjectByName("antena").visible=!1;let t=-1.545,e=.165,n=Array.from({length:15},(r,o)=>{let a=o/14,l=.066*Math.sin(Math.PI/2*Math.min(1,a/.8))**1.6*(a>.8?1-((a-.8)/.2)**2*.95:1),c=.034*Math.sin(Math.PI*Math.min(.97,.06+a*.8))**.7;return Array.from({length:13},(h,u)=>{let d=u/12*Math.PI,f=Math.cos(d),m=t-e*a,x=Math.sign(f)*Math.abs(f)**1.9*c;return[m-.012*Math.sin(d)**2*a,Re("arriba",m,Math.abs(x))[1]-.003+Math.sin(d)**1.3*(l+.004),x]})}),s=new Nt(dn(n,[0,1,0]),new Dn({color:723982,roughness:.3,clearcoat:1,side:Ze}));s.name="aleta",s.castShadow=!0,i.raiz.add(s)}function Mv(i){let t=new xe;t.name="loderas";for(let e of[1,-1])for(let[n,s,r,o]of[[.868,.255,.19,.1],[-1.8,.325,.215,.1]])tn(t,i.materiales.negro,[.01,r,.185],[n,s,e*.785],.004).rotation.z=-o;En(t),i.raiz.add(t)}function vv(i){let t=i.puertas.maletera.nodo,e=(n,s,r,o,a)=>{let l=Re("muro",s,r),c=Sn(...l);n.position.set(l[0]+c[0]*a,l[1]+c[1]*a,o*(l[2]+c[2]*a)).sub(t.position),t.add(n),n.rotation.set(Math.atan2(c[1],Math.hypot(c[0],c[2]))*-1,Math.atan2(c[0],c[2]*o),0,"YXZ")};e(Qi("TRD",.088,.022),5.14,.842,1,.004),e(Qi("MAXXIS",.085,.015,{relleno:"#f0501e",contorno:null}),5.055,1.226,-1,.004)}var yv=.2;function bv(i){let t=Un(cr.parabrisasLado,3),e=h=>{let u=0;for(;u<t.length-2&&h>t[u+1][0];)u++;let[d,f]=[t[u],t[u+1]];return d[1]+(f[1]-d[1])*Math.min(1,Math.max(0,(h-d[0])/(f[0]-d[0])))},n=(h,u)=>{let d=[[h,u(h)]];for(let f=0,m=Re("arriba",h,u(h));f<yv;){h+=.004;let x=Re("arriba",h,u(h));f+=Math.hypot(x[0]-m[0],x[1]-m[1],x[2]-m[2]),m=x,d.push([h,u(h)])}return d},s=Array.from({length:13},(h,u)=>{let d=-.0026+.5966*(u/12);return[.349-.036*d*d,d]}),r=n(t[0][0],e),o=s.slice(0,-1).map(([h,u])=>n(h,()=>u).at(-1)).reverse(),a=vs({mapa:"arriba",borde:[...s,...r.slice(1),...o],salto:-.0078,canto:0,paso:.024}),l=new ye({color:460810,roughness:.9,side:Ze}),c=new xe;c.name="tapasol",c.add(new Nt(a,l),new Nt($i(a),l)),i.raiz.add(c)}function jf(i,t,e){bv(i),gv(i),_v(i,t,e),xv(i),Mv(i),t&&vv(i)}var Sv={alto:.79,entre:.205,adelante:2.224,caja:.652};function Jf(i,t){let{negro:e,disco:n,aluminio:s}=i.materiales,r=(S,A,C)=>new Dn({color:C,emissive:S,emissiveIntensity:0,metalness:.35,roughness:.22,clearcoat:1,clearcoatRoughness:.05,userData:{brillo:A}}),o=i.luces.auxiliar=r(16773312,4,14270514),a=i.luces.auxiliarBorde=r(16760870,1.7,11045392),l=i.luces.auxiliarFondo=r(16751616,1.3,11045392),c=i.luces.barra=r(16776960,.25,2763264),h=new xe;h.name="faros_auxiliares",i.raiz.add(h);let{alto:u,entre:d,adelante:f,caja:m}=Sv,x=Re("muro",.001,m)[0]-.05,p=2.248,g=new Mn([[-.33,.036],[.33,.036],[.326,-.016],[.3,-.036],[-.3,-.036],[-.326,-.016]].map(([S,A])=>new lt(S,A))),v=new Nt(new ui(g,{depth:p-x-.006,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2}).rotateY(Math.PI/2),Ke);v.position.set(x,m,0),v.castShadow=!0,h.add(v),tn(h,e,[.006,.03,.52],[p-.001,m-.004,0],.002);for(let S of[1,-1]){for(let A=0;A<3;A++)tn(h,c,[.01,.015,.0775],[p+.002,m-.004,S*(.046+A*.08)],5e-4);Hn(h,n,[p-.004,m+.02,S*.295],[p+.001,m+.02,S*.295],.006,.006,6)}let b=new xe,M=.083;b.add(On([[5e-4,-.078],[.04,-.078],[.047,-.07],[.052,-.046],[.072,-.03],[M-.002,-.014],[M,-.004],[M,.016],[M-.003,.021],[.0735,.021],[.0715,.01]],Ke,64));for(let[S,A]of[[-.07,.058],[-.06,.064],[-.05,.069],[-.04,.074]])b.add(On([[.04,S-.002],[A,S-.002],[A,S+.002],[.04,S+.002]],Ke,48));for(let S=0;S<9;S++){let A=Math.PI*(.5+(S-4)*.083),C=tn(b,Ke,[.0065,.0175,.05],[Math.cos(A)*(M+.001),Math.sin(A)*(M+.001),.008],.002);C.rotation.z=A}let E=new Nt(new De(M+.001,M+.001,.03,48,1,!0,Math.PI*.62,Math.PI*.76).rotateX(Math.PI/2),new ye({color:1250326,metalness:.35,roughness:.5,side:Ze}));E.rotation.z=Math.PI,E.position.z=.03,b.add(E);let T=[[-.03,.064],[-.02,.0705],[.02,.0705],[.03,.064],[.056,.044],[.0695,.018],[.0695,-.022],[.052,-.05],[.03,-.06],[.022,-.044],[-.022,-.044],[-.03,-.06],[-.052,-.05],[-.0695,-.022],[-.0695,.018],[-.056,.044]].map(([S,A])=>new lt(S,A)),_=T.map(S=>S.clone().multiplyScalar(.83)),w=new Mn(T);w.holes.push(new ds(_)),b.add(new Nt(new ps(new Mn(_)).translate(0,0,.012),l)),b.add(new Nt(new In(.0735,48).translate(0,0,.0105),e),new Nt(new ps(w).translate(0,0,.012),a));for(let[S,A]of[[-.0345,[.032,0,-.032]],[0,[.052,.0205,-.011,-.04]],[.0345,[.032,0,-.032]]])for(let C of A){let P=On([[.0166,.0185],[.013,.0148],[.007,.013],[5e-4,.0128]],o,28);P.position.set(S,C,0),b.add(P);let U=On([[.0055,.0135],[.0042,.017],[5e-4,.0185]],o,12);U.position.set(S,C,0),b.add(U)}let y=new Mn([[-.026,-.072],[-.023,-.056],[0,-.049],[.023,-.056],[.026,-.072],[0,-.08]].map(([S,A])=>new lt(S,A)));b.add(new Nt(new ui(y,{depth:.008,bevelEnabled:!0,bevelSize:.001,bevelThickness:.001,bevelSegments:1}).translate(0,0,.014),Ke));for(let S of[1,-1])tn(b,n,[.004,.112,.03],[S*.0915,-.045,-.012],.0015),Hn(b,n,[S*.082,0,-.012],[S*.1,0,-.012],.0085,.0085,6),Hn(b,s,[S*.09,-.03,-.012],[S*.0965,-.03,-.012],.005,.005,6);tn(b,n,[.187,.004,.03],[0,-.1,-.012],.0015),Hn(b,n,[0,-.104,-.012],[0,-.09,-.012],.009,.009,6),En(b);for(let S of[-d,0,d]){let A=b.clone();if(A.rotation.y=Math.PI/2,A.position.set(f,u,S),h.add(A),t){let C=Qi("J4T",.02,.009,{relleno:"#e9edef",contorno:null});C.position.set(0,-.0655,.0245),A.add(C)}}i.focos.auxiliar=[[f+.02,u,0],[f+.02,u,d]],i.focos.auxiliarBorde=i.focos.auxiliar,i.focos.barra=[.046,.126,.206].map(S=>[p,m,S]),En(h)}var yi={radio:.3687,medio:.1205,hundido:.021},Oa=.0095,Kf=34,Tv=[{alto:Oa,filas:[[.0035,.02,.56],[.016,.24,.8],[.03,.08,.66]]},{alto:Oa,filas:[[.036,.44,.98],[.05,.2,.78],[.065,.4,1]]},{alto:Oa,afina:.0035,filas:[[.0715,0,.38],[.085,.09,.47],[.098,.04,.44],[.108,.04,.44],[.118,.06,.42],[.13,.02,.4],[.144,.14,.34]]},{alto:Oa,afina:.0035,filas:[[.0715,.5,.88],[.085,.59,.97],[.098,.54,.94],[.108,.56,.92],[.118,.6,.88]]},{alto:.0026,filas:[[.123,.56,.92],[.136,.44,.74],[.148,.6,.94],[.16,.7,.8]]}];function ch(i,t=!0){let e=new xe,{radio:n,medio:s}=yi,r=n-Oa,o=t?r0(n,n-yi.hundido):b=>b,a=new Vn([[r,0],[r-6e-4,.045],[r-.003,.08],[r-.01,.102],[r-.023,.114],[r-.042,.1195],[r-.07,s-.0015],[r-.095,.12],[Na+.02,.112],[Na,.098]].map(([b,M])=>new F(b,M,0)),!1,"centripetal"),l=a.getLength(),c=b=>a.getPointAt(Math.min(1,b/l)),h=(b,M,E,T)=>{let _=c(b),w=a.getTangentAt(Math.min(1,b/l)),y=w.y,S=-w.x,A=_.x+y*E,C=1+(t?.05*je.smoothstep(-Math.sin(M)*A,.25,n):0);return[[Math.cos(M)*A,o(Math.sin(M)*A),T*(_.y+S*E)*C],[Math.cos(M)*y,Math.sin(M)*y,T*S]]},u=Array.from({length:45},(b,M)=>{let E=a.getPointAt(M/44);return[E.x,E.y]});e.add(On([...[...u].reverse().map(([b,M])=>[b,-M]),...u.slice(1)],i,136));let d=(b,M)=>On([[b+.003,M-.001],[b,M+.0022],[b-.003,M-.001]],i,120);{let b=c(.19),M=d(b.x,b.y);e.add(M);let E=M.clone();E.rotation.y=Math.PI,e.add(E)}for(let b of e.children){b.updateMatrix(),b.geometry=b.geometry.clone().applyMatrix4(b.matrix),b.rotation.set(0,0,0);let M=b.geometry.getAttribute("position");for(let E=0;E<M.count;E++){let T=M.getY(E);M.setZ(E,M.getZ(E)*(1+(t?.05*je.smoothstep(-T,.25,n):0))),M.setY(E,o(T))}}let f=[],m=[],x=[],p=(b,M)=>{let E=f.length/3,T=new F(...b[1]).sub(new F(...b[0])),_=new F(...b[3]).sub(new F(...b[0])),w=T.cross(_),y=Array.isArray(M[0]),S=y?M[0]:M,A=w.x*S[0]+w.y*S[1]+w.z*S[2]>=0;w.normalize().multiplyScalar(A?1:-1),b.forEach((C,P)=>{f.push(...C),m.push(...y?M[P]:[w.x,w.y,w.z])}),x.push(...(A?[0,1,2,0,2,3]:[0,2,1,0,3,2]).map(C=>C+E))},g=Math.PI*2/Kf;for(let b=0;b<Kf;b++)for(let M of[1,-1])for(let{filas:E,alto:T,afina:_=T}of Tv){let w=z=>(b+M*z+(M>0?0:.42))*g,y=E[0][0],S=E.at(-1)[0],A=z=>T+(_-T)*je.smoothstep(z,Math.max(y,.095),S),C=.0018/(r*g),P=E.map(([z,D,W])=>[h(z,w(D+C),A(z),M),h(z,w(W-C),A(z),M)]),U=E.map(([z,D,W])=>[h(z,w(D),-.001,M),h(z,w(W),-.001,M)]),O=(z,D)=>[-Math.sin(w(z))*D*M,Math.cos(w(z))*D*M,0];for(let z=0;z<E.length-1;z++){let[D,W]=P[z],[G,Y]=P[z+1],[ht,vt]=U[z],[Yt,k]=U[z+1];p([D[0],W[0],Y[0],G[0]],[D[1],W[1],Y[1],G[1]]),p([D[0],G[0],Yt[0],ht[0]],O(E[z][1],-1)),p([W[0],Y[0],k[0],vt[0]],O(E[z][2],1))}for(let[z,D]of[[0,-1],[E.length-1,1]]){let W=a.getTangentAt(Math.min(1,E[z][0]/l)),G=w((E[z][1]+E[z][2])/2);p([P[z][0][0],P[z][1][0],U[z][1][0],U[z][0][0]],[Math.cos(G)*W.x*D,Math.sin(G)*W.x*D,M*W.y*D])}}let v=new Nt(Fn(f,m,x),i);return v.castShadow=!0,e.add(v),e}var $f={alto:.995,aire:.04,inclina:.1,brazo:.515,giro:.6,abre:Math.PI*.72};function Qf(i,t){let{negro:e,aro:n,disco:s,plastico:r}=i.materiales,{alto:o,aire:a,inclina:l,brazo:c,giro:h}=$f,u=Math.tan(l),d=(yi.medio+.003)/Math.cos(l),f=0;for(let P=o-yi.radio;P<=o+yi.radio;P+=.02)f=Math.min(f,Re("muro",or(0),P)[0]-(P>1.2?.03:0)-a-d-(P-o)*u);let m=P=>f+d+(P-o)*u,x=-2.432,p=new xe;p.name="porta_llanta",p.position.set(x,0,h);let g=new xe;g.position.copy(p.position).negate(),p.add(g);let v=new xe;v.name="llanta_trasera",v.add(...oh(n,s,e,t,!0).children,...ch(lh,!1).children),En(v),v.rotation.set(0,-Math.PI/2,0),v.rotation.order="ZYX",v.rotation.z=-l,v.position.set(f,o,0),g.add(v);let b=new xe,M=P=>m(P)+.015;g.add(b),ys(b,Ke,[x,c,h],[x,c,.13],.052),ys(b,Ke,[x,c-.004,.145],[x+.012,c+.056,.005],.052),ys(b,Ke,[M(.56),.545,0],[M(1.075),1.075,0],.022,.06),ys(b,Ke,[x+.004,c+.03,.36],[M(.76),.765,.006],.036);for(let[P,U]of[[.36,c+.036],[.145,c+.008]])tn(b,Ke,[.058,.05,.07],[x,U,P]);let E=new xe;E.position.set(f,o,0),E.rotation.z=-l,b.add(E),tn(E,Ke,[.012,.13,.13],[yi.medio+.006,0,0],.005),Hn(E,Ke,[yi.medio+.01,0,0],[-.04,0,0],.046),Hn(E,Ke,[-.036,0,0],[-.0475,0,0],.064,.064,40);for(let P of[.9,2.24,4.04,5.38])Hn(E,Ke,[yi.medio,Math.sin(P)*.055,Math.cos(P)*.055],[-.02,Math.sin(P)*.045,Math.cos(P)*.045],.007,.007,8);Hn(b,Ke,[x,c-.062,h],[x,c+.058,h],.034),Hn(b,s,[x,c+.058,h],[x,c+.066,h],.017),tn(b,Ke,[.035,.03,.085],[x-.03,c-.022,.445]),Hn(b,s,[x-.052,c-.02,.47],[x-.052,c-.02,.385],.0065,.0065,10),Hn(b,s,[x-.052,c-.04,.385],[x-.052,c+.004,.385],.0045,.0045,10);let T=i.raiz.getObjectByName("placa_trasera"),_=.455,w=.695,y=x-.05;g.add(T),T.rotation.set(0,-Math.PI/2,0),T.position.set(y,w,_),tn(b,r,[.012,.196,.34],[y+.011,w-.004,_],.005),tn(b,r,[.022,.016,.2],[y-.002,w+.1,_]),tn(b,e,[.034,.024,.06],[y-.01,w+.106,_]);for(let P of[-.07,.07])ys(b,Ke,[x,c+.02,_+P],[y+.022,w+.04,_+P],.03,.008);En(b),En(E);let S=new xe;S.name="tiro";let A=new ye({color:5911844,roughness:.95});ys(S,Ke,[-2.03,.398,-.52],[-2.03,.398,.56],.055),ys(S,Ke,[-2.04,.372,0],[-2.335,.372,0],.064),tn(S,Ke,[.016,.08,.08],[-2.328,.372,0]),tn(S,A,[.004,.05,.05],[-2.3365,.372,0],.001),ys(S,Ke,[-2.04,.392,.545],[x-.012,.432,.545],.048,.04),tn(S,Ke,[.085,.014,.12],[x,c-.069,h-.022]);for(let P of[-.2,.2])Hn(S,Ke,[-2.31,.35,P*.25],[-2.06,.39,P],.007,.007,8);En(S),i.raiz.add(S,p);let C=i.puertas.maletera;p.updateMatrix=()=>{let P=je.clamp(C.nodo.rotation[C.eje]/C.abierta,0,1);p.rotation.y=$f.abre*(1-(1-P)**4),cn.prototype.updateMatrix.call(p)},i.raiz.updateMatrixWorld(!0)}var Vs={ancho:.25,alto:.146,grueso:.014,pantalla:[.222,.126],sale:.0255};function tp(i){let t=i.raiz.getObjectByName("radio"),{negro:e,vidrio:n,costura:s}=t.userData,r=new xe;r.name="radio_android",t.add(r),tn(r,e,[Vs.ancho,Vs.alto,Vs.grueso],[0,.002,Vs.sale-Vs.grueso/2],.005);let o=new Nt(new $n(...Vs.pantalla),n);o.position.set(.006,.002,Vs.sale+6e-4),r.add(o);for(let a=0;a<6;a++){let l=new Nt(new In(.0022,10),s);l.position.set(-.1145,.05-a*.019,Vs.sale+6e-4),r.add(l)}}var ep={afuera:.025,levante:.02};function np(i){let{disco:t,negro:e}=i.materiales,n=ch(lh);En(n),n.name="neumatico";let s=yi.radio-yi.hundido,r=s-Ms+ep.levante;i.raiz.position.y=r;for(let a of Object.values(i.focos))for(let l of a)l[1]+=r;let o=new Dn({color:13112335,roughness:.4,clearcoat:.6});for(let a of i.ruedas){let l=a.parent,c=Math.sign(l.position.z),h=a.getObjectByName("quieto"),u=h.getObjectByName("neumatico");l.position.y=s-r,l.position.z+=c*ep.afuera,h.remove(u),h.add(n.clone());for(let f of h.getObjectByName("mordaza").children)f.material!==e&&(f.material=o);let d=new Nt(new De(.078,.078,.14,40).rotateX(Math.PI/2),t);d.name="separador",d.position.z=-c*.105,a.add(d)}}function ip(i={}){var n;let t=ah(i),e=(n=i.marcas)!=null?n:!0;return Jf(t,e),Qf(t,e),jf(t,e,i.placa),tp(t),np(t),t.raiz.updateMatrixWorld(!0),t}var wv={estandar:ah,custom:ip},sp=(i="estandar",t={})=>wv[i](t);var Av="custom",rp=()=>sp(Av,{marcas:!0});var Ev={baja:"luz_baja",alta:"luz_alta",dia:"luz_dia",posicion:"luz_posicion",cola:"luz_posicion",niebla:"luz_niebla",giroIzq:"direccional",giroDer:"direccional",freno:"freno",tercera:"freno",reversa:"marcha"},hh=["puerta_di","puerta_dd","puerta_ti","puerta_td","maletera","cofre"],l0=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches,uh=class{modelo;render;escena=new Gr;camara=new Rn(26,1,.1,60);control;abre={};meta={};brillo={};quiere={};giro={izq:!1,der:!1};km=0;metaGuia=0;guia=0;rueda=0;viaje=null;pedido=0;antes=0;halos={};lampara={};haces=[];ambiente=1;medir;suelto=!1;aLaVista=!0;regreso=0;pausaAuto=!1;dormido=!1;via=null;piso=null;vestido="";cuadros=0;ojo;ultimo={};muestra={};reloj=0;rotulos=[];mensajes;constructor(t,e,n,{fija:s=!1,tocable:r=!0,vista:o="inicio",mensajes:a=null,nitidez:l=1}={}){this.fija=s,this.actual=o,this.mensajes=a;let c=this.render=new Wc({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.setPixelRatio(l),c.toneMapping=ha,c.toneMappingExposure=1,c.shadowMap.enabled=!0,c.shadowMap.type=$s,c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!0,this.estudio(),this.modelo=rp(),this.escena.add(this.modelo.raiz),this.luces();for(let d of hh)this.abre[d]=this.meta[d]=0;for(let d of Object.keys(this.modelo.luces))this.brillo[d]=this.quiere[d]=0;let h=this.control=new Zc(this.camara,t);h.enablePan=!1,h.enableDamping=l0(),h.dampingFactor=.08,h.minDistance=4.5,h.maxDistance=16,h.maxPolarAngle=Math.PI/2-.03,h.target.set(...Sa(o)),h.rotateSpeed=.7,h.enabled=!0,t.style.touchAction="none",t.addEventListener("wheel",this.ruedita,{capture:!0}),h.addEventListener("change",this.pintar),h.addEventListener("start",()=>{this.viaje=null,clearTimeout(this.regreso),this.pausaAuto=!0}),h.addEventListener("end",()=>{clearTimeout(this.regreso),this.regreso=window.setTimeout(()=>{this.pausaAuto=!1,this.seguir(this.auto?"auto":this.actual)},12e3)}),this.camara.position.copy(this.lugar(o)),h.update();let u=null;if(r&&(t.addEventListener("pointerdown",d=>{u=[d.clientX,d.clientY]}),t.addEventListener("pointerup",d=>{let f=u&&Math.hypot(d.clientX-u[0],d.clientY-u[1])<6?this.tocada(d):null;u=null,f&&n(f)}),t.addEventListener("pointermove",d=>{d.pointerType==="mouse"&&!d.buttons&&(t.style.cursor=this.tocada(d)?"pointer":s?"":"grab")})),this.medir=new ResizeObserver(()=>{let d=t.clientWidth,f=t.clientHeight;!d||!f||(c.setSize(d,f,!1),this.camara.aspect=d/f,this.camara.setViewOffset(d,f,d*.055,-f*.005,d,f),this.camara.fov=this.campo(this.actual),this.camara.updateProjectionMatrix(),this.pintar())}),this.medir.observe(t),this.ojo=new IntersectionObserver(([d])=>{this.aLaVista=d.isIntersecting,this.pintar()}),this.ojo.observe(t),e)for(let[d,f,m,x,p]of[["puerta_di","Conductor",.1,1.25,-1],["puerta_dd","Copiloto",.1,1.25,1],["puerta_ti","Atr\xE1s izquierda",-.9,1.25,-1],["puerta_td","Atr\xE1s derecha",-.9,1.25,1],["maletera","Maletera",-2.25,1,0]]){let g=document.createElement("span"),v=document.createElement("b"),b=document.createElement("i");v.textContent=f,g.append(v,b),g.hidden=!0,e.append(g),r&&g.addEventListener("click",()=>n(d));let M=new cn,E=this.modelo.puertas[d].nodo;M.position.set(m,x,p).sub(E.position),E.add(M),this.rotulos.push({nodo:g,estado:b,parte:d,en:M,lado:d==="maletera"?new F(-2.3,1,1.45):new F(m,1,p*2)})}}ruedita=t=>{!t.ctrlKey&&!t.metaKey&&t.stopImmediatePropagation()};estudio(){let t=new Gr,e=(r,o,a,l,c=16777215)=>{let h=new Nt(new $n(r,o),new Ei({color:new Te(c).multiplyScalar(l),side:Ze}));h.position.set(...a),h.lookAt(0,.6,0),t.add(h)};t.background=new Te(1712423);let n=new Nt(new In(30,32),new Ei({color:724754}));n.rotation.x=-Math.PI/2,n.position.y=-.2,t.add(n),e(9,2.6,[0,7,0],3.6),e(12,1.1,[0,4.4,7],6.5,16054527),e(12,1.1,[0,4.4,-7],6.5,16054527),e(5,2.2,[9,3.4,2.4],4.5),e(5,2.2,[-9,3.2,-2.4],3.6),e(14,.35,[0,1.2,9],1.6,12572390),e(14,.35,[0,1.2,-9],1.6,12572390);let s=new io(this.render);this.escena.environment=s.fromScene(t,.02).texture,s.dispose()}carretera(){let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,14,256,5),e.fillRect(0,237,256,5);let n=new Ri(t);n.wrapS=Ur,n.repeat.set(6,1),n.anisotropy=4,e.fillStyle="rgba(255,255,255,.8)",e.fillRect(0,60,120,5),e.fillRect(0,191,120,5);let s=document.createElement("canvas");s.width=128,s.height=32;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,128,0);o.addColorStop(0,"#000"),o.addColorStop(.3,"#fff"),o.addColorStop(.7,"#fff"),o.addColorStop(1,"#000"),r.fillStyle=o,r.fillRect(0,0,128,32);let a=this.via=new Nt(new $n(36,7.4),new Ei({map:n,alphaMap:new Ri(s),transparent:!0,depthWrite:!1,opacity:0}));a.rotation.x=-Math.PI/2,a.position.y=.002,a.renderOrder=-2,this.escena.add(a)}claro(t){this.piso.color.set(t?11450560:1778988),this.piso.envMapIntensity=t?.7:.12,this.via.material.color.set(t?5924464:13226970),this.pintar()}dormir(t){t!==this.dormido&&(this.dormido=t,this.antes=0,t||this.pintar())}luces(){let t=new Jr(16777215,1.9);t.position.set(2.4,7.5,3.4),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.radius=7,t.shadow.bias=-4e-4,t.shadow.normalBias=.02,Object.assign(t.shadow.camera,{left:-3.2,right:3.2,top:3.2,bottom:-3.2,near:1,far:14}),this.escena.add(t);let e=new Jr(14477554,1.5);e.position.set(-6,2.6,-3.5),this.escena.add(e);let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(128,128,20,128,128,126);r.addColorStop(0,"#fff"),r.addColorStop(.4,"#8a8a8a"),r.addColorStop(.7,"#2a2a2a"),r.addColorStop(1,"#000"),s.fillStyle=r,s.fillRect(0,0,256,256);let o=new Nt(new $n(18,18),new ye({color:1778988,roughness:.95,envMapIntensity:.12,transparent:!0,alphaMap:new Ri(n),depthWrite:!1}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,o.renderOrder=-3,this.escena.add(o),this.piso=o.material,this.carretera();let a=document.createElement("canvas");a.width=256,a.height=128;let l=a.getContext("2d");l.filter="blur(13px)",l.fillStyle="rgba(0,0,0,.95)",l.beginPath(),l.rect(30,28,196,72),l.fill();let c=new Nt(new $n(5.5,2.75),new Ei({map:new Ri(a),transparent:!0,depthWrite:!1,opacity:.85}));c.rotation.x=-Math.PI/2,c.position.y=.004,c.renderOrder=-1,this.escena.add(c);let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d"),d=u.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"rgba(255,255,255,1)"),d.addColorStop(.14,"rgba(255,255,255,.55)"),d.addColorStop(.4,"rgba(255,255,255,.12)"),d.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=d,u.fillRect(0,0,128,128);let f=new Ri(h),m=(M,E,T,_)=>{this.halos[M]=_.map(w=>{let y=new Xo(new Wr({map:f,color:E,blending:to,depthWrite:!1,depthTest:!1,transparent:!0,opacity:0}));return y.position.set(...w),y.scale.setScalar(T),y.renderOrder=5,this.escena.add(y),y})},x=this.modelo.focos,p=([M,E,T],_=1)=>[M+Math.sign(M)*.025,E,T*_],g=M=>x[M].flatMap(E=>E[2]?[p(E),p(E,-1)]:[p(E)]);m("baja",14674687,1,g("baja")),m("alta",15266047,1.25,g("alta")),m("dia",16777215,.45,g("dia")),m("niebla",16772552,.7,g("niebla")),m("freno",16719894,.85,g("freno")),m("tercera",16719894,.45,g("tercera")),m("cola",16719894,.4,g("cola")),m("reversa",16777215,.6,g("reversa")),m("giroDer",16747024,.65,x.giro.map(M=>p(M))),m("giroIzq",16747024,.65,x.giro.map(M=>p(M,-1)));for(let M of[...this.halos.freno.slice(2),...this.halos.tercera,...this.halos.reversa])this.modelo.puertas.maletera.nodo.attach(M);let v=(M,E,T,_,w)=>{var S,A;let y=new jr(T,0,14,_,1,1.3);y.position.set(2,.87,M*.66),y.target.position.set(w,0,M*.8),this.escena.add(y,y.target),((A=(S=this.lampara)[E])!=null?A:S[E]=[]).push(y)};for(let M of[1,-1])v(M,"baja",15331839,.62,4.4),v(M,"alta",15331839,.5,7.5);let b=(M,E,T)=>{var w,y;let _=new ra(E,0,4,1.8);_.position.set(...T),this.escena.add(_),((y=(w=this.lampara)[M])!=null?y:w[M]=[]).push(_)};b("freno",16719888,[-2.75,.8,0]),b("reversa",16777215,[-2.7,.7,0]),b("giroDer",16747024,[2.6,.55,1.15]),b("giroDer",16747024,[-2.65,.6,1.15]),b("giroIzq",16747024,[2.6,.55,-1.15]),b("giroIzq",16747024,[-2.65,.6,-1.15]);for(let M of[1,-1]){let E=new De(.05,.95,4.2,40,1,!0);E.translate(0,-2.1,0),E.rotateZ(Math.PI/2);let T=new _i({transparent:!0,depthWrite:!1,blending:to,side:Ze,uniforms:{fuerza:{value:0}},vertexShader:"varying float d;varying vec3 n;varying vec3 v;void main(){d=position.x/4.2;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float fuerza;varying float d;varying vec3 n;varying vec3 v;void main(){float a=pow(1.-clamp(d,0.,1.),2.2)*pow(abs(dot(n,v)),1.6);gl_FragColor=vec4(vec3(.82,.9,1.)*a*fuerza,a*fuerza);}"}),_=new Nt(E,T);_.position.set(1.93,.88,M*.7),_.rotation.set(0,M*-.03,-.055),_.renderOrder=4,_.visible=!1,this.haces.push(_),this.escena.add(_)}}actualizar(t){this.ultimo=t;let e={...t,...this.muestra};for(let c of hh)this.meta[c]=e[c]===!0?1:0;let n=e.emergencia===!0,s=this.quiere;this.giro={izq:n||e.direccional==="Izquierda",der:n||e.direccional==="Derecha"};let r=e.luz_baja===!0,o=e.luz_alta===!0,a=e.luz_posicion===!0,l=e.freno===!0;if(s.baja=r?1:0,s.alta=o?1:0,s.dia=e.luz_dia===!0?1:0,s.posicion=a||r||e.luz_dia===!0?1:0,s.niebla=e.luz_niebla===!0?1:0,s.cola=a||r?1:0,s.freno=l?1:a||r?.36:0,s.tercera=l?1:0,s.reversa=e.marcha==="R"?1:0,this.km=typeof e.velocidad=="number"?e.velocidad*(e.marcha==="R"?-1:1):0,this.modelo.cinturon.visible=e.cinturon_suelto!==!0,this.metaGuia=typeof e.volante=="number"?Math.max(-.6,Math.min(.6,e.volante*Math.PI/180/14.8)):0,this.fija){let c=hh.map(h=>this.meta[h]).join("");c!==this.vestido&&(this.vestido=c,this.vestir(null)),this.auto&&!this.pausaAuto&&this.seguirSolo(e)}this.pintar()}mostrar(t,e){var n;clearTimeout(this.reloj),this.muestra={[t]:(n={direccional:"Izquierda",marcha:"R"}[t])!=null?n:this.ultimo[t]!==!0},this.actualizar(this.ultimo),this.reloj=window.setTimeout(()=>{this.muestra={},this.actualizar(this.ultimo),e()},2200)}color(t){this.modelo.pintura.color.set(t),this.modelo.pintura.metalness=/^#(f|e)/i.test(t)?0:.35,this.pintar()}resaltar(t){this.vestir(t),this.pintar()}vestir(t){for(let[e,n]of Object.entries(this.modelo.puertas))n.nodo.traverse(s=>{var r,o;s instanceof Nt&&(s.material===this.modelo.pintura||s.userData.suya)&&((o=(r=s.userData).suya)!=null||(r.suya=s.material),s.material=e===t?this.tono():this.fija&&this.meta[e]?this.alarma():s.userData.suya)})}elegida=null;tono(){var e;let t=(e=this.elegida)!=null?e:this.elegida=this.modelo.pintura.clone();return t.color.copy(this.modelo.pintura.color),t.emissive.set(3114712),t.emissiveIntensity=.16,t}roja=null;alarma(){var e;let t=(e=this.roja)!=null?e:this.roja=this.modelo.pintura.clone();return t.color.set(14168619),t.metalness=0,t.emissive.set(16722460),t.emissiveIntensity=.22,t}fija;auto=!1;actual="inicio";peso=0;vuelta=0;espera=null;seguir(t){clearTimeout(this.vuelta),clearTimeout(this.regreso),this.pausaAuto=!1,this.espera=null,this.auto=t==="auto",this.peso=0,t==="auto"?this.seguirSolo(this.ultimo,!0):this.ir(t)}ir(t){this.actual=t,this.vista(t)}seguirSolo(t,e=!1){let{vista:n,peso:s}=vf(t);if(n===this.espera&&!e)return;if(clearTimeout(this.vuelta),this.espera=null,n===this.actual){this.peso=s;return}let r=()=>{this.espera=null,this.peso=s,this.ir(n)};e||s>this.peso||s===2&&this.peso===2?r():(this.espera=n,this.vuelta=window.setTimeout(r,2500))}lugar(t){let[e,n,s]=Mf[t],r=t==="arriba"?s:s*1.3,o=e*Math.PI/180,a=n*Math.PI/180;return new F(Math.cos(o)*Math.cos(a)*r,Math.sin(a)*r,-Math.sin(o)*Math.cos(a)*r).add(new F(...Sa(t)))}campo(t){let e=this.render.domElement,n=e.clientWidth/(e.clientHeight||1)||1;return t==="arriba"?2*Math.atan(Math.max(3.9,2.25/n)/13.3)*180/Math.PI:n<1.35?Math.min(46,26*(1.35/n)):26}vista(t){this.actual=t;let e=this.control.target,n=new Yi().setFromVector3(this.camara.position.clone().sub(e)),s=new Yi().setFromVector3(this.lugar(t).sub(new F(...Sa(t))));s.theta=n.theta+Math.atan2(Math.sin(s.theta-n.theta),Math.cos(s.theta-n.theta)),this.viaje={de:n,a:s,t:l0()?0:1,desde:e.clone(),hasta:new F(...Sa(t)),campo:[this.camara.fov,this.campo(t)]},this.pintar()}acercar(t){let e=this.control.target,n=this.camara.position.clone().sub(e);n.setLength(Math.min(14,Math.max(4.5,n.length()*t))),this.camara.position.copy(e).add(n),this.control.update(),this.pintar()}rayo=new aa;get cenital(){let t=this.camara.position;return t.y>4*Math.hypot(t.x,t.z)}tocada(t){let e=this.render.domElement.getBoundingClientRect();this.rayo.setFromCamera(new lt((t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2),this.camara);let n=this.rayo.intersectObject(this.modelo.raiz,!0).find(s=>s.object.visible);if(!n)return this.zona();for(let s=n.object;s;s=s.parent){if(s instanceof Nt){let r=Object.entries(this.modelo.luces).find(([,o])=>o===s.material);if(r)return Ev[r[0]];if(s.material===this.modelo.mica)return n.point.x>2?"luz_alta":"luz_baja"}if(s.name==="interior")return"cinturon_suelto";if(s.name==="maletera"||/^(puerta|rueda)_/.test(s.name))return s.name}return this.zona()}zona(){let t=this.cenital?this.rayo.ray.intersectPlane(new qn(new F(0,1,0),-1),new F):null;if(!t)return null;let e=Math.abs(t.z);return t.x<-1.9&&t.x>-3.2&&e<.8?"maletera":e<.5||e>2||t.x>1.1||t.x<-1.6?null:`puerta_${t.x>-.4?"d":"t"}${t.z<0?"i":"d"}`}frente(t){let e=t.getWorldPosition(new F),n=new F(Math.sign(e.x),0,Math.sign(e.z)*(Math.abs(e.z)>.3?.45:0)).normalize(),s=this.camara.position.clone().sub(e).normalize();return Math.max(n.dot(s),.62*je.smoothstep(s.y,.8,.97))}pintar=()=>{!this.pedido&&!this.suelto&&!this.dormido&&this.aLaVista&&(this.pedido=requestAnimationFrame(this.cuadro))};cuadro=t=>{var m,x;if(this.pedido=0,this.fija&&!this.viaje&&this.antes&&t-this.antes<30){this.pintar();return}let e=Math.min(.05,this.antes?(t-this.antes)/1e3:.016),n=!l0(),s=!1;for(let p of hh){let g=this.modelo.puertas[p],v=this.meta[p]-this.abre[p];Math.abs(v)>5e-4&&(this.abre[p]=n||Math.abs(v)<.003?this.meta[p]:this.abre[p]+v*(1-Math.exp(-e*8)),s=!0,this.render.shadowMap.needsUpdate=!0),g.nodo.rotation[g.eje]=g.abierta*this.abre[p]}let r=t/1e3%.72<.38;this.quiere.giroIzq=this.giro.izq&&r?1:0,this.quiere.giroDer=this.giro.der&&r?1:0,(this.giro.izq||this.giro.der)&&(s=!0);for(let[p,g]of Object.entries(this.modelo.luces)){let v=this.quiere[p]-this.brillo[p];Math.abs(v)>.004?(this.brillo[p]=this.brillo[p]+v*(1-Math.exp(-e*22)),s=!0):this.brillo[p]=this.quiere[p];let b=this.brillo[p];g.emissiveIntensity=b*g.userData.brillo;for(let M of(m=this.halos[p])!=null?m:[]){let E=b>.01?je.smoothstep(this.frente(M),.05,.75):0;M.material.opacity=b*E*(p==="cola"?.35:.8),M.visible=E>0}for(let M of(x=this.lampara[p])!=null?x:[])M.intensity=b*(M instanceof jr?p==="alta"?95:55:p==="freno"?4:p==="reversa"?3:1.6)}let o=Math.max(this.brillo.baja*.16,this.brillo.alta*.3);for(let p of this.haces)p.visible=o>.005,p.material.uniforms.fuerza.value=o;let a=1-.15*Math.max(this.brillo.baja,this.brillo.alta);Math.abs(a-this.ambiente)>.002&&(this.ambiente+=(a-this.ambiente)*(1-Math.exp(-e*6)),s=!0),this.escena.environmentIntensity=this.ambiente;let l=this.metaGuia-this.guia;Math.abs(l)>.002&&(this.guia+=n?l:l*(1-Math.exp(-e*10)),s=!0);for(let p of this.modelo.ruedas)p.parent.position.x>0&&(p.rotation.order="YXZ",p.rotation.y=this.guia);if(this.km&&(this.rueda-=this.km/3.6/Ta*e,!n)){for(let p of this.modelo.ruedas)p.rotation.z=this.rueda;s=!0}{let p=this.via.material,g=this.km?.55:.16,v=g-p.opacity;Math.abs(v)>.004&&(p.opacity+=v*(1-Math.exp(-e*3)),s=!0),this.km&&(p.map.offset.x=(p.map.offset.x+this.km/3.6*e/6)%1)}if(this.viaje){let p=this.viaje;p.t=Math.min(1,p.t+e/.9);let g=1-(1-p.t)**3,v=(b,M)=>b+(M-b)*g;this.camara.fov=v(...p.campo),this.camara.updateProjectionMatrix(),this.control.target.lerpVectors(p.desde,p.hasta,g),this.camara.position.setFromSpherical(new Yi(v(p.de.radius,p.a.radius),v(p.de.phi,p.a.phi),v(p.de.theta,p.a.theta))).add(this.control.target),p.t>=1?this.viaje=null:s=!0}this.control.update(),this.render.render(this.escena,this.camara),this.cuadros++;let c=this.render.domElement.clientWidth,h=this.render.domElement.clientHeight,u=new F,d=this.cenital,f=p=>(p.project(this.camara),[(p.x+1)/2*c,(1-p.y)/2*h]);for(let p of this.rotulos){let g=this.ultimo[p.parte],v=g===!0;if(p.nodo.hidden=!v&&!(d&&this.mensajes),p.nodo.hidden)continue;if(p.nodo.dataset.estado=v?"abierta":g===!1?"cerrada":"sin-dato",p.estado.textContent=this.mensajes?`${v?"Abierta":g===!1?"Cerrada":"Sin dato"}, ${this.mensajes[p.parte]}`:"",d){let[E,T]=f(u.copy(p.lado));p.nodo.style.transform=`translate(${E}px, ${T}px) translate(${p.lado.z<0?-100:0}%, -50%)`;continue}let[b,M]=f(p.en.getWorldPosition(u));p.nodo.style.transform=`translate(${b}px, ${M}px) translate(-50%, -50%)`}this.antes=s?t:0,s&&this.pintar()};cerrar(){var t;this.suelto=!0,clearTimeout(this.regreso),cancelAnimationFrame(this.pedido),clearTimeout(this.reloj),clearTimeout(this.vuelta),this.medir.disconnect(),this.ojo.disconnect(),this.control.dispose();for(let e of this.rotulos)e.nodo.remove();this.escena.traverse(e=>{e instanceof Nt&&e.geometry.dispose()}),(t=this.escena.environment)==null||t.dispose(),this.render.dispose()}};window.Carro3D=uh;})();
