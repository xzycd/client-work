(function(){"use strict";const di={ROTATE:0,DOLLY:1,PAN:2},Mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uu=0,Do=1,hu=2,Io=1,Uo=2,fi=3,wi=0,Ft=1,pi=2,Ei=0,dn=1,No=2,Fo=3,Oo=4,du=5,zi=100,fu=101,pu=102,mu=103,gu=104,vu=200,_u=201,yu=202,xu=203,ba=204,Sa=205,bu=206,Su=207,Mu=208,wu=209,Eu=210,Tu=211,Au=212,ku=213,Cu=214,Ma=0,wa=1,Ea=2,fn=3,Ta=4,Aa=5,ka=6,Ca=7,Bo=0,Ru=1,Pu=2,Ti=0,Lu=1,Du=2,Iu=3,Uu=4,Nu=5,Fu=6,zo=7,Vo=300,pn=301,mn=302,Ra=303,Pa=304,bs=306,Ss=1e3,Vi=1001,La=1002,Ht=1003,Ou=1004,Ms=1005,si=1006,Da=1007,Hi=1008,ai=1009,Ho=1010,Go=1011,Wn=1012,Ia=1013,Gi=1014,ri=1015,Xn=1016,Ua=1017,Na=1018,Kn=1020,jo=35902,Wo=1021,Xo=1022,Zt=1023,Yn=1026,qn=1027,Fa=1028,Oa=1029,Ko=1030,Ba=1031,za=1033,ws=33776,Es=33777,Ts=33778,As=33779,Va=35840,Ha=35841,Ga=35842,ja=35843,Wa=36196,Xa=37492,Ka=37496,Ya=37808,qa=37809,$a=37810,Za=37811,Ja=37812,Qa=37813,er=37814,tr=37815,ir=37816,nr=37817,sr=37818,ar=37819,rr=37820,or=37821,ks=36492,lr=36494,cr=36495,Yo=36283,ur=36284,hr=36285,dr=36286,Bu=3200,qo=3201,$o=0,zu=1,Ai="",Ot="srgb",gn="srgb-linear",Cs="linear",rt="srgb",vn=7680,Zo=519,Vu=512,Hu=513,Gu=514,Jo=515,ju=516,Wu=517,Xu=518,Ku=519,Qo=35044,el="300 es",mi=2e3,Rs=2001;class ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const $n=Math.PI/180,Zn=180/Math.PI;function Wi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function fr(n,e){return(n%e+e)%e}function Yu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qu(n,e,t){return n!==e?(t-n)/(e-n):0}function Jn(n,e,t){return(1-t)*n+t*e}function $u(n,e,t,i){return Jn(n,e,1-Math.exp(-t*i))}function Zu(n,e=1){return e-Math.abs(fr(n,e*2)-e)}function Ju(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function eh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function th(n,e){return n+Math.random()*(e-n)}function ih(n){return n*(.5-Math.random())}function nh(n){n!==void 0&&(tl=n);let e=tl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sh(n){return n*$n}function ah(n){return n*Zn}function rh(n){return(n&n-1)===0&&n!==0}function oh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ch(n,e,t,i,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),h=r((e+i)/2),d=a((e-i)/2),f=r((e-i)/2),m=a((i-e)/2),_=r((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*_,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*_,o*c);break;case"ZYZ":n.set(l*_,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qn={DEG2RAD:$n,RAD2DEG:Zn,generateUUID:Wi,clamp:Ke,euclideanModulo:fr,mapLinear:Yu,inverseLerp:qu,lerp:Jn,damp:$u,pingpong:Zu,smoothstep:Ju,smootherstep:Qu,randInt:eh,randFloat:th,randFloatSpread:ih,seededRandom:nh,degToRad:sh,radToDeg:ah,isPowerOfTwo:rh,ceilPowerOfTwo:oh,floorPowerOfTwo:lh,setQuaternionFromProperEuler:ch,normalize:Dt,denormalize:_n};class ee{constructor(e=0,t=0){ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=a[r+0],m=a[r+1],_=a[r+2],g=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==f||c!==m||h!==_){let p=1-o;const u=l*f+c*m+h*_+d*g,b=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const A=Math.sqrt(S),T=Math.atan2(A,u*b);p=Math.sin(p*T)/A,o=Math.sin(o*T)/A}const v=o*b;if(l=l*p+f*v,c=c*p+m*v,h=h*p+_*v,d=d*p+g*v,p===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[r],f=a[r+1],m=a[r+2],_=a[r+3];return e[t]=o*_+h*d+l*m-c*f,e[t+1]=l*_+h*f+c*d-o*m,e[t+2]=c*_+h*m+o*f-l*d,e[t+3]=h*_-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(a/2),f=l(i/2),m=l(s/2),_=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"YZX":this._x=f*h*d+c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d-f*m*_;break;case"XZY":this._x=f*h*d-c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=i+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(i>o&&i>d){const m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-i-d);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-i-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+i*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*r+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),h=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pr.copy(this).projectOnVector(e),this.sub(pr)}reflect(e){return this.sub(pr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pr=new P,il=new Xi;class Ye{constructor(e,t,i,s,a,r,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],m=i[5],_=i[8],g=s[0],p=s[3],u=s[6],b=s[1],S=s[4],v=s[7],A=s[2],T=s[5],C=s[8];return a[0]=r*g+o*b+l*A,a[3]=r*p+o*S+l*T,a[6]=r*u+o*v+l*C,a[1]=c*g+h*b+d*A,a[4]=c*p+h*S+d*T,a[7]=c*u+h*v+d*C,a[2]=f*g+m*b+_*A,a[5]=f*p+m*S+_*T,a[8]=f*u+m*v+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,f=o*l-h*a,m=c*a-r*l,_=t*d+i*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(s*c-h*i)*g,e[2]=(o*i-s*r)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*a-o*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(r*t-i*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mr.makeScale(e,t)),this}rotate(e){return this.premultiply(mr.makeRotation(-e)),this}translate(e,t){return this.premultiply(mr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const mr=new Ye;function nl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ps(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uh(){const n=Ps("canvas");return n.style.display="block",n}const sl={};function yn(n){n in sl||(sl[n]=!0,console.warn(n))}function hh(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function dh(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fh(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const al=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){const n={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===rt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===rt&&(s.r=xn(s.r),s.g=xn(s.g),s.b=xn(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Cs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return yn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return yn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gn]:{primaries:e,whitePoint:i,transfer:Cs,toXYZ:al,fromXYZ:rl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:al,fromXYZ:rl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}const it=ph();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bn;class mh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bn===void 0&&(bn=Ps("canvas")),bn.width=e.width,bn.height=e.height;const s=bn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=bn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ps("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=gi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gh=0;class gr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(vr(s[r].image)):a.push(vr(s[r]))}else a=vr(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function vr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vh=0;const _r=new P;class Ct extends ji{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,i=Vi,s=Vi,a=si,r=Hi,o=Zt,l=ai,c=Ct.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Wi(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null,Ct.DEFAULT_MAPPING=Vo,Ct.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],_=l[9],g=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(m+1)/2,A=(u+1)/2,T=(h+f)/4,C=(d+g)/4,L=(_+p)/4;return S>v&&S>A?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=T/i,a=C/i):v>A?v<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),i=T/s,a=L/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=C/a,s=L/a),this.set(i,s,a,t),this}let b=Math.sqrt((p-_)*(p-_)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-_)/b,this.y=(d-g)/b,this.z=(f-h)/b,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _h extends ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:i.depth},a=new Ct(s);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends _h{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ol extends Ct{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yh extends Ct{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Jt):Jt.fromBufferAttribute(a,r),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ls.copy(i.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Ds.subVectors(this.max,es),Sn.subVectors(e.a,es),Mn.subVectors(e.b,es),wn.subVectors(e.c,es),ki.subVectors(Mn,Sn),Ci.subVectors(wn,Mn),Yi.subVectors(Sn,wn);let t=[0,-ki.z,ki.y,0,-Ci.z,Ci.y,0,-Yi.z,Yi.y,ki.z,0,-ki.x,Ci.z,0,-Ci.x,Yi.z,0,-Yi.x,-ki.y,ki.x,0,-Ci.y,Ci.x,0,-Yi.y,Yi.x,0];return!yr(t,Sn,Mn,wn,Ds)||(t=[1,0,0,0,1,0,0,0,1],!yr(t,Sn,Mn,wn,Ds))?!1:(Is.crossVectors(ki,Ci),t=[Is.x,Is.y,Is.z],yr(t,Sn,Mn,wn,Ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vi=[new P,new P,new P,new P,new P,new P,new P,new P],Jt=new P,Ls=new oi,Sn=new P,Mn=new P,wn=new P,ki=new P,Ci=new P,Yi=new P,es=new P,Ds=new P,Is=new P,qi=new P;function yr(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){qi.fromArray(n,a);const o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=i.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xh=new oi,ts=new P,xr=new P;class is{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xh.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);const t=ts.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ts,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(xr)),this.expandByPoint(ts.copy(e.center).sub(xr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new P,br=new P,Us=new P,Ri=new P,Sr=new P,Ns=new P,Mr=new P;class wr{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){br.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(br);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Us),o=Ri.dot(this.direction),l=-Ri.dot(Us),c=Ri.lengthSq(),h=Math.abs(1-r*r);let d,f,m,_;if(h>0)if(d=r*l-o,f=r*o-l,_=a*h,d>=0)if(f>=-_)if(f<=_){const g=1/h;d*=g,f*=g,m=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-a,-l),a),m=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(br).addScaledVector(Us,f),m}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),s=_i.dot(_i)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,s,a){Sr.subVectors(t,e),Ns.subVectors(i,e),Mr.crossVectors(Sr,Ns);let r=this.direction.dot(Mr),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ri.subVectors(this.origin,e);const l=o*this.direction.dot(Ns.crossVectors(Ri,Ns));if(l<0)return null;const c=o*this.direction.dot(Sr.cross(Ri));if(c<0||l+c>r)return null;const h=-o*Ri.dot(Mr);return h<0?null:this.at(h/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,s,a,r,o,l,c,h,d,f,m,_,g,p){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,h,d,f,m,_,g,p)}set(e,t,i,s,a,r,o,l,c,h,d,f,m,_,g,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=_,u[11]=g,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/En.setFromMatrixColumn(e,0).length(),a=1/En.setFromMatrixColumn(e,1).length(),r=1/En.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const f=r*h,m=r*d,_=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=_+m*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*h,m=l*d,_=c*h,g=c*d;t[0]=f+g*o,t[4]=_*o-m,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=m*o-_,t[6]=g+f*o,t[10]=r*l}else if(e.order==="ZXY"){const f=l*h,m=l*d,_=c*h,g=c*d;t[0]=f-g*o,t[4]=-r*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=r*h,t[9]=g-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const f=r*h,m=r*d,_=o*h,g=o*d;t[0]=l*h,t[4]=_*c-m,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,m=r*c,_=o*l,g=o*c;t[0]=l*h,t[4]=g-f*d,t[8]=_*d+m,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+_,t[10]=f-g*d}else if(e.order==="XZY"){const f=r*l,m=r*c,_=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+g,t[5]=r*h,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bh,e,Sh)}lookAt(e,t,i){const s=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Pi.crossVectors(i,Gt),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Pi.crossVectors(i,Gt)),Pi.normalize(),Fs.crossVectors(Gt,Pi),s[0]=Pi.x,s[4]=Fs.x,s[8]=Gt.x,s[1]=Pi.y,s[5]=Fs.y,s[9]=Gt.y,s[2]=Pi.z,s[6]=Fs.z,s[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],u=i[14],b=i[3],S=i[7],v=i[11],A=i[15],T=s[0],C=s[4],L=s[8],M=s[12],x=s[1],R=s[5],I=s[9],F=s[13],G=s[2],X=s[6],B=s[10],J=s[14],H=s[3],se=s[7],he=s[11],_e=s[15];return a[0]=r*T+o*x+l*G+c*H,a[4]=r*C+o*R+l*X+c*se,a[8]=r*L+o*I+l*B+c*he,a[12]=r*M+o*F+l*J+c*_e,a[1]=h*T+d*x+f*G+m*H,a[5]=h*C+d*R+f*X+m*se,a[9]=h*L+d*I+f*B+m*he,a[13]=h*M+d*F+f*J+m*_e,a[2]=_*T+g*x+p*G+u*H,a[6]=_*C+g*R+p*X+u*se,a[10]=_*L+g*I+p*B+u*he,a[14]=_*M+g*F+p*J+u*_e,a[3]=b*T+S*x+v*G+A*H,a[7]=b*C+S*R+v*X+A*se,a[11]=b*L+S*I+v*B+A*he,a[15]=b*M+S*F+v*J+A*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],_=e[3],g=e[7],p=e[11],u=e[15];return _*(+a*l*d-s*c*d-a*o*f+i*c*f+s*o*m-i*l*m)+g*(+t*l*m-t*c*f+a*r*f-s*r*m+s*c*h-a*l*h)+p*(+t*c*d-t*o*m-a*r*d+i*r*m+a*o*h-i*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*r*d-i*r*f+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],_=e[12],g=e[13],p=e[14],u=e[15],b=d*p*c-g*f*c+g*l*m-o*p*m-d*l*u+o*f*u,S=_*f*c-h*p*c-_*l*m+r*p*m+h*l*u-r*f*u,v=h*g*c-_*d*c+_*o*m-r*g*m-h*o*u+r*d*u,A=_*d*l-h*g*l-_*o*f+r*g*f+h*o*p-r*d*p,T=t*b+i*S+s*v+a*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=b*C,e[1]=(g*f*a-d*p*a-g*s*m+i*p*m+d*s*u-i*f*u)*C,e[2]=(o*p*a-g*l*a+g*s*c-i*p*c-o*s*u+i*l*u)*C,e[3]=(d*l*a-o*f*a-d*s*c+i*f*c+o*s*m-i*l*m)*C,e[4]=S*C,e[5]=(h*p*a-_*f*a+_*s*m-t*p*m-h*s*u+t*f*u)*C,e[6]=(_*l*a-r*p*a-_*s*c+t*p*c+r*s*u-t*l*u)*C,e[7]=(r*f*a-h*l*a+h*s*c-t*f*c-r*s*m+t*l*m)*C,e[8]=v*C,e[9]=(_*d*a-h*g*a-_*i*m+t*g*m+h*i*u-t*d*u)*C,e[10]=(r*g*a-_*o*a+_*i*c-t*g*c-r*i*u+t*o*u)*C,e[11]=(h*o*a-r*d*a-h*i*c+t*d*c+r*i*m-t*o*m)*C,e[12]=A*C,e[13]=(h*g*s-_*d*s+_*i*f-t*g*f-h*i*p+t*d*p)*C,e[14]=(_*o*s-r*g*s-_*i*l+t*g*l+r*i*p-t*o*p)*C,e[15]=(r*d*s-h*o*s+h*i*l-t*d*l-r*i*f+t*o*f)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,f=a*c,m=a*h,_=a*d,g=r*h,p=r*d,u=o*d,b=l*c,S=l*h,v=l*d,A=i.x,T=i.y,C=i.z;return s[0]=(1-(g+u))*A,s[1]=(m+v)*A,s[2]=(_-S)*A,s[3]=0,s[4]=(m-v)*T,s[5]=(1-(f+u))*T,s[6]=(p+b)*T,s[7]=0,s[8]=(_+S)*C,s[9]=(p-b)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=En.set(s[0],s[1],s[2]).length();const r=En.set(s[4],s[5],s[6]).length(),o=En.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Qt.copy(this);const c=1/a,h=1/r,d=1/o;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=d,Qt.elements[9]*=d,Qt.elements[10]*=d,t.setFromRotationMatrix(Qt),i.x=a,i.y=r,i.z=o,this}makePerspective(e,t,i,s,a,r,o=mi){const l=this.elements,c=2*a/(t-e),h=2*a/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,_;if(o===mi)m=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Rs)m=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=mi){const l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(r-a),f=(t+e)*c,m=(i+s)*h;let _,g;if(o===mi)_=(r+a)*d,g=-2*d;else if(o===Rs)_=a*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const En=new P,Qt=new ct,bh=new P(0,0,0),Sh=new P(1,1,1),Pi=new P,Fs=new P,Gt=new P,ll=new ct,cl=new Xi;class li{constructor(e=0,t=0,i=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Er{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mh=0;const ul=new P,Tn=new Xi,yi=new ct,Os=new P,ns=new P,wh=new P,Eh=new Xi,hl=new P(1,0,0),dl=new P(0,1,0),fl=new P(0,0,1),pl={type:"added"},Th={type:"removed"},An={type:"childadded",child:null},Tr={type:"childremoved",child:null};class xt extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new P,t=new li,i=new Xi,s=new P(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ye}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tn.setFromAxisAngle(e,t),this.quaternion.multiply(Tn),this}rotateOnWorldAxis(e,t){return Tn.setFromAxisAngle(e,t),this.quaternion.premultiply(Tn),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Os.copy(e):Os.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(ns,Os,this.up):yi.lookAt(Os,ns,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Tn.setFromRotationMatrix(yi),this.quaternion.premultiply(Tn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),An.child=e,this.dispatchEvent(An),An.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Th),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),An.child=e,this.dispatchEvent(An),An.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,wh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Eh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),f=r(e.skeletons),m=r(e.animations),_=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}xt.DEFAULT_UP=new P(0,1,0),xt.DEFAULT_MATRIX_AUTO_UPDATE=!0,xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new P,xi=new P,Ar=new P,bi=new P,kn=new P,Cn=new P,ml=new P,kr=new P,Cr=new P,Rr=new P,Pr=new mt,Lr=new mt,Dr=new mt;class ti{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ei.subVectors(s,t),xi.subVectors(i,t),Ar.subVectors(e,t);const r=ei.dot(ei),o=ei.dot(xi),l=ei.dot(Ar),c=xi.dot(xi),h=xi.dot(Ar),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const f=1/d,m=(c*l-o*h)*f,_=(r*h-o*l)*f;return a.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bi.x),l.addScaledVector(r,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Pr.setScalar(0),Lr.setScalar(0),Dr.setScalar(0),Pr.fromBufferAttribute(e,t),Lr.fromBufferAttribute(e,i),Dr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Pr,a.x),r.addScaledVector(Lr,a.y),r.addScaledVector(Dr,a.z),r}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),xi.subVectors(e,t),ei.cross(xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),ei.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;kn.subVectors(s,i),Cn.subVectors(a,i),kr.subVectors(e,i);const l=kn.dot(kr),c=Cn.dot(kr);if(l<=0&&c<=0)return t.copy(i);Cr.subVectors(e,s);const h=kn.dot(Cr),d=Cn.dot(Cr);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(kn,r);Rr.subVectors(e,a);const m=kn.dot(Rr),_=Cn.dot(Rr);if(_>=0&&m<=_)return t.copy(a);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Cn,o);const p=h*_-m*d;if(p<=0&&d-h>=0&&m-_>=0)return ml.subVectors(a,s),o=(d-h)/(d-h+(m-_)),t.copy(s).addScaledVector(ml,o);const u=1/(p+g+f);return r=g*u,o=f*u,t.copy(i).addScaledVector(kn,r).addScaledVector(Cn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Ir(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=fr(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Ir(r,a,e+1/3),this.g=Ir(r,a,e),this.b=Ir(r,a,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const i=gl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return it.workingToColorSpace(Rt.copy(this),e),Math.round(Ke(Rt.r*255,0,255))*65536+Math.round(Ke(Rt.g*255,0,255))*256+Math.round(Ke(Rt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Rt.copy(this),t);const i=Rt.r,s=Rt.g,a=Rt.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Ot){it.workingToColorSpace(Rt.copy(this),e);const t=Rt.r,i=Rt.g,s=Rt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Bs);const i=Jn(Li.h,Bs.h,t),s=Jn(Li.s,Bs.s,t),a=Jn(Li.l,Bs.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new et;et.NAMES=gl;let Ah=0;class ss extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=dn,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Sa,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=fn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vn,this.stencilZFail=vn,this.stencilZPass=vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dn&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ba&&(i.blendSrc=this.blendSrc),this.blendDst!==Sa&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ur extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new P,zs=new ee;let kh=0;class ii{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qo,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array),a=Dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qo&&(e.usage=this.usage),e}}class vl extends ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _l extends ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gt extends ii{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ch=0;const Kt=new ct,Nr=new xt,Rn=new P,jt=new oi,as=new oi,Tt=new P;class Bt extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nl(e)?_l:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ye().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,i){return Kt.makeTranslation(e,t,i),this.applyMatrix4(Kt),this}scale(e,t,i){return Kt.makeScale(e,t,i),this.applyMatrix4(Kt),this}lookAt(e){return Nr.lookAt(e),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rn).negate(),this.translate(Rn.x,Rn.y,Rn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];jt.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(jt.min,as.min),jt.expandByPoint(Tt),Tt.addVectors(jt.max,as.max),jt.expandByPoint(Tt)):(jt.expandByPoint(as.min),jt.expandByPoint(as.max))}jt.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Tt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Tt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tt.fromBufferAttribute(o,c),l&&(Rn.fromBufferAttribute(e,c),Tt.add(Rn)),s=Math.max(s,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;const c=new P,h=new P,d=new P,f=new ee,m=new ee,_=new ee,g=new P,p=new P;function u(L,M,x){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,x),f.fromBufferAttribute(a,L),m.fromBufferAttribute(a,M),_.fromBufferAttribute(a,x),h.sub(c),d.sub(c),m.sub(f),_.sub(f);const R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(R),o[L].add(g),o[M].add(g),o[x].add(g),l[L].add(p),l[M].add(p),l[x].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,M=b.length;L<M;++L){const x=b[L],R=x.start,I=x.count;for(let F=R,G=R+I;F<G;F+=3)u(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new P,v=new P,A=new P,T=new P;function C(L){A.fromBufferAttribute(s,L),T.copy(A);const M=o[L];S.copy(M),S.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(T,M);const R=v.dot(l[L])<0?-1:1;r.setXYZW(L,S.x,S.y,S.z,R)}for(let L=0,M=b.length;L<M;++L){const x=b[L],R=x.start,I=x.count;for(let F=R,G=R+I;F<G;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new P,a=new P,r=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,p),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let m=0,_=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*h;for(let u=0;u<h;u++)f[_++]=c[m++]}return new ii(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],d=a[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yl=new ct,$i=new wr,Vs=new is,xl=new P,Hs=new P,Gs=new P,js=new P,Fr=new P,Ws=new P,bl=new P,Xs=new P;class At extends xt{constructor(e=new Bt,t=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Ws.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Fr.fromBufferAttribute(d,e),r?Ws.addScaledVector(Fr,h):Ws.addScaledVector(Fr.sub(t),h))}t.add(Ws)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(a),$i.copy(e.ray).recast(e.near),!(Vs.containsPoint($i.origin)===!1&&($i.intersectSphere(Vs,xl)===null||$i.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(yl.copy(a).invert(),$i.copy(e.ray).applyMatrix4(yl),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,g=f.length;_<g;_++){const p=f[_],u=r[p.materialIndex],b=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=b,A=S;v<A;v+=3){const T=o.getX(v),C=o.getX(v+1),L=o.getX(v+2);s=Ks(this,u,e,i,c,h,d,T,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,u=g;p<u;p+=3){const b=o.getX(p),S=o.getX(p+1),v=o.getX(p+2);s=Ks(this,r,e,i,c,h,d,b,S,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,g=f.length;_<g;_++){const p=f[_],u=r[p.materialIndex],b=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=b,A=S;v<A;v+=3){const T=v,C=v+1,L=v+2;s=Ks(this,u,e,i,c,h,d,T,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=_,u=g;p<u;p+=3){const b=p,S=p+1,v=p+2;s=Ks(this,r,e,i,c,h,d,b,S,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Rh(n,e,t,i,s,a,r,o){let l;if(e.side===Ft?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===wi,o),l===null)return null;Xs.copy(o),Xs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Xs);return c<t.near||c>t.far?null:{distance:c,point:Xs.clone(),object:n}}function Ks(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,Hs),n.getVertexPosition(l,Gs),n.getVertexPosition(c,js);const h=Rh(n,e,t,i,Hs,Gs,js,bl);if(h){const d=new P;ti.getBarycoord(bl,Hs,Gs,js,d),s&&(h.uv=ti.getInterpolatedAttribute(s,o,l,c,d,new ee)),a&&(h.uv1=ti.getInterpolatedAttribute(a,o,l,c,d,new ee)),r&&(h.normal=ti.getInterpolatedAttribute(r,o,l,c,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};ti.getNormal(Hs,Gs,js,f.normal),h.face=f,h.barycoord=d}return h}class Di extends Bt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,i,t,e,r,a,0),_("z","y","x",1,-1,i,t,-e,r,a,1),_("x","z","y",1,1,e,i,t,s,r,2),_("x","z","y",1,-1,e,i,-t,s,r,3),_("x","y","z",1,-1,e,t,i,s,a,4),_("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2));function _(g,p,u,b,S,v,A,T,C,L,M){const x=v/C,R=A/L,I=v/2,F=A/2,G=T/2,X=C+1,B=L+1;let J=0,H=0;const se=new P;for(let he=0;he<B;he++){const _e=he*R-F;for(let ye=0;ye<X;ye++){const ze=ye*x-I;se[g]=ze*b,se[p]=_e*S,se[u]=G,c.push(se.x,se.y,se.z),se[g]=0,se[p]=0,se[u]=T>0?1:-1,h.push(se.x,se.y,se.z),d.push(ye/C),d.push(1-he/L),J+=1}}for(let he=0;he<L;he++)for(let _e=0;_e<C;_e++){const ye=f+_e+X*he,ze=f+_e+X*(he+1),j=f+(_e+1)+X*(he+1),ae=f+(_e+1)+X*he;l.push(ye,ze,ae),l.push(ze,j,ae),H+=6}o.addGroup(m,H,M),m+=H,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function It(n){const e={};for(let t=0;t<n.length;t++){const i=Pn(n[t]);for(const s in i)e[s]=i[s]}return e}function Ph(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sl(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Lh={clone:Pn,merge:It};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pn(e.uniforms),this.uniformsGroups=Ph(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ml extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new P,wl=new ee,El=new ee;class Yt extends Ml{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($n*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zn*2*Math.atan(Math.tan($n*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,wl,El),t.subVectors(El,wl)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($n*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ln=-90,Dn=1;class Uh extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yt(Ln,Dn,e,t);s.layers=this.layers,this.add(s);const a=new Yt(Ln,Dn,e,t);a.layers=this.layers,this.add(a);const r=new Yt(Ln,Dn,e,t);r.layers=this.layers,this.add(r);const o=new Yt(Ln,Dn,e,t);o.layers=this.layers,this.add(o);const l=new Yt(Ln,Dn,e,t);l.layers=this.layers,this.add(l);const c=new Yt(Ln,Dn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Tl extends Ct{constructor(e=[],t=pn,i,s,a,r,o,l,c,h){super(e,t,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nh extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),a=new Ii({name:"CubemapFromEquirect",uniforms:Pn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:Ei});a.uniforms.tEquirect.value=t;const r=new At(s,a),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=si),new Uh(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Zi extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fh={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),u=this._getHandJoint(c,g);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Oh extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bh extends Ct{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Ht,h=Ht,d,f){super(null,r,o,l,c,h,s,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al extends ii{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const In=new ct,kl=new ct,Ys=[],Cl=new oi,zh=new ct,rs=new At,os=new is;class qs extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Al(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,In),Cl.copy(e.boundingBox).applyMatrix4(In),this.boundingBox.union(Cl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,In),os.copy(e.boundingSphere).applyMatrix4(In),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(i),e.ray.intersectsSphere(os)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,In),kl.multiplyMatrices(i,In),rs.matrixWorld=kl,rs.raycast(e,Ys);for(let r=0,o=Ys.length;r<o;r++){const l=Ys[r];l.instanceId=a,l.object=this,t.push(l)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Al(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bh(new Float32Array(s*this.count),s,this.count,Fa,ri));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Br=new P,Vh=new P,Hh=new Ye;class Ni{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Br.subVectors(i,t).cross(Vh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Br),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hh.getNormalMatrix(e),s=this.coplanarPoint(Br).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new is,Gh=new ee(.5,.5),$s=new P;class zr{constructor(e=new Ni,t=new Ni,i=new Ni,s=new Ni,a=new Ni,r=new Ni){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi){const i=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],g=s[10],p=s[11],u=s[12],b=s[13],S=s[14],v=s[15];if(i[0].setComponents(l-a,f-c,p-m,v-u).normalize(),i[1].setComponents(l+a,f+c,p+m,v+u).normalize(),i[2].setComponents(l+r,f+h,p+_,v+b).normalize(),i[3].setComponents(l-r,f-h,p-_,v-b).normalize(),i[4].setComponents(l-o,f-d,p-g,v-S).normalize(),t===mi)i[5].setComponents(l+o,f+d,p+g,v+S).normalize();else if(t===Rs)i[5].setComponents(o,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=Gh.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if($s.x=s.normal.x>0?e.max.x:e.min.x,$s.y=s.normal.y>0?e.max.y:e.min.y,$s.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jh extends Ct{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rl extends Ct{constructor(e,t,i=Gi,s,a,r,o=Ht,l=Ht,c,h=Yn,d=1){if(h!==Yn&&h!==qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Un extends Bt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],f=[],m=[];let _=0;const g=[],p=i/2;let u=0;b(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(m,2));function b(){const v=new P,A=new P;let T=0;const C=(t-e)/i;for(let L=0;L<=a;L++){const M=[],x=L/a,R=x*(t-e)+e;for(let I=0;I<=s;I++){const F=I/s,G=F*l+o,X=Math.sin(G),B=Math.cos(G);A.x=R*X,A.y=-x*i+p,A.z=R*B,d.push(A.x,A.y,A.z),v.set(X,C,B).normalize(),f.push(v.x,v.y,v.z),m.push(F,1-x),M.push(_++)}g.push(M)}for(let L=0;L<s;L++)for(let M=0;M<a;M++){const x=g[M][L],R=g[M+1][L],I=g[M+1][L+1],F=g[M][L+1];(e>0||M!==0)&&(h.push(x,R,F),T+=3),(t>0||M!==a-1)&&(h.push(R,I,F),T+=3)}c.addGroup(u,T,0),u+=T}function S(v){const A=_,T=new ee,C=new P;let L=0;const M=v===!0?e:t,x=v===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*x,0),f.push(0,x,0),m.push(.5,.5),_++;const R=_;for(let I=0;I<=s;I++){const G=I/s*l+o,X=Math.cos(G),B=Math.sin(G);C.x=M*B,C.y=p*x,C.z=M*X,d.push(C.x,C.y,C.z),f.push(0,x,0),T.x=X*.5+.5,T.y=B*.5*x+.5,m.push(T.x,T.y),_++}for(let I=0;I<s;I++){const F=A+I,G=R+I;v===!0?h.push(G,G+1,F):h.push(G+1,G,F),L+=3}c.addGroup(u,L,v===!0?1:2),u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vr extends Un{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Vr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hr extends Bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),h(),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(a.slice(),3)),this.setAttribute("uv",new gt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new P,v=new P,A=new P;for(let T=0;T<t.length;T+=3)m(t[T+0],S),m(t[T+1],v),m(t[T+2],A),l(S,v,A,b)}function l(b,S,v,A){const T=A+1,C=[];for(let L=0;L<=T;L++){C[L]=[];const M=b.clone().lerp(v,L/T),x=S.clone().lerp(v,L/T),R=T-L;for(let I=0;I<=R;I++)I===0&&L===T?C[L][I]=M:C[L][I]=M.clone().lerp(x,I/R)}for(let L=0;L<T;L++)for(let M=0;M<2*(T-L)-1;M++){const x=Math.floor(M/2);M%2===0?(f(C[L][x+1]),f(C[L+1][x]),f(C[L][x])):(f(C[L][x+1]),f(C[L+1][x+1]),f(C[L+1][x]))}}function c(b){const S=new P;for(let v=0;v<a.length;v+=3)S.x=a[v+0],S.y=a[v+1],S.z=a[v+2],S.normalize().multiplyScalar(b),a[v+0]=S.x,a[v+1]=S.y,a[v+2]=S.z}function h(){const b=new P;for(let S=0;S<a.length;S+=3){b.x=a[S+0],b.y=a[S+1],b.z=a[S+2];const v=p(b)/2/Math.PI+.5,A=u(b)/Math.PI+.5;r.push(v,1-A)}_(),d()}function d(){for(let b=0;b<r.length;b+=6){const S=r[b+0],v=r[b+2],A=r[b+4],T=Math.max(S,v,A),C=Math.min(S,v,A);T>.9&&C<.1&&(S<.2&&(r[b+0]+=1),v<.2&&(r[b+2]+=1),A<.2&&(r[b+4]+=1))}}function f(b){a.push(b.x,b.y,b.z)}function m(b,S){const v=b*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function _(){const b=new P,S=new P,v=new P,A=new P,T=new ee,C=new ee,L=new ee;for(let M=0,x=0;M<a.length;M+=9,x+=6){b.set(a[M+0],a[M+1],a[M+2]),S.set(a[M+3],a[M+4],a[M+5]),v.set(a[M+6],a[M+7],a[M+8]),T.set(r[x+0],r[x+1]),C.set(r[x+2],r[x+3]),L.set(r[x+4],r[x+5]),A.copy(b).add(S).add(v).divideScalar(3);const R=p(A);g(T,x+0,b,R),g(C,x+2,S,R),g(L,x+4,v,R)}}function g(b,S,v,A){A<0&&b.x===1&&(r[S]=b.x-1),v.x===0&&v.z===0&&(r[S]=A/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.vertices,e.indices,e.radius,e.details)}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const h=i[s],f=i[s+1]-h,m=(r-h)/f;return(s+m)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new ee:new P);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,s=[],a=[],r=[],o=new P,l=new ct;for(let m=0;m<=e;m++){const _=m/e;s[m]=this.getTangentAt(_,new P)}a[0]=new P,r[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),r[m]=r[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ke(s[m-1].dot(s[m]),-1,1));a[m].applyMatrix4(l.makeRotationAxis(o,_))}r[m].crossVectors(s[m],a[m])}if(t===!0){let m=Math.acos(Ke(a[0].dot(a[e]),-1,1));m/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let _=1;_<=e;_++)a[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),r[_].crossVectors(s[_],a[_])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Gr extends ci{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wh extends Gr{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function jr(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,d){let f=(r-a)/c-(o-a)/(c+h)+(o-r)/h,m=(o-r)/h-(l-r)/(h+d)+(l-o)/d;f*=h,m*=h,s(r,o,f,m)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const Zs=new P,Wr=new jr,Xr=new jr,Kr=new jr;class Yr extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(Zs.subVectors(s[0],s[1]).add(s[0]),c=Zs);const d=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(Zs.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);g<1e-4&&(g=1),_<1e-4&&(_=g),p<1e-4&&(p=g),Wr.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,g,p),Xr.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,g,p),Kr.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,g,p)}else this.curveType==="catmullrom"&&(Wr.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Xr.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Kr.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Wr.calc(l),Xr.calc(l),Kr.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pl(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function Xh(n,e){const t=1-n;return t*t*e}function Kh(n,e){return 2*(1-n)*n*e}function Yh(n,e){return n*n*e}function ls(n,e,t,i){return Xh(n,e)+Kh(n,t)+Yh(n,i)}function qh(n,e){const t=1-n;return t*t*t*e}function $h(n,e){const t=1-n;return 3*t*t*n*e}function Zh(n,e){return 3*(1-n)*n*n*e}function Jh(n,e){return n*n*n*e}function cs(n,e,t,i,s){return qh(n,e)+$h(n,t)+Zh(n,i)+Jh(n,s)}class Ll extends ci{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(cs(e,s.x,a.x,r.x,o.x),cs(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qh extends ci{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(cs(e,s.x,a.x,r.x,o.x),cs(e,s.y,a.y,r.y,o.y),cs(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dl extends ci{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends ci{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Il extends ci{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(ls(e,s.x,a.x,r.x),ls(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends ci{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(ls(e,s.x,a.x,r.x),ls(e,s.y,a.y,r.y),ls(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ul extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Pl(o,l.x,c.x,h.x,d.x),Pl(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ee().fromArray(s))}return this}}var qr=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Yr,CubicBezierCurve:Ll,CubicBezierCurve3:Qh,EllipseCurve:Gr,LineCurve:Dl,LineCurve3:ed,QuadraticBezierCurve:Il,QuadraticBezierCurve3:td,SplineCurve:Ul});class id extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new qr[s.type]().fromJSON(s))}return this}}class Nl extends id{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Dl(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const a=new Il(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){const o=new Ll(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Ul(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,a,r,o,l),this}absellipse(e,t,i,s,a,r,o,l){const c=new Gr(e,t,i,s,a,r,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $r extends Nl{constructor(e){super(e),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Nl().fromJSON(s))}return this}}function nd(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let a=Fl(n,0,s,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=ld(n,e,a,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=t;f<s;f+=t){const m=n[f],_=n[f+1];m<o&&(o=m),_<l&&(l=_),m>h&&(h=m),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return us(a,r,t,o,l,c,0),r}function Fl(n,e,t,i,s){let a;if(s===yd(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=Vl(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=Vl(r/i|0,n[r],n[r+1],a);return a&&Nn(a,a.next)&&(fs(a),a=a.next),a}function Qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Nn(t,t.next)||vt(t.prev,t,t.next)===0)){if(fs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function us(n,e,t,i,s,a,r){if(!n)return;!r&&a&&fd(n,i,s,a);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(a?ad(n,i,s,a):sd(n)){e.push(l.i,n.i,c.i),fs(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=rd(Qi(n),e),us(n,e,t,i,s,a,2)):r===2&&od(n,e,t,i,s,a):us(Qi(n),e,t,i,s,a,1);break}}}function sd(n){const e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;const s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,a,r),d=Math.min(o,l,c),f=Math.max(s,a,r),m=Math.max(o,l,c);let _=i.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=m&&hs(s,o,a,l,r,c,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ad(n,e,t,i){const s=n.prev,a=n,r=n.next;if(vt(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,h=s.y,d=a.y,f=r.y,m=Math.min(o,l,c),_=Math.min(h,d,f),g=Math.max(o,l,c),p=Math.max(h,d,f),u=Zr(m,_,e,t,i),b=Zr(g,p,e,t,i);let S=n.prevZ,v=n.nextZ;for(;S&&S.z>=u&&v&&v.z<=b;){if(S.x>=m&&S.x<=g&&S.y>=_&&S.y<=p&&S!==s&&S!==r&&hs(o,h,l,d,c,f,S.x,S.y)&&vt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=m&&v.x<=g&&v.y>=_&&v.y<=p&&v!==s&&v!==r&&hs(o,h,l,d,c,f,v.x,v.y)&&vt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=u;){if(S.x>=m&&S.x<=g&&S.y>=_&&S.y<=p&&S!==s&&S!==r&&hs(o,h,l,d,c,f,S.x,S.y)&&vt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=b;){if(v.x>=m&&v.x<=g&&v.y>=_&&v.y<=p&&v!==s&&v!==r&&hs(o,h,l,d,c,f,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function rd(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Nn(i,s)&&Bl(i,t,t.next,s)&&ds(i,s)&&ds(s,i)&&(e.push(i.i,t.i,s.i),fs(t),fs(t.next),t=n=s),t=t.next}while(t!==n);return Qi(t)}function od(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&gd(r,o)){let l=zl(r,o);r=Qi(r,r.next),l=Qi(l,l.next),us(r,e,t,i,s,a,0),us(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function ld(n,e,t,i){const s=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,c=Fl(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(md(c))}s.sort(cd);for(let a=0;a<s.length;a++)t=ud(s[a],t);return t}function cd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function ud(n,e){const t=hd(n,e);if(!t)return e;const i=zl(t,n);return Qi(i,i.next),Qi(t,t.next)}function hd(n,e){let t=e;const i=n.x,s=n.y;let a=-1/0,r;if(Nn(n,t))return t;do{if(Nn(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===i))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ol(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);ds(t,n)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&dd(r,t)))&&(r=t,h=d)}t=t.next}while(t!==o);return r}function dd(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function fd(n,e,t,i){let s=n;do s.z===0&&(s.z=Zr(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pd(s)}function pd(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function Zr(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function md(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ol(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function hs(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&Ol(n,e,t,i,s,a,r,o)}function gd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vd(n,e)&&(ds(n,e)&&ds(e,n)&&_d(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||Nn(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Nn(n,e){return n.x===e.x&&n.y===e.y}function Bl(n,e,t,i){const s=Qs(vt(n,e,t)),a=Qs(vt(n,e,i)),r=Qs(vt(t,i,n)),o=Qs(vt(t,i,e));return!!(s!==a&&r!==o||s===0&&Js(n,t,e)||a===0&&Js(n,i,e)||r===0&&Js(t,n,i)||o===0&&Js(t,e,i))}function Js(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qs(n){return n>0?1:n<0?-1:0}function vd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Bl(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ds(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function _d(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zl(n,e){const t=Jr(n.i,n.x,n.y),i=Jr(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Vl(n,e,t,i){const s=Jr(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jr(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}class xd{static triangulate(e,t,i=2){return nd(e,t,i)}}class Fn{static area(e){const t=e.length;let i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return Fn.area(e)<0}static triangulateShape(e,t){const i=[],s=[],a=[];Hl(e),Gl(i,e);let r=e.length;t.forEach(Hl);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Gl(i,t[l]);const o=xd.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Hl(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gl(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ps extends Bt{constructor(e=new $r([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(a,2)),this.computeVertexNormals();function r(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const u=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:bd;let S,v=!1,A,T,C,L;u&&(S=u.getSpacedPoints(h),v=!0,f=!1,A=u.computeFrenetFrames(h,!1),T=new P,C=new P,L=new P),f||(p=0,m=0,_=0,g=0);const M=o.extractPoints(c);let x=M.shape;const R=M.holes;if(!Fn.isClockWise(x)){x=x.reverse();for(let E=0,ce=R.length;E<ce;E++){const te=R[E];Fn.isClockWise(te)&&(R[E]=te.reverse())}}function F(E){const te=10000000000000001e-36;let ue=E[0];for(let q=1;q<=E.length;q++){const be=q%E.length,re=E[be],Se=re.x-ue.x,We=re.y-ue.y,k=Se*Se+We*We,y=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(ue.x),Math.abs(ue.y)),O=te*y*y;if(k<=O){E.splice(be,1),q--;continue}ue=re}}F(x),R.forEach(F);const G=R.length,X=x;for(let E=0;E<G;E++){const ce=R[E];x=x.concat(ce)}function B(E,ce,te){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),E.clone().addScaledVector(ce,te)}const J=x.length;function H(E,ce,te){let ue,q,be;const re=E.x-ce.x,Se=E.y-ce.y,We=te.x-E.x,k=te.y-E.y,y=re*re+Se*Se,O=re*k-Se*We;if(Math.abs(O)>Number.EPSILON){const W=Math.sqrt(y),Z=Math.sqrt(We*We+k*k),K=ce.x-Se/W,Re=ce.y+re/W,fe=te.x-k/Z,Te=te.y+We/Z,Pe=((fe-K)*k-(Te-Re)*We)/(re*k-Se*We);ue=K+re*Pe-E.x,q=Re+Se*Pe-E.y;const Q=ue*ue+q*q;if(Q<=2)return new ee(ue,q);be=Math.sqrt(Q/2)}else{let W=!1;re>Number.EPSILON?We>Number.EPSILON&&(W=!0):re<-Number.EPSILON?We<-Number.EPSILON&&(W=!0):Math.sign(Se)===Math.sign(k)&&(W=!0),W?(ue=-Se,q=re,be=Math.sqrt(y)):(ue=re,q=Se,be=Math.sqrt(y/2))}return new ee(ue/be,q/be)}const se=[];for(let E=0,ce=X.length,te=ce-1,ue=E+1;E<ce;E++,te++,ue++)te===ce&&(te=0),ue===ce&&(ue=0),se[E]=H(X[E],X[te],X[ue]);const he=[];let _e,ye=se.concat();for(let E=0,ce=G;E<ce;E++){const te=R[E];_e=[];for(let ue=0,q=te.length,be=q-1,re=ue+1;ue<q;ue++,be++,re++)be===q&&(be=0),re===q&&(re=0),_e[ue]=H(te[ue],te[be],te[re]);he.push(_e),ye=ye.concat(_e)}let ze;if(p===0)ze=Fn.triangulateShape(X,R);else{const E=[],ce=[];for(let te=0;te<p;te++){const ue=te/p,q=m*Math.cos(ue*Math.PI/2),be=_*Math.sin(ue*Math.PI/2)+g;for(let re=0,Se=X.length;re<Se;re++){const We=B(X[re],se[re],be);He(We.x,We.y,-q),ue===0&&E.push(We)}for(let re=0,Se=G;re<Se;re++){const We=R[re];_e=he[re];const k=[];for(let y=0,O=We.length;y<O;y++){const W=B(We[y],_e[y],be);He(W.x,W.y,-q),ue===0&&k.push(W)}ue===0&&ce.push(k)}}ze=Fn.triangulateShape(E,ce)}const j=ze.length,ae=_+g;for(let E=0;E<J;E++){const ce=f?B(x[E],ye[E],ae):x[E];v?(C.copy(A.normals[0]).multiplyScalar(ce.x),T.copy(A.binormals[0]).multiplyScalar(ce.y),L.copy(S[0]).add(C).add(T),He(L.x,L.y,L.z)):He(ce.x,ce.y,0)}for(let E=1;E<=h;E++)for(let ce=0;ce<J;ce++){const te=f?B(x[ce],ye[ce],ae):x[ce];v?(C.copy(A.normals[E]).multiplyScalar(te.x),T.copy(A.binormals[E]).multiplyScalar(te.y),L.copy(S[E]).add(C).add(T),He(L.x,L.y,L.z)):He(te.x,te.y,d/h*E)}for(let E=p-1;E>=0;E--){const ce=E/p,te=m*Math.cos(ce*Math.PI/2),ue=_*Math.sin(ce*Math.PI/2)+g;for(let q=0,be=X.length;q<be;q++){const re=B(X[q],se[q],ue);He(re.x,re.y,d+te)}for(let q=0,be=R.length;q<be;q++){const re=R[q];_e=he[q];for(let Se=0,We=re.length;Se<We;Se++){const k=B(re[Se],_e[Se],ue);v?He(k.x,k.y+S[h-1].y,S[h-1].x+te):He(k.x,k.y,d+te)}}}xe(),de();function xe(){const E=s.length/3;if(f){let ce=0,te=J*ce;for(let ue=0;ue<j;ue++){const q=ze[ue];Le(q[2]+te,q[1]+te,q[0]+te)}ce=h+p*2,te=J*ce;for(let ue=0;ue<j;ue++){const q=ze[ue];Le(q[0]+te,q[1]+te,q[2]+te)}}else{for(let ce=0;ce<j;ce++){const te=ze[ce];Le(te[2],te[1],te[0])}for(let ce=0;ce<j;ce++){const te=ze[ce];Le(te[0]+J*h,te[1]+J*h,te[2]+J*h)}}i.addGroup(E,s.length/3-E,0)}function de(){const E=s.length/3;let ce=0;Ce(X,ce),ce+=X.length;for(let te=0,ue=R.length;te<ue;te++){const q=R[te];Ce(q,ce),ce+=q.length}i.addGroup(E,s.length/3-E,1)}function Ce(E,ce){let te=E.length;for(;--te>=0;){const ue=te;let q=te-1;q<0&&(q=E.length-1);for(let be=0,re=h+p*2;be<re;be++){const Se=J*be,We=J*(be+1),k=ce+ue+Se,y=ce+q+Se,O=ce+q+We,W=ce+ue+We;st(k,y,O,W)}}}function He(E,ce,te){l.push(E),l.push(ce),l.push(te)}function Le(E,ce,te){Je(E),Je(ce),Je(te);const ue=s.length/3,q=b.generateTopUV(i,s,ue-3,ue-2,ue-1);Ge(q[0]),Ge(q[1]),Ge(q[2])}function st(E,ce,te,ue){Je(E),Je(ce),Je(ue),Je(ce),Je(te),Je(ue);const q=s.length/3,be=b.generateSideWallUV(i,s,q-6,q-3,q-2,q-1);Ge(be[0]),Ge(be[1]),Ge(be[3]),Ge(be[1]),Ge(be[2]),Ge(be[3])}function Je(E){s.push(l[E*3+0]),s.push(l[E*3+1]),s.push(l[E*3+2])}function Ge(E){a.push(E.x),a.push(E.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Sd(t,i,e)}static fromJSON(e,t){const i=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qr[s.type]().fromJSON(s)),new ps(i,e.options)}}const bd={generateTopUV:function(n,e,t,i,s){const a=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ee(a,r),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(n,e,t,i,s,a){const r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],f=e[s*3],m=e[s*3+1],_=e[s*3+2],g=e[a*3],p=e[a*3+1],u=e[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ee(r,1-l),new ee(c,1-d),new ee(f,1-_),new ee(g,1-u)]:[new ee(o,1-l),new ee(h,1-d),new ee(m,1-_),new ee(p,1-u)]}};function Sd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ea extends Hr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ea(e.radius,e.detail)}}class ms extends Bt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/t,d=new P,f=new ee,m=new P,_=new P,g=new P;let p=0,u=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,u=e[b+1].y-e[b].y,m.x=u*1,m.y=-p,m.z=u*0,g.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:p=e[b+1].x-e[b].x,u=e[b+1].y-e[b].y,m.x=u*1,m.y=-p,m.z=u*0,_.copy(m),m.x+=g.x,m.y+=g.y,m.z+=g.z,m.normalize(),l.push(m.x,m.y,m.z),g.copy(_)}for(let b=0;b<=t;b++){const S=i+b*h*s,v=Math.sin(S),A=Math.cos(S);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*v,d.y=e[T].y,d.z=e[T].x*A,r.push(d.x,d.y,d.z),f.x=b/t,f.y=T/(e.length-1),o.push(f.x,f.y);const C=l[3*T+0]*v,L=l[3*T+1],M=l[3*T+0]*A;c.push(C,L,M)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){const v=S+b*e.length,A=v,T=v+e.length,C=v+e.length+1,L=v+1;a.push(A,T,L),a.push(C,L,T)}this.setIndex(a),this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(o,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.points,e.segments,e.phiStart,e.phiLength)}}class gs extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,m=[],_=[],g=[],p=[];for(let u=0;u<h;u++){const b=u*f-r;for(let S=0;S<c;S++){const v=S*d-a;_.push(v,-b,0),g.push(0,0,1),p.push(S/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){const S=b+c*u,v=b+c*(u+1),A=b+1+c*(u+1),T=b+1+c*u;m.push(S,v,T),m.push(v,A,T)}this.setIndex(m),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.widthSegments,e.heightSegments)}}class ta extends Bt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new P,f=new P,m=[],_=[],g=[],p=[];for(let u=0;u<=i;u++){const b=[],S=u/i;let v=0;u===0&&r===0?v=.5/t:u===i&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const T=A/t;d.x=-e*Math.cos(s+T*a)*Math.sin(r+S*o),d.y=e*Math.cos(r+S*o),d.z=e*Math.sin(s+T*a)*Math.sin(r+S*o),_.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),p.push(T+v,1-S),b.push(c++)}h.push(b)}for(let u=0;u<i;u++)for(let b=0;b<t;b++){const S=h[u][b+1],v=h[u][b],A=h[u+1][b],T=h[u+1][b+1];(u!==0||r>0)&&m.push(S,v,T),(u!==i-1||l<Math.PI)&&m.push(v,A,T)}this.setIndex(m),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ui extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jl extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Md extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wl extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wd extends Wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qr=new ct,Xl=new P,Kl=new P;class Ed{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Xl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xl),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),Qr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Yl extends Ml{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Td extends Ed{constructor(){super(new Yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ad extends Wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Td}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class kd extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ql=new ct;class Cd{constructor(e,t,i=0,s=1/0){this.ray=new wr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ql.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ql),this}intersectObject(e,t=!0,i=[]){return eo(e,this,i,t),i.sort($l),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)eo(e[s],this,i,t);return i.sort($l),i}}function $l(n,e){return n.distance-e.distance}function eo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)eo(a[r],e,t,!0)}}class Zl{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rd extends ji{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Jl(n,e,t,i){const s=Pd(i);switch(t){case Wo:return n*e;case Fa:return n*e/s.components*s.byteLength;case Oa:return n*e/s.components*s.byteLength;case Ko:return n*e*2/s.components*s.byteLength;case Ba:return n*e*2/s.components*s.byteLength;case Xo:return n*e*3/s.components*s.byteLength;case Zt:return n*e*4/s.components*s.byteLength;case za:return n*e*4/s.components*s.byteLength;case ws:case Es:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ts:case As:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ha:case ja:return Math.max(n,16)*Math.max(e,8)/4;case Va:case Ga:return Math.max(n,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case er:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tr:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ir:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nr:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sr:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ar:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rr:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case or:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ks:case lr:case cr:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yo:case ur:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hr:case dr:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pd(n){switch(n){case ai:case Ho:return{byteLength:1,components:1};case Wn:case Go:case Xn:return{byteLength:2,components:1};case Ua:case Na:return{byteLength:2,components:4};case Gi:case Ia:case ri:return{byteLength:4,components:1};case jo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"178"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="178");function Ql(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Ld(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],g=d[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const g=d[m];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pf=`PhysicalMaterial material;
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
#endif`,Lf=`struct PhysicalMaterial {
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
}`,Df=`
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $e={alphahash_fragment:Dd,alphahash_pars_fragment:Id,alphamap_fragment:Ud,alphamap_pars_fragment:Nd,alphatest_fragment:Fd,alphatest_pars_fragment:Od,aomap_fragment:Bd,aomap_pars_fragment:zd,batching_pars_vertex:Vd,batching_vertex:Hd,begin_vertex:Gd,beginnormal_vertex:jd,bsdfs:Wd,iridescence_fragment:Xd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Zd,color_fragment:Jd,color_pars_fragment:Qd,color_pars_vertex:ef,color_vertex:tf,common:nf,cube_uv_reflection_fragment:sf,defaultnormal_vertex:af,displacementmap_pars_vertex:rf,displacementmap_vertex:of,emissivemap_fragment:lf,emissivemap_pars_fragment:cf,colorspace_fragment:uf,colorspace_pars_fragment:hf,envmap_fragment:df,envmap_common_pars_fragment:ff,envmap_pars_fragment:pf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:Tf,envmap_vertex:gf,fog_vertex:vf,fog_pars_vertex:_f,fog_fragment:yf,fog_pars_fragment:xf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Sf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:wf,lights_pars_begin:Ef,lights_toon_fragment:Af,lights_toon_pars_fragment:kf,lights_phong_fragment:Cf,lights_phong_pars_fragment:Rf,lights_physical_fragment:Pf,lights_physical_pars_fragment:Lf,lights_fragment_begin:Df,lights_fragment_maps:If,lights_fragment_end:Uf,logdepthbuf_fragment:Nf,logdepthbuf_pars_fragment:Ff,logdepthbuf_pars_vertex:Of,logdepthbuf_vertex:Bf,map_fragment:zf,map_pars_fragment:Vf,map_particle_fragment:Hf,map_particle_pars_fragment:Gf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Wf,morphinstance_vertex:Xf,morphcolor_vertex:Kf,morphnormal_vertex:Yf,morphtarget_pars_vertex:qf,morphtarget_vertex:$f,normal_fragment_begin:Zf,normal_fragment_maps:Jf,normal_pars_fragment:Qf,normal_pars_vertex:ep,normal_vertex:tp,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:ap,iridescence_pars_fragment:rp,opaque_fragment:op,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:up,dithering_fragment:hp,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:vp,shadowmask_pars_fragment:_p,skinbase_vertex:yp,skinning_pars_vertex:xp,skinning_vertex:bp,skinnormal_vertex:Sp,specularmap_fragment:Mp,specularmap_pars_fragment:wp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:kp,uv_pars_fragment:Cp,uv_pars_vertex:Rp,uv_vertex:Pp,worldpos_vertex:Lp,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},pe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},hi={basic:{uniforms:It([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:It([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new et(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:It([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:It([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:It([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new et(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:It([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:It([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:It([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:It([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:It([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:It([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:It([pe.common,pe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:It([pe.lights,pe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};hi.physical={uniforms:It([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const ia={r:0,b:0,g:0},en=new li,Dp=new ct;function Ip(n,e,t,i,s,a,r){const o=new et(0);let l=a===!0?0:1,c,h,d=null,f=0,m=null;function _(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function g(S){let v=!1;const A=_(S);A===null?u(o,l):A&&A.isColor&&(u(A,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(S,v){const A=_(v);A&&(A.isCubeTexture||A.mapping===bs)?(h===void 0&&(h=new At(new Di(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Pn(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),en.copy(v.backgroundRotation),en.x*=-1,en.y*=-1,en.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(en.y*=-1,en.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(en)),h.material.toneMapped=it.getTransfer(A.colorSpace)!==rt,(d!==A||f!==A.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=A,f=A.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new At(new gs(2,2),new Ii({name:"BackgroundMaterial",uniforms:Pn(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(A.colorSpace)!==rt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=A,f=A.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function u(S,v){S.getRGB(ia,Sl(n)),i.buffers.color.setClear(ia.r,ia.g,ia.b,v,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),l=v,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,u(o,l)},render:g,addToRenderList:p,dispose:b}}function Up(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let a=s,r=!1;function o(x,R,I,F,G){let X=!1;const B=d(F,I,R);a!==B&&(a=B,c(a.object)),X=m(x,F,I,G),X&&_(x,F,I,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,v(x,R,I,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function d(x,R,I){const F=I.wireframe===!0;let G=i[x.id];G===void 0&&(G={},i[x.id]=G);let X=G[R.id];X===void 0&&(X={},G[R.id]=X);let B=X[F];return B===void 0&&(B=f(l()),X[F]=B),B}function f(x){const R=[],I=[],F=[];for(let G=0;G<t;G++)R[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:F,object:x,attributes:{},index:null}}function m(x,R,I,F){const G=a.attributes,X=R.attributes;let B=0;const J=I.getAttributes();for(const H in J)if(J[H].location>=0){const he=G[H];let _e=X[H];if(_e===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(_e=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(_e=x.instanceColor)),he===void 0||he.attribute!==_e||_e&&he.data!==_e.data)return!0;B++}return a.attributesNum!==B||a.index!==F}function _(x,R,I,F){const G={},X=R.attributes;let B=0;const J=I.getAttributes();for(const H in J)if(J[H].location>=0){let he=X[H];he===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(he=x.instanceColor));const _e={};_e.attribute=he,he&&he.data&&(_e.data=he.data),G[H]=_e,B++}a.attributes=G,a.attributesNum=B,a.index=F}function g(){const x=a.newAttributes;for(let R=0,I=x.length;R<I;R++)x[R]=0}function p(x){u(x,0)}function u(x,R){const I=a.newAttributes,F=a.enabledAttributes,G=a.attributeDivisors;I[x]=1,F[x]===0&&(n.enableVertexAttribArray(x),F[x]=1),G[x]!==R&&(n.vertexAttribDivisor(x,R),G[x]=R)}function b(){const x=a.newAttributes,R=a.enabledAttributes;for(let I=0,F=R.length;I<F;I++)R[I]!==x[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function S(x,R,I,F,G,X,B){B===!0?n.vertexAttribIPointer(x,R,I,G,X):n.vertexAttribPointer(x,R,I,F,G,X)}function v(x,R,I,F){g();const G=F.attributes,X=I.getAttributes(),B=R.defaultAttributeValues;for(const J in X){const H=X[J];if(H.location>=0){let se=G[J];if(se===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(se=x.instanceColor)),se!==void 0){const he=se.normalized,_e=se.itemSize,ye=e.get(se);if(ye===void 0)continue;const ze=ye.buffer,j=ye.type,ae=ye.bytesPerElement,xe=j===n.INT||j===n.UNSIGNED_INT||se.gpuType===Ia;if(se.isInterleavedBufferAttribute){const de=se.data,Ce=de.stride,He=se.offset;if(de.isInstancedInterleavedBuffer){for(let Le=0;Le<H.locationSize;Le++)u(H.location+Le,de.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Le=0;Le<H.locationSize;Le++)p(H.location+Le);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let Le=0;Le<H.locationSize;Le++)S(H.location+Le,_e/H.locationSize,j,he,Ce*ae,(He+_e/H.locationSize*Le)*ae,xe)}else{if(se.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)u(H.location+de,se.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let de=0;de<H.locationSize;de++)p(H.location+de);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let de=0;de<H.locationSize;de++)S(H.location+de,_e/H.locationSize,j,he,_e*ae,_e/H.locationSize*de*ae,xe)}}else if(B!==void 0){const he=B[J];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(H.location,he);break;case 3:n.vertexAttrib3fv(H.location,he);break;case 4:n.vertexAttrib4fv(H.location,he);break;default:n.vertexAttrib1fv(H.location,he)}}}}b()}function A(){L();for(const x in i){const R=i[x];for(const I in R){const F=R[I];for(const G in F)h(F[G].object),delete F[G];delete R[I]}delete i[x]}}function T(x){if(i[x.id]===void 0)return;const R=i[x.id];for(const I in R){const F=R[I];for(const G in F)h(F[G].object),delete F[G];delete R[I]}delete i[x.id]}function C(x){for(const R in i){const I=i[R];if(I[x.id]===void 0)continue;const F=I[x.id];for(const G in F)h(F[G].object),delete F[G];delete I[x.id]}}function L(){M(),r=!0,a!==s&&(a=s,c(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:b}}function Np(n,e,t){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];t.update(m,i,1)}function l(c,h,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)r(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g]*f[g];t.update(_,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fp(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Zt&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ai&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ri&&!L)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function Op(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new Ni,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,u=n.get(d);if(!s||_===null||_.length===0||a&&!p)a?h(null):c();else{const b=a?0:i,S=b*4;let v=u.clippingState||null;l.value=v,v=h(_,f,S,m);for(let A=0;A!==S;++A)v[A]=t[A];u.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,m,_){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const u=m+g*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<u)&&(p=new Float32Array(u));for(let S=0,v=m;S!==g;++S,v+=4)r.copy(d[S]).applyMatrix4(b,o),r.normal.toArray(p,v),p[v+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Bp(n){let e=new WeakMap;function t(r,o){return o===Ra?r.mapping=pn:o===Pa&&(r.mapping=mn),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ra||o===Pa)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Nh(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const On=4,ec=[.125,.215,.35,.446,.526,.582],tn=20,to=new Yl,tc=new et;let io=null,no=0,so=0,ao=!1;const nn=(1+Math.sqrt(5))/2,Bn=1/nn,ic=[new P(-nn,Bn,0),new P(nn,Bn,0),new P(-Bn,0,nn),new P(Bn,0,nn),new P(0,nn,-Bn),new P(0,nn,Bn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],zp=new P;class nc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=zp}=a;io=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(io,no,so),this._renderer.xr.enabled=ao,e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pn||e.mapping===mn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),io=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Xn,format:Zt,colorSpace:gn,depthBuffer:!1},s=sc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(a)),this._blurMaterial=Hp(a,e,t)}return s}_compileMaterial(e){const t=new At(this._lodPlanes[0],e);this._renderer.compile(t,to)}_sceneToCubeUV(e,t,i,s,a){const l=new Yt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(tc),d.toneMapping=Ti,d.autoClear=!1;const _=new Ur({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new At(new Di,_);let p=!1;const u=e.background;u?u.isColor&&(_.color.copy(u),e.background=null,p=!0):(_.color.copy(tc),p=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const v=this._cubeSize;na(s,S*v,b>2?v:0,v,v),d.setRenderTarget(s),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=u}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===pn||e.mapping===mn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ac());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new At(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;na(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,to)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=ic[(s-a-1)%ic.length];this._blur(e,a-1,a,r,o)}t.autoClear=i}_blur(e,t,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new At(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*tn-1),g=a/_,p=isFinite(a)?1+Math.floor(h*g):tn;p>tn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${tn}`);const u=[];let b=0;for(let C=0;C<tn;++C){const L=C/g,M=Math.exp(-L*L/2);u.push(M),C===0?b+=M:C<p&&(b+=2*M)}for(let C=0;C<u.length;C++)u[C]=u[C]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=_,f.mipInt.value=S-i;const v=this._sizeLods[s],A=3*v*(s>S-On?s-S+On:0),T=4*(this._cubeSize-v);na(t,A,T,3*v,2*v),l.setRenderTarget(t),l.render(d,to)}}function Vp(n){const e=[],t=[],i=[];let s=n;const a=n-On+1+ec.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>n-On?l=ec[r-n+On-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,g=3,p=2,u=1,b=new Float32Array(g*_*m),S=new Float32Array(p*_*m),v=new Float32Array(u*_*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,L=T>2?0:-1,M=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(M,g*_*T),S.set(f,p*_*T);const x=[T,T,T,T,T,T];v.set(x,u*_*T)}const A=new Bt;A.setAttribute("position",new ii(b,g)),A.setAttribute("uv",new ii(S,p)),A.setAttribute("faceIndex",new ii(v,u)),e.push(A),s>On&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function sc(n,e,t){const i=new Ki(n,e,t);return i.texture.mapping=bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function na(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Hp(n,e,t){const i=new Float32Array(tn),s=new P(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:tn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ro(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ac(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ro(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function rc(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ro(){return`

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
	`}function Gp(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ra||l===Pa,h=l===pn||l===mn;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new nc(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new nc(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function jp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&yn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wp(n,e,t,i){const s={},a=new WeakMap;function r(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete s[f.id];const m=a.get(f);m&&(e.remove(m),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,_=d.attributes.position;let g=0;if(m!==null){const b=m.array;g=m.version;for(let S=0,v=b.length;S<v;S+=3){const A=b[S+0],T=b[S+1],C=b[S+2];f.push(A,T,T,C,C,A)}}else if(_!==void 0){const b=_.array;g=_.version;for(let S=0,v=b.length/3-1;S<v;S+=3){const A=S+0,T=S+1,C=S+2;f.push(A,T,T,C,C,A)}}else return;const p=new(nl(f)?_l:vl)(f,1);p.version=g;const u=a.get(d);u&&e.remove(u),a.set(d,p)}function h(d){const f=a.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Xp(n,e,t){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,m){n.drawElements(i,m,a,f*r),t.update(m,i,1)}function c(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,a,f*r,_),t.update(m,i,_))}function h(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,f,0,_);let p=0;for(let u=0;u<_;u++)p+=m[u];t.update(p,i,1)}function d(f,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)c(f[u]/r,m[u],g[u]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,a,f,0,g,0,_);let u=0;for(let b=0;b<_;b++)u+=m[b]*g[b];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Kp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Yp(n,e,t){const i=new WeakMap,s=new mt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let M=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const T=new Float32Array(v*A*4*d),C=new ol(T,v,A,d);C.type=ri,C.needsUpdate=!0;const L=S*4;for(let x=0;x<d;x++){const R=p[x],I=u[x],F=b[x],G=v*A*4*x;for(let X=0;X<R.count;X++){const B=X*L;m===!0&&(s.fromBufferAttribute(R,X),T[G+B+0]=s.x,T[G+B+1]=s.y,T[G+B+2]=s.z,T[G+B+3]=0),_===!0&&(s.fromBufferAttribute(I,X),T[G+B+4]=s.x,T[G+B+5]=s.y,T[G+B+6]=s.z,T[G+B+7]=0),g===!0&&(s.fromBufferAttribute(F,X),T[G+B+8]=s.x,T[G+B+9]=s.y,T[G+B+10]=s.z,T[G+B+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new ee(v,A)},i.set(o,f),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function qp(n,e,t,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const oc=new Ct,lc=new Rl(1,1),cc=new ol,uc=new yh,hc=new Tl,dc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function zn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=dc[s];if(a===void 0&&(a=new Float32Array(s),dc[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sa(n,e){let t=fc[e];t===void 0&&(t=new Int32Array(e),fc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $p(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function Jp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function Qp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function em(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;gc.set(i),n.uniformMatrix2fv(this.addr,!1,gc),wt(t,i)}}function tm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;mc.set(i),n.uniformMatrix3fv(this.addr,!1,mc),wt(t,i)}}function im(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;pc.set(i),n.uniformMatrix4fv(this.addr,!1,pc),wt(t,i)}}function nm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function om(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function hm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(lc.compareFunction=Jo,a=lc):a=oc,t.setTexture2D(e||a,s)}function dm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||uc,s)}function fm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hc,s)}function pm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||cc,s)}function mm(n){switch(n){case 5126:return $p;case 35664:return Zp;case 35665:return Jp;case 35666:return Qp;case 35674:return em;case 35675:return tm;case 35676:return im;case 5124:case 35670:return nm;case 35667:case 35671:return sm;case 35668:case 35672:return am;case 35669:case 35673:return rm;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(n,e){n.uniform1fv(this.addr,e)}function vm(n,e){const t=zn(e,this.size,2);n.uniform2fv(this.addr,t)}function _m(n,e){const t=zn(e,this.size,3);n.uniform3fv(this.addr,t)}function ym(n,e){const t=zn(e,this.size,4);n.uniform4fv(this.addr,t)}function xm(n,e){const t=zn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bm(n,e){const t=zn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sm(n,e){const t=zn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mm(n,e){n.uniform1iv(this.addr,e)}function wm(n,e){n.uniform2iv(this.addr,e)}function Em(n,e){n.uniform3iv(this.addr,e)}function Tm(n,e){n.uniform4iv(this.addr,e)}function Am(n,e){n.uniform1uiv(this.addr,e)}function km(n,e){n.uniform2uiv(this.addr,e)}function Cm(n,e){n.uniform3uiv(this.addr,e)}function Rm(n,e){n.uniform4uiv(this.addr,e)}function Pm(n,e,t){const i=this.cache,s=e.length,a=sa(t,s);Mt(i,a)||(n.uniform1iv(this.addr,a),wt(i,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||oc,a[r])}function Lm(n,e,t){const i=this.cache,s=e.length,a=sa(t,s);Mt(i,a)||(n.uniform1iv(this.addr,a),wt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||uc,a[r])}function Dm(n,e,t){const i=this.cache,s=e.length,a=sa(t,s);Mt(i,a)||(n.uniform1iv(this.addr,a),wt(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||hc,a[r])}function Im(n,e,t){const i=this.cache,s=e.length,a=sa(t,s);Mt(i,a)||(n.uniform1iv(this.addr,a),wt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||cc,a[r])}function Um(n){switch(n){case 5126:return gm;case 35664:return vm;case 35665:return _m;case 35666:return ym;case 35674:return xm;case 35675:return bm;case 35676:return Sm;case 5124:case 35670:return Mm;case 35667:case 35671:return wm;case 35668:case 35672:return Em;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return km;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Im}}class Nm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mm(t.type)}}class Fm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Um(t.type)}}class Om{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function vc(n,e){n.seq.push(e),n.map[e.id]=e}function Bm(n,e,t){const i=n.name,s=i.length;for(oo.lastIndex=0;;){const a=oo.exec(i),r=oo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){vc(t,c===void 0?new Nm(o,n,e):new Fm(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Om(o),vc(t,d)),t=d}}}class aa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);Bm(a,r,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function _c(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const zm=37297;let Vm=0;function Hm(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const yc=new Ye;function Gm(n){it._getMatrix(yc,it.workingColorSpace,n);const e=`mat3( ${yc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Cs:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Hm(n.getShaderSource(e),r)}else return s}function jm(n,e){const t=Gm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wm(n,e){let t;switch(e){case Lu:t="Linear";break;case Du:t="Reinhard";break;case Iu:t="Cineon";break;case Uu:t="ACESFilmic";break;case Fu:t="AgX";break;case zo:t="Neutral";break;case Nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ra=new P;function Xm(){it.getLuminanceCoefficients(ra);const n=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Ym(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function vs(n){return n!==""}function bc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(n){return n.replace($m,Jm)}const Zm=new Map;function Jm(n,e){let t=$e[e];if(t===void 0){const i=Zm.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lo(t)}const Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(n){return n.replace(Qm,eg)}function eg(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function wc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pn:case mn:e="ENVMAP_TYPE_CUBE";break;case bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ng(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===mn&&(e="ENVMAP_MODE_REFRACTION"),e}function sg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bo:e="ENVMAP_BLENDING_MULTIPLY";break;case Ru:e="ENVMAP_BLENDING_MIX";break;case Pu:e="ENVMAP_BLENDING_ADD";break}return e}function ag(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function rg(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=tg(t),c=ig(t),h=ng(t),d=sg(t),f=ag(t),m=Km(t),_=Ym(a),g=s.createProgram();let p,u,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),u.length>0&&(u+=`
`)):(p=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),u=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ti?Wm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,jm("linearToOutputTexel",t.outputColorSpace),Xm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),r=lo(r),r=bc(r,t),r=Sc(r,t),o=lo(o),o=bc(o,t),o=Sc(o,t),r=Mc(r),o=Mc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=b+p+r,v=b+u+o,A=_c(s,s.VERTEX_SHADER,S),T=_c(s,s.FRAGMENT_SHADER,v);s.attachShader(g,A),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(R){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(g).trim(),F=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(T).trim();let X=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,T);else{const J=xc(s,A,"vertex"),H=xc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+J+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||G==="")&&(B=!1);B&&(R.diagnostics={runnable:X,programLog:I,vertexShader:{log:F,prefix:p},fragmentShader:{log:G,prefix:u}})}s.deleteShader(A),s.deleteShader(T),L=new aa(s,g),M=qm(s,g)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,zm)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=T,this}let og=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new cg(e),t.set(e,i)),i}}class cg{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}}function ug(n,e,t,i,s,a,r){const o=new Er,l=new lg,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,x,R,I,F){const G=I.fog,X=F.geometry,B=M.isMeshStandardMaterial?I.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),H=J&&J.mapping===bs?J.image.height:null,se=_[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=he!==void 0?he.length:0;let ye=0;X.morphAttributes.position!==void 0&&(ye=1),X.morphAttributes.normal!==void 0&&(ye=2),X.morphAttributes.color!==void 0&&(ye=3);let ze,j,ae,xe;if(se){const at=hi[se];ze=at.vertexShader,j=at.fragmentShader}else ze=M.vertexShader,j=M.fragmentShader,l.update(M),ae=l.getVertexShaderID(M),xe=l.getFragmentShaderID(M);const de=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Le=F.isBatchedMesh===!0,st=!!M.map,Je=!!M.matcap,Ge=!!J,E=!!M.aoMap,ce=!!M.lightMap,te=!!M.bumpMap,ue=!!M.normalMap,q=!!M.displacementMap,be=!!M.emissiveMap,re=!!M.metalnessMap,Se=!!M.roughnessMap,We=M.anisotropy>0,k=M.clearcoat>0,y=M.dispersion>0,O=M.iridescence>0,W=M.sheen>0,Z=M.transmission>0,K=We&&!!M.anisotropyMap,Re=k&&!!M.clearcoatMap,fe=k&&!!M.clearcoatNormalMap,Te=k&&!!M.clearcoatRoughnessMap,Pe=O&&!!M.iridescenceMap,Q=O&&!!M.iridescenceThicknessMap,Me=W&&!!M.sheenColorMap,Oe=W&&!!M.sheenRoughnessMap,Ne=!!M.specularMap,me=!!M.specularColorMap,je=!!M.specularIntensityMap,D=Z&&!!M.transmissionMap,ge=Z&&!!M.thicknessMap,ne=!!M.gradientMap,Ee=!!M.alphaMap,oe=M.alphaTest>0,$=!!M.alphaHash,Ae=!!M.extensions;let Xe=Ti;M.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Xe=n.toneMapping);const dt={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:j,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Le,batchingColor:Le&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:gn,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:Je,envMap:Ge,envMapMode:Ge&&J.mapping,envMapCubeUVHeight:H,aoMap:E,lightMap:ce,bumpMap:te,normalMap:ue,displacementMap:f&&q,emissiveMap:be,normalMapObjectSpace:ue&&M.normalMapType===zu,normalMapTangentSpace:ue&&M.normalMapType===$o,metalnessMap:re,roughnessMap:Se,anisotropy:We,anisotropyMap:K,clearcoat:k,clearcoatMap:Re,clearcoatNormalMap:fe,clearcoatRoughnessMap:Te,dispersion:y,iridescence:O,iridescenceMap:Pe,iridescenceThicknessMap:Q,sheen:W,sheenColorMap:Me,sheenRoughnessMap:Oe,specularMap:Ne,specularColorMap:me,specularIntensityMap:je,transmission:Z,transmissionMap:D,thicknessMap:ge,gradientMap:ne,opaque:M.transparent===!1&&M.blending===dn&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:oe,alphaHash:$,combine:M.combine,mapUv:st&&g(M.map.channel),aoMapUv:E&&g(M.aoMap.channel),lightMapUv:ce&&g(M.lightMap.channel),bumpMapUv:te&&g(M.bumpMap.channel),normalMapUv:ue&&g(M.normalMap.channel),displacementMapUv:q&&g(M.displacementMap.channel),emissiveMapUv:be&&g(M.emissiveMap.channel),metalnessMapUv:re&&g(M.metalnessMap.channel),roughnessMapUv:Se&&g(M.roughnessMap.channel),anisotropyMapUv:K&&g(M.anisotropyMap.channel),clearcoatMapUv:Re&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(M.sheenRoughnessMap.channel),specularMapUv:Ne&&g(M.specularMap.channel),specularColorMapUv:me&&g(M.specularColorMap.channel),specularIntensityMapUv:je&&g(M.specularIntensityMap.channel),transmissionMapUv:D&&g(M.transmissionMap.channel),thicknessMapUv:ge&&g(M.thicknessMap.channel),alphaMapUv:Ee&&g(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ue||We),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(st||Ee),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ye,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pi,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function u(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)x.push(R),x.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(b(x,M),S(x,M),x.push(n.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function b(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const x=_[M.type];let R;if(x){const I=hi[x];R=Lh.clone(I.uniforms)}else R=M.uniforms;return R}function A(M,x){let R;for(let I=0,F=h.length;I<F;I++){const G=h[I];if(G.cacheKey===x){R=G,++R.usedTimes;break}}return R===void 0&&(R=new rg(n,x,M,a),h.push(R)),R}function T(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function hg(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function dg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ec(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tc(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d,f,m,_,g,p){let u=n[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},n[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=g,u.group=p),e++,u}function o(d,f,m,_,g,p){const u=r(d,f,m,_,g,p);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,_,g,p){const u=r(d,f,m,_,g,p);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||dg),i.length>1&&i.sort(f||Ec),s.length>1&&s.sort(f||Ec)}function h(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function fg(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new Tc,n.set(i,[r])):s>=a.length?(r=new Tc,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function pg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new et};break;case"SpotLight":t={position:new P,direction:new P,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function mg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gg=0;function vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _g(n){const e=new pg,t=mg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,a=new ct,r=new ct;function o(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,_=0,g=0,p=0,u=0,b=0,S=0,v=0,A=0,T=0,C=0;c.sort(vg);for(let M=0,x=c.length;M<x;M++){const R=c[M],I=R.color,F=R.intensity,G=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*F,d+=I.g*F,f+=I.b*F;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],F);C++}else if(R.isDirectionalLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=R.shadow.matrix,b++}i.directional[m]=B,m++}else if(R.isSpotLight){const B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(I).multiplyScalar(F),B.distance=G,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[g]=B;const J=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,J.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[g]=J.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=X,v++}g++}else if(R.isRectAreaLight){const B=e.get(R);B.color.copy(I).multiplyScalar(F),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=B,p++}else if(R.isPointLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const J=R.shadow,H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[_]=H,i.pointShadowMap[_]=X,i.pointShadowMatrix[_]=R.shadow.matrix,S++}i.point[_]=B,_++}else if(R.isHemisphereLight){const B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(F),B.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[u]=B,u++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==m||L.pointLength!==_||L.spotLength!==g||L.rectAreaLength!==p||L.hemiLength!==u||L.numDirectionalShadows!==b||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,L.directionalLength=m,L.pointLength=_,L.spotLength=g,L.rectAreaLength=p,L.hemiLength=u,L.numDirectionalShadows=b,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=C,i.version=gg++)}function l(c,h){let d=0,f=0,m=0,_=0,g=0;const p=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){const S=c[u];if(S.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(S.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),r.identity(),a.copy(S.matrixWorld),a.premultiply(p),r.extractRotation(a),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),_++}else if(S.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Ac(n){const e=new _g(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function a(h){t.push(h)}function r(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function yg(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Ac(n),e.set(s,[o])):a>=r.length?(o=new Ac(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Sg(n,e,t){let i=new zr;const s=new ee,a=new ee,r=new mt,o=new jl({depthPacking:qo}),l=new Md,c={},h=t.maxTextureSize,d={[wi]:Ft,[Ft]:wi,[pi]:pi},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:xg,fragmentShader:bg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new Bt;_.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new At(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let u=this.type;this.render=function(T,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const M=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ei),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=u!==fi&&this.type===fi,G=u===fi&&this.type!==fi;for(let X=0,B=T.length;X<B;X++){const J=T[X],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const se=H.getFrameExtents();if(s.multiply(se),a.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/se.x),s.x=a.x*se.x,H.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/se.y),s.y=a.y*se.y,H.mapSize.y=a.y)),H.map===null||F===!0||G===!0){const _e=this.type!==fi?{minFilter:Ht,magFilter:Ht}:{};H.map!==null&&H.map.dispose(),H.map=new Ki(s.x,s.y,_e),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const he=H.getViewportCount();for(let _e=0;_e<he;_e++){const ye=H.getViewport(_e);r.set(a.x*ye.x,a.y*ye.y,a.x*ye.z,a.y*ye.w),I.viewport(r),H.updateMatrices(J,_e),i=H.getFrustum(),v(C,L,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===fi&&b(H,L),H.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(M,x,R)};function b(T,C){const L=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ki(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,L,f,g,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,L,m,g,null)}function S(T,C,L,M){let x=null;const R=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)x=R;else if(x=L.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const I=x.uuid,F=C.uuid;let G=c[I];G===void 0&&(G={},c[I]=G);let X=G[F];X===void 0&&(X=x.clone(),G[F]=X,C.addEventListener("dispose",A)),x=X}if(x.visible=C.visible,x.wireframe=C.wireframe,M===fi?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:d[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=n.properties.get(x);I.light=L}return x}function v(T,C,L,M,x){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===fi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const F=e.update(T),G=T.material;if(Array.isArray(G)){const X=F.groups;for(let B=0,J=X.length;B<J;B++){const H=X[B],se=G[H.materialIndex];if(se&&se.visible){const he=S(T,se,M,x);T.onBeforeShadow(n,T,C,L,F,he,H),n.renderBufferDirect(L,null,F,he,T,H),T.onAfterShadow(n,T,C,L,F,he,H)}}}else if(G.visible){const X=S(T,G,M,x);T.onBeforeShadow(n,T,C,L,F,X,null),n.renderBufferDirect(L,null,F,X,T,null),T.onAfterShadow(n,T,C,L,F,X,null)}}const I=T.children;for(let F=0,G=I.length;F<G;F++)v(I[F],C,L,M,x)}function A(T){T.target.removeEventListener("dispose",A);for(const L in c){const M=c[L],x=T.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Mg={[Ma]:wa,[Ea]:ka,[Ta]:Ca,[fn]:Aa,[wa]:Ma,[ka]:Ea,[Ca]:Ta,[Aa]:fn};function wg(n,e){function t(){let D=!1;const ge=new mt;let ne=null;const Ee=new mt(0,0,0,0);return{setMask:function(oe){ne!==oe&&!D&&(n.colorMask(oe,oe,oe,oe),ne=oe)},setLocked:function(oe){D=oe},setClear:function(oe,$,Ae,Xe,dt){dt===!0&&(oe*=Xe,$*=Xe,Ae*=Xe),ge.set(oe,$,Ae,Xe),Ee.equals(ge)===!1&&(n.clearColor(oe,$,Ae,Xe),Ee.copy(ge))},reset:function(){D=!1,ne=null,Ee.set(-1,0,0,0)}}}function i(){let D=!1,ge=!1,ne=null,Ee=null,oe=null;return{setReversed:function($){if(ge!==$){const Ae=e.get("EXT_clip_control");$?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ge=$;const Xe=oe;oe=null,this.setClear(Xe)}},getReversed:function(){return ge},setTest:function($){$?de(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function($){ne!==$&&!D&&(n.depthMask($),ne=$)},setFunc:function($){if(ge&&($=Mg[$]),Ee!==$){switch($){case Ma:n.depthFunc(n.NEVER);break;case wa:n.depthFunc(n.ALWAYS);break;case Ea:n.depthFunc(n.LESS);break;case fn:n.depthFunc(n.LEQUAL);break;case Ta:n.depthFunc(n.EQUAL);break;case Aa:n.depthFunc(n.GEQUAL);break;case ka:n.depthFunc(n.GREATER);break;case Ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=$}},setLocked:function($){D=$},setClear:function($){oe!==$&&(ge&&($=1-$),n.clearDepth($),oe=$)},reset:function(){D=!1,ne=null,Ee=null,oe=null,ge=!1}}}function s(){let D=!1,ge=null,ne=null,Ee=null,oe=null,$=null,Ae=null,Xe=null,dt=null;return{setTest:function(at){D||(at?de(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(at){ge!==at&&!D&&(n.stencilMask(at),ge=at)},setFunc:function(at,ni,Si){(ne!==at||Ee!==ni||oe!==Si)&&(n.stencilFunc(at,ni,Si),ne=at,Ee=ni,oe=Si)},setOp:function(at,ni,Si){($!==at||Ae!==ni||Xe!==Si)&&(n.stencilOp(at,ni,Si),$=at,Ae=ni,Xe=Si)},setLocked:function(at){D=at},setClear:function(at){dt!==at&&(n.clearStencil(at),dt=at)},reset:function(){D=!1,ge=null,ne=null,Ee=null,oe=null,$=null,Ae=null,Xe=null,dt=null}}}const a=new t,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,u=null,b=null,S=null,v=null,A=null,T=null,C=new et(0,0,0),L=0,M=!1,x=null,R=null,I=null,F=null,G=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=J>=2);let se=null,he={};const _e=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),ze=new mt().fromArray(_e),j=new mt().fromArray(ye);function ae(D,ge,ne,Ee){const oe=new Uint8Array(4),$=n.createTexture();n.bindTexture(D,$),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<ne;Ae++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ge+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return $}const xe={};xe[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(n.DEPTH_TEST),r.setFunc(fn),te(!1),ue(Do),de(n.CULL_FACE),E(Ei);function de(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Ce(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function He(D,ge){return d[D]!==ge?(n.bindFramebuffer(D,ge),d[D]=ge,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ge),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Le(D,ge){let ne=m,Ee=!1;if(D){ne=f.get(ge),ne===void 0&&(ne=[],f.set(ge,ne));const oe=D.textures;if(ne.length!==oe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Ae=oe.length;$<Ae;$++)ne[$]=n.COLOR_ATTACHMENT0+$;ne.length=oe.length,Ee=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(ne)}function st(D){return _!==D?(n.useProgram(D),_=D,!0):!1}const Je={[zi]:n.FUNC_ADD,[fu]:n.FUNC_SUBTRACT,[pu]:n.FUNC_REVERSE_SUBTRACT};Je[mu]=n.MIN,Je[gu]=n.MAX;const Ge={[vu]:n.ZERO,[_u]:n.ONE,[yu]:n.SRC_COLOR,[ba]:n.SRC_ALPHA,[Eu]:n.SRC_ALPHA_SATURATE,[Mu]:n.DST_COLOR,[bu]:n.DST_ALPHA,[xu]:n.ONE_MINUS_SRC_COLOR,[Sa]:n.ONE_MINUS_SRC_ALPHA,[wu]:n.ONE_MINUS_DST_COLOR,[Su]:n.ONE_MINUS_DST_ALPHA,[Tu]:n.CONSTANT_COLOR,[Au]:n.ONE_MINUS_CONSTANT_COLOR,[ku]:n.CONSTANT_ALPHA,[Cu]:n.ONE_MINUS_CONSTANT_ALPHA};function E(D,ge,ne,Ee,oe,$,Ae,Xe,dt,at){if(D===Ei){g===!0&&(Ce(n.BLEND),g=!1);return}if(g===!1&&(de(n.BLEND),g=!0),D!==du){if(D!==p||at!==M){if((u!==zi||v!==zi)&&(n.blendEquation(n.FUNC_ADD),u=zi,v=zi),at)switch(D){case dn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.ONE,n.ONE);break;case Fo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,S=null,A=null,T=null,C.set(0,0,0),L=0,p=D,M=at}return}oe=oe||ge,$=$||ne,Ae=Ae||Ee,(ge!==u||oe!==v)&&(n.blendEquationSeparate(Je[ge],Je[oe]),u=ge,v=oe),(ne!==b||Ee!==S||$!==A||Ae!==T)&&(n.blendFuncSeparate(Ge[ne],Ge[Ee],Ge[$],Ge[Ae]),b=ne,S=Ee,A=$,T=Ae),(Xe.equals(C)===!1||dt!==L)&&(n.blendColor(Xe.r,Xe.g,Xe.b,dt),C.copy(Xe),L=dt),p=D,M=!1}function ce(D,ge){D.side===pi?Ce(n.CULL_FACE):de(n.CULL_FACE);let ne=D.side===Ft;ge&&(ne=!ne),te(ne),D.blending===dn&&D.transparent===!1?E(Ei):E(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const Ee=D.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(D){x!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),x=D)}function ue(D){D!==uu?(de(n.CULL_FACE),D!==R&&(D===Do?n.cullFace(n.BACK):D===hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),R=D}function q(D){D!==I&&(B&&n.lineWidth(D),I=D)}function be(D,ge,ne){D?(de(n.POLYGON_OFFSET_FILL),(F!==ge||G!==ne)&&(n.polygonOffset(ge,ne),F=ge,G=ne)):Ce(n.POLYGON_OFFSET_FILL)}function re(D){D?de(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Se(D){D===void 0&&(D=n.TEXTURE0+X-1),se!==D&&(n.activeTexture(D),se=D)}function We(D,ge,ne){ne===void 0&&(se===null?ne=n.TEXTURE0+X-1:ne=se);let Ee=he[ne];Ee===void 0&&(Ee={type:void 0,texture:void 0},he[ne]=Ee),(Ee.type!==D||Ee.texture!==ge)&&(se!==ne&&(n.activeTexture(ne),se=ne),n.bindTexture(D,ge||xe[D]),Ee.type=D,Ee.texture=ge)}function k(){const D=he[se];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(D){ze.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ze.copy(D))}function Oe(D){j.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),j.copy(D))}function Ne(D,ge){let ne=c.get(ge);ne===void 0&&(ne=new WeakMap,c.set(ge,ne));let Ee=ne.get(D);Ee===void 0&&(Ee=n.getUniformBlockIndex(ge,D.name),ne.set(D,Ee))}function me(D,ge){const Ee=c.get(ge).get(D);l.get(ge)!==Ee&&(n.uniformBlockBinding(ge,Ee,D.__bindingPointIndex),l.set(ge,Ee))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,he={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,u=null,b=null,S=null,v=null,A=null,T=null,C=new et(0,0,0),L=0,M=!1,x=null,R=null,I=null,F=null,G=null,ze.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:Ce,bindFramebuffer:He,drawBuffers:Le,useProgram:st,setBlending:E,setMaterial:ce,setFlipSided:te,setCullFace:ue,setLineWidth:q,setPolygonOffset:be,setScissorTest:re,activeTexture:Se,bindTexture:We,unbindTexture:k,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Pe,texImage3D:Q,updateUBOMapping:Ne,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Te,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:K,compressedTexSubImage3D:Re,scissor:Me,viewport:Oe,reset:je}}function Eg(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(k,y){return m?new OffscreenCanvas(k,y):Ps("canvas")}function g(k,y,O){let W=1;const Z=We(k);if((Z.width>O||Z.height>O)&&(W=O/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const K=Math.floor(W*Z.width),Re=Math.floor(W*Z.height);d===void 0&&(d=_(K,Re));const fe=y?_(K,Re):d;return fe.width=K,fe.height=Re,fe.getContext("2d").drawImage(k,0,0,K,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+Re+")."),fe}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),k;return k}function p(k){return k.generateMipmaps}function u(k){n.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(k,y,O,W,Z=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let K=y;if(y===n.RED&&(O===n.FLOAT&&(K=n.R32F),O===n.HALF_FLOAT&&(K=n.R16F),O===n.UNSIGNED_BYTE&&(K=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.R8UI),O===n.UNSIGNED_SHORT&&(K=n.R16UI),O===n.UNSIGNED_INT&&(K=n.R32UI),O===n.BYTE&&(K=n.R8I),O===n.SHORT&&(K=n.R16I),O===n.INT&&(K=n.R32I)),y===n.RG&&(O===n.FLOAT&&(K=n.RG32F),O===n.HALF_FLOAT&&(K=n.RG16F),O===n.UNSIGNED_BYTE&&(K=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RG8UI),O===n.UNSIGNED_SHORT&&(K=n.RG16UI),O===n.UNSIGNED_INT&&(K=n.RG32UI),O===n.BYTE&&(K=n.RG8I),O===n.SHORT&&(K=n.RG16I),O===n.INT&&(K=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGB8UI),O===n.UNSIGNED_SHORT&&(K=n.RGB16UI),O===n.UNSIGNED_INT&&(K=n.RGB32UI),O===n.BYTE&&(K=n.RGB8I),O===n.SHORT&&(K=n.RGB16I),O===n.INT&&(K=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),O===n.UNSIGNED_INT&&(K=n.RGBA32UI),O===n.BYTE&&(K=n.RGBA8I),O===n.SHORT&&(K=n.RGBA16I),O===n.INT&&(K=n.RGBA32I)),y===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),y===n.RGBA){const Re=Z?Cs:it.getTransfer(W);O===n.FLOAT&&(K=n.RGBA32F),O===n.HALF_FLOAT&&(K=n.RGBA16F),O===n.UNSIGNED_BYTE&&(K=Re===rt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(k,y){let O;return k?y===null||y===Gi||y===Kn?O=n.DEPTH24_STENCIL8:y===ri?O=n.DEPTH32F_STENCIL8:y===Wn&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gi||y===Kn?O=n.DEPTH_COMPONENT24:y===ri?O=n.DEPTH_COMPONENT32F:y===Wn&&(O=n.DEPTH_COMPONENT16),O}function A(k,y){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ht&&k.minFilter!==si?Math.log2(Math.max(y.width,y.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?y.mipmaps.length:1}function T(k){const y=k.target;y.removeEventListener("dispose",T),L(y),y.isVideoTexture&&h.delete(y)}function C(k){const y=k.target;y.removeEventListener("dispose",C),x(y)}function L(k){const y=i.get(k);if(y.__webglInit===void 0)return;const O=k.source,W=f.get(O);if(W){const Z=W[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(k),Object.keys(W).length===0&&f.delete(O)}i.remove(k)}function M(k){const y=i.get(k);n.deleteTexture(y.__webglTexture);const O=k.source,W=f.get(O);delete W[y.__cacheKey],r.memory.textures--}function x(k){const y=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let Z=0;Z<y.__webglFramebuffer[W].length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[W][Z]);else n.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)n.deleteFramebuffer(y.__webglFramebuffer[W]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=k.textures;for(let W=0,Z=O.length;W<Z;W++){const K=i.get(O[W]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),r.memory.textures--),i.remove(O[W])}i.remove(k)}let R=0;function I(){R=0}function F(){const k=R;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),R+=1,k}function G(k){const y=[];return y.push(k.wrapS),y.push(k.wrapT),y.push(k.wrapR||0),y.push(k.magFilter),y.push(k.minFilter),y.push(k.anisotropy),y.push(k.internalFormat),y.push(k.format),y.push(k.type),y.push(k.generateMipmaps),y.push(k.premultiplyAlpha),y.push(k.flipY),y.push(k.unpackAlignment),y.push(k.colorSpace),y.join()}function X(k,y){const O=i.get(k);if(k.isVideoTexture&&re(k),k.isRenderTargetTexture===!1&&k.version>0&&O.__version!==k.version){const W=k.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(O,k,y);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function B(k,y){const O=i.get(k);if(k.version>0&&O.__version!==k.version){xe(O,k,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function J(k,y){const O=i.get(k);if(k.version>0&&O.__version!==k.version){xe(O,k,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function H(k,y){const O=i.get(k);if(k.version>0&&O.__version!==k.version){de(O,k,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}const se={[Ss]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[La]:n.MIRRORED_REPEAT},he={[Ht]:n.NEAREST,[Ou]:n.NEAREST_MIPMAP_NEAREST,[Ms]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Da]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},_e={[Vu]:n.NEVER,[Ku]:n.ALWAYS,[Hu]:n.LESS,[Jo]:n.LEQUAL,[Gu]:n.EQUAL,[Xu]:n.GEQUAL,[ju]:n.GREATER,[Wu]:n.NOTEQUAL};function ye(k,y){if(y.type===ri&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===si||y.magFilter===Da||y.magFilter===Ms||y.magFilter===Hi||y.minFilter===si||y.minFilter===Da||y.minFilter===Ms||y.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,se[y.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,se[y.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,se[y.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,he[y.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ht||y.minFilter!==Ms&&y.minFilter!==Hi||y.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ze(k,y){let O=!1;k.__webglInit===void 0&&(k.__webglInit=!0,y.addEventListener("dispose",T));const W=y.source;let Z=f.get(W);Z===void 0&&(Z={},f.set(W,Z));const K=G(y);if(K!==k.__cacheKey){Z[K]===void 0&&(Z[K]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Z[K].usedTimes++;const Re=Z[k.__cacheKey];Re!==void 0&&(Z[k.__cacheKey].usedTimes--,Re.usedTimes===0&&M(y)),k.__cacheKey=K,k.__webglTexture=Z[K].texture}return O}function j(k,y,O){return Math.floor(Math.floor(k/O)/y)}function ae(k,y,O,W){const K=k.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,O,W,y.data);else{K.sort((Q,Me)=>Q.start-Me.start);let Re=0;for(let Q=1;Q<K.length;Q++){const Me=K[Re],Oe=K[Q],Ne=Me.start+Me.count,me=j(Oe.start,y.width,4),je=j(Me.start,y.width,4);Oe.start<=Ne+1&&me===je&&j(Oe.start+Oe.count-1,y.width,4)===me?Me.count=Math.max(Me.count,Oe.start+Oe.count-Me.start):(++Re,K[Re]=Oe)}K.length=Re+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Q=0,Me=K.length;Q<Me;Q++){const Oe=K[Q],Ne=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),je=Ne%y.width,D=Math.floor(Ne/y.width),ge=me,ne=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,je,D,ge,ne,O,W,y.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function xe(k,y,O){let W=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=n.TEXTURE_3D);const Z=ze(k,y),K=y.source;t.bindTexture(W,k.__webglTexture,n.TEXTURE0+O);const Re=i.get(K);if(K.version!==Re.__version||Z===!0){t.activeTexture(n.TEXTURE0+O);const fe=it.getPrimaries(it.workingColorSpace),Te=y.colorSpace===Ai?null:it.getPrimaries(y.colorSpace),Pe=y.colorSpace===Ai||fe===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Q=g(y.image,!1,s.maxTextureSize);Q=Se(y,Q);const Me=a.convert(y.format,y.colorSpace),Oe=a.convert(y.type);let Ne=S(y.internalFormat,Me,Oe,y.colorSpace,y.isVideoTexture);ye(W,y);let me;const je=y.mipmaps,D=y.isVideoTexture!==!0,ge=Re.__version===void 0||Z===!0,ne=K.dataReady,Ee=A(y,Q);if(y.isDepthTexture)Ne=v(y.format===qn,y.type),ge&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ne,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,Ne,Q.width,Q.height,0,Me,Oe,null));else if(y.isDataTexture)if(je.length>0){D&&ge&&t.texStorage2D(n.TEXTURE_2D,Ee,Ne,je[0].width,je[0].height);for(let oe=0,$=je.length;oe<$;oe++)me=je[oe],D?ne&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,Me,Oe,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ne,me.width,me.height,0,Me,Oe,me.data);y.generateMipmaps=!1}else D?(ge&&t.texStorage2D(n.TEXTURE_2D,Ee,Ne,Q.width,Q.height),ne&&ae(y,Q,Me,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ne,Q.width,Q.height,0,Me,Oe,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ne,je[0].width,je[0].height,Q.depth);for(let oe=0,$=je.length;oe<$;oe++)if(me=je[oe],y.format!==Zt)if(Me!==null)if(D){if(ne)if(y.layerUpdates.size>0){const Ae=Jl(me.width,me.height,y.format,y.type);for(const Xe of y.layerUpdates){const dt=me.data.subarray(Xe*Ae/me.data.BYTES_PER_ELEMENT,(Xe+1)*Ae/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Xe,me.width,me.height,1,Me,dt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,Q.depth,Me,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ne,me.width,me.height,Q.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,Q.depth,Me,Oe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ne,me.width,me.height,Q.depth,0,Me,Oe,me.data)}else{D&&ge&&t.texStorage2D(n.TEXTURE_2D,Ee,Ne,je[0].width,je[0].height);for(let oe=0,$=je.length;oe<$;oe++)me=je[oe],y.format!==Zt?Me!==null?D?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,Me,me.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ne,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ne&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,Me,Oe,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ne,me.width,me.height,0,Me,Oe,me.data)}else if(y.isDataArrayTexture)if(D){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ne,Q.width,Q.height,Q.depth),ne)if(y.layerUpdates.size>0){const oe=Jl(Q.width,Q.height,y.format,y.type);for(const $ of y.layerUpdates){const Ae=Q.data.subarray($*oe/Q.data.BYTES_PER_ELEMENT,($+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,Me,Oe,Ae)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Me,Oe,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,Q.width,Q.height,Q.depth,0,Me,Oe,Q.data);else if(y.isData3DTexture)D?(ge&&t.texStorage3D(n.TEXTURE_3D,Ee,Ne,Q.width,Q.height,Q.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Me,Oe,Q.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,Q.width,Q.height,Q.depth,0,Me,Oe,Q.data);else if(y.isFramebufferTexture){if(ge)if(D)t.texStorage2D(n.TEXTURE_2D,Ee,Ne,Q.width,Q.height);else{let oe=Q.width,$=Q.height;for(let Ae=0;Ae<Ee;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Ne,oe,$,0,Me,Oe,null),oe>>=1,$>>=1}}else if(je.length>0){if(D&&ge){const oe=We(je[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Ne,oe.width,oe.height)}for(let oe=0,$=je.length;oe<$;oe++)me=je[oe],D?ne&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Me,Oe,me):t.texImage2D(n.TEXTURE_2D,oe,Ne,Me,Oe,me);y.generateMipmaps=!1}else if(D){if(ge){const oe=We(Q);t.texStorage2D(n.TEXTURE_2D,Ee,Ne,oe.width,oe.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Oe,Q)}else t.texImage2D(n.TEXTURE_2D,0,Ne,Me,Oe,Q);p(y)&&u(W),Re.__version=K.version,y.onUpdate&&y.onUpdate(y)}k.__version=y.version}function de(k,y,O){if(y.image.length!==6)return;const W=ze(k,y),Z=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+O);const K=i.get(Z);if(Z.version!==K.__version||W===!0){t.activeTexture(n.TEXTURE0+O);const Re=it.getPrimaries(it.workingColorSpace),fe=y.colorSpace===Ai?null:it.getPrimaries(y.colorSpace),Te=y.colorSpace===Ai||Re===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,Me=[];for(let $=0;$<6;$++)!Pe&&!Q?Me[$]=g(y.image[$],!0,s.maxCubemapSize):Me[$]=Q?y.image[$].image:y.image[$],Me[$]=Se(y,Me[$]);const Oe=Me[0],Ne=a.convert(y.format,y.colorSpace),me=a.convert(y.type),je=S(y.internalFormat,Ne,me,y.colorSpace),D=y.isVideoTexture!==!0,ge=K.__version===void 0||W===!0,ne=Z.dataReady;let Ee=A(y,Oe);ye(n.TEXTURE_CUBE_MAP,y);let oe;if(Pe){D&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,je,Oe.width,Oe.height);for(let $=0;$<6;$++){oe=Me[$].mipmaps;for(let Ae=0;Ae<oe.length;Ae++){const Xe=oe[Ae];y.format!==Zt?Ne!==null?D?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,Xe.width,Xe.height,Ne,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,je,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,Xe.width,Xe.height,Ne,me,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,je,Xe.width,Xe.height,0,Ne,me,Xe.data)}}}else{if(oe=y.mipmaps,D&&ge){oe.length>0&&Ee++;const $=We(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,je,$.width,$.height)}for(let $=0;$<6;$++)if(Q){D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Me[$].width,Me[$].height,Ne,me,Me[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,je,Me[$].width,Me[$].height,0,Ne,me,Me[$].data);for(let Ae=0;Ae<oe.length;Ae++){const dt=oe[Ae].image[$].image;D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,dt.width,dt.height,Ne,me,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,je,dt.width,dt.height,0,Ne,me,dt.data)}}else{D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ne,me,Me[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,je,Ne,me,Me[$]);for(let Ae=0;Ae<oe.length;Ae++){const Xe=oe[Ae];D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,Ne,me,Xe.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,je,Ne,me,Xe.image[$])}}}p(y)&&u(n.TEXTURE_CUBE_MAP),K.__version=Z.version,y.onUpdate&&y.onUpdate(y)}k.__version=y.version}function Ce(k,y,O,W,Z,K){const Re=a.convert(O.format,O.colorSpace),fe=a.convert(O.type),Te=S(O.internalFormat,Re,fe,O.colorSpace),Pe=i.get(y),Q=i.get(O);if(Q.__renderTarget=y,!Pe.__hasExternalTextures){const Me=Math.max(1,y.width>>K),Oe=Math.max(1,y.height>>K);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,K,Te,Me,Oe,y.depth,0,Re,fe,null):t.texImage2D(Z,K,Te,Me,Oe,0,Re,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Z,Q.__webglTexture,0,q(y)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Z,Q.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(k,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,k),y.depthBuffer){const W=y.depthTexture,Z=W&&W.isDepthTexture?W.type:null,K=v(y.stencilBuffer,Z),Re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=q(y);be(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,K,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,k)}else{const W=y.textures;for(let Z=0;Z<W.length;Z++){const K=W[Z],Re=a.convert(K.format,K.colorSpace),fe=a.convert(K.type),Te=S(K.internalFormat,Re,fe,K.colorSpace),Pe=q(y);O&&be(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Te,y.width,y.height):be(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Te,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Te,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(k,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const Z=W.__webglTexture,K=q(y);if(y.depthTexture.format===Yn)be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(y.depthTexture.format===qn)be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function st(k){const y=i.get(k),O=k.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==k.depthTexture){const W=k.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=W}if(k.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const W=k.texture.mipmaps;W&&W.length>0?Le(y.__webglFramebuffer[0],k):Le(y.__webglFramebuffer,k)}else if(O){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=n.createRenderbuffer(),He(y.__webglDepthbuffer[W],k,!1);else{const Z=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,K)}}else{const W=k.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),He(y.__webglDepthbuffer,k,!1);else{const Z=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(k,y,O){const W=i.get(k);y!==void 0&&Ce(W.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&st(k)}function Ge(k){const y=k.texture,O=i.get(k),W=i.get(y);k.addEventListener("dispose",C);const Z=k.textures,K=k.isWebGLCubeRenderTarget===!0,Re=Z.length>1;if(Re||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=y.version,r.memory.textures++),K){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let Te=0;Te<y.mipmaps.length;Te++)O.__webglFramebuffer[fe][Te]=n.createFramebuffer()}else O.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)O.__webglFramebuffer[fe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Re)for(let fe=0,Te=Z.length;fe<Te;fe++){const Pe=i.get(Z[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&be(k)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<Z.length;fe++){const Te=Z[fe];O.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const Pe=a.convert(Te.format,Te.colorSpace),Q=a.convert(Te.type),Me=S(Te.internalFormat,Pe,Q,Te.colorSpace,k.isXRRenderTarget===!0),Oe=q(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Me,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),He(O.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ye(n.TEXTURE_CUBE_MAP,y);for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)Ce(O.__webglFramebuffer[fe][Te],k,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te);else Ce(O.__webglFramebuffer[fe],k,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(y)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,Te=Z.length;fe<Te;fe++){const Pe=Z[fe],Q=i.get(Pe);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),ye(n.TEXTURE_2D,Pe),Ce(O.__webglFramebuffer,k,Pe,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),p(Pe)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(fe=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,W.__webglTexture),ye(fe,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)Ce(O.__webglFramebuffer[Te],k,y,n.COLOR_ATTACHMENT0,fe,Te);else Ce(O.__webglFramebuffer,k,y,n.COLOR_ATTACHMENT0,fe,0);p(y)&&u(fe),t.unbindTexture()}k.depthBuffer&&st(k)}function E(k){const y=k.textures;for(let O=0,W=y.length;O<W;O++){const Z=y[O];if(p(Z)){const K=b(k),Re=i.get(Z).__webglTexture;t.bindTexture(K,Re),u(K),t.unbindTexture()}}}const ce=[],te=[];function ue(k){if(k.samples>0){if(be(k)===!1){const y=k.textures,O=k.width,W=k.height;let Z=n.COLOR_BUFFER_BIT;const K=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(k),fe=y.length>1;if(fe)for(let Pe=0;Pe<y.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Te=k.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Pe=0;Pe<y.length;Pe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const Q=i.get(y[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,O,W,0,0,O,W,Z,n.NEAREST),l===!0&&(ce.length=0,te.length=0,ce.push(n.COLOR_ATTACHMENT0+Pe),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ce.push(K),te.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<y.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const Q=i.get(y[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,Q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const y=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function q(k){return Math.min(s.maxSamples,k.samples)}function be(k){const y=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function re(k){const y=r.render.frame;h.get(k)!==y&&(h.set(k,y),k.update())}function Se(k,y){const O=k.colorSpace,W=k.format,Z=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||O!==gn&&O!==Ai&&(it.getTransfer(O)===rt?(W!==Zt||Z!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function We(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Je,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=be}function Tg(n,e){function t(i,s=Ai){let a;const r=it.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Ua)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Na)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ho)return n.BYTE;if(i===Go)return n.SHORT;if(i===Wn)return n.UNSIGNED_SHORT;if(i===Ia)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===Wo)return n.ALPHA;if(i===Xo)return n.RGB;if(i===Zt)return n.RGBA;if(i===Yn)return n.DEPTH_COMPONENT;if(i===qn)return n.DEPTH_STENCIL;if(i===Fa)return n.RED;if(i===Oa)return n.RED_INTEGER;if(i===Ko)return n.RG;if(i===Ba)return n.RG_INTEGER;if(i===za)return n.RGBA_INTEGER;if(i===ws||i===Es||i===Ts||i===As)if(r===rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ws)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Es)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ts)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===As)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ws)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Es)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ts)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===As)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Ha||i===Ga||i===ja)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Va)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ha)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ga)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wa||i===Xa||i===Ka)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Wa||i===Xa)return r===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ka)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ya||i===qa||i===$a||i===Za||i===Ja||i===Qa||i===er||i===tr||i===ir||i===nr||i===sr||i===ar||i===rr||i===or)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ya)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$a)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ja)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===er)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ir)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ar)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===or)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ks||i===lr||i===cr)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ks)return r===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yo||i===ur||i===hr||i===dr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ks)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ur)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Ct,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ii({vertexShader:Ag,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rg extends ji{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,_=null;const g=new Cg,p=t.getContextAttributes();let u=null,b=null;const S=[],v=[],A=new ee;let T=null;const C=new Yt;C.viewport=new mt;const L=new Yt;L.viewport=new mt;const M=[C,L],x=new kd;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=S[j];return ae===void 0&&(ae=new Or,S[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=S[j];return ae===void 0&&(ae=new Or,S[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=S[j];return ae===void 0&&(ae=new Or,S[j]=ae),ae.getHandSpace()};function F(j){const ae=v.indexOf(j.inputSource);if(ae===-1)return;const xe=S[ae];xe!==void 0&&(xe.update(j.inputSource,j.frame,c||r),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let j=0;j<S.length;j++){const ae=v[j];ae!==null&&(v[j]=null,S[j].disconnect(ae))}R=null,I=null,g.reset(),e.setRenderTarget(u),m=null,f=null,d=null,s=null,b=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,de=null,Ce=null;p.depth&&(Ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=p.stencil?qn:Yn,de=p.stencil?Kn:Gi);const He={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ki(f.textureWidth,f.textureHeight,{format:Zt,type:ai,depthTexture:new Rl(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ki(m.framebufferWidth,m.framebufferHeight,{format:Zt,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(j){for(let ae=0;ae<j.removed.length;ae++){const xe=j.removed[ae],de=v.indexOf(xe);de>=0&&(v[de]=null,S[de].disconnect(xe))}for(let ae=0;ae<j.added.length;ae++){const xe=j.added[ae];let de=v.indexOf(xe);if(de===-1){for(let He=0;He<S.length;He++)if(He>=v.length){v.push(xe),de=He;break}else if(v[He]===null){v[He]=xe,de=He;break}if(de===-1)break}const Ce=S[de];Ce&&Ce.connect(xe)}}const B=new P,J=new P;function H(j,ae,xe){B.setFromMatrixPosition(ae.matrixWorld),J.setFromMatrixPosition(xe.matrixWorld);const de=B.distanceTo(J),Ce=ae.projectionMatrix.elements,He=xe.projectionMatrix.elements,Le=Ce[14]/(Ce[10]-1),st=Ce[14]/(Ce[10]+1),Je=(Ce[9]+1)/Ce[5],Ge=(Ce[9]-1)/Ce[5],E=(Ce[8]-1)/Ce[0],ce=(He[8]+1)/He[0],te=Le*E,ue=Le*ce,q=de/(-E+ce),be=q*-E;if(ae.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(be),j.translateZ(q),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ce[10]===-1)j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const re=Le+q,Se=st+q,We=te-be,k=ue+(de-be),y=Je*st/Se*re,O=Ge*st/Se*re;j.projectionMatrix.makePerspective(We,k,y,O,re,Se),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function se(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ae=j.near,xe=j.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),x.near=L.near=C.near=ae,x.far=L.far=C.far=xe,(R!==x.near||I!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,I=x.far),C.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;const de=j.parent,Ce=x.cameras;se(x,de);for(let He=0;He<Ce.length;He++)se(Ce[He],de);Ce.length===2?H(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),he(j,x,de)};function he(j,ae,xe){xe===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Zn*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let _e=null;function ye(j,ae){if(h=ae.getViewerPose(c||r),_=ae,h!==null){const xe=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let de=!1;xe.length!==x.cameras.length&&(x.cameras.length=0,de=!0);for(let Le=0;Le<xe.length;Le++){const st=xe[Le];let Je=null;if(m!==null)Je=m.getViewport(st);else{const E=d.getViewSubImage(f,st);Je=E.viewport,Le===0&&(e.setRenderTargetTextures(b,E.colorTexture,E.depthStencilTexture),e.setRenderTarget(b))}let Ge=M[Le];Ge===void 0&&(Ge=new Yt,Ge.layers.enable(Le),Ge.viewport=new mt,M[Le]=Ge),Ge.matrix.fromArray(st.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(st.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Je.x,Je.y,Je.width,Je.height),Le===0&&(x.matrix.copy(Ge.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),de===!0&&x.cameras.push(Ge)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Le=d.getDepthInformation(xe[0]);Le&&Le.isValid&&Le.texture&&g.init(e,Le,s.renderState)}}for(let xe=0;xe<S.length;xe++){const de=v[xe],Ce=S[xe];de!==null&&Ce!==void 0&&Ce.update(de,ae,c||r)}_e&&_e(j,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),_=null}const ze=new Ql;ze.setAnimationLoop(ye),this.setAnimationLoop=function(j){_e=j},this.dispose=function(){}}}const sn=new li,Pg=new ct;function Lg(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Sl(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,b,S,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(p,u):u.isMeshToonMaterial?(a(p,u),d(p,u)):u.isMeshPhongMaterial?(a(p,u),h(p,u)):u.isMeshStandardMaterial?(a(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,v)):u.isMeshMatcapMaterial?(a(p,u),_(p,u)):u.isMeshDepthMaterial?a(p,u):u.isMeshDistanceMaterial?(a(p,u),g(p,u)):u.isMeshNormalMaterial?a(p,u):u.isLineBasicMaterial?(r(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,b,S):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ft&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ft&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const b=e.get(u),S=b.envMap,v=b.envMapRotation;S&&(p.envMap.value=S,sn.copy(v),sn.x*=-1,sn.y*=-1,sn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(sn.y*=-1,sn.z*=-1),p.envMapRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(sn)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function r(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,b,S){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*b,p.scale.value=S*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,b){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ft&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function g(p,u){const b=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dg(n,e,t,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const v=S.program;i.uniformBlockBinding(b,v)}function c(b,S){let v=s[b.id];v===void 0&&(_(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",p));const A=S.program;i.updateUBOMapping(b,A);const T=e.render.frame;a[b.id]!==T&&(f(b),a[b.id]=T)}function h(b){const S=d();b.__bindingPointIndex=S;const v=n.createBuffer(),A=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function d(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const S=s[b.id],v=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,C=v.length;T<C;T++){const L=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,x=L.length;M<x;M++){const R=L[M];if(m(R,T,M,A)===!0){const I=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let X=0;X<F.length;X++){const B=F[X],J=g(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+G,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,S,v,A){const T=b.value,C=S+"_"+v;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const L=A[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return A[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function _(b){const S=b.uniforms;let v=0;const A=16;for(let C=0,L=S.length;C<L;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let x=0,R=M.length;x<R;x++){const I=M[x],F=Array.isArray(I.value)?I.value:[I.value];for(let G=0,X=F.length;G<X;G++){const B=F[G],J=g(B),H=v%A,se=H%J.boundary,he=H+se;v+=se,he!==0&&A-he<J.storage&&(v+=A-he),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=J.storage}}}const T=v%A;return T>0&&(v+=A-T),b.__size=v,b.__cache={},this}function g(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function p(b){const S=b.target;S.removeEventListener("dispose",p);const v=r.indexOf(S.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function u(){for(const b in s)n.deleteBuffer(s[b]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}class Ig{constructor(e={}){const{canvas:t=uh(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,u=null;const b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Ot;let T=0,C=0,L=null,M=-1,x=null;const R=new mt,I=new mt;let F=null;const G=new et(0);let X=0,B=t.width,J=t.height,H=1,se=null,he=null;const _e=new mt(0,0,B,J),ye=new mt(0,0,B,J);let ze=!1;const j=new zr;let ae=!1,xe=!1;const de=new ct,Ce=new ct,He=new P,Le=new mt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Ge(){return L===null?H:1}let E=i;function ce(w,U){return t.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r178"),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",$,!1),E===null){const U="webgl2";if(E=ce(U,w),E===null)throw ce(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,ue,q,be,re,Se,We,k,y,O,W,Z,K,Re,fe,Te,Pe,Q,Me,Oe,Ne,me,je,D;function ge(){te=new jp(E),te.init(),me=new Tg(E,te),ue=new Fp(E,te,e,me),q=new wg(E,te),ue.reverseDepthBuffer&&f&&q.buffers.depth.setReversed(!0),be=new Kp(E),re=new hg,Se=new Eg(E,te,q,re,ue,me,be),We=new Bp(v),k=new Gp(v),y=new Ld(E),je=new Up(E,y),O=new Wp(E,y,be,je),W=new qp(E,O,y,be),Me=new Yp(E,ue,Se),Te=new Op(re),Z=new ug(v,We,k,te,ue,je,Te),K=new Lg(v,re),Re=new fg,fe=new yg(te),Q=new Ip(v,We,k,q,W,m,l),Pe=new Sg(v,W,ue),D=new Dg(E,be,ue,q),Oe=new Np(E,te,be),Ne=new Xp(E,te,be),be.programs=Z.programs,v.capabilities=ue,v.extensions=te,v.properties=re,v.renderLists=Re,v.shadowMap=Pe,v.state=q,v.info=be}ge();const ne=new Rg(v,E);this.xr=ne,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(B,J,!1))},this.getSize=function(w){return w.set(B,J)},this.setSize=function(w,U,z=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,J=U,t.width=Math.floor(w*H),t.height=Math.floor(U*H),z===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(B*H,J*H).floor()},this.setDrawingBufferSize=function(w,U,z){B=w,J=U,H=z,t.width=Math.floor(w*z),t.height=Math.floor(U*z),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,U,z,V){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,U,z,V),q.viewport(R.copy(_e).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,U,z,V){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,U,z,V),q.scissor(I.copy(ye).multiplyScalar(H).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){q.setScissorTest(ze=w)},this.setOpaqueSort=function(w){se=w},this.setTransparentSort=function(w){he=w},this.getClearColor=function(w){return w.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,z=!0){let V=0;if(w){let N=!1;if(L!==null){const le=L.texture.format;N=le===za||le===Ba||le===Oa}if(N){const le=L.texture.type,ve=le===ai||le===Gi||le===Wn||le===Kn||le===Ua||le===Na,ke=Q.getClearColor(),we=Q.getClearAlpha(),Be=ke.r,Ve=ke.g,Ie=ke.b;ve?(_[0]=Be,_[1]=Ve,_[2]=Ie,_[3]=we,E.clearBufferuiv(E.COLOR,0,_)):(g[0]=Be,g[1]=Ve,g[2]=Ie,g[3]=we,E.clearBufferiv(E.COLOR,0,g))}else V|=E.COLOR_BUFFER_BIT}U&&(V|=E.DEPTH_BUFFER_BIT),z&&(V|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",$,!1),Q.dispose(),Re.dispose(),fe.dispose(),re.dispose(),We.dispose(),k.dispose(),W.dispose(),je.dispose(),D.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",nu),ne.removeEventListener("sessionend",su),un.stop()};function Ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=be.autoReset,U=Pe.enabled,z=Pe.autoUpdate,V=Pe.needsUpdate,N=Pe.type;ge(),be.autoReset=w,Pe.enabled=U,Pe.autoUpdate=z,Pe.needsUpdate=V,Pe.type=N}function $(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ae(w){const U=w.target;U.removeEventListener("dispose",Ae),Xe(U)}function Xe(w){dt(w),re.remove(w)}function dt(w){const U=re.get(w).programs;U!==void 0&&(U.forEach(function(z){Z.releaseProgram(z)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,z,V,N,le){U===null&&(U=st);const ve=N.isMesh&&N.matrixWorld.determinant()<0,ke=L0(w,U,z,V,N);q.setMaterial(V,ve);let we=z.index,Be=1;if(V.wireframe===!0){if(we=O.getWireframeAttribute(z),we===void 0)return;Be=2}const Ve=z.drawRange,Ie=z.attributes.position;let Qe=Ve.start*Be,lt=(Ve.start+Ve.count)*Be;le!==null&&(Qe=Math.max(Qe,le.start*Be),lt=Math.min(lt,(le.start+le.count)*Be)),we!==null?(Qe=Math.max(Qe,0),lt=Math.min(lt,we.count)):Ie!=null&&(Qe=Math.max(Qe,0),lt=Math.min(lt,Ie.count));const yt=lt-Qe;if(yt<0||yt===1/0)return;je.setup(N,V,ke,z,we);let ft,ut=Oe;if(we!==null&&(ft=y.get(we),ut=Ne,ut.setIndex(ft)),N.isMesh)V.wireframe===!0?(q.setLineWidth(V.wireframeLinewidth*Ge()),ut.setMode(E.LINES)):ut.setMode(E.TRIANGLES);else if(N.isLine){let Ue=V.linewidth;Ue===void 0&&(Ue=1),q.setLineWidth(Ue*Ge()),N.isLineSegments?ut.setMode(E.LINES):N.isLineLoop?ut.setMode(E.LINE_LOOP):ut.setMode(E.LINE_STRIP)}else N.isPoints?ut.setMode(E.POINTS):N.isSprite&&ut.setMode(E.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)yn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ut.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ue=N._multiDrawStarts,_t=N._multiDrawCounts,nt=N._multiDrawCount,Wt=we?y.get(we).bytesPerElement:1,jn=re.get(V).currentProgram.getUniforms();for(let Xt=0;Xt<nt;Xt++)jn.setValue(E,"_gl_DrawID",Xt),ut.render(Ue[Xt]/Wt,_t[Xt])}else if(N.isInstancedMesh)ut.renderInstances(Qe,yt,N.count);else if(z.isInstancedBufferGeometry){const Ue=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,_t=Math.min(z.instanceCount,Ue);ut.renderInstances(Qe,yt,_t)}else ut.render(Qe,yt)};function at(w,U,z){w.transparent===!0&&w.side===pi&&w.forceSinglePass===!1?(w.side=Ft,w.needsUpdate=!0,xa(w,U,z),w.side=wi,w.needsUpdate=!0,xa(w,U,z),w.side=pi):xa(w,U,z)}this.compile=function(w,U,z=null){z===null&&(z=w),u=fe.get(z),u.init(U),S.push(u),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),w!==z&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const le=N.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){const ke=le[ve];at(ke,z,N),V.add(ke)}else at(le,z,N),V.add(le)}),u=S.pop(),V},this.compileAsync=function(w,U,z=null){const V=this.compile(w,U,z);return new Promise(N=>{function le(){if(V.forEach(function(ve){re.get(ve).currentProgram.isReady()&&V.delete(ve)}),V.size===0){N(w);return}setTimeout(le,10)}te.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ni=null;function Si(w){ni&&ni(w)}function nu(){un.stop()}function su(){un.start()}const un=new Ql;un.setAnimationLoop(Si),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(w){ni=w,ne.setAnimationLoop(w),w===null?un.stop():un.start()},ne.addEventListener("sessionstart",nu),ne.addEventListener("sessionend",su),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,U,L),u=fe.get(w,S.length),u.init(U),S.push(u),Ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(Ce),xe=this.localClippingEnabled,ae=Te.init(this.clippingPlanes,xe),p=Re.get(w,b.length),p.init(),b.push(p),ne.enabled===!0&&ne.isPresenting===!0){const le=v.xr.getDepthSensingMesh();le!==null&&Po(le,U,-1/0,v.sortObjects)}Po(w,U,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(se,he),Je=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Je&&Q.addToRenderList(p,w),this.info.render.frame++,ae===!0&&Te.beginShadows();const z=u.state.shadowsArray;Pe.render(z,w,U),ae===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,N=p.transmissive;if(u.setupLights(),U.isArrayCamera){const le=U.cameras;if(N.length>0)for(let ve=0,ke=le.length;ve<ke;ve++){const we=le[ve];ru(V,N,w,we)}Je&&Q.render(w);for(let ve=0,ke=le.length;ve<ke;ve++){const we=le[ve];au(p,w,we,we.viewport)}}else N.length>0&&ru(V,N,w,U),Je&&Q.render(w),au(p,w,U);L!==null&&C===0&&(Se.updateMultisampleRenderTarget(L),Se.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,U),je.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(u=S[S.length-1],ae===!0&&Te.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Po(w,U,z,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){V&&Le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);const ve=W.update(w),ke=w.material;ke.visible&&p.push(w,ve,ke,z,Le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){const ve=W.update(w),ke=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Le.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Le.copy(ve.boundingSphere.center)),Le.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(ke)){const we=ve.groups;for(let Be=0,Ve=we.length;Be<Ve;Be++){const Ie=we[Be],Qe=ke[Ie.materialIndex];Qe&&Qe.visible&&p.push(w,ve,Qe,z,Le.z,Ie)}}else ke.visible&&p.push(w,ve,ke,z,Le.z,null)}}const le=w.children;for(let ve=0,ke=le.length;ve<ke;ve++)Po(le[ve],U,z,V)}function au(w,U,z,V){const N=w.opaque,le=w.transmissive,ve=w.transparent;u.setupLightsView(z),ae===!0&&Te.setGlobalState(v.clippingPlanes,z),V&&q.viewport(R.copy(V)),N.length>0&&ya(N,U,z),le.length>0&&ya(le,U,z),ve.length>0&&ya(ve,U,z),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function ru(w,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new Ki(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Xn:ai,minFilter:Hi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const le=u.state.transmissionRenderTarget[V.id],ve=V.viewport||R;le.setSize(ve.z*v.transmissionResolutionScale,ve.w*v.transmissionResolutionScale);const ke=v.getRenderTarget(),we=v.getActiveCubeFace(),Be=v.getActiveMipmapLevel();v.setRenderTarget(le),v.getClearColor(G),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Je&&Q.render(z);const Ve=v.toneMapping;v.toneMapping=Ti;const Ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),ae===!0&&Te.setGlobalState(v.clippingPlanes,V),ya(w,z,V),Se.updateMultisampleRenderTarget(le),Se.updateRenderTargetMipmap(le),te.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let lt=0,yt=U.length;lt<yt;lt++){const ft=U[lt],ut=ft.object,Ue=ft.geometry,_t=ft.material,nt=ft.group;if(_t.side===pi&&ut.layers.test(V.layers)){const Wt=_t.side;_t.side=Ft,_t.needsUpdate=!0,ou(ut,z,V,Ue,_t,nt),_t.side=Wt,_t.needsUpdate=!0,Qe=!0}}Qe===!0&&(Se.updateMultisampleRenderTarget(le),Se.updateRenderTargetMipmap(le))}v.setRenderTarget(ke,we,Be),v.setClearColor(G,X),Ie!==void 0&&(V.viewport=Ie),v.toneMapping=Ve}function ya(w,U,z){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,le=w.length;N<le;N++){const ve=w[N],ke=ve.object,we=ve.geometry,Be=ve.group;let Ve=ve.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),ke.layers.test(z.layers)&&ou(ke,U,z,we,Ve,Be)}}function ou(w,U,z,V,N,le){w.onBeforeRender(v,U,z,V,N,le),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,U,z,V,w,le),N.transparent===!0&&N.side===pi&&N.forceSinglePass===!1?(N.side=Ft,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,w,le),N.side=wi,N.needsUpdate=!0,v.renderBufferDirect(z,U,V,N,w,le),N.side=pi):v.renderBufferDirect(z,U,V,N,w,le),w.onAfterRender(v,U,z,V,N,le)}function xa(w,U,z){U.isScene!==!0&&(U=st);const V=re.get(w),N=u.state.lights,le=u.state.shadowsArray,ve=N.state.version,ke=Z.getParameters(w,N.state,le,U,z),we=Z.getProgramCacheKey(ke);let Be=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?k:We).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",Ae),Be=new Map,V.programs=Be);let Ve=Be.get(we);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===ve)return cu(w,ke),Ve}else ke.uniforms=Z.getUniforms(w),w.onBeforeCompile(ke,v),Ve=Z.acquireProgram(ke,we),Be.set(we,Ve),V.uniforms=ke.uniforms;const Ie=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=Te.uniform),cu(w,ke),V.needsLights=I0(w),V.lightsStateVersion=ve,V.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function lu(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=aa.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function cu(w,U){const z=re.get(w);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function L0(w,U,z,V,N){U.isScene!==!0&&(U=st),Se.resetTextureUnits();const le=U.fog,ve=V.isMeshStandardMaterial?U.environment:null,ke=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:gn,we=(V.isMeshStandardMaterial?k:We).get(V.envMap||ve),Be=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ve=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!z.morphAttributes.position,Qe=!!z.morphAttributes.normal,lt=!!z.morphAttributes.color;let yt=Ti;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(yt=v.toneMapping);const ft=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ut=ft!==void 0?ft.length:0,Ue=re.get(V),_t=u.state.lights;if(ae===!0&&(xe===!0||w!==x)){const Nt=w===x&&V.id===M;Te.setState(V,w,Nt)}let nt=!1;V.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==_t.state.version||Ue.outputColorSpace!==ke||N.isBatchedMesh&&Ue.batching===!1||!N.isBatchedMesh&&Ue.batching===!0||N.isBatchedMesh&&Ue.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ue.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ue.instancing===!1||!N.isInstancedMesh&&Ue.instancing===!0||N.isSkinnedMesh&&Ue.skinning===!1||!N.isSkinnedMesh&&Ue.skinning===!0||N.isInstancedMesh&&Ue.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ue.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ue.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ue.instancingMorph===!1&&N.morphTexture!==null||Ue.envMap!==we||V.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Te.numPlanes||Ue.numIntersection!==Te.numIntersection)||Ue.vertexAlphas!==Be||Ue.vertexTangents!==Ve||Ue.morphTargets!==Ie||Ue.morphNormals!==Qe||Ue.morphColors!==lt||Ue.toneMapping!==yt||Ue.morphTargetsCount!==ut)&&(nt=!0):(nt=!0,Ue.__version=V.version);let Wt=Ue.currentProgram;nt===!0&&(Wt=xa(V,U,N));let jn=!1,Xt=!1,xs=!1;const pt=Wt.getUniforms(),qt=Ue.uniforms;if(q.useProgram(Wt.program)&&(jn=!0,Xt=!0,xs=!0),V.id!==M&&(M=V.id,Xt=!0),jn||x!==w){q.buffers.depth.getReversed()?(de.copy(w.projectionMatrix),dh(de),fh(de),pt.setValue(E,"projectionMatrix",de)):pt.setValue(E,"projectionMatrix",w.projectionMatrix),pt.setValue(E,"viewMatrix",w.matrixWorldInverse);const Vt=pt.map.cameraPosition;Vt!==void 0&&Vt.setValue(E,He.setFromMatrixPosition(w.matrixWorld)),ue.logarithmicDepthBuffer&&pt.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pt.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Xt=!0,xs=!0)}if(N.isSkinnedMesh){pt.setOptional(E,N,"bindMatrix"),pt.setOptional(E,N,"bindMatrixInverse");const Nt=N.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),pt.setValue(E,"boneTexture",Nt.boneTexture,Se))}N.isBatchedMesh&&(pt.setOptional(E,N,"batchingTexture"),pt.setValue(E,"batchingTexture",N._matricesTexture,Se),pt.setOptional(E,N,"batchingIdTexture"),pt.setValue(E,"batchingIdTexture",N._indirectTexture,Se),pt.setOptional(E,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(E,"batchingColorTexture",N._colorsTexture,Se));const $t=z.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Me.update(N,z,Wt),(Xt||Ue.receiveShadow!==N.receiveShadow)&&(Ue.receiveShadow=N.receiveShadow,pt.setValue(E,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qt.envMap.value=we,qt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(qt.envMapIntensity.value=U.environmentIntensity),Xt&&(pt.setValue(E,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&D0(qt,xs),le&&V.fog===!0&&K.refreshFogUniforms(qt,le),K.refreshMaterialUniforms(qt,V,H,J,u.state.transmissionRenderTarget[w.id]),aa.upload(E,lu(Ue),qt,Se)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(aa.upload(E,lu(Ue),qt,Se),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pt.setValue(E,"center",N.center),pt.setValue(E,"modelViewMatrix",N.modelViewMatrix),pt.setValue(E,"normalMatrix",N.normalMatrix),pt.setValue(E,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Nt=V.uniformsGroups;for(let Vt=0,Lo=Nt.length;Vt<Lo;Vt++){const hn=Nt[Vt];D.update(hn,Wt),D.bind(hn,Wt)}}return Wt}function D0(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function I0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,U,z){const V=re.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=U,re.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const z=re.get(w);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const U0=E.createFramebuffer();this.setRenderTarget=function(w,U=0,z=0){L=w,T=U,C=z;let V=!0,N=null,le=!1,ve=!1;if(w){const we=re.get(w);if(we.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(E.FRAMEBUFFER,null),V=!1;else if(we.__webglFramebuffer===void 0)Se.setupRenderTarget(w);else if(we.__hasExternalTextures)Se.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(we.__boundDepthTexture!==Ie){if(Ie!==null&&re.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(w)}}const Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ve=!0);const Ve=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?N=Ve[U][z]:N=Ve[U],le=!0):w.samples>0&&Se.useMultisampledRTT(w)===!1?N=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[z]:N=Ve,R.copy(w.viewport),I.copy(w.scissor),F=w.scissorTest}else R.copy(_e).multiplyScalar(H).floor(),I.copy(ye).multiplyScalar(H).floor(),F=ze;if(z!==0&&(N=U0),q.bindFramebuffer(E.FRAMEBUFFER,N)&&V&&q.drawBuffers(w,N),q.viewport(R),q.scissor(I),q.setScissorTest(F),le){const we=re.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,z)}else if(ve){const we=re.get(w.texture),Be=U;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,we.__webglTexture,z,Be)}else if(w!==null&&z!==0){const we=re.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,we.__webglTexture,z)}M=-1},this.readRenderTargetPixels=function(w,U,z,V,N,le,ve,ke=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){q.bindFramebuffer(E.FRAMEBUFFER,we);try{const Be=w.textures[ke],Ve=Be.format,Ie=Be.type;if(!ue.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&z>=0&&z<=w.height-N&&(w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ke),E.readPixels(U,z,V,N,me.convert(Ve),me.convert(Ie),le))}finally{const Be=L!==null?re.get(L).__webglFramebuffer:null;q.bindFramebuffer(E.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,U,z,V,N,le,ve,ke=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we)if(U>=0&&U<=w.width-V&&z>=0&&z<=w.height-N){q.bindFramebuffer(E.FRAMEBUFFER,we);const Be=w.textures[ke],Ve=Be.format,Ie=Be.type;if(!ue.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.bufferData(E.PIXEL_PACK_BUFFER,le.byteLength,E.STREAM_READ),w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ke),E.readPixels(U,z,V,N,me.convert(Ve),me.convert(Ie),0);const lt=L!==null?re.get(L).__webglFramebuffer:null;q.bindFramebuffer(E.FRAMEBUFFER,lt);const yt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await hh(E,yt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,le),E.deleteBuffer(Qe),E.deleteSync(yt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,z=0){const V=Math.pow(2,-z),N=Math.floor(w.image.width*V),le=Math.floor(w.image.height*V),ve=U!==null?U.x:0,ke=U!==null?U.y:0;Se.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,z,0,0,ve,ke,N,le),q.unbindTexture()};const N0=E.createFramebuffer(),F0=E.createFramebuffer();this.copyTextureToTexture=function(w,U,z=null,V=null,N=0,le=null){le===null&&(N!==0?(yn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=N,N=0):le=0);let ve,ke,we,Be,Ve,Ie,Qe,lt,yt;const ft=w.isCompressedTexture?w.mipmaps[le]:w.image;if(z!==null)ve=z.max.x-z.min.x,ke=z.max.y-z.min.y,we=z.isBox3?z.max.z-z.min.z:1,Be=z.min.x,Ve=z.min.y,Ie=z.isBox3?z.min.z:0;else{const $t=Math.pow(2,-N);ve=Math.floor(ft.width*$t),ke=Math.floor(ft.height*$t),w.isDataArrayTexture?we=ft.depth:w.isData3DTexture?we=Math.floor(ft.depth*$t):we=1,Be=0,Ve=0,Ie=0}V!==null?(Qe=V.x,lt=V.y,yt=V.z):(Qe=0,lt=0,yt=0);const ut=me.convert(U.format),Ue=me.convert(U.type);let _t;U.isData3DTexture?(Se.setTexture3D(U,0),_t=E.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Se.setTexture2DArray(U,0),_t=E.TEXTURE_2D_ARRAY):(Se.setTexture2D(U,0),_t=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,U.unpackAlignment);const nt=E.getParameter(E.UNPACK_ROW_LENGTH),Wt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),jn=E.getParameter(E.UNPACK_SKIP_PIXELS),Xt=E.getParameter(E.UNPACK_SKIP_ROWS),xs=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ft.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ft.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Be),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ve),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ie);const pt=w.isDataArrayTexture||w.isData3DTexture,qt=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const $t=re.get(w),Nt=re.get(U),Vt=re.get($t.__renderTarget),Lo=re.get(Nt.__renderTarget);q.bindFramebuffer(E.READ_FRAMEBUFFER,Vt.__webglFramebuffer),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let hn=0;hn<we;hn++)pt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,re.get(w).__webglTexture,N,Ie+hn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,re.get(U).__webglTexture,le,yt+hn)),E.blitFramebuffer(Be,Ve,ve,ke,Qe,lt,ve,ke,E.DEPTH_BUFFER_BIT,E.NEAREST);q.bindFramebuffer(E.READ_FRAMEBUFFER,null),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(N!==0||w.isRenderTargetTexture||re.has(w)){const $t=re.get(w),Nt=re.get(U);q.bindFramebuffer(E.READ_FRAMEBUFFER,N0),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,F0);for(let Vt=0;Vt<we;Vt++)pt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$t.__webglTexture,N,Ie+Vt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$t.__webglTexture,N),qt?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Nt.__webglTexture,le,yt+Vt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Nt.__webglTexture,le),N!==0?E.blitFramebuffer(Be,Ve,ve,ke,Qe,lt,ve,ke,E.COLOR_BUFFER_BIT,E.NEAREST):qt?E.copyTexSubImage3D(_t,le,Qe,lt,yt+Vt,Be,Ve,ve,ke):E.copyTexSubImage2D(_t,le,Qe,lt,Be,Ve,ve,ke);q.bindFramebuffer(E.READ_FRAMEBUFFER,null),q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else qt?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(_t,le,Qe,lt,yt,ve,ke,we,ut,Ue,ft.data):U.isCompressedArrayTexture?E.compressedTexSubImage3D(_t,le,Qe,lt,yt,ve,ke,we,ut,ft.data):E.texSubImage3D(_t,le,Qe,lt,yt,ve,ke,we,ut,Ue,ft):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,le,Qe,lt,ve,ke,ut,Ue,ft.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,le,Qe,lt,ft.width,ft.height,ut,ft.data):E.texSubImage2D(E.TEXTURE_2D,le,Qe,lt,ve,ke,ut,Ue,ft);E.pixelStorei(E.UNPACK_ROW_LENGTH,nt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Wt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,jn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Xt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,xs),le===0&&U.generateMipmaps&&E.generateMipmap(_t),q.unbindTexture()},this.copyTextureToTexture3D=function(w,U,z=null,V=null,N=0){return yn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,z,V,N)},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&Se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Se.setTextureCube(w,0):w.isData3DTexture?Se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Se.setTexture2DArray(w,0):Se.setTexture2D(w,0),q.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,q.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const kc={type:"change"},co={type:"start"},Cc={type:"end"},oa=new wr,Rc=new Ni,Ug=Math.cos(70*Qn.DEG2RAD),Et=new P,zt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uo=1e-6;class Ng extends Rd{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:di.ROTATE,MIDDLE:di.DOLLY,RIGHT:di.PAN},this.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Xi,this._lastTargetPosition=new P,this._quat=new Xi().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zl,this._sphericalDelta=new Zl,this._scale=1,this._panOffset=new P,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new P,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Og.bind(this),this._onPointerDown=Fg.bind(this),this._onPointerUp=Bg.bind(this),this._onContextMenu=Xg.bind(this),this._onMouseWheel=Hg.bind(this),this._onKeyDown=Gg.bind(this),this._onTouchStart=jg.bind(this),this._onTouchMove=Wg.bind(this),this._onMouseDown=zg.bind(this),this._onMouseMove=Vg.bind(this),this._interceptControlDown=Kg.bind(this),this._interceptControlUp=Yg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kc),this.update(),this.state=ot.NONE}update(e=null){const t=this.object.position;Et.copy(t).sub(this.target),Et.applyQuaternion(this._quat),this._spherical.setFromVector3(Et),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=zt:i>Math.PI&&(i-=zt),s<-Math.PI?s+=zt:s>Math.PI&&(s-=zt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Et.setFromSpherical(this._spherical),Et.applyQuaternion(this._quatInverse),t.copy(this.target).add(Et),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Et.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(oa.origin.copy(this.object.position),oa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oa.direction))<Ug?this.object.lookAt(this.target):(Rc.setFromNormalAndCoplanarPoint(this.object.up,this.target),oa.intersectPlane(Rc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uo||this._lastTargetPosition.distanceToSquared(this.target)>uo?(this.dispatchEvent(kc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?zt/60*this.autoRotateSpeed*e:zt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Et.setFromMatrixColumn(t,0),Et.multiplyScalar(-e),this._panOffset.add(Et)}_panUp(e,t){this.screenSpacePanning===!0?Et.setFromMatrixColumn(t,1):(Et.setFromMatrixColumn(t,0),Et.crossVectors(this.object.up,Et)),Et.multiplyScalar(e),this._panOffset.add(Et)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Et.copy(s).sub(this.target);let a=Et.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,r=i.width,o=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Fg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Og(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Bg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cc),this.state=ot.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zg(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ot.DOLLY;break;case di.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}break;case di.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(co)}function Vg(n){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Hg(n){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(n.preventDefault(),this.dispatchEvent(co),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Cc))}function Gg(n){this.enabled!==!1&&this._handleKeyDown(n)}function jg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Mi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ot.TOUCH_ROTATE;break;case Mi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case Mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ot.TOUCH_DOLLY_PAN;break;case Mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(co)}function Wg(n){switch(this._trackPointer(n),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ot.NONE}}function Xg(n){this.enabled!==!1&&n.preventDefault()}function Kg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class qg extends Ng{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:di.PAN,MIDDLE:di.DOLLY,RIGHT:di.ROTATE},this.touches={ONE:Mi.PAN,TWO:Mi.DOLLY_ROTATE}}}const Pt=n=>new et(n),Fi=Qn.clamp,Ut=Qn.lerp,la=(n,e,t)=>{const i=Fi((t-n)/(e-n),0,1);return i*i*(3-2*i)},St={plinthSide:13083763,forest:5595439,sea:2910827,land:14272931,river:3109990,grass:7307830,tree:5202729,plaster:15853263,brick:10765868,terracotta:11817004,stone:13616820,slate:5131079,copper:7314566,glass:6260107,concrete:14209990,wood:9071176,bronze:4864554,white:16249834},Pc={old:{h:[.26,.6],w:[.3,.58],d:[.26,.48],gable:.92,jitter:.5,walls:[15721416,15323038,15385262,15986662,14469280,14997432],roofs:[11817004,10831402,12608826,10108710]},baroque:{h:[.3,.66],w:[.34,.66],d:[.3,.52],gable:.85,jitter:.35,walls:[15853263,15191192,15651520,16117988],roofs:[11817004,11029035,9387300]},bohemian:{h:[.22,.5],w:[.28,.54],d:[.26,.5],gable:.88,jitter:.6,walls:[14865077,14070922,13613472,15260870,13222568],roofs:[11555887,9062958,10308140,7166540]},wood:{h:[.16,.3],w:[.26,.46],d:[.24,.4],gable:.96,jitter:.55,walls:[9071176,10518101,8227448,12032626,13218956],roofs:[6965818,8147264,6183509,9061936]},soviet:{h:[.6,1.3],w:[.9,1.6],d:[.26,.34],gable:0,jitter:.08,step:.18,walls:[14472905,13617595,14999506,13813940],roofs:[9275260]},industrial:{h:[.26,.52],w:[.5,1.05],d:[.34,.7],gable:.45,jitter:.12,walls:[10242608,11033146,9329220,11758149,14206888],roofs:[6117973,7033928,8010278]},plain:{h:[.22,.44],w:[.3,.5],d:[.26,.44],gable:.9,jitter:.3,walls:[15721416,15258541,15985888,14862758,14668733],roofs:[11817004,10831402,12608826,9387300,7166540]},contrast:{h:[.16,.34],w:[.26,.46],d:[.24,.42],gable:.9,jitter:.5,towers:.22,walls:[9071176,10518101,12032626,14206888,15195332],roofs:[6965818,8147264,6183509]}},Vn=n=>{let e=2166136261;for(let t=0;t<n.length;t+=1)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}},$g=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function Zg(){const n=[-.5,0,-.5],e=[.5,0,-.5],t=[.5,1,0],i=[-.5,1,0],s=[.5,0,.5],a=[-.5,0,.5],r=[-.5,1,0],l=[n,t,e,n,i,t,s,r,a,s,[.5,1,0],r,a,i,n,e,t,s],c=new Bt;return c.setAttribute("position",new gt(l.flat(),3)),c.computeVertexNormals(),c}const ca=Zg();function Jg(n,e,t){let i=!1;for(let s=0,a=t.length-1;s<t.length;a=s,s+=1){const[r,o]=t[s],[l,c]=t[a];o>e!=c>e&&n<(l-r)*(e-o)/(c-o)+r&&(i=!i)}return i}function Lc(n,e={}){const t=e.floor??.15,i=e.bay??.13,s=e.share??.55;return n.userData.night={value:0},n.onBeforeCompile=a=>{a.uniforms.uNight=n.userData.night,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWinP;
varying vec3 vWinN;
varying vec3 vWinS;
varying vec2 vWinSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vWinS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vWinSeed = instanceMatrix[3].xz;
        #else
          vWinS = vec3(1.0);
          vWinSeed = vec2(0.0);
        #endif
        vWinP = position * vWinS;
        vWinN = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uNight;
        varying vec3 vWinP;
        varying vec3 vWinN;
        varying vec3 vWinS;
        varying vec2 vWinSeed;
        float winHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float winMask(out float lit) {
          lit = 0.0;
          if (abs(vWinN.y) > 0.5) return 0.0;
          float u = abs(vWinN.x) > 0.5 ? vWinP.z : vWinP.x;
          float side = abs(vWinN.x) > 0.5 ? sign(vWinN.x) : 2.0 * sign(vWinN.z);
          float y = vWinP.y;
          if (y < ${(t*.55).toFixed(3)} || y > vWinS.y - ${(t*.25).toFixed(3)}) return 0.0;
          vec2 cell = vec2(u / ${i.toFixed(3)}, y / ${t.toFixed(3)});
          vec2 f = fract(cell);
          float m = step(0.3, f.x) * step(f.x, 0.7) * step(0.3, f.y) * step(f.y, 0.78);
          lit = step(winHash(floor(cell) + vWinSeed * 17.0 + side), ${s.toFixed(2)});
          return m;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float winLit;
        float winM = winMask(winLit);
        diffuseColor.rgb *= mix(1.0, 0.5, winM);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += winM * winLit * uNight * vec3(1.0, 0.68, 0.32) * 2.6;`)},n.customProgramCacheKey=()=>`windows-${t}-${i}-${s}`,n}function Dc(n,e){const t=n.onBeforeCompile,i=n.customProgramCacheKey;return n.onBeforeCompile=(s,a)=>{t?.call(n,s,a),s.uniforms.uFocus=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uFocus;`).replace("#include <project_vertex>",`vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        vec4 sinkWorld = modelMatrix * mvPosition;
        #ifdef USE_INSTANCING
          vec2 sinkAt = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz;
        #else
          vec2 sinkAt = sinkWorld.xz;
        #endif
        float sinkD = distance(sinkAt, uFocus.xy);
        sinkWorld.y *= mix(1.0, 0.12, uFocus.w * (1.0 - smoothstep(uFocus.z * 0.6, uFocus.z, sinkD)));
        mvPosition = viewMatrix * sinkWorld;
        gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>`sink-${i?i.call(n):n.type}`,n}function Qg(){const n=document.createElement("canvas");n.width=512,n.height=512;const e=n.getContext("2d");e.fillStyle="#6b4a33",e.fillRect(0,0,512,512);const t=Vn("walnut");for(let s=0;s<180;s+=1){const a=t()*512;e.strokeStyle=`rgba(${t()>.5?"40,24,14":"120,86,58"},${.08+t()*.18})`,e.lineWidth=.6+t()*3,e.beginPath(),e.moveTo(0,a);for(let r=0;r<=512;r+=32)e.lineTo(r,a+Math.sin(r*.01+s)*(2+t()*5));e.stroke()}const i=new jh(n);return i.colorSpace=Ot,i.wrapS=i.wrapT=Ss,i.repeat.set(6,6),i.anisotropy=4,i}class Hn{constructor(e,t,i={},s={}){this.canvas=e,this.city=t,this.config=t.scene,this.districts=t.districts,this.callbacks=i,this.center={lat:this.config.center[0],lon:this.config.center[1]},this.scaleX=this.config.scale[0],this.scaleZ=this.config.scale[1],this.phone=window.innerWidth<720,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.selection={level:"city",districtId:null,landmarkId:null},this.pointerDown=null,this.hovered=null,this.cameraTween=null,this.frame=0,this.destroyed=!1,this.districtEntries=new Map,this.landmarkEntries=new Map,this.raycastTargets=[],this.windowMaterials=[],this.glowMaterials=[],this.exclusions=[],this.inset={x:0,y:0,tx:0,ty:0},this.revealStartedAt=performance.now(),this.revealing=!this.reducedMotion&&!s.still,this.sun=s.sun??.8,this.focus={value:new mt(0,0,1.4,0)},this.focusTarget=0,this.initRenderer(s),this.initScene(),this.createTableAndPlinth(),this.createWater(),this.createDistricts(),this.createTrees(),this.initControls(),this.bindEvents(),this.resize(),this.setSun(this.sun),this.setSelection(this.selection,!0),this.requestRender()}initRenderer(e){this.renderer=new Ig({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.preserveDrawingBuffer}),this.renderer.outputColorSpace=Ot,this.renderer.toneMapping=zo,this.renderer.toneMappingExposure=1,this.maxDpr=e.maxDpr||(this.phone?1.5:1.75),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.maxDpr)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Uo}initScene(){this.scene=new Oh,this.camera=new Yt(32,1,.1,160),this.camera.position.set(-2.8,20.5,23.5),this.world=new Zi,this.scene.add(this.world),this.hemiLight=new wd(13623534,5916210,1),this.scene.add(this.hemiLight),this.sunLight=new Ad(16773590,3),this.sunLight.castShadow=!0;const e=this.phone?1024:2048;this.sunLight.shadow.mapSize.set(e,e);const t=this.sunLight.shadow.camera;t.left=-21,t.right=21,t.top=21,t.bottom=-21,t.near=1,t.far=110,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.025,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.raycaster=new Cd,this.pointer=new ee}createTableAndPlinth(){const e=this.config.groundShapes||[],t=e.flat(),i=t.map(([u])=>u),s=t.map(([,u])=>-u),a=1.1,r=Math.min(...i)-a,o=Math.max(...i)+a,l=Math.min(...s)-a,c=Math.max(...s)+a;this.bounds={minX:r,maxX:o,minZ:l,maxZ:c};const h=this.config.plinth==="water";this.tableMaterial=new ui({color:16777215,map:Qg(),roughness:.62});const d=new At(new gs(220,220),this.tableMaterial);d.rotation.x=-Math.PI/2,d.position.y=-.95,d.receiveShadow=!0,this.scene.add(d);const f=o-r,m=c-l,_=new ui({color:St.plinthSide,roughness:.8}),g=new ui({color:h?St.sea:St.forest,roughness:h?.32:.95}),p=new At(new Di(f,.93,m),[_,_,g,_,_,_]);p.position.set((r+o)/2,-.95+.465,(l+c)/2),p.receiveShadow=!0,p.castShadow=!0,this.scene.add(p),this.plinthTop=g,this.landMaterial=new ui({color:St.land,roughness:.96}),this.landShapes=e.map(u=>u.map(([b,S])=>[b,-S])),e.forEach(u=>{const b=new $r;u.forEach(([A,T],C)=>C?b.lineTo(A,T):b.moveTo(A,T)),b.closePath();const S=new ps(b,{depth:.1,bevelEnabled:!1});S.rotateX(-Math.PI/2),S.translate(0,-.1,0);const v=new At(S,this.landMaterial);v.receiveShadow=!0,v.castShadow=!0,this.world.add(v)})}onLand(e,t){return this.landShapes.some(i=>Jg(e,t,i))}createWater(){this.riverMaterial=new ui({color:St.river,roughness:.2,metalness:.05}),this.riverSamples=[],(this.config.waterRoutes||[]).forEach(e=>{const t=this.createRibbon(e.points,e.width,this.riverMaterial,.006);t.receiveShadow=!0,this.world.add(t),new Yr(e.points.map(([s,a])=>new P(s,0,a)),!1,"catmullrom",.35).getSpacedPoints(160).forEach(s=>this.riverSamples.push({x:s.x,z:s.z,r:e.width/2,route:e}))})}nearestWater(e,t=1.2){let i=null,s=t*t;if(this.riverSamples.forEach((l,c)=>{const h=(l.x-e.x)**2+(l.z-e.z)**2;h<s&&l.route===this.riverSamples[Math.min(c+1,this.riverSamples.length-1)].route&&(s=h,i=c)}),i===null)return null;const a=this.riverSamples[i],r=this.riverSamples[i+1],o=Math.hypot(r.x-a.x,r.z-a.z)||1;return{x:a.x,z:a.z,tx:(r.x-a.x)/o,tz:(r.z-a.z)/o}}nearWater(e,t,i){return this.riverSamples.some(s=>(s.x-e)**2+(s.z-t)**2<(s.r+i)**2)}createRibbon(e,t,i,s){const a=new Yr(e.map(([h,d])=>new P(h,s,d)),!1,"catmullrom",.35),r=Math.max(64,e.length*16),o=[],l=[];for(let h=0;h<=r;h+=1){const d=h/r,f=a.getPointAt(d),m=a.getTangentAt(d).normalize(),_=new P(-m.z,0,m.x).normalize().multiplyScalar(t*.5);if(o.push(f.x+_.x,f.y,f.z+_.z,f.x-_.x,f.y,f.z-_.z),h<r){const g=h*2;l.push(g,g+2,g+1,g+2,g+3,g+1)}}const c=new Bt;return c.setAttribute("position",new gt(o,3)),c.setIndex(l),c.computeVertexNormals(),c.attributes.normal.getY(0)<0&&c.index.array.reverse(),c.computeVertexNormals(),new At(c,i)}createDistricts(){this.districts.forEach((e,t)=>{const i=this.toWorld(e.coordinates),s={data:e,revealIndex:t,position:i,group:new Zi,landmarks:[],reveal:[]};s.group.position.copy(i),this.world.add(s.group),e.landmarks.forEach(a=>this.createLandmark(s,a)),s.anchor=new xt,s.group.add(s.anchor),this.districtEntries.set(e.id,s)}),this.createFabric()}createFabric(){const e=Vn(`${this.city.id}-fabric`),t=.78,i=t-.16,s=this.config.gridAngle??-.12,a=Math.cos(s),r=Math.sin(s),{minX:o,maxX:l,minZ:c,maxZ:h}=this.bounds,d=Math.hypot(l-o,h-c)/2+t,f=(o+l)/2,m=(c+h)/2,_=new Map,g=A=>(_.has(A)||_.set(A,{walls:[],roofs:[],towers:[],tallest:.5}),_.get(A));this.builtCells=new Set,this.cellOf=(A,T)=>{const C=A-f,L=T-m;return`${Math.round((C*a-L*r)/t)}:${Math.round((C*r+L*a)/t)}`};const p=(A,T,C,L,M,x,R,I,F,G,X={})=>{const B=C+x*Math.cos(M)+R*Math.sin(M),J=L-x*Math.sin(M)+R*Math.cos(M),H=Math.max(I,F)*.5;if(!this.onLand(B,J)||this.nearWater(B,J,H*.7+.05)||this.exclusions.some(ye=>(ye.x-B)**2+(ye.z-J)**2<(ye.r+H*.7)**2))return!1;const se=g(A),he=A==="_"?{x:0,z:0}:this.districtEntries.get(A).position,_e={x:B-he.x,z:J-he.z,w:I,d:F,h:G,rotation:M,color:X.color??T.walls[Math.floor(e()*T.walls.length)]};return se.tallest=Math.max(se.tallest,G),X.tower?(se.towers.push(_e),!0):(se.walls.push(_e),X.flat!==!0&&e()<T.gable&&se.roofs.push({..._e,color:T.roofs[Math.floor(e()*T.roofs.length)]}),!0)},u=(A,T=1)=>A.step?A.h[0]+Math.round(e()*((A.h[1]-A.h[0])/A.step))*A.step:Ut(A.h[0],A.h[1],e()**1.3)*T,b=Math.ceil(d/t);for(let A=-b;A<=b;A+=1)for(let T=-b;T<=b;T+=1){const C=A*t,L=T*t,M=f+C*a+L*r,x=m-C*r+L*a;if(M<o+.4||M>l-.4||x<c+.4||x>h-.4||!this.onLand(M,x))continue;let R="_",I=1/0,F="plain";this.districtEntries.forEach((ye,ze)=>{const[j,ae]=ye.data.footprint,xe=Math.hypot((M-ye.position.x)/j,(x-ye.position.z)/ae);xe<I&&(I=xe,F=ye.data.buildingStyle,xe<.92&&(R=ze))});const G=R!=="_"?.94:Fi(.78-(I-.9)*.32,.1,.72);if(e()>G)continue;const X=R!=="_"||I<1.6?F:"plain",B=Pc[X]||Pc.plain,J=R!=="_"?.72:.66,H=s+(e()-.5)*B.jitter*.25,se=i/2;let he=0;const _e=X==="industrial"&&e()<.55?"old":X;if(B.towers&&e()<B.towers*.7){const ye=Ut(.34,.5,e());he+=p(R,B,M,x,H,0,0,ye,ye*Ut(.85,1.2,e()),Ut(.6,1.3,e()**1.6),{tower:!0,color:[6260107,7114636,8230811][Math.floor(e()*3)]})}else if(_e==="soviet"){const ye=e()>.5,ze=e()>.45?2:1;for(let j=0;j<ze;j+=1){const ae=ze===1?0:(j?1:-1)*se*.55,xe=i*Ut(.82,1,e()),de=u(B)*.8;he+=ye?p(R,B,M,x,H,0,ae,xe,.2,de,{flat:!0}):p(R,B,M,x,H,ae,0,.2,xe,de,{flat:!0})}}else if(_e==="wood"||_e==="contrast")[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([ye,ze])=>{if(e()<.28)return;const j=Ut(B.w[0],B.w[1],e())*.62,ae=Ut(B.d[0],B.d[1],e())*.62,xe=(e()-.5)*.06;he+=p(R,B,M,x,H+(e()-.5)*.3,ye*se*.5+xe,ze*se*.5,j,ae,u(B,J))});else if(_e==="industrial"){const ye=i*Ut(.6,.92,e()),ze=i*Ut(.45,.8,e());he+=p(R,B,M,x,H,0,0,ye,ze,u(B,J)),e()<.5&&(he+=p(R,B,M,x,H,-se*.75,se*.75,.2,.2,u(B,J)*.8))}else{const ye=Ut(.19,.24,e());[[0,se-ye/2,i,ye,!0],[0,-se+ye/2,i,ye,!0],[se-ye/2,0,ye,i-ye*2,!1],[-se+ye/2,0,ye,i-ye*2,!1]].forEach(([j,ae,xe,de,Ce])=>{if(e()<.14)return;const He=1+Math.floor(e()*3),Le=Ce?xe:de;for(let st=0;st<He;st+=1){const Je=Le/He,Ge=-Le/2+Je*(st+.5),E=u(B,J);he+=Ce?p(R,B,M,x,H,j+Ge,ae,Je-.012,de,E):p(R,B,M,x,H,j,ae+Ge,xe,Je-.012,E)}})}he&&this.builtCells.add(this.cellOf(M,x))}const S=new Di(1,1,1).translate(0,.5,0),v=new xt;this.fabricReveal=[],_.forEach((A,T)=>{const C=T==="_"?null:this.districtEntries.get(T),L=C?C.group:this.world,M=C?C.reveal:this.fabricReveal,x=(I,F,G)=>{F.forEach((X,B)=>{G(X),v.updateMatrix(),I.setMatrixAt(B,v.matrix),I.setColorAt(B,Pt(X.color))}),I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0),I.castShadow=!0,I.receiveShadow=!0,Dc(I.material,this.focus),I.customDepthMaterial=Dc(new jl({depthPacking:qo}),this.focus),I.scale.y=this.revealing?.001:1,L.add(I),M.push(I),C&&(I.userData={interactionType:"district",id:T},this.raycastTargets.push(I))},R=I=>{v.position.set(I.x,0,I.z),v.rotation.set(0,I.rotation,0),v.scale.set(I.w,I.h,I.d)};if(A.walls.length){const I=Lc(new ui({color:16777215,roughness:.9}));this.windowMaterials.push(I),x(new qs(S,I,A.walls.length),A.walls,R)}if(A.roofs.length){const I=new ui({color:16777215,roughness:.78,flatShading:!0});x(new qs(ca,I,A.roofs.length),A.roofs,F=>{const G=F.w>=F.d;v.position.set(F.x,F.h,F.z),v.rotation.set(0,F.rotation+(G?0:Math.PI/2),0);const X=G?F.d:F.w;v.scale.set((G?F.w:F.d)*1.02,Math.min(.2,X*.62),X*1.08)})}if(A.towers.length){const I=Lc(new ui({color:16777215,roughness:.28,metalness:.35}),{floor:.1,bay:.08,share:.7});this.windowMaterials.push(I),x(new qs(S,I,A.towers.length),A.towers,R)}if(C){const I=Math.max(0,...C.landmarks.map(F=>F.top));C.anchor.position.set(0,Math.min(Math.max(A.tallest,I*.6)+.5,3.6),0)}}),this.districtEntries.forEach(A=>{if(!_.has(A.data.id)){const T=Math.max(0,...A.landmarks.map(C=>C.top));A.anchor.position.set(0,Math.min(T*.6+.5,3.6),0)}})}createTrees(){const e=Vn(`${this.city.id}-trees`),{minX:t,maxX:i,minZ:s,maxZ:a}=this.bounds,r=this.phone?600:1100,o=[],l=this.config.plinth!=="water";for(let _=0;_<r*12&&o.length<r;_+=1){const g=Ut(t+.3,i-.3,e()),p=Ut(s+.3,a-.3,e()),u=this.onLand(g,p);if(!u&&!l||u&&this.builtCells.has(this.cellOf(g,p))||u&&e()>.5)continue;const b=.1+e()*.12;if(this.nearWater(g,p,b+.05)||this.exclusions.some(v=>(v.x-g)**2+(v.z-p)**2<(v.r*.8+b)**2))continue;let S=!1;this.districtEntries.forEach(v=>{const[A,T]=v.data.footprint,C=(g-v.position.x)/(A*.95),L=(p-v.position.z)/(T*.95);C*C+L*L<1&&(S=!0)}),!(S&&e()>.3)&&o.push({x:g,z:p,r:b,y:u?0:-.02})}const c=new ea(1,0),h=new ui({color:16777215,roughness:1,flatShading:!0}),d=new qs(c,h,o.length),f=new xt,m=[St.tree,5926188,4479526,6978100,4149800];o.forEach((_,g)=>{f.position.set(_.x,_.y+_.r*1.1,_.z),f.rotation.set(e()*3,e()*3,e()*3),f.scale.set(_.r,_.r*1.25,_.r),f.updateMatrix(),d.setMatrixAt(g,f.matrix),d.setColorAt(g,Pt(m[Math.floor(e()*m.length)]))}),d.castShadow=!0,d.receiveShadow=!0,this.world.add(d)}materialFor(e){const t={plaster:[St.plaster,.9,0],brick:[St.brick,.86,0],roof:[St.terracotta,.8,0],stone:[St.stone,.9,0],slate:[St.slate,.7,.1],copper:[St.copper,.6,.2],glass:[St.glass,.25,.4],concrete:[St.concrete,.92,0],wood:[St.wood,.9,0],bronze:[St.bronze,.5,.5],white:[St.white,.7,0],grass:[St.grass,1,0],red:[12071466,.6,0],yellow:[15906076,.6,0],green:[1010501,.6,0]}[e]||[St.plaster,.9,0],i=new ui({color:t[0],roughness:t[1],metalness:t[2],emissive:t[0],emissiveIntensity:0});return e!=="grass"&&this.glowMaterials.push(i),i}createLandmark(e,t){const i=this.toWorld(t.coordinates),s=new Zi,a=t.type==="ship"||t.type==="bridge"?this.nearestWater(i):null;a&&(i.set(a.x,0,a.z),s.rotation.y=t.type==="ship"?Math.atan2(-a.tz,a.tx):Math.atan2(-a.tx,-a.tz)),s.position.copy(i.clone().sub(e.position)),e.group.add(s),this.buildLandmarkModel(s,t);const r=this.config.landmarkScale??.82;s.scale.setScalar(r),e.group.updateMatrixWorld(!0),s.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0)});const o=new oi().setFromObject(s),l=o.getSize(new P),c=o.max.y,h=Math.max(l.x,l.z)*.5;this.exclusions.push({x:i.x,z:i.z,r:Math.min(h*.8,1.2)+.06});const d=new At(new Un(Math.max(.45,h*.8)/r,Math.max(.5,h*.9)/r,Math.max(1,c)/r,12),new Ur({visible:!1}));d.position.y=Math.max(1,c)/2/r,d.userData={interactionType:"landmark",id:t.id,districtId:e.data.id},s.add(d),this.raycastTargets.push(d);let f=0;const m=new P;s.traverse(p=>{if(!p.isMesh||p===d)return;const u=new oi().setFromObject(p),b=(u.min.x+u.max.x)/2-i.x,S=(u.min.z+u.max.z)/2-i.z;Math.hypot(b,S)<.45&&u.max.y>f&&(f=u.max.y,m.set(b,0,S))});const _=new xt;_.position.copy(m).setY((f||c)+.12).divideScalar(r).applyAxisAngle(new P(0,1,0),-s.rotation.y),s.add(_);const g={data:t,districtId:e.data.id,group:s,anchor:_,top:c};e.landmarks.push(g),this.landmarkEntries.set(t.id,g)}buildLandmarkModel(e,t){const{type:i,id:s}=t,a={},r=g=>a[g]||=this.materialFor(g),o=(g,p,u=0,b=0,S=0,v=0)=>{const A=new At(g,r(p));return A.position.set(u,b,S),A.rotation.y=v,e.add(A),A},l=(g,p,u,b,S=0,v=0,A=0,T=0)=>o(new Di(g,p,u).translate(0,p/2,0),b,S,v,A,T),c=(g,p,u,b,S,v=0,A=0,T=0)=>o(new Un(g,p,u,b).translate(0,u/2,0),S,v,A,T),h=(g,p,u,b,S=0,v=0,A=0,T=0)=>o(new Vr(g,p,u).translate(0,p/2,0),b,S,v,A,T),d=(g,p,u,b,S=0,v=0,A=0,T=0)=>{const C=o(ca,b,S,v,A,T);return C.scale.set(g,p,u),C},f=(g,p,u=0,b=0,S=0)=>o(new ta(g,16,8,0,Math.PI*2,0,Math.PI/2),p,u,b,S),m=(g,p,u="grass")=>{const b=[];for(let S=0;S<=10;S+=1){const v=S/10;b.push(new ee(Ut(g,g*.28,v)*(1-.08*Math.sin(v*Math.PI)),p*Math.sin(v*Math.PI/2)))}return b.push(new ee(0,p)),o(new ms(b,28),u),p},_=(g,p,u,b)=>{l(.05,u,.05,"white",g,0,p,b),l(.26,.05,.05,"white",g,u*.66,p,b)};if(s==="vilnius-cathedral"){l(1.5,.08,.98,"stone",0,0,0),l(1.3,.56,.86,"plaster",.08,.08,0),d(1.3,.14,.9,"stone",.08,.64,0),[-.3,-.18,-.06,.06,.18,.3].forEach(g=>c(.034,.04,.5,10,"white",-.7,.08,g)),l(.2,.08,.74,"white",-.66,.58,0),d(.74,.2,.22,"white",-.66,.66,0,Math.PI/2),[[-.66,.9,0],[-.66,.68,.34],[-.66,.68,-.34]].forEach(([g,p,u])=>c(.025,.03,.14,8,"bronze",g,p,u)),c(.19,.21,.42,18,"stone",-1.45,0,.62),l(.3,.34,.3,"white",-1.45,.42,.62),l(.26,.26,.26,"white",-1.45,.76,.62),l(.22,.24,.22,"white",-1.45,1.02,.62),c(.09,.1,.16,8,"white",-1.45,1.26,.62),h(.07,.22,8,"slate",-1.45,1.42,.62);return}if(s==="gediminas-tower"){const g=m(.98,.72);l(.4,.2,.4,"brick",0,g,0),c(.2,.2,.42,8,"brick",0,g+.2,0),c(.18,.18,.2,8,"brick",0,g+.62,0),c(.2,.2,.03,8,"stone",0,g+.82,0),c(.008,.008,.36,6,"slate",0,g+.85,0),l(.004,.032,.17,"yellow",0,g+1.13,.085),l(.004,.032,.17,"green",0,g+1.098,.085),l(.004,.032,.17,"red",0,g+1.066,.085),l(.5,.1,.06,"brick",.42,g-.02,.24,.5);return}if(s==="st-anne"){l(.9,.5,.5,"brick",.15,0,0),d(.9,.42,.54,"slate",.15,.5,0),l(.07,.8,.56,"brick",-.32,0,0),d(.07,.36,.5,"brick",-.32,.8,0,Math.PI/2),c(.016,.03,.36,6,"brick",-.32,1.1,0),h(.03,.22,6,"brick",-.32,1.44,0),[-.25,.25].forEach(g=>{c(.07,.07,1.06,8,"brick",-.32,0,g),h(.078,.34,8,"brick",-.32,1.06,g)}),[-.11,.11].forEach(g=>h(.025,.2,6,"brick",-.33,.86,g)),l(.2,1,.2,"brick",-.12,0,.62),h(.16,.46,4,"slate",-.12,1,.62,Math.PI/4),l(1,.64,.56,"brick",.95,0,-.5),d(1,.36,.6,"roof",.95,.64,-.5);return}if(s==="tv-tower"){const g=[[.26,0],[.18,.12],[.12,.5],[.085,1.5],[.075,2.05],[0,2.05]].map(([u,b])=>new ee(u,b));o(new ms(g,20),"concrete");const p=[[0,1.5],[.2,1.52],[.36,1.6],[.38,1.66],[.3,1.74],[.34,1.78],[.3,1.84],[0,1.86]].map(([u,b])=>new ee(u,b));o(new ms(p,24),"concrete");for(let u=0;u<6;u+=1)c(.03-u*.003,.034-u*.003,.22,8,u%2?"white":"red",0,2.05+u*.22,0);return}if(s==="europa-tower"){l(.6,.18,.7,"concrete",.3,0,.1),l(.46,2.3,.46,"glass",0,0,0),o(ca,"glass",0,2.3,0,Math.PI/2).scale.set(.46,.36,.46),c(.01,.014,.42,6,"slate",0,2.6,0);return}if(s==="three-crosses"){const g=m(.74,.5);_(-.1,.04,.5,.2),_(.08,-.06,.56,0),_(.22,.08,.5,-.2),e.children.slice(1).forEach(p=>p.position.y+=g);return}if(s==="gate-of-dawn"){l(.95,.56,.38,"plaster",0,0,0),l(.24,.26,.4,"slate",0,0,0),l(.95,.24,.38,"plaster",0,.56,0);for(let g=0;g<7;g+=1)l(.06,.1,.06,"white",-.42+g*.14,.8,.17);l(.5,.36,.34,"plaster",.02,.56,.36),d(.5,.16,.38,"roof",.02,.92,.36);return}if(s==="klaipeda-meridianas"){const g=new $r;g.moveTo(-.7,-.15),g.lineTo(.42,-.15),g.quadraticCurveTo(.74,-.08,.84,0),g.quadraticCurveTo(.74,.08,.42,.15),g.lineTo(-.7,.15),g.quadraticCurveTo(-.78,0,-.7,-.15);const p=new ps(g,{depth:.18,bevelEnabled:!1});p.rotateX(-Math.PI/2),o(p,"white",0,.02,0);const u=new ps(g,{depth:.03,bevelEnabled:!1});u.rotateX(-Math.PI/2),o(u,"slate",0,0,0).scale.set(1.004,1,1.02),l(1.2,.02,.27,"wood",-.06,.2,0),l(.26,.09,.18,"wood",-.4,.22,0),c(.006,.01,.34,6,"bronze",.86,.14,0).rotation.z=-1.2,[[.38,.98],[0,1.06],[-.38,.9]].forEach(([S,v])=>{c(.012,.018,v,6,"bronze",S,.2,0),[.35,.6,.82].forEach((A,T)=>{(T<2||S>.2)&&l(.016,.03,.3-T*.06,"white",S+.02,.2+v*A,0)})});return}switch(i){case"cathedral":case"church":{if(s==="peter-paul"){l(1,.5,.56,"plaster",.1,0,0),d(1,.22,.6,"roof",.1,.5,0),[-.2,.2].forEach(g=>{l(.2,.86,.2,"plaster",-.38,0,g),h(.13,.2,4,"copper",-.38,.86,g,Math.PI/4)}),c(.2,.22,.2,16,"plaster",.2,.66,0),f(.2,"copper",.2,.86,0);break}l(.8,.46,.5,"plaster",0,0,0),[[0,0],[.28,.18],[.28,-.18],[-.28,.18],[-.28,-.18]].forEach(([g,p],u)=>{const b=u?.09:.15;c(b,b,u?.16:.3,12,"plaster",g,.46,p),f(b,"copper",g,u?.62:.76,p)});break}case"tower":{c(.2,.24,1,8,"brick"),h(.24,.34,8,"slate",0,1,0);break}case"gate":{l(.9,.5,.5,"brick"),l(.3,.9,.3,"brick",-.2,0,0),h(.2,.36,4,"copper",-.2,.9,0,Math.PI/4),d(.9,.24,.54,"roof",0,.5,0);break}case"memory":{l(1,.03,.7,"stone"),[-.26,0,.26].forEach((g,p)=>l(.08,.4+p*.12,.08,"stone",g,.03,0));break}case"street":{l(1.3,.02,.24,"stone");for(let g=0;g<8;g+=1)l(.08,.08+g%3*.03,.02,g%2?"bronze":"white",-.5+g*.14,.2,.13);l(1.3,.34,.1,"plaster",0,0,.18);break}case"wall":{l(1.3,.42,.1,"plaster");for(let g=0;g<8;g+=1)l(.12,.26,.012,"bronze",-.53+g*.15,.08,.055);break}case"monument":{l(.3,.08,.3,"stone"),c(.06,.08,1,12,"stone",0,.08,0),c(.05,.03,.18,8,"bronze",0,1.08,0);break}case"sculpture":{l(.34,.12,.34,"stone"),c(.05,.08,.34,10,"bronze",0,.12,0),o(new ta(.05,12,8),"bronze",0,.5,0);break}case"cemetery":{const g=Vn(s);for(let p=0;p<16;p+=1){const u=.1+g()*.18;l(.05+g()*.06,u,.03,"stone",(g()-.5)*1.1,0,(g()-.5)*.9,g()*.3)}c(.02,.02,.2,6,"slate",0,0,0);break}case"prison":{for(let g=0;g<4;g+=1)l(.18,.44,.9,"brick",0,0,0,g*Math.PI/4);c(.2,.2,.62,8,"brick"),h(.24,.2,8,"slate",0,.62,0),l(1.5,.22,.05,"brick",0,0,.75),l(1.5,.22,.05,"brick",0,0,-.75);break}case"museum":{l(.9,.5,.72,"white",-.1,0,0,-.18),l(.6,.62,.5,"white",.3,0,.1,.24);break}case"market":{l(1.2,.42,.7,"brick"),o(new Un(.34,.34,1.2,16,1,!1,0,Math.PI).rotateZ(Math.PI/2),"glass",0,.42,0);break}case"neighborhood":{[[-.42,.1],[0,-.12],[.42,.12]].forEach(([g,p],u)=>{l(.32,.22+u*.03,.36,"wood",g,0,p),d(.32,.18,.4,"roof",g,.22+u*.03,p,Math.PI/2)});break}case"skyscraper":{l(.44,2.2,.5,"glass");break}case"industrial":{l(1.1,.46,.72,"brick"),d(1.1,.16,.76,"slate",0,.46,0),[-.34,.34].forEach(g=>c(.06,.08,1.05,12,"brick",g,0,-.22));break}case"bridge":{l(1.9,.06,.34,"concrete",0,.2,0),[-.6,0,.6].forEach(g=>l(.08,.2,.3,"concrete",g,0,0)),[-.9,.9].forEach(g=>l(.1,.12,.1,"bronze",g,.26,.12));break}case"synagogue":{l(.8,.5,.6,"plaster"),c(.22,.24,.16,16,"plaster",0,.5,0),f(.22,"copper",0,.66,0);break}case"park":{const g=Vn(s);l(1.4,.015,1,"grass",0,0,0);for(let p=0;p<12;p+=1){const u=.12+g()*.08;o(new ea(u,0),"grass",(g()-.5)*1.2,u*1.2,(g()-.5)*.8)}break}case"palace":{l(1.2,.48,.56,"plaster"),l(.26,.56,.62,"plaster",-.5,0,0),l(.26,.56,.62,"plaster",.5,0,0),d(1.2,.16,.6,"roof",0,.48,0),[-.24,-.08,.08,.24].forEach(g=>c(.03,.035,.4,10,"white",g,0,.31));break}case"modernist":{l(.48,1.7,.66,"concrete"),l(1,.26,.72,"concrete",.2,0,0);break}case"fort":{for(let g=0;g<5;g+=1){const p=g/5*Math.PI*2;l(.6,.22,.2,"grass",Math.cos(p)*.42,0,Math.sin(p)*.42,-p+Math.PI/2)}c(.24,.3,.34,12,"brick");break}case"ship":{l(1.3,.2,.36,"white",0,.02,0),[-.3,.2].forEach(g=>c(.014,.018,1,6,"bronze",g,.22,0));break}case"lighthouse":{l(1.6,.06,.12,"stone",-.4,0,0),c(.09,.14,.9,12,"white",.4,0,0),c(.1,.1,.16,12,"red",.4,.9,0),h(.11,.16,12,"slate",.4,1.06,0);break}case"square":{l(1.3,.02,1,"stone"),c(.08,.1,.28,12,"stone",0,.02,0),c(.02,.03,.2,8,"bronze",0,.3,0),l(1,.5,.36,"plaster",0,0,-.62),d(1,.22,.4,"roof",0,.5,-.62);break}case"station":{l(1.1,.4,.46,"brick"),l(.36,.62,.5,"brick",-.28,0,0),d(1.1,.2,.5,"slate",0,.4,0);break}default:l(.7,.6,.6,"plaster"),d(.7,.26,.64,"roof",0,.6,0)}}initControls(){this.controls=new qg(this.camera,this.canvas),this.controls.enableDamping=!this.reducedMotion,this.controls.dampingFactor=.08,this.controls.enablePan=!1,this.controls.screenSpacePanning=!1,this.controls.minDistance=2.6,this.controls.maxDistance=64,this.controls.minPolarAngle=.25,this.controls.maxPolarAngle=Math.PI*.44,this.controls.target.set(-1.2,0,0),this.controls.addEventListener("start",()=>{this.cameraTween=null,this.requestRender()}),this.controls.addEventListener("change",()=>this.requestRender())}bindEvents(){this.handleResize=()=>this.resize(),this.handlePointerMove=e=>this.onPointerMove(e),this.handlePointerDown=e=>{this.pointerDown={x:e.clientX,y:e.clientY,time:performance.now()}},this.handlePointerUp=e=>this.onPointerUp(e),this.handlePointerLeave=()=>this.setHover(null),window.addEventListener("resize",this.handleResize,{passive:!0}),this.canvas.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),this.canvas.addEventListener("pointerdown",this.handlePointerDown,{passive:!0}),this.canvas.addEventListener("pointerup",this.handlePointerUp,{passive:!0}),this.canvas.addEventListener("pointerleave",this.handlePointerLeave,{passive:!0})}toWorld([e,t]){return new P((t-this.center.lon)*this.scaleX,0,-(e-this.center.lat)*this.scaleZ)}get narrow(){return window.innerWidth<900}resize(e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight){this.width=e,this.height=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.maxDpr)),this.renderer.setSize(e,t,!1),this.applyViewOffset(),this.requestRender()}setInset(e=0,t=0,i=!1){this.inset.tx=e,this.inset.ty=t,(i||this.reducedMotion)&&(this.inset.x=e,this.inset.y=t,this.applyViewOffset()),this.requestRender()}applyViewOffset(){const{width:e,height:t}=this;this.camera.aspect=e/Math.max(1,t),this.camera.setViewOffset(e,t,this.inset.x/2,this.inset.y/2,e,t),this.camera.updateProjectionMatrix()}setContentData(e){this.city=e,this.districts=e.districts,e.districts.forEach(t=>{const i=this.districtEntries.get(t.id);i&&(i.data=t,t.landmarks.forEach(s=>{const a=this.landmarkEntries.get(s.id);a&&(a.data=s)}))})}static sunElevation(e){return 80*Math.sin(Math.PI*Fi(e,0,1))-26}setSun(e){this.sun=Fi(e,0,1);const t=Hn.sunElevation(this.sun),i=la(-3,6,t),s=la(3,-9,t),a=la(32,4,t)*i,r=Math.PI*this.sun,o=Qn.degToRad(Math.max(t,7)),l=new P(Math.cos(r)*Math.cos(o),Math.sin(o),Math.sin(r)*Math.cos(o));t<0&&l.set(-.35,.9,.3).normalize();const c=new P((this.bounds.minX+this.bounds.maxX)/2,0,(this.bounds.minZ+this.bounds.maxZ)/2);this.sunLight.target.position.copy(c),this.sunLight.position.copy(c).addScaledVector(l,50);const h=Pt(16751701).lerp(Pt(16774886),la(2,30,t)),d=Pt(11124710);return this.sunLight.color.copy(d.lerp(h,i)),this.sunLight.intensity=Ut(1.1,5.4,i),this.hemiLight.color.copy(Pt(4876954).lerp(Pt(13229292),i).lerp(Pt(15780256),a*.45)),this.hemiLight.groundColor.copy(Pt(2761776).lerp(Pt(9206370),i)),this.hemiLight.intensity=Ut(1.15,2.1,i),this.renderer.setClearColor(Pt(1317932).lerp(Pt(2759184),i),1),this.tableMaterial.color.copy(Pt(9082032).lerp(Pt(16777215),i)),this.riverMaterial.color.copy(Pt(2050642).lerp(Pt(St.river),i)),this.windowMaterials.forEach(f=>f.userData.night.value=s),this.glowMaterials.forEach(f=>f.emissiveIntensity=s*.16),this.nightAmount=s,this.requestRender(),{elevation:t,night:s}}setSelection(e,t=!1){this.selection={...e};const i=e.level==="landmark"?this.landmarkEntries.get(e.landmarkId):null;if(i){const s=new P;i.group.getWorldPosition(s);const a=new oi().setFromObject(i.group),r=Math.max(a.max.x-a.min.x,a.max.z-a.min.z)/2;this.focus.value.x=s.x,this.focus.value.y=s.z,this.focus.value.z=Fi(r+.9,1.3,2.4)}this.focusTarget=i?1:0,(t||this.reducedMotion)&&(this.focus.value.w=this.focusTarget),e.level==="city"?this.focusCity(t):e.level==="district"?this.focusDistrict(e.districtId,t):e.level==="landmark"&&this.focusLandmark(e.landmarkId,t),this.requestRender()}focusCity(e=!1){const t=this.city.id==="klaipeda";if(this.narrow){const{position:a,target:r}=this.frame3d([...this.districtEntries.values()].map(({anchor:o})=>o.getWorldPosition(new P)),new P(0,0,0),(t?new P(0,1.3,1):new P(-1,1.3,.3)).normalize(),18);this.flyCamera(a,r,e?0:1500);return}const i=t?new P(-4.6,20.5,25):new P(-3.2,21,24.5),s=t?new P(1.6,0,.6):new P(-1.2,0,.4);this.flyCamera(i,s,e?0:1500)}focusDistrict(e,t=!1){const i=this.districtEntries.get(e);if(!i)return;const s=Math.max(...i.data.footprint),{position:a,target:r}=this.frame3d(i.landmarks.map(({anchor:o})=>o.getWorldPosition(new P)),i.position.clone().setY(.2),new P(-1.4,2.1,2.6).normalize(),s*2.6);this.flyCamera(a,r,t?0:1250)}frame3d(e,t,i,s){const a=this.camera.clone(),{width:r,height:o}=this,{tx:l,ty:c}=this.inset;a.setViewOffset(r,o,l/2,c/2,r,o);const h=this.narrow?62:96,d={left:h,right:r-l-h,top:62,bottom:o-c-(this.narrow?24:110)},f=t.clone(),m=new P(i.z,0,-i.x).normalize(),_=new P(i.x,0,i.z).normalize();let g=s;for(let p=0;p<60;p+=1){a.position.copy(f).addScaledVector(i,g),a.lookAt(f),a.updateMatrixWorld();const u=[],b=[];e.forEach(T=>{const C=T.clone().project(a);u.push((C.x*.5+.5)*r),b.push((-C.y*.5+.5)*o)});const S=[Math.min(...u),Math.max(...u)],v=[Math.min(...b),Math.max(...b)];if(S[0]>=d.left-1&&S[1]<=d.right+1&&v[0]>=d.top-1&&v[1]<=d.bottom+1)break;const A=2*g*Math.tan(Qn.degToRad(a.fov/2))/o;f.addScaledVector(m,((S[0]+S[1])/2-(d.left+d.right)/2)*A*.8),f.addScaledVector(_,((v[0]+v[1])/2-(d.top+d.bottom)/2)*A*.8/i.y),(S[1]-S[0]>d.right-d.left||v[1]-v[0]>d.bottom-d.top)&&(g*=1.06)}return{position:f.clone().addScaledVector(i,g),target:f}}focusLandmark(e,t=!1){const i=this.landmarkEntries.get(e);if(!i)return;const s=new P;i.group.getWorldPosition(s);const a=Vn(e)()>.5?1:-1,r=(Math.max(1.1,i.top)*2.6+3.2)*(this.narrow?1.4:1),{position:o,target:l}=this.frame3d([i.anchor.getWorldPosition(new P),s],s.clone().add(new P(0,i.top*.35,0)),new P(-.9*a,1.9,1.7).normalize(),r);this.flyCamera(o,l,t?0:1100)}flyCamera(e,t,i=1200){if(this.reducedMotion||i===0){this.camera.position.copy(e),this.controls.target.copy(t),this.controls.update(),this.cameraTween=null,this.requestRender();return}this.cameraTween={start:performance.now(),duration:i,startPosition:this.camera.position.clone(),endPosition:e,startTarget:this.controls.target.clone(),endTarget:t},this.requestRender()}updateCameraTween(e){if(!this.cameraTween)return!1;const t=Fi((e-this.cameraTween.start)/this.cameraTween.duration,0,1),i=$g(t);return this.camera.position.lerpVectors(this.cameraTween.startPosition,this.cameraTween.endPosition,i),this.controls.target.lerpVectors(this.cameraTween.startTarget,this.cameraTween.endTarget,i),t>=1&&(this.cameraTween=null),!0}onPointerMove(e){e.pointerType!=="touch"&&this.setHover(this.pick(e))}onPointerUp(e){if(!this.pointerDown)return;const t=Math.hypot(e.clientX-this.pointerDown.x,e.clientY-this.pointerDown.y),i=performance.now()-this.pointerDown.time;if(this.pointerDown=null,t>7||i>650)return;const s=this.pick(e);s&&(s.type==="district"&&this.callbacks.onSelectDistrict?.(s.id),s.type==="landmark"&&this.callbacks.onSelectLandmark?.(s.id))}pick(e){const t=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const i=this.raycaster.intersectObjects(this.raycastTargets,!1);for(const s of i){const a=s.object.userData;if(a?.interactionType){if(a.interactionType==="landmark"){if(this.selection.level==="city")return{type:"district",id:a.districtId};if(this.selection.districtId!==a.districtId)continue;return{type:"landmark",id:a.id}}if(a.interactionType==="district"){if(this.selection.level==="landmark"&&a.id!==this.selection.districtId)continue;return{type:"district",id:a.id}}}}return null}setHover(e){const t=e?`${e.type}:${e.id}`:null;t!==this.hovered&&(this.hovered=t,this.canvas.style.cursor=e?"pointer":"grab",this.callbacks.onHover?.(e))}projectLabels(){if(!this.callbacks.onProject)return;const e=[];this.selection.level==="city"?this.districtEntries.forEach(t=>e.push(this.projectAnchor(t.anchor,"district",t.data.id))):this.selection.districtId&&this.districtEntries.get(this.selection.districtId)?.landmarks.forEach(t=>{e.push(this.projectAnchor(t.anchor,"landmark",t.data.id))}),this.callbacks.onProject(e)}projectAnchor(e,t,i){const s=new P;e.getWorldPosition(s);const a=s.clone().setY(e.parent.getWorldPosition(new P).y),r=s.clone().project(this.camera),o=a.project(this.camera),l=r.z>-1&&r.z<1&&Math.abs(r.x)<1.05&&Math.abs(r.y)<1.05;return{type:t,id:i,x:(r.x*.5+.5)*this.width,y:(-r.y*.5+.5)*this.height,footY:(-o.y*.5+.5)*this.height,visible:l,depth:r.z}}requestRender(){!this.frame&&!this.destroyed&&(this.frame=requestAnimationFrame(this.tick))}renderNow(){this.renderer.render(this.scene,this.camera)}tick=e=>{if(this.frame=0,this.destroyed)return;let t=this.updateCameraTween(e);this.controls.update()&&(t=!0);const i=this.inset.tx-this.inset.x,s=this.inset.ty-this.inset.y;Math.abs(i)>.5||Math.abs(s)>.5?(this.inset.x+=i*.14,this.inset.y+=s*.14,this.applyViewOffset(),t=!0):(i||s)&&(this.inset.x=this.inset.tx,this.inset.y=this.inset.ty,this.applyViewOffset());const a=this.focusTarget-this.focus.value.w;if(Math.abs(a)>.002?(this.focus.value.w+=a*.12,t=!0):this.focus.value.w=this.focusTarget,this.revealing){let r=!0;this.districtEntries.forEach(l=>{const c=Fi((e-this.revealStartedAt-l.revealIndex*110)/950,0,1),h=1-Math.pow(1-c,4);l.reveal.forEach(d=>d.scale.y=Math.max(.001,h)),c<1&&(r=!1)});const o=Fi((e-this.revealStartedAt)/1400,0,1);this.fabricReveal.forEach(l=>l.scale.y=Math.max(.001,1-Math.pow(1-o,4))),o<1&&(r=!1),r&&(this.revealing=!1),t=!0}this.renderer.render(this.scene,this.camera),this.projectLabels(),t&&this.requestRender()};destroy(){this.destroyed=!0,cancelAnimationFrame(this.frame),window.removeEventListener("resize",this.handleResize),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.controls.dispose(),this.scene.traverse(e=>{e.geometry&&e.geometry!==ca&&e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose?.()):e.material?.dispose?.()}),this.tableMaterial.map?.dispose(),this.renderer.dispose()}}const qe=n=>`https://en.wikipedia.org/wiki/${n}`,Ic=n=>`https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(n)}`,ht=(n,e,t,i)=>Ze(`${Ic(n)}?width=1280`,n,e,t,i),Ze=(n,e,t,i,s)=>({url:n,file:e,credit:t,license:i,alt:s,source:Ic(e)}),e0={id:"vilnius",name:"Vilnius",localName:"Vilnius",coordinates:[54.6872,25.2797],eyebrow:"A living city atlas",headline:"Every street has a trapdoor.",intro:"Vilnius hides whole eras in one sightline: pagan legend, baroque theatre, Soviet scars, and stubborn reinvention. Pick a glow and go closer.",story:"This is not a map with facts pinned to it. It is a city built as a chain of reveals. The rivers hold the shape together, the skyline gives you bearings, and every stop earns its place with a story worth retelling.",sourceLabel:"Vilnius on Wikipedia",sourceUrl:qe("Vilnius"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Vilnius_Gedimino_Pilies_Bok%C5%A1tas_Blick_auf_die_Skyline_1.jpg/1280px-Vilnius_Gedimino_Pilies_Bok%C5%A1tas_Blick_auf_die_Skyline_1.jpg","Vilnius Gedimino Pilies Bokštas Blick auf die Skyline 1.jpg","Zairon","CC BY-SA 4.0","Vilnius skyline seen from Gediminas Castle Tower"),quickFacts:["A howling iron wolf anchors the city's founding legend.","A self-declared republic gives dogs the right to be dogs.","A tsarist prison now holds concerts and artists' studios.","Wooden cottages still sit in the shadow of Baltic skyscrapers."]},t0=[{id:"old-town",name:"Old Town",localName:"Senamiestis",coordinates:[54.6818,25.2884],footprint:[3.4,2.65],buildingStyle:"old",count:34,hook:"The official city is above ground. Its stranger history is underneath.",story:"Gothic brick, baroque stucco, Jewish Vilna, royal crypts, and occupation all overlap here. The grand facades matter, but the better stories live in foundations, courtyards, and buildings that were nearly erased.",sourceLabel:"Vilnius Old Town on Wikipedia",sourceUrl:qe("Vilnius_Old_Town"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Vilnius_Cathedral_20.jpg/1280px-Vilnius_Cathedral_20.jpg","Vilnius Cathedral 20.jpg","Scotch Mist","CC BY-SA 4.0","Vilnius Cathedral and its bell tower"),landmarks:[{id:"vilnius-cathedral",name:"Vilnius Cathedral",type:"cathedral",coordinates:[54.685833,25.287778],hook:"The city's cleanest facade sits on its messiest religious layer.",fact:"Archaeology beneath the cathedral found an earlier square structure. Historians still debate whether the site moved from Christian church to pagan shrine and back again.",story:"The building has burned, changed style, crowned rulers, stored art under Soviet rule, and accumulated a royal underground. One especially Vilnius detail: the heart of King Władysław IV is buried here, while the rest of his body lies in Kraków.",lookFor:"The freestanding bell tower began as a defensive tower of the Lower Castle.",sourceLabel:"Wikipedia: Vilnius Cathedral",sourceUrl:qe("Vilnius_Cathedral"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Vilnius_Cathedral_20.jpg/1280px-Vilnius_Cathedral_20.jpg","Vilnius Cathedral 20.jpg","Scotch Mist","CC BY-SA 4.0","White neoclassical facade of Vilnius Cathedral")},{id:"gediminas-tower",name:"Gediminas Tower",type:"tower",coordinates:[54.6867,25.2907],hook:"A national symbol built around a dream loud enough for one hundred wolves.",fact:"The founding legend says Gediminas dreamed of an iron wolf howling on this hill. A pagan priest read it as an instruction to build a capital whose fame would travel.",story:"The tower is the last major piece of the Upper Castle. Its symbolism kept changing with the city: Lithuania's flag was raised here again on 7 October 1988, while the independence movement was gathering force below.",lookFor:"The brick tower seen today was rebuilt in 1933 from the surviving castle structure.",sourceLabel:"Wikipedia: Gediminas's Tower",sourceUrl:qe("Gediminas%27s_Tower"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Gedimino_kalnas_120.jpg/1280px-Gedimino_kalnas_120.jpg","Gedimino kalnas 120.jpg","Gytis Grižas","CC BY-SA 4.0","Gediminas Tower on its wooded hill")},{id:"st-anne",name:"St. Anne's Church",type:"church",coordinates:[54.683056,25.293333],hook:"Thirty-three kinds of brick, assembled like lace.",fact:"Its flamboyant facade uses 33 different profiles of clay brick. The exterior has remained almost unchanged since around 1500.",story:"The famous story says Napoleon wanted to carry the church back to Paris in the palm of his hand. That line is legend, but it makes emotional sense: from a distance, the facade looks less built than folded.",lookFor:"The repeated pointed shapes may echo the Columns of Gediminas, an old Lithuanian emblem.",sourceLabel:"Wikipedia: Church of St. Anne",sourceUrl:qe("Church_of_St._Anne%2C_Vilnius"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/St._Anne%27s_Church_Exterior_3%2C_Vilnius%2C_Lithuania_-_Diliff.jpg/1280px-St._Anne%27s_Church_Exterior_3%2C_Vilnius%2C_Lithuania_-_Diliff.jpg","St. Anne's Church Exterior 3, Vilnius, Lithuania - Diliff.jpg","Diliff","CC BY-SA 3.0","Intricate red brick facade of St. Anne's Church")},{id:"gate-of-dawn",name:"Gate of Dawn",type:"gate",coordinates:[54.67432,25.28954],hook:"The only city gate that devotion saved from demolition.",fact:"Vilnius once had nine gates. When the walls were demolished around 1800, this one survived because its chapel and icon had become too revered to remove.",story:"The outside still has firing openings; the inside is a chapel covered with votive offerings. Copies of its icon travelled with Lithuanian and Polish communities worldwide, turning a defensive threshold into a portable memory of Vilnius.",lookFor:"The image can be seen from the street through the chapel window.",sourceLabel:"Wikipedia: Gate of Dawn",sourceUrl:qe("Gate_of_Dawn"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Au%C5%A1ros_Vart%C5%B3_02%28js%29_Vilnius.jpg/1280px-Au%C5%A1ros_Vart%C5%B3_02%28js%29_Vilnius.jpg","Aušros Vartų 02(js) Vilnius.jpg","Jerzy Strzelecki","CC BY-SA 3.0","Gate of Dawn chapel above the street")},{id:"great-synagogue",name:"Great Synagogue Site",type:"memory",coordinates:[54.68,25.284722],hook:"A five-storey interior hidden inside a three-storey silhouette.",fact:"Regulations said a synagogue could not rise higher than a church. The builders dug down instead, creating an interior more than five storeys high while keeping the street profile low.",story:"Before World War II, the complex could hold 5,000 worshippers on major holy days. Nazis devastated it, Soviet authorities demolished the ruins, and a school was built above. Archaeologists later found the baroque bimah below the ground.",lookFor:"Three original pieces survive at the Vilna Gaon Museum, including a door from the Holy Ark.",sourceLabel:"Wikipedia: Great Synagogue of Vilna",sourceUrl:qe("Great_Synagogue_of_Vilna"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/e/e8/Vilnius_Synagoga%2C_J.Kamarauska-2-.jpg","Vilnius Synagoga, J.Kamarauska-2-.jpg","Juozas Kamarauskas","Public domain","Historic watercolor of the Great Synagogue of Vilna")},{id:"literatu-street",name:"Literatų Street",type:"street",coordinates:[54.682222,25.290278],hook:"A 140-metre street turned into a collective literary portrait.",fact:"Around 200 small artworks are embedded in its walls, each dedicated to a writer connected with Vilnius or Lithuania.",story:"The project began when Vilnius was European Capital of Culture in 2009. The street's older link to literature may come from its printers and booksellers, or from poet Adam Mickiewicz briefly living here in 1823.",lookFor:"The pieces use ceramic, metal, glass, wood, and objects that reward close inspection.",sourceLabel:"Wikipedia: Literatų Street",sourceUrl:qe("Literat%C5%B3_Street"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Literat%C5%B3_Gatve_02%28js%29_Vilnius.jpg/1280px-Literat%C5%B3_Gatve_02%28js%29_Vilnius.jpg","Literatų Gatve 02(js) Vilnius.jpg","Jerzy Strzelecki","CC BY-SA 3.0","Art plaques covering the walls of Literatų Street")}]},{id:"uzupis",name:"Užupis",localName:"Užupio Respublika",coordinates:[54.6817,25.3032],footprint:[2.5,2.25],buildingStyle:"bohemian",count:22,hook:"A neighborhood that uses absurdity as civic infrastructure.",story:"Užupis means beyond the river. Artists turned a neglected quarter into a republic with a president, ambassadors, an April Fools' independence day, and a constitution more humane than many serious ones.",sourceLabel:"Užupis on Wikipedia",sourceUrl:qe("U%C5%BEupis"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Uzupis_2020_by_Augustas_Didzgalvis.jpg/1280px-Uzupis_2020_by_Augustas_Didzgalvis.jpg","Uzupis 2020 by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Roofs and hills of Užupis beside the Vilnia River"),landmarks:[{id:"uzupis-constitution",name:"Constitution Wall",type:"wall",coordinates:[54.67994,25.30262],hook:"A constitution with room for joy, misery, cats, dogs, and doubt.",fact:"Its 38 articles include the right to be happy, the right to be unhappy, and the right for a dog to be a dog. Copies line Paupio Street in many languages.",story:"The republic declared itself on 1 April 1998, so nobody has to decide where the joke ends. Pope Francis blessed the constitution during his 2018 visit, giving the micronation's gentle absurdity a very official encounter.",lookFor:"Article 1 gives the river the right to flow past people, not just people the right to live beside it.",sourceLabel:"Wikipedia: Užupis Constitution",sourceUrl:`${qe("U%C5%BEupis")}#Constitution_of_U%C5%BEupis`,photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/199_vilnius_U%C5%BEupis_Constitution_%2815598363386%29.jpg/1280px-199_vilnius_U%C5%BEupis_Constitution_%2815598363386%29.jpg","199 vilnius Užupis Constitution (15598363386).jpg","Brian Toward","CC0","Metal translations of the Užupis Constitution on a wall")},{id:"uzupis-angel",name:"Angel of Užupis",type:"monument",coordinates:[54.68037,25.30416],hook:"Before there was an angel, the square got an egg.",fact:"The sculpture missed its unveiling deadline, so residents installed an egg and said the angel would hatch. The finished angel arrived in 2002.",story:"The monument remembers animator and caricaturist Zenonas Šteinys, who helped revive the district. The community funded it by selling miniature copies, turning a public symbol into something literally bought piece by piece.",lookFor:"The egg was later auctioned and now stands on Pylimo Street in another part of the city.",sourceLabel:"Go Vilnius: The Angel of Užupis",sourceUrl:"https://www.govilnius.lt/visit-vilnius/places/the-angel-of-uzupis",photo:Ze("https://upload.wikimedia.org/wikipedia/commons/5/50/The_Angel_of_U%C5%BEupis_Vilnius_%285993391627%29.jpg","The Angel of Užupis Vilnius (5993391627).jpg","FaceMePLS","CC BY 2.0","Bronze Angel of Užupis blowing a trumpet")},{id:"uzupis-mermaid",name:"Užupis Mermaid",type:"sculpture",coordinates:[54.68,25.29855],hook:"A flood carried her away. The city brought her back.",fact:"The tiny bronze mermaid disappeared into the Vilnia during the 2004 flood and was recovered. Local legend says staring too long may make you stay in Užupis forever.",story:"Romas Vilčiauskas, who made the district's angel, tucked the mermaid into a niche below the bridge. Her scale is the trick: you have to lean over the river and actively look for her.",lookFor:"The river-facing niche sits just below street level near Užupis Bridge.",sourceLabel:"Go Vilnius: Under the Užupis Bridge",sourceUrl:"https://www.govilnius.lt/visit-vilnius/routes/uzupis-a-republic-inside-vilnius/under-the-uzupis-bridge2",photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/U%C5%BEupis_Mermaid.JPG/1280px-U%C5%BEupis_Mermaid.JPG","Užupis Mermaid.JPG","Michelle Roses","CC BY-SA 3.0","Small bronze Užupis Mermaid in a riverbank niche")},{id:"bernardine-cemetery",name:"Bernardine Cemetery",type:"cemetery",coordinates:[54.6801,25.3085],hook:"A romantic city of the dead, pushed outside the old city by law.",fact:"It opened in 1810 after tsarist authorities banned burials beside churches. The new cemetery sat on what was then the edge of town above the river.",story:"After World War II it was largely abandoned. Moss covered sinking graves and one columbarium nearly vanished. Polish and Lithuanian conservation efforts later restored more than one hundred historic monuments.",lookFor:"The steep paths and broken sightlines are part of its atmosphere, not a formal grid.",sourceLabel:"Wikipedia: Bernardine Cemetery",sourceUrl:qe("Bernardine_Cemetery"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Bernardine_Cemetery1.jpg/1280px-Bernardine_Cemetery1.jpg","Bernardine Cemetery1.jpg","Alma Pater","Public domain","Tree-covered graves in Bernardine Cemetery")}]},{id:"naujamiestis",name:"New Town",localName:"Naujamiestis",coordinates:[54.6795,25.2698],footprint:[4.2,2.85],buildingStyle:"industrial",count:38,hook:"Institutions built for control now hold art, food, and music.",story:"This is Vilnius in conversion mode. A prison becomes a cultural compound, a Soviet cinema becomes a private art museum, an old market mixes pickles with natural wine, and a musician with no Lithuanian connection becomes a freedom test.",sourceLabel:"Naujamiestis in Vilnius",sourceUrl:qe("Naujamiestis%2C_Vilnius"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Luki%C5%A1k%C4%97s_Prison.jpg/1280px-Luki%C5%A1k%C4%97s_Prison.jpg","Lukiškės Prison.jpg","Juliux","CC BY-SA 3.0","Round central block of Lukiškės Prison"),landmarks:[{id:"lukiskes-prison",name:"Lukiškės Prison",type:"prison",coordinates:[54.691389,25.266389],hook:"A century of confinement, followed by a very loud second life.",fact:"The 1905 complex included Orthodox and Catholic churches plus a small synagogue. It was the most expensive building constructed in the region at the time.",story:"Regimes used these cells for criminals, political prisoners, Jews from the Vilna Ghetto, and future Israeli prime minister Menachem Begin. It closed in 2019. Soon after, Stranger Things filmed here; today the compound hosts tours, artists, bars, and concerts.",lookFor:"Its radial plan borrowed the logic of Jeremy Bentham's panopticon.",sourceLabel:"Wikipedia: Lukiškės Prison",sourceUrl:qe("Luki%C5%A1k%C4%97s_Prison"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Luki%C5%A1k%C4%97s_Prison.jpg/1280px-Luki%C5%A1k%C4%97s_Prison.jpg","Lukiškės Prison.jpg","Juliux","CC BY-SA 3.0","Interior courtyard and cell blocks of Lukiškės Prison")},{id:"zappa-memorial",name:"Frank Zappa Memorial",type:"monument",coordinates:[54.68526,25.27463],hook:"A monument to a man who never visited Lithuania became a test of freedom.",fact:"The 1995 bust was the world's first bronze memorial to Frank Zappa. Its sculptor, Konstantinas Bogdanas, had previously made portraits of Lenin.",story:"Zappa had no direct link to Lithuania. That was the point. Artists proposed him after independence to see whether the new authorities would permit something gloriously unnecessary. Approval itself proved that public culture had changed.",lookFor:"Baltimore later accepted a replica of Vilnius's unlikely original.",sourceLabel:"Wikipedia: Frank Zappa",sourceUrl:`${qe("Frank_Zappa")}#Legacy`,photo:Ze("https://upload.wikimedia.org/wikipedia/commons/9/9e/Frank_Zappa_Memorial.jpg","Frank Zappa Memorial.jpg","Keropian","CC BY-SA 3.0","Frank Zappa bust mounted on a tall column in Vilnius")},{id:"mo-museum",name:"MO Museum",type:"museum",coordinates:[54.67853,25.28471],hook:"A museum that spent a decade existing without a building.",fact:"MO began as a private collection and a 'museum without walls.' When the building opened in 2018, Daniel Libeskind used a spiral form for the first time in his architecture.",story:"The museum sits where the huge Lietuva cinema once stood. Its collection preserves Lithuanian art from the cultural thaw onward, including work that Soviet institutions ignored for ideological reasons.",lookFor:"A diagonal public passage cuts through the white volume from old city to new.",sourceLabel:"Wikipedia: MO Museum",sourceUrl:qe("MO_Museum"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/MO_by_Augustas_Didzgalvis.jpg/1280px-MO_by_Augustas_Didzgalvis.jpg","MO by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Angular white exterior of the MO Museum")},{id:"hales-market",name:"Halė Market",type:"market",coordinates:[54.6729,25.2859],hook:"Vilnius has traded on this spot since horses were the main inventory.",fact:"The site began as a horse market in the 15th century, then became a grain market. The 1906 hall uses an iron frame related to the engineering age of stations and the Eiffel Tower.",story:"It is the city's oldest market still in operation. The current mix is very Vilnius: farmers and old-school counters share the hall with bagels, cheese, bistros, and bars rather than being polished out of the picture.",lookFor:"The roof structure is the star. Look up before deciding what to eat.",sourceLabel:"Go Vilnius: Halė Market",sourceUrl:"https://www.govilnius.lt/api/files/66179147fe6751f1aba690b0/EN%20Hales%20Market%202024%202%20%281%29.pdf",photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Hales_turgus_by_Augustas_Didzgalvis.jpg/1280px-Hales_turgus_by_Augustas_Didzgalvis.jpg","Hales turgus by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Brick and iron facade of Halė Market")}]},{id:"snipiskes",name:"Šnipiškės",localName:"Šnipiškės",coordinates:[54.696,25.281],footprint:[4.15,2.7],buildingStyle:"contrast",count:42,hook:"A wooden village survives inside the new Baltic skyline.",story:"From across the Neris, Šnipiškės looks like corporate Vilnius. Walk behind the towers and the texture changes fast: unpaved lanes and timber cottages sit beside glass offices, an urban collision the city now has to decide how to protect.",sourceLabel:"Šnipiškės on Wikipedia",sourceUrl:qe("%C5%A0nipi%C5%A1k%C4%97s"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Vilnius_Skyscrapers_15.jpg/1280px-Vilnius_Skyscrapers_15.jpg","Vilnius Skyscrapers 15.jpg","Zairon","CC BY-SA 4.0","Modern skyline of Šnipiškės across the Neris"),landmarks:[{id:"wooden-snipiskes",name:"Wooden Šnipiškės",type:"neighborhood",coordinates:[54.7001,25.2845],hook:"The lane behind the skyline changes century in a few steps.",fact:"Late 19th and early 20th century wooden houses survive beside the central business district in an area locals have nicknamed Shanghai.",story:"This is not a recreated heritage village. It is a living neighborhood caught inside land pressure from the fastest-growing part of the city. Its patchwork of wood, concrete, gardens, and towers has been exhibited internationally as an urban phenomenon.",lookFor:"The contrast is strongest where narrow lanes frame Europa Tower behind timber roofs.",sourceLabel:"Wikipedia: Šnipiškės",sourceUrl:qe("%C5%A0nipi%C5%A1k%C4%97s"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Wooden_House_Kalvariju_Vilnius_Lithuania.jpg/1280px-Wooden_House_Kalvariju_Vilnius_Lithuania.jpg","Wooden House Kalvariju Vilnius Lithuania.jpg","Mojmir Churavy","CC0","Decorated wooden house in Šnipiškės")},{id:"europa-tower",name:"Europa Tower",type:"skyscraper",coordinates:[54.696,25.278],hook:"A skyline marker timed to a geopolitical arrival.",fact:"The tower opened on 1 May 2004, the same day Lithuania joined the European Union. At 153 metres to its tip, it announced a new center across the river.",story:"Its extra three floors triggered a fight with heritage agencies worried about the Old Town skyline. The building's status as both landmark and intrusion is exactly the tension that makes this district interesting.",lookFor:"An open roof terrace sits at 114 metres. Alain Robert climbed the outside in 2006.",sourceLabel:"Wikipedia: Europa Tower",sourceUrl:qe("Europa_Tower"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Vilnius_Skyscrapers_15.jpg/1280px-Vilnius_Skyscrapers_15.jpg","Vilnius Skyscrapers 15.jpg","Zairon","CC BY-SA 4.0","Europa Tower rising in the Vilnius business district")},{id:"energy-museum",name:"Energy Museum",type:"industrial",coordinates:[54.690354,25.287515],hook:"The machine that electrified Vilnius is still inside.",fact:"Vilnius's first public power plant opened here in 1903. Its turbines, generators, boilers, pumps, pipes, and control panel survive in place.",story:"The building now works as the Energy and Technology Museum. Rather than clearing the plant into a blank gallery, it lets the old equipment remain the architecture, making the city's leap into electric modernity physically legible.",lookFor:"Stand beside the turbine hall and imagine the noise before it became an exhibit.",sourceLabel:"Wikipedia: Energy and Technology Museum",sourceUrl:qe("Energy_and_Technology_Museum"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Technikosmuziejus.JPG/1280px-Technikosmuziejus.JPG","Technikosmuziejus.JPG","Rimantas Lazdynas","CC BY-SA 3.0","Brick former power plant housing the Energy Museum")},{id:"green-bridge",name:"Green Bridge",type:"bridge",coordinates:[54.6912,25.2792],hook:"A bridge so repeatedly destroyed that its name outlived its bodies.",fact:"The first bridge here had toll collectors living upstairs. Later versions burned in war, failed in ice, and were blown up. The crossing has been called Green Bridge since 1739.",story:"The 1952 bridge carried four Soviet heroic sculpture groups until 2015. Their removal became a national argument over whether public monuments are art, propaganda, or both. Temporary installations now occupy the empty positions.",lookFor:"The open plinths still make the missing sculptures part of the view.",sourceLabel:"Wikipedia: Green Bridge",sourceUrl:qe("Green_Bridge_%28Vilnius%29"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Zalias_tiltas_by_Augustas_Didzgalvis.jpg/1280px-Zalias_tiltas_by_Augustas_Didzgalvis.jpg","Zalias tiltas by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Green Bridge crossing the Neris in Vilnius")}]},{id:"zverynas",name:"Žvėrynas",localName:"Žvėrynas",coordinates:[54.6888,25.2526],footprint:[3.85,2.6],buildingStyle:"wood",count:30,hook:"A grand duke's menagerie became a timber resort inside the capital.",story:"The Neris wraps this neighborhood on three sides. Behind the embassies and villas, its name still remembers the wild animals once kept here for Radziwiłł hunts. More than one hundred wooden cottages survive from its resort years.",sourceLabel:"Žvėrynas on Wikipedia",sourceUrl:qe("%C5%BDv%C4%97rynas"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Zverynas_by_Augustas_Didzgalvis.jpg/1280px-Zverynas_by_Augustas_Didzgalvis.jpg","Zverynas by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Aerial view of green Žvėrynas inside a bend of the Neris"),landmarks:[{id:"zverynas-villas",name:"Wooden Villas",type:"neighborhood",coordinates:[54.6911,25.2521],hook:"The old hunting ground still looks ready for a long summer weekend.",fact:"More than one hundred wooden summer cottages and city villas survive, most built between the 1890s and 1910s when Žvėrynas was a resort suburb.",story:"Before the resort came a forest reserve, then a Radziwiłł hunting estate stocked with wild animals. That history survives in the name: Žvėrynas literally means menagerie.",lookFor:"Carved window frames and deep porches make every house a different composition.",sourceLabel:"Wikipedia: Žvėrynas",sourceUrl:qe("%C5%BDv%C4%97rynas"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Zverynas_by_Augustas_Didzgalvis.jpg/1280px-Zverynas_by_Augustas_Didzgalvis.jpg","Zverynas by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Wooden villas among trees in Žvėrynas")},{id:"vilnius-kenesa",name:"Vilnius Kenesa",type:"synagogue",coordinates:[54.688611,25.255556],hook:"The city's only Karaite house of worship survived as a club, archive, and flats.",fact:"Soviet authorities nationalized the kenesa in 1949 and divided its life among a club, an archive, and apartments. It returned to the Karaite community in 1988.",story:"The small Moorish Revival building belongs to a distinct Jewish tradition brought to Lithuania centuries ago. Restoration from 1989 to 1993 recovered the original interior plan and decorative details.",lookFor:"The horseshoe arches and geometric window surrounds separate it from nearby timber villas.",sourceLabel:"Wikipedia: Vilnius Kenesa",sourceUrl:qe("Vilnius_Kenesa"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/9/9c/Karaite_Kenesa_Vilnius.jpg","Karaite Kenesa Vilnius.jpg","Juliux","CC BY-SA 3.0","Moorish Revival facade of the Vilnius Kenesa")},{id:"vingis-park",name:"Vingis Park",type:"park",coordinates:[54.683333,25.239722],hook:"Tolstoy, Napoleon, and a quarter-million-person rally share this bend in the river.",fact:"In June 1812, Tsar Alexander I learned at a ball here that Napoleon had invaded. Tolstoy later put the scene into War and Peace.",story:"The palace burned later that year while serving as a French military hospital. In 1988, about 250,000 people filled the park for a Sąjūdis rally demanding truth about the Molotov-Ribbentrop Pact.",lookFor:"The huge amphitheater was adapted from the design logic of Tallinn's Song Festival Grounds.",sourceLabel:"Wikipedia: Vingis Park",sourceUrl:qe("Vingis_Park"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Vingio_parkas_by_Augustas_Didzgalvis.jpg/1280px-Vingio_parkas_by_Augustas_Didzgalvis.jpg","Vingio parkas by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Tree-lined path through Vingis Park")},{id:"sign-church",name:"Church of the Sign",type:"church",coordinates:[54.690556,25.257222],hook:"A church that stayed open through two world wars and Soviet rule.",fact:"Unlike many Orthodox churches in Vilnius, Our Lady of the Sign was never closed during World War I, World War II, or the Soviet period.",story:"The Orthodox brotherhood collected money across the Russian Empire to build it in 1903. The archbishop also opened a school for poor children and a library, making the new parish a social institution as well as a church.",lookFor:"Its clustered Neo-Byzantine domes appear suddenly above the wooden neighborhood.",sourceLabel:"Wikipedia: Church of Our Lady of the Sign",sourceUrl:qe("Church_of_Our_Lady_of_the_Sign%2C_Vilnius"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Orthodox_Church_of_Revelation_of_the_Holy_Mother_of_God_Domes%2C_Vilnius%2C_Lithuania_-_Diliff.jpg/1280px-Orthodox_Church_of_Revelation_of_the_Holy_Mother_of_God_Domes%2C_Vilnius%2C_Lithuania_-_Diliff.jpg","Orthodox Church of Revelation of the Holy Mother of God Domes, Vilnius, Lithuania - Diliff.jpg","Diliff","CC BY-SA 3.0","Domes of Our Lady of the Sign Church above Žvėrynas")}]},{id:"antakalnis",name:"Antakalnis",localName:"Antakalnis",coordinates:[54.697,25.312],footprint:[4.25,2.7],buildingStyle:"baroque",count:36,hook:"Baroque ambition meets the city's most complicated field of memory.",story:"Antakalnis follows the river northeast through palaces, wooded slopes, churches, and cemeteries. Its buildings are not restrained: they were made to stage power, faith, language, and remembrance at full volume.",sourceLabel:"Antakalnis on Wikipedia",sourceUrl:qe("Antakalnis"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/St._Peter_and_St._Paul%27s_Church_Exterior%2C_Vilnius%2C_Lithuania_-_Diliff.jpg/1280px-St._Peter_and_St._Paul%27s_Church_Exterior%2C_Vilnius%2C_Lithuania_-_Diliff.jpg","St. Peter and St. Paul's Church Exterior, Vilnius, Lithuania - Diliff.jpg","Diliff","CC BY-SA 3.0","Baroque facade of St. Peter and St. Paul's Church"),landmarks:[{id:"peter-paul",name:"St. Peter and St. Paul",type:"church",coordinates:[54.694167,25.306389],hook:"Two thousand white figures, one skeleton, and a chandelier shaped like a boat.",fact:"Its interior contains around 2,000 stucco figures: saints, soldiers, plants, demons, dragons, centaurs, household tools, and a grim reaper standing on crowns.",story:"Founder Michał Kazimierz Pac asked to be buried beneath the entrance under the words 'Here lies a sinner.' Lightning later knocked down a sculpture that cracked his stone, feeding rumors that the building was judging its patron.",lookFor:"The brass and glass chandelier is a fishing boat, a reference to Saint Peter's first occupation.",sourceLabel:"Wikipedia: Church of St. Peter and St. Paul",sourceUrl:qe("Church_of_St._Peter_and_St._Paul%2C_Vilnius"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/St._Peter_and_St._Paul%27s_Church_Exterior%2C_Vilnius%2C_Lithuania_-_Diliff.jpg/1280px-St._Peter_and_St._Paul%27s_Church_Exterior%2C_Vilnius%2C_Lithuania_-_Diliff.jpg","St. Peter and St. Paul's Church Exterior, Vilnius, Lithuania - Diliff.jpg","Diliff","CC BY-SA 3.0","Twin-towered facade of St. Peter and St. Paul's Church")},{id:"sapieha-palace",name:"Sapieha Palace",type:"palace",coordinates:[54.698611,25.313889],hook:"A palace designed as a political audition.",fact:"Jan Kazimierz Sapieha built the ensemble to outshine royal projects and advertise that he had the stature to become Grand Duke or King.",story:"That ambition survives in the axial park and baroque gates, even though later owners filled in arcades and the Russian government turned the palace into a military hospital. Restoration completed a major new chapter in 2024.",lookFor:"The palace sits diagonally to its formal garden because it absorbed an older building beneath the design.",sourceLabel:"Wikipedia: Sapieha Palace",sourceUrl:qe("Sapieha_Palace%2C_Vilnius"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Main_fa%C3%A7ade_of_the_Sapiegos_Palace_in_Antakalnis_eldership_in_Vilnius%2C_Lithuania_in_2024_%282%29.jpg/1280px-Main_fa%C3%A7ade_of_the_Sapiegos_Palace_in_Antakalnis_eldership_in_Vilnius%2C_Lithuania_in_2024_%282%29.jpg","Main façade of the Sapiegos Palace in Antakalnis eldership in Vilnius, Lithuania in 2024 (2).jpg","Pofka","CC BY-SA 4.0","Restored baroque facade of Sapieha Palace")},{id:"vileisis-palace",name:"Vileišis Palace",type:"palace",coordinates:[54.6951,25.3054],hook:"A private palace with a language movement working in the basement.",fact:"Petras Vileišis installed the press for the first legal Lithuanian-language daily newspaper in the palace guesthouse basement.",story:"After the tsarist press ban ended, Vileišis used his engineering fortune to print books, run a bookstore, publish a daily, and host the first Lithuanian art exhibition. None of it made money, but it helped turn Vilnius into a center of Lithuanian public life.",lookFor:"During restoration, documents appeared inside the walls, but not the rumored original Act of Independence.",sourceLabel:"Wikipedia: Vileišis Palace",sourceUrl:qe("Vilei%C5%A1is_Palace"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Vileisiu1_by_Augustas_Didzgalvis.jpg/1280px-Vileisiu1_by_Augustas_Didzgalvis.jpg","Vileisiu1 by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Ornate Neo-baroque Vileišis Palace")},{id:"antakalnis-cemetery",name:"Antakalnis Cemetery",type:"cemetery",coordinates:[54.698,25.321],hook:"Three thousand of Napoleon's soldiers waited almost two centuries for this burial.",fact:"In 2003, more than 3,000 soldiers from Napoleon's failed 1812 campaign were reburied here after a mass grave was found beneath a Soviet military site.",story:"The cemetery also holds 12 victims of the 1991 Soviet attack and soldiers from several armies and wars. It reads less like a single national pantheon than a difficult index of who has fought over this city.",lookFor:"Memorial groups from different conflicts sit close enough to make history feel uncomfortably simultaneous.",sourceLabel:"Wikipedia: Antakalnis Cemetery",sourceUrl:qe("Antakalnis_Cemetery"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Antakalnio_kap_by_Augustas_Didzgalvis.jpg/1280px-Antakalnio_kap_by_Augustas_Didzgalvis.jpg","Antakalnio kap by Augustas Didzgalvis.jpg","Augustas Didžgalvis","CC BY-SA 4.0","Memorial graves at Antakalnis Cemetery")},{id:"three-crosses",name:"Three Crosses",type:"monument",coordinates:[54.6867,25.2976],hook:"The restored monument stands above fragments of the one the Soviets destroyed.",fact:"Soviet authorities tore down the concrete crosses in 1950. When Vilnius rebuilt them in 1989, broken pieces of the old monument were left visible below.",story:"The crosses refer to a disputed legend of murdered Franciscan friars. Whether the medieval story is literal or embellished, the monument acquired a second meaning through its own destruction and return during the independence movement.",lookFor:"The rebuilt crosses are 1.8 metres taller than the 1916 version.",sourceLabel:"Wikipedia: Three Crosses",sourceUrl:qe("Three_Crosses"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Vilnius_Three_Crosses.jpg/1280px-Vilnius_Three_Crosses.jpg","Vilnius Three Crosses.jpg","Wikimedia Commons contributor","CC BY-SA 3.0","White Three Crosses monument above Vilnius")}]},{id:"karoliniskes",name:"Karoliniškės",localName:"Karoliniškės",coordinates:[54.69,25.2225],footprint:[3.55,2.6],buildingStyle:"soviet",count:40,hook:"Here the skyline became the front line of independence.",story:"Karoliniškės is a Soviet-era residential district on the western escarpment. Its television tower was designed to broadcast across the republic. In January 1991, control of that signal became a matter of tanks, crowds, and lives.",sourceLabel:"Karoliniškės on Wikipedia",sourceUrl:qe("Karolini%C5%A1k%C4%97s"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Lazdynai_-_panoramio.jpg/1280px-Lazdynai_-_panoramio.jpg","Lazdynai - panoramio.jpg","Darius Smalskys","CC BY-SA 3.0","The TV tower above the housing blocks of Lazdynai"),landmarks:[{id:"tv-tower",name:"Vilnius TV Tower",type:"tower",coordinates:[54.687222,25.214722],hook:"A broadcast tower, a rotating cafe, and once the world's largest basketball hoop.",fact:"For the 2011 European Basketball Championship, the 326.5-metre tower became a giant hoop with a 35-metre rim, a 40-metre net, and 545 lights.",story:"The playful scale sits beside a grave history. On 13 January 1991, unarmed civilians defended the tower from Soviet forces. Fourteen civilians died during the wider attack and hundreds were injured.",lookFor:"The Paukščių takas restaurant, 165 metres up, turns a full circle every hour.",sourceLabel:"Wikipedia: Vilnius TV Tower",sourceUrl:qe("Vilnius_TV_Tower"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Lazdynai_-_panoramio.jpg/1280px-Lazdynai_-_panoramio.jpg","Lazdynai - panoramio.jpg","Darius Smalskys","CC BY-SA 3.0","The TV tower above the housing blocks of Lazdynai")},{id:"january-13-memorial",name:"January 13 Memorial",type:"memory",coordinates:[54.68675,25.21545],hook:"The names around the tower mark exactly where people fell.",fact:"Markers at the tower identify places where civilians died while holding the blockade against Soviet troops. Nearby streets were later renamed for nine victims.",story:"People came from across Lithuania to surround the tower, parliament, radio building, and telephone exchange. The broadcast was seized, but the state they were defending survived. January 13 is now the Day of the Defenders of Freedom.",lookFor:"The memorial is dispersed around the landscape rather than contained in one object.",sourceLabel:"Wikipedia: January Events",sourceUrl:qe("January_Events"),photo:Ze("https://upload.wikimedia.org/wikipedia/commons/8/85/January_13_events_in_Vilnius_Lithuania.jpg","January 13 events in Vilnius Lithuania.jpg","Unspecified photographer","GFDL","Crowds and Soviet tanks during the January 1991 events in Vilnius")},{id:"press-house",name:"Press House",type:"modernist",coordinates:[54.6964,25.2554],hook:"The first bullets of the January crisis hit a building made for words.",fact:"On 11 January 1991, Soviet troops surrounded and seized the Press House. Soldiers used live ammunition and several civilians were hospitalized.",story:"The attack came two days before the TV Tower killings. Seen in sequence, the targets reveal the strategy: control defense, print, television, telephones, and parliament, then control the story of whether Lithuania existed.",lookFor:"The tall modernist slab still dominates the western approach to the center.",sourceLabel:"Wikipedia: January Events timeline",sourceUrl:`${qe("January_Events")}#Friday_11_January_1991`,photo:Ze("https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Unarmed_civilians_defend_the_Lithuanian_Press_House_from_Soviet_army_paratroopers%2C_January_1991%2C_Vilnius%2C_Lithuania.jpg/1280px-Unarmed_civilians_defend_the_Lithuanian_Press_House_from_Soviet_army_paratroopers%2C_January_1991%2C_Vilnius%2C_Lithuania.jpg","Unarmed civilians defend the Lithuanian Press House from Soviet army paratroopers, January 1991, Vilnius, Lithuania.jpg","Paulius Lileikis, Lithuanian Central State Archives","CC BY 4.0","Unarmed civilians outside the Press House in January 1991")}]}],i0=[{id:"sacred-strange",name:"Sacred and strange",hook:"Six places where belief refuses to stay simple.",stops:["vilnius-cathedral","st-anne","gate-of-dawn","great-synagogue","uzupis-constitution","peter-paul"]},{id:"power-resistance",name:"Power and resistance",hook:"From buried monuments to the fight for the broadcast signal.",stops:["three-crosses","zappa-memorial","vingis-park","press-house","january-13-memorial","tv-tower"]},{id:"second-lives",name:"The second-life city",hook:"Buildings that became almost the opposite of what they were.",stops:["lukiskes-prison","mo-museum","energy-museum","vilnius-kenesa","sapieha-palace"]}],n0={id:"klaipeda",name:"Klaipėda",localName:"Klaipėda / Memel",coordinates:[55.7033,21.1443],eyebrow:"The port is the plot",headline:"The city opens like a sea gate.",intro:"Klaipėda is a city of moving thresholds: land and lagoon, Lithuania and Prussia, fortress and port. Follow the signal colors into each rajonas.",story:"Klaipėda does not sit beside the water. It is engineered around water. Castle moats became markets, bridges turn for masts, a Prussian fort holds tropical fish, and the Curonian Spit remains a ferry ride from the center. This edition treats the city as a working harbor instrument.",sourceLabel:"Klaipėda on Wikipedia",sourceUrl:qe("Klaip%C4%97da"),photo:ht("Klaipeda old town.jpg","Squareshadow","Public domain","Brick and timber architecture in Klaipėda Old Town"),quickFacts:["For one winter, this port became the capital of Prussia.","A bridge still needs two people to turn it by hand.","The aquarium is built inside a fort that almost never fought.","The city's favorite ghost came to warn a guard about groceries."]},s0=[{id:"klaipeda-old-town",name:"Old Town",localName:"Senamiestis",coordinates:[55.7077,21.1382],footprint:[2.65,2.2],buildingStyle:"old",count:32,hook:"A German street grid where castle ditches became public rooms.",story:"Klaipėda's old center looks unlike the curving medieval towns elsewhere in Lithuania. Its right-angle streets, fachwerk frames, market spaces, and brick warehouses carry the memory of Memel, a Prussian trading city repeatedly rebuilt after fire and war.",sourceLabel:"Klaipėda Old Town",sourceUrl:`${qe("Klaip%C4%97da")}#Old_town`,photo:ht("Klaipeda old town.jpg","Squareshadow","Public domain","A street in Klaipėda Old Town"),landmarks:[{id:"klaipeda-theatre-square",name:"Theatre Square",type:"square",coordinates:[55.70723,21.13545],hook:"The city's ceremonial square began with a filled-in moat and a butcher market.",fact:"The New Market opened here in 1819 after part of Klaipėda Castle's defensive moat was filled. Fishermen later sold catch from boats decorated with Curonian weathervanes.",story:"The square moved from meat and fish to performance without losing its appetite for crowds. Touring actors were staging outdoor shows nearby as early as the 17th century. Today the Sea Festival and concerts occupy ground once used by market carts and castle defenses.",lookFor:"The square's unusually broad shape makes more sense when you imagine water and market stalls beneath it.",sourceLabel:"Klaipėda Travel: Theatre Square",sourceUrl:"https://klaipedatravel.lt/en/place/theater-square/",photo:ht("Klaipėda teatra placo (teatros aikštė) Ännchen von Tharau 1.jpg","Thomas Pusch","CC BY-SA 3.0","Theatre Square and the Ann from Tharau fountain in Klaipėda")},{id:"klaipeda-ann-tharau",name:"Ann from Tharau",type:"sculpture",coordinates:[55.70739,21.13532],hook:"The famous girl is really the frontispiece of a monument to a poet.",fact:"The fountain honors Klaipėda-born poet Simon Dach. Ann is the heroine of his best-known love song, a melody still played by the bells of Munich's New Town Hall.",story:"The original 1912 statue disappeared during World War II. A reconstruction returned in 1989, funded by citizens of Klaipėda and Germany. The result is a compact lesson in the city's layered identity: a Lithuanian square, a German-language poet, and a song that wandered across Europe.",lookFor:"Ann faces the theatre, holding the quiet center while the square changes around her.",sourceLabel:"Klaipėda Travel: Ann from Tharau",sourceUrl:"https://klaipedatravel.lt/en/place/sculpture-ann-from-tharau/",photo:ht("Ännchen von Tharau Klaipėda.jpg","Barnos","CC BY-SA 4.0","Ann from Tharau sculpture and fountain in Klaipėda")},{id:"klaipeda-old-warehouses",name:"The Two Brothers",type:"industrial",coordinates:[55.70861,21.13118],hook:"Even the warehouses had stage names.",fact:"Two similar riverside granaries became the Germania-Speicher and Dange-Speicher, then simply the Two Brothers. Other warehouses were called Leopard, Hermes, Three Roofs, and Green Warehouse.",story:"Warehouses appear on the river in the oldest known view of Klaipėda from 1535. Their names turned practical trade buildings into characters in the city. The surviving timber frames are not rustic decoration. They are a visual record of a port designed around storing, weighing, and moving goods.",lookFor:"Dark structural timbers remain legible against the pale infill, like a building showing its skeleton.",sourceLabel:"Klaipėda Travel: Old Warehouses",sourceUrl:"https://klaipedatravel.lt/en/place/the-old-warehouses/",photo:ht("Fachwerk uploaded 2026-05-25.jpg","Rob Oo [OFF]","CC BY 4.0","Fachwerk timber framing in Klaipėda")},{id:"klaipeda-bastions",name:"Jono Hill Bastions",type:"fort",coordinates:[55.70808,21.14461],hook:"A Dutch fortress became a garden with dancing fountains.",fact:"Engineers wrapped Klaipėda in Dutch-style earthworks from 1627. During the Seven Years' War, future Russian general Alexander Suvorov served here as commandant.",story:"Only three gates once pierced the system of ramparts, bastions, ditches, and a ravelin. At Jono Hill, the old military geometry survives but the purpose has inverted. Paths, play areas, lights, and fountains now occupy land engineered to keep people out.",lookFor:"Read the low green slopes as walls. The empty-looking landscape is the architecture.",sourceLabel:"Klaipėda Travel: Bastions",sourceUrl:"https://klaipedatravel.lt/en/place/klaipeda-bastions-fortresses-that-turned-into-a-city-garden/",photo:ht("Klaipeda castle ruins.jpg","Andrius Vanagas","CC BY 3.0","Brick remains at the Klaipėda castle and bastion complex")}]},{id:"klaipeda-castle-quarter",name:"Castle Quarter",localName:"Piliavietė",coordinates:[55.7058,21.1286],footprint:[2.5,2.15],buildingStyle:"industrial",count:23,hook:"The city began on marshland and kept rebuilding the threshold.",story:"At the mouth of the Danė, castle engineering, dock machinery, sculpture, and surviving industrial buildings overlap. It is the clearest place to see Klaipėda's core habit: turning defensive infrastructure into civic theater without sanding away the mechanics.",sourceLabel:"Klaipėda Castle on Wikipedia",sourceUrl:qe("Klaip%C4%97da_Castle"),photo:ht("Klaipeda castle tower.JPG","Andrius Vanagas","CC BY 3.0","Reconstructed tower at the Klaipėda Castle site"),landmarks:[{id:"klaipeda-castle",name:"Klaipėda Castle",type:"fort",coordinates:[55.70591,21.12862],hook:"A geographical misunderstanding helped name the city Memelburg.",fact:"The Teutonic founders believed the Curonian Lagoon was a branch of the Nemunas, known in German as the Memel. The new castle became Memelburg, and the city was known as Memel for centuries.",story:"The first wooden fort rose on a marshy cape in 1252. Fire, Lithuanian and Samogitian attacks, Swedish forces, and changing artillery repeatedly forced new walls and earthworks. What remains is less a frozen castle than a cross-section through 700 years of military adaptation.",lookFor:"The ground plan and recovered brickwork reveal the footprint more clearly than a picturesque ruin would.",sourceLabel:"Klaipėda Travel: Castle Site",sourceUrl:"https://klaipedatravel.lt/en/place/castle-place/",photo:ht("Klaipeda castle tower.JPG","Andrius Vanagas","CC BY 3.0","Tower and archaeological remains at Klaipėda Castle")},{id:"klaipeda-black-ghost",name:"Black Ghost",type:"sculpture",coordinates:[55.70643,21.12669],hook:"Klaipėda's monster appeared to discuss grain and firewood.",fact:"A 1595 chronicle tells of a cloaked figure rising beside the castle and asking guard Hans von Heide whether the stores were full. It warned that grain and firewood would soon run short, then vanished.",story:"The sculpture by Svajūnas Jurkus and Sergejus Plotnikov appears halfway out of the harbor edge, turning a practical warning about provisions into the city's most theatrical photo encounter. It is folklore shaped by port anxiety: weather, siege, and supply all arriving from the water.",lookFor:"The figure is not on a plinth. Its bronze cloak uses the quay itself as the threshold.",sourceLabel:"Klaipėda Travel: Black Ghost",sourceUrl:"https://klaipedatravel.lt/en/place/jv/",photo:ht("Klaipeda most obrotowy 3.jpg","Andrzej Otrębski","CC BY-SA 4.0","The castle harbor edge and swing bridge beside the Black Ghost sculpture")},{id:"klaipeda-swing-bridge",name:"Hand-Turned Bridge",type:"bridge",coordinates:[55.70624,21.12754],hook:"The harbor still pauses while two people rotate a bridge by hand.",fact:"Built in 1855 from riveted iron, the bridge is the only one of its kind in Lithuania. Two operators physically turn it so boats can enter the former castle moat.",story:"Before electric motors made infrastructure disappear into a button, opening a route was visible labor. Klaipėda has kept that choreography. Pedestrians wait, operators push, the deck swings, masts pass, and the city closes itself again.",lookFor:"Chains and rivets make the bridge's forces visible. Nothing is hidden behind cladding.",sourceLabel:"Klaipėda Travel: Swing Bridge",sourceUrl:"https://klaipedatravel.lt/en/place/swing-bridge-also-known-as-the-chain-bridge/",photo:ht("Klaipeda most obrotowy 4.jpg","Andrzej Otrębski","CC BY-SA 4.0","The hand-operated swing bridge at Klaipėda Castle harbor")},{id:"klaipeda-bokstas",name:"Bokštas",type:"sculpture",coordinates:[55.70931,21.13895],hook:"A bronze house occupies the address of a house erased by war.",fact:"The 1990 sculpture stands where a building burned during World War II. It won a competition after plans for a fountain were abandoned.",story:"Algirdas Bosas compressed architectural styles, residents, local customs, private names, and dates into one bronze tower. It behaves like a memory building: the lost address remains inhabited, but by several eras at once.",lookFor:"Tiny figures and fragments reward orbiting the object rather than reading it from one official front.",sourceLabel:"Klaipėda Travel: Bokštas",sourceUrl:"https://klaipedatravel.lt/en/place/sculpture-bokstas-tower/",photo:ht('Klaipeda, "Bokštas" - panoramio.jpg',"Laima Gūtmane","CC BY-SA 3.0","The bronze Bokštas memory sculpture in Klaipėda")}]},{id:"klaipeda-dane",name:"Danė Waterfront",localName:"Danės krantinė",coordinates:[55.7108,21.1329],footprint:[3.15,1.75],buildingStyle:"contrast",count:27,hook:"Bridges, rulers, ships, and trade all face the same strip of water.",story:"The Danė is Klaipėda's moving main street. Warehouses and civic buildings line its banks, bridges open for vessels, and a training ship has become a city emblem. The riverfront tells political history through working objects rather than monuments alone.",sourceLabel:"Klaipėda on Wikipedia",sourceUrl:qe("Klaip%C4%97da"),photo:ht("Meridianas 2019 m.jpg","Turaids","CC BY-SA 4.0","Meridianas sailing ship on the Danė River"),landmarks:[{id:"klaipeda-meridianas",name:"Meridianas",type:"ship",coordinates:[55.71003,21.13707],hook:"A Finnish war-reparation ship became Klaipėda's dining-room masthead.",fact:"Built in Turku in 1948 as part of Finland's postwar contributions to the Soviet Union, Meridianas later trained Klaipėda sailors. Only a few of its 48 sister ships survive.",story:"The ship ended training service in 1967 and returned as a floating restaurant, tying maritime memory to ordinary evenings in the city. After a major restoration, it came back to this river berth in 2013.",lookFor:"Its rigging turns the low river skyline into a port silhouette even when no cargo ship is visible.",sourceLabel:"Klaipėda Travel: Meridianas",sourceUrl:"https://klaipedatravel.lt/en/place/sailing-vessel-meridianas/",photo:ht("Meridianas, Klaipėda, 2006 (02).jpg","Bahnfrend","CC BY-SA 4.0","Meridianas sailing ship moored on the Danė River")},{id:"klaipeda-birzos-bridge",name:"Biržos Bridge",type:"bridge",coordinates:[55.70903,21.13312],hook:"The bridge once worked as a cash register for every passing mast.",fact:"The wooden predecessor had a removable center section. Ships paid a toll to pass through, making the bridge an engineering gate that also measured trade.",story:"A steel bascule bridge replaced it in 1879, was destroyed in World War II, rebuilt in 1948, and reconstructed again in 2007. Its name comes from the stock exchange that once stood nearby. Movement, money, and river clearance were concentrated at one crossing.",lookFor:"Stand back far enough to read the road deck as something designed to move, not permanent ground.",sourceLabel:"Klaipėda Travel: Biržos Bridge",sourceUrl:"https://klaipedatravel.lt/en/place/birza-bridge/",photo:ht("Bridge in Klaipėda, Lithuania..jpg","Vasarossunus","Public domain","Biržos Bridge crossing the Danė River in Klaipėda")},{id:"klaipeda-town-hall",name:"Town Hall",type:"palace",coordinates:[55.71144,21.13288],hook:"Napoleon chased the Prussian court until Klaipėda became a capital.",fact:"King Frederick William III and Queen Louise lived here in 1807 and 1808. During their refuge from Napoleon, Klaipėda briefly served as the capital of Prussia.",story:"The building began as the house of Danish consul Lork. The city bought it in 1846 and turned a private riverfront residence into the town hall. Its modest scale makes the temporary-capital episode feel even stranger: major Prussian decisions passed through a house beside the Danė.",lookFor:"The restrained classicist facade gives almost no warning of its royal interlude.",sourceLabel:"Klaipėda Travel: Town Hall",sourceUrl:"https://klaipedatravel.lt/en/place/the-town-hall/",photo:ht("Klaipedos Rotuse (02).JPG","Squareshadow","Public domain","Klaipėda Town Hall beside the Danė River")},{id:"klaipeda-arka",name:"Arka",type:"monument",coordinates:[55.71074,21.12652],hook:"A 150-ton reunion leaves one corner permanently missing.",fact:"The red granite column represents Lithuania Minor and the grey column Lithuania Major. A broken section at the top stands for land and connection that were lost.",story:"Arūnas Sakalauskas created the 8.5-meter monument in 2003 for the 80th anniversary of the Klaipėda Region joining Lithuania. Its two stones meet, but the join is not made whole. Unity is shown as weight, tension, and remembered absence.",lookFor:"The negative space at the top carries as much meaning as the stone below it.",sourceLabel:"Klaipėda Travel: Arka",sourceUrl:"https://klaipedatravel.lt/en/place/arch-monument-to-the-united-lithuania/",photo:ht("Arka Monument in Klaipeda.JPG","Squareshadow","Public domain","Arka monument on the Danė waterfront in Klaipėda")}]},{id:"klaipeda-new-town",name:"New Town",localName:"Naujamiestis",coordinates:[55.7197,21.1346],footprint:[3.05,3.25],buildingStyle:"industrial",count:31,hook:"Red brick institutions keep changing jobs without losing their posture.",story:"North of the old center, Klaipėda's expansion reads as a chain of disciplined brick ensembles: post, railway, barracks, and cemetery. Their second lives reveal how the city reused structures left by very different political systems.",sourceLabel:"Klaipėda on Wikipedia",sourceUrl:qe("Klaip%C4%97da"),photo:ht("Main post office building in Klaipėda 01.jpg","Derbrauni","CC BY 4.0","Red brick Old Post Office in Klaipėda"),landmarks:[{id:"klaipeda-post-office",name:"Old Post Office",type:"gate",coordinates:[55.71358,21.13534],hook:"A communications building still broadcasts through 48 bells.",fact:"One side wing stored goods and horses; the other was a carriage house. Above them, a carillon of 48 Dutch-cast bells continues the building's job of sending signals.",story:"The ensemble mixes neo-Gothic pointed forms, green glazed ceramics, classicist fence details, and the logistics of mail before engines. Its architecture turns communication into a complete campus: people, parcels, animals, vehicles, and sound.",lookFor:"Green glazed accents interrupt the red clinker brick at exactly the points the eye wants to follow.",sourceLabel:"Klaipėda Travel: Old Post Office",sourceUrl:"https://klaipedatravel.lt/en/place/the-old-post-office/",photo:ht("Main post office building in Klaipėda 01.jpg","Derbrauni","CC BY 4.0","Neo-Gothic facade of Klaipėda Old Post Office")},{id:"klaipeda-sculpture-park",name:"Sculpture Park",type:"park",coordinates:[55.71684,21.13374],hook:"A Soviet sculpture park was laid across the city's main cemetery.",fact:"The 12-hectare park opened in 1977 on Klaipėda's central cemetery, used from 1820. It now holds 116 works by 67 Lithuanian artists and monuments to people still buried below.",story:"The site is both open-air modernism and damaged memory. Among the sculptures stands an authentic 1925 border marker that once separated Lithuania Minor from Lithuania Major. The park's calm cannot be read honestly without both layers.",lookFor:"Two old entrance columns survive as quiet evidence that the park once had a different name and ritual.",sourceLabel:"Klaipėda Travel: Sculpture Park",sourceUrl:"https://klaipedatravel.lt/en/place/sculpture-park/",photo:ht("In Klaipeda Sculpture Park, 2019-08-18.jpg","Alexey Komarov","CC BY-SA 4.0","Modern sculptures among trees in Klaipėda Sculpture Park")},{id:"klaipeda-university",name:"University Campus",type:"industrial",coordinates:[55.73126,21.13314],hook:"An armory and barracks now issue library cards.",fact:"Six neo-Gothic red-brick buildings were erected from 1904 to 1907 with barracks, a chapel, dining rooms, and an armory. Klaipėda University moved into the military ensemble decades later.",story:"The university itself was founded only in 1991, the year Lithuania restored its institutions after Soviet rule. The campus makes that transition spatially visible: a place organized for discipline and weapons now supports marine research, publishing, study, and a botanical garden.",lookFor:"Repeated windows and steep brick gables still carry the order of a military compound.",sourceLabel:"Klaipėda Travel: University Ensemble",sourceUrl:"https://klaipedatravel.lt/en/place/klaipeda-university-building-complex/",photo:ht("Academic campus of Klaipėda University in Klaipėda, Lithuania in 2022.jpg","Klaipėda University","CC BY-SA 4.0","Historic red brick buildings of Klaipėda University campus")},{id:"klaipeda-siaurukas",name:"Siaurukas Station",type:"station",coordinates:[55.72017,21.13763],hook:"A tiny railway gave the region its first taste of everyday departure.",fact:"From 1906, privately operated trains left this station on rails only 1,000 millimeters apart. The Memeler Kleinbahn carried passengers, lime, and sawmill products into the region.",story:"The trains were slow but dependable, and contemporary memory treats the trip itself as an event, especially for children. The dark-red station is a leftover interface from a network that once made small surrounding towns feel connected to the port.",lookFor:"Its scale is the clue. This was not a monumental terminal but the front door to a narrow local system.",sourceLabel:"Klaipėda Travel: Narrow-Gauge Station",sourceUrl:"https://klaipedatravel.lt/en/place/narrow-gauge-railway-station/",photo:ht("Skultūra prie buvusios Klaipėdos siauruko geležinkelio stoties.jpg","Petriukas","CC BY-SA 4.0","Sculpture beside the former Klaipėda narrow-gauge railway station")}]},{id:"klaipeda-smiltyne",name:"Smiltynė",localName:"Smiltynė / Sandkrug",coordinates:[55.7138,21.0997],footprint:[2.3,5.5],buildingStyle:"wood",count:24,hook:"A city district you can reach only by crossing water.",story:"Smiltynė is the northern tip of the Curonian Spit and still feels like an island in city life. Ferries replace streets, dunes replace blocks, villas sit among pine, and layers of coastal defense are hidden beneath recreational paths.",sourceLabel:"Smiltynė on Wikipedia",sourceUrl:qe("Smiltyn%C4%97"),photo:ht("Beach of smiltyne.JPG","Pavel Gromov","CC BY 2.5","Sand beach and Baltic Sea at Smiltynė"),landmarks:[{id:"klaipeda-sea-museum",name:"Nerija Fort Aquarium",type:"fort",coordinates:[55.71694,21.10072],hook:"A tropical aquarium occupies the shape of a Prussian gun fort.",fact:"The 1865 fort was almost never used for combat. Its one practical wartime role was sheltering townspeople during the Russian occupation in World War I. The aquarium opened inside it in 1979.",story:"Retreating German forces blew up the central redoubt in World War II. The modern aquarium echoes its circular form, while former casemates, powder stores, and caponiers hold maritime exhibits. A defensive journey into earth now becomes a journey from Lithuanian streams to tropical seas.",lookFor:"The water-filled moat and single bridge make the museum visit preserve the original sequence of entering a fort.",sourceLabel:"Lithuanian Sea Museum: Nerija Fort",sourceUrl:"https://old.muziejus.lt/en/paslaugos/nerija-fort",photo:ht("Lithuania Sea Museum - Kolyma.jpg","Ewa Dryjanska","CC BY-SA 3.0","Fort walls and entrance of the Lithuanian Sea Museum")},{id:"klaipeda-smiltyne-resort",name:"Sandkrug Shore",type:"park",coordinates:[55.71076,21.09541],hook:"This city neighborhood has no road or tunnel to the rest of its city.",fact:"The settlement was recorded in 1429 as Sandberg, then as Sandkrug, the sand tavern. There is still no bridge to central Klaipėda. Residents and visitors cross by ferry.",story:"In the 19th century, Smiltynė became a resort of beaches, forest walks, and villas. The short boat crossing creates a powerful spatial edit: brick port city on one side, pine and dune landscape on the other, both inside Klaipėda.",lookFor:"Old villas use timber details that sit between resort fantasy and practical coastal construction.",sourceLabel:"Klaipėda Travel: Smiltynė",sourceUrl:"https://klaipedatravel.lt/apie-smiltynes-papludimi/",photo:ht("Ferry pedestrian Smiltyne Klaipeda.JPG","ThomasMelle","CC BY-SA 3.0","Pedestrian ferry crossing between central Klaipėda and Smiltynė")},{id:"klaipeda-jachmann-battery",name:"Jachmann Battery",type:"fort",coordinates:[55.70438,21.09862],hook:"A coastal battery was listed as lost while its concrete waited under the dunes.",fact:"Construction began in 1939 for four 150-millimeter naval guns. The permanent armament was never completed, and the guns remained on temporary concrete platforms.",story:"Named for German vice admiral Eduard von Jachmann, Memel Süd defended the sea approach to the port. Its surviving two-story fire-control position and concrete traces merge into pine and sand without signs or a formal path, so rediscovery feels appropriately accidental.",lookFor:"Changes in the dune profile and abrupt concrete edges are the map. The fortification hides by becoming landscape.",sourceLabel:"Klaipėda Travel: Jachmann Battery",sourceUrl:"https://klaipedatravel.lt/en/place/remaining-fortifications-the-jachmann-or-memel-sud/",photo:ht("Beach of smiltyne.JPG","Pavel Gromov","CC BY 2.5","Dunes and coastal landscape at Smiltynė where the Jachmann Battery is hidden")},{id:"klaipeda-sea-gate",name:"Sea Gate Piers",type:"lighthouse",coordinates:[55.72874,21.08742],hook:"Two long lines of stone keep an ice-prone sea from rewriting the harbor mouth.",fact:"The north and south piers do three jobs at once: reduce swell, resist ice, and limit sediment from choking the port entrance.",story:"The piers are infrastructure you can walk into. Cargo ships pass between them while waves strike from outside, turning the geometry of a protected harbor into something felt through wind, spray, and scale.",lookFor:"Watch the difference between the turbulent Baltic side and the calmer channel inside the gate.",sourceLabel:"Klaipėda Travel: Sea Gate Piers",sourceUrl:"https://klaipedatravel.lt/en/place/klaipeda-pier/",photo:ht("Klaipėda sea port gate 02.jpg","GiW","CC BY-SA 3.0","Klaipėda's sea gate and protective harbor piers")}]}],a0=[{id:"klaipeda-moving-parts",name:"The moving port",hook:"Four machines that make water part of the street plan.",stops:["klaipeda-swing-bridge","klaipeda-birzos-bridge","klaipeda-meridianas","klaipeda-sea-gate"]},{id:"klaipeda-memel-afterimages",name:"Memel afterimages",hook:"The Prussian city is gone, but its structures keep taking new jobs.",stops:["klaipeda-castle","klaipeda-town-hall","klaipeda-ann-tharau","klaipeda-post-office","klaipeda-university","klaipeda-sculpture-park"]},{id:"klaipeda-between-waters",name:"Between two waters",hook:"Cross the lagoon into dunes, forts, and the Baltic edge.",stops:["klaipeda-black-ghost","klaipeda-sea-museum","klaipeda-smiltyne-resort","klaipeda-jachmann-battery","klaipeda-sea-gate"]}],ua=[{...e0,shortMark:"VI",alternateId:"klaipeda",districts:t0,trails:i0,scene:{center:[54.6872,25.2797],scale:[190,310],plinth:"forest",groundShapes:[[[-15.4,-1.8],[-13.2,-5.7],[-8.4,-7.1],[-1.3,-7.6],[5.8,-6.5],[10.9,-3.7],[12.1,.8],[9.3,5.3],[3.4,7.4],[-4.6,7.1],[-11.2,5.3],[-15.8,1.9]]],waterRoutes:[{width:.62,height:.075,points:[[-16,-.25],[-12.2,-.78],[-8.8,-.62],[-5.6,-1.15],[-2.5,-1.35],[.8,-.98],[4.2,-1.55],[8.3,-1.28],[12.8,-1.72]]},{width:.25,height:.082,points:[[9.2,4.9],[7.6,3.5],[6.1,2.55],[4.55,1.25],[3.35,1.62],[2.3,.35],[1.15,-.96]]}]}},{...n0,shortMark:"KL",alternateId:"vilnius",districts:s0,trails:a0,scene:{center:[55.712,21.122],scale:[260,320],plinth:"water",groundShapes:[[[-.8,-8.8],[15.8,-8.8],[15.8,8.8],[-.2,8.8],[-.7,4.3],[-.4,.4],[-1.2,-3.2]],[[-10.2,-8.8],[-6.3,-8.8],[-5,-4.2],[-4.8,.2],[-5.6,4.6],[-7.1,8.8],[-10.5,8.8]]],waterRoutes:[{width:4.5,height:.055,points:[[-4.8,-9.5],[-3.9,-5.8],[-3.3,-1.5],[-3.2,2.3],[-4.3,6],[-5.1,9.5]]},{width:.72,height:.074,points:[[11.8,1.45],[9,1.15],[6.1,1.25],[3.4,1.1],[.4,1.3],[-2,1.5]]}]}}],ha=n=>ua.find(e=>e.id===n)||ua[0],da=n=>n.districts.flatMap(e=>e.landmarks.map(t=>({...t,districtId:e.id}))),ho=(n,e)=>n.districts.find(t=>t.id===e),fo=(n,e)=>da(n).find(t=>t.id===e),r0=(n,e)=>n.districts.find(t=>t.landmarks.some(i=>i.id===e)),Uc={en:{languageLabel:"Language",returnCity:"Show the whole city",chooseCity:"Choose a city",surprise:"Random place",trails:"Story trails",about:"About",index:"Index",indexLabel:"Back to the index of pieces",wholeCity:"Whole city",headline:"A model of {city} you light yourself.",introBody:"{districts} and {places}. Move the sun to change the hour, then pick a place to read its story.",sunLabel:"Sun",sunAbove:"Sun {deg}° above the horizon, {dir}.",sunBelow:"Sun {deg}° below the horizon. The windows are lit.",sunHint:"Drag the sun, or use the arrow keys.",dirs:["in the east","in the south-east","in the south","in the south-west","in the west"],districtsLabel:"Districts",worthKnowing:"Worth knowing",lookCloser:"Look closer",readSource:"Read the source",photo:"Photo",previous:"Previous: {name}",next:"Next: {name}",openPlace:"Open {name}",exploreDistrict:"Open {name}. {hook}",openHotspot:"Open {name}. {hook}",placeOf:"place {index} of {count}",routesTitle:"Follow one thread through the city.",close:"Close",leaveTrail:"Leave trail",nextPlace:"Next place",finishTrail:"Finish trail",trailLabel:"Trail:",aboutTitle:"Curated for the story, sourced for the facts.",aboutOne:"Every story is condensed from the linked Wikipedia article or an official city and museum source. Dates and names stay factual; the writing keeps the detail you would actually retell.",aboutTwo:"The model is an interpretation placed on real coordinates. It gives you bearings, not survey-grade buildings: the landmarks are built to be recognised, the streets around them are invented. The sun follows a simple arc and is not tied to a real date or clock.",aboutThree:"Photographs come from Wikimedia Commons, with the author and licence shown under each story.",aboutFour:"Cities Inside is a portfolio piece made in Vilnius. The name is made up; it is not a city service or a tourism brand.",storiesWork:"The 3D model could not start.",fallback:"Choose a district to read its stories without it.",imageUnavailable:"Photo unavailable",canvasLabel:"Three-dimensional model of {city}. Use the labelled buttons to explore districts and places.",viewportLabel:"Interactive model of {city}",visiblePlaces:"Places on the model",placesInDistrict:"Places in this district",cityReady:"{city} is open: {districts} and {places}.",returnedCity:"Back to the whole of {city}.",districtOpened:"{district} is open: {places}.",trailStarted:"{trail} started: {places}.",trailComplete:"{trail} finished.",skip:"Skip the 3D model",languageChanged:"Language changed to English."},lt:{languageLabel:"Kalba",returnCity:"Rodyti visą miestą",chooseCity:"Pasirinkti miestą",surprise:"Atsitiktinė vieta",trails:"Istorijų maršrutai",about:"Apie",index:"Turinys",indexLabel:"Grįžti į darbų sąrašą",wholeCity:"Visas miestas",headline:"{cityGen} maketas, kurį apšviečiate patys.",introBody:"{districts} ir {places}. Perkelkite saulę ir pakeiskite paros metą, tada pasirinkite vietą ir skaitykite jos istoriją.",sunLabel:"Saulė",sunAbove:"Saulė {deg}° virš horizonto, {dir}.",sunBelow:"Saulė {deg}° po horizontu. Languose dega šviesa.",sunHint:"Tempkite saulę arba spauskite rodyklių klavišus.",dirs:["rytuose","pietryčiuose","pietuose","pietvakariuose","vakaruose"],districtsLabel:"Rajonai",worthKnowing:"Verta žinoti",lookCloser:"Įsižiūrėkite",readSource:"Skaityti šaltinį",photo:"Nuotrauka",previous:"Ankstesnė: {name}",next:"Kita: {name}",openPlace:"Atverti: {name}",exploreDistrict:"Atverti: {name}. {hook}",openHotspot:"Atverti: {name}. {hook}",placeOf:"vieta {index} iš {count}",routesTitle:"Sekite vieną istorijos giją per miestą.",close:"Uždaryti",leaveTrail:"Palikti maršrutą",nextPlace:"Kita vieta",finishTrail:"Užbaigti maršrutą",trailLabel:"Maršrutas:",aboutTitle:"Atrinkta dėl istorijų, pagrįsta šaltiniais.",aboutOne:"Kiekviena istorija sutraukta iš pateikto Vikipedijos straipsnio arba oficialaus miesto ar muziejaus šaltinio. Datos ir vardai išlieka tikslūs, o tekstas palieka tai, ką iš tiesų norėtųsi papasakoti kitam.",aboutTwo:"Maketas – interpretacija, paremta tikromis koordinatėmis. Jis padeda susiorientuoti, bet nėra tikslus pastatų atvaizdas: orientyrai sukurti taip, kad juos atpažintumėte, o aplinkinės gatvės išgalvotos. Saulė juda paprastu lanku ir nesusieta su tikra data ar laiku.",aboutThree:"Nuotraukos paimtos iš „Wikimedia Commons“, prie kiekvienos istorijos nurodytas autorius ir licencija.",aboutFour:"„Miestai iš vidaus“ – Vilniuje sukurtas portfolio darbas. Pavadinimas išgalvotas: tai nėra miesto paslauga ar turizmo prekės ženklas.",storiesWork:"3D maketo nepavyko paleisti.",fallback:"Pasirinkite rajoną ir skaitykite jo istorijas be maketo.",imageUnavailable:"Nuotrauka nepasiekiama",canvasLabel:"Trimatis miesto „{city}“ maketas. Rajonus ir vietas tyrinėkite spausdami jų žymas.",viewportLabel:"Interaktyvus miesto „{city}“ maketas",visiblePlaces:"Maketo vietos",placesInDistrict:"Šio rajono vietos",cityReady:"Atvertas miestas „{city}“: {districts} ir {places}.",returnedCity:"Grįžta į viso miesto „{city}“ vaizdą.",districtOpened:"Atvertas rajonas „{district}“: {places}.",trailStarted:"Pradėtas maršrutas „{trail}“: {places}.",trailComplete:"Maršrutas „{trail}“ baigtas.",skip:"Praleisti 3D maketą",languageChanged:"Kalba pakeista į lietuvių."}},Nc={en:{place:["place","places"],district:["district","districts"]},lt:{place:["vieta","vietos","vietų"],district:["rajonas","rajonai","rajonų"]}},o0={vilnius:"Vilniaus",klaipeda:"Klaipėdos"},Fc=n=>o0[n]||n;function Oi(n,e,t){const i=Nc[n]?.[t]||Nc.en[t];if(n!=="lt")return`${e} ${e===1?i[0]:i[1]}`;const s=e%10,a=e%100;return s===1&&a!==11?`${e} ${i[0]}`:s>=2&&(a<11||a>19)?`${e} ${i[1]}`:`${e} ${i[2]}`}const l0={cathedral:"katedra",tower:"bokštas",church:"bažnyčia",gate:"vartai",memory:"atminties vieta",street:"gatvė",wall:"siena",monument:"paminklas",sculpture:"skulptūra",cemetery:"kapinės",prison:"kalėjimas",museum:"muziejus",market:"turgus",neighborhood:"kvartalas",skyscraper:"dangoraižis",industrial:"pramonės paveldas",bridge:"tiltas",synagogue:"kenesa",park:"parkas",palace:"rūmai",modernist:"modernizmas",square:"aikštė",fort:"fortas",ship:"laivas",station:"stotis",lighthouse:"uosto statinys"},c0={vilnius:{eyebrow:"Gyvas miesto atlasas",headline:"Po kiekviena gatve – kitas miestas.",intro:"Viename Vilniaus horizonte telpa pagoniška legenda, baroko teatras, sovietmečio randai ir atkaklus gebėjimas persikurti. Pasirinkite šviesą ir ženkite arčiau.",story:"Tai ne žemėlapis su prisegtais faktais. Miestas čia atsiveria vienas atradimas po kito. Upės laiko jo formą, panorama padeda susiorientuoti, o kiekviena stotelė turi istoriją, kurią verta perpasakoti.",quickFacts:["Miesto įkūrimo legendą laiko staugiantis geležinis vilkas.","Pasiskelbusioje respublikoje šuo turi teisę būti šunimi.","Carinis kalėjimas šiandien pilnas koncertų ir menininkų dirbtuvių.","Mediniai namai tebestovi Baltijos dangoraižių šešėlyje."]},"old-town":{name:"Senamiestis",hook:"Oficialus miestas – virš žemės. Keistesnė jo istorija slypi apačioje.",story:"Čia persidengia gotikinės plytos, baroko tinkas, žydiškoji Vilna, valdovų kriptos ir okupacijų pėdsakai. Fasadai svarbūs, bet geriausios istorijos gyvena pamatuose, kiemuose ir beveik ištrintuose pastatuose."},"vilnius-cathedral":{name:"Vilniaus arkikatedra",hook:"Švariausias miesto fasadas stovi ant painiausio religinio sluoksnio.",fact:"Po katedra archeologai aptiko ankstesnio kvadratinio statinio liekanų. Istorikai iki šiol ginčijasi, ar ši vieta iš krikščionių šventovės virto pagoniška, o paskui vėl krikščioniška.",story:"Pastatas degė, keitė stilių, matė karūnuojamus valdovus, sovietmečiu saugojo meno kūrinius ir po savimi sukaupė karališką požemį. Ypač vilnietiška detalė: čia palaidota karaliaus Vladislovo IV širdis, o jo kūnas ilsisi Krokuvoje.",lookFor:"Atskirai stovinti varpinė prasidėjo kaip Žemutinės pilies gynybinis bokštas."},"gediminas-tower":{name:"Gedimino pilies bokštas",hook:"Nacionalinis simbolis, išaugęs iš sapno, kuriame staugė šimtas vilkų.",fact:"Legenda pasakoja, kad Gediminas ant šio kalno susapnavo staugiantį geležinį vilką. Žynys Lizdeika sapną išaiškino kaip ženklą statyti sostinę, kurios garsas pasklis plačiai.",story:"Bokštas – paskutinė stambi Aukštutinės pilies dalis. Jo reikšmė keitėsi kartu su miestu: 1988 m. spalio 7 d., apačioje stiprėjant nepriklausomybės judėjimui, čia vėl iškelta Lietuvos trispalvė.",lookFor:"Šiandien matomas mūrinis bokštas 1933 m. atstatytas ant išlikusių pilies konstrukcijų."},"st-anne":{name:"Šv. Onos bažnyčia",hook:"Trisdešimt trys plytų profiliai, sudėti tarsi nėriniai.",fact:"Liepsnojantis fasadas sumūrytas iš 33 skirtingų formų molinių plytų. Jo išorė beveik nepasikeitė nuo maždaug 1500 metų.",story:"Garsioji legenda sako, kad Napoleonas norėjo ant delno nusinešti bažnyčią į Paryžių. Tai tik pasakojimas, bet jo emocija tiksli: iš tolo fasadas atrodo ne pastatytas, o sulankstytas.",lookFor:"Pasikartojančios smailės gali priminti Gediminaičių stulpus – senąjį Lietuvos ženklą."},"gate-of-dawn":{name:"Aušros vartai",hook:"Vieninteliai miesto vartai, kuriuos nuo griovimo išgelbėjo tikėjimas.",fact:"Vilnius kadaise turėjo devynerius vartus. Apie 1800 m. griaunant sieną šie išliko, nes jų koplyčia ir paveikslas jau buvo tapę pernelyg gerbiami, kad juos būtų drįsta sunaikinti.",story:"Išorinėje pusėje tebėra šaudymo angos, vidinėje – votais nuklota koplyčia. Paveikslo kopijos keliavo su lietuvių ir lenkų bendruomenėmis po pasaulį, todėl gynybinis slenkstis tapo nešiojama Vilniaus atmintimi.",lookFor:"Paveikslą galima pamatyti tiesiai iš gatvės, pro koplyčios langą."},"great-synagogue":{name:"Didžiosios sinagogos vieta",hook:"Penkių aukštų vidus, paslėptas trijų aukštų siluete.",fact:"Taisyklės neleido sinagogai būti aukštesnei už bažnyčią, todėl statytojai leidosi žemyn. Gatvėje pastatas liko žemas, o viduje atsivėrė daugiau kaip penkių aukštų erdvė.",story:"Prieš Antrąjį pasaulinį karą per didžiąsias šventes komplekse tilpdavo 5 000 maldininkų. Naciai jį nuniokojo, sovietų valdžia griuvėsius nugriovė ir virš jų pastatė mokyklą. Vėliau archeologai po žeme aptiko barokinę bimę.",lookFor:"Vilniaus Gaono žydų istorijos muziejuje išliko trys autentiškos dalys, tarp jų – Šventojo arono durys."},"literatu-street":{name:"Literatų gatvė",hook:"140 metrų gatvė virto kolektyviniu literatūros portretu.",fact:"Jos sienose įmontuota apie 200 mažų meno kūrinių, skirtų su Vilniumi ar Lietuva susijusiems rašytojams.",story:"Projektas prasidėjo 2009 m., kai Vilnius buvo Europos kultūros sostinė. Senesnis gatvės ryšys su literatūra galėjo atsirasti dėl čia veikusių spaustuvių ir knygynų arba dėl to, kad 1823 m. čia trumpai gyveno Adomas Mickevičius.",lookFor:"Keramika, metalas, stiklas, medis ir rasti daiktai atsiskleidžia tik žiūrint iš labai arti."},uzupis:{hook:"Rajonas, kuriame absurdas veikia kaip pilietinė infrastruktūra.",story:"Užupis – tai vieta už upės. Menininkai apleistą kvartalą pavertė respublika su prezidentu, ambasadoriais, balandžio 1-osios nepriklausomybės diena ir konstitucija, žmogiškesne už daugelį visai rimtų dokumentų."},"uzupis-constitution":{name:"Užupio Konstitucijos siena",hook:"Konstitucija, kurioje telpa džiaugsmas, nelaimė, katės, šunys ir abejonė.",fact:"Tarp 38 straipsnių yra teisė būti laimingam, teisė būti nelaimingam ir šuns teisė būti šunimi. Paupio gatvėje Konstitucija iškabinta daugybe kalbų.",story:"Respublika pasiskelbė 1998 m. balandžio 1-ąją, todėl niekam nereikia nuspręsti, kur baigiasi pokštas. 2018 m. lankydamasis Vilniuje popiežius Pranciškus Konstituciją palaimino – švelnus mikronacijos absurdas netikėtai susitiko su labai oficialiu gestu.",lookFor:"Pirmasis straipsnis suteikia Vilnelei teisę tekėti pro žmogų – ne tik žmogui teisę gyventi prie Vilnelės."},"uzupis-angel":{name:"Užupio angelas",hook:"Kol nebuvo angelo, aikštėje stovėjo kiaušinis.",fact:"Skulptūros nespėta parengti atidarymui, todėl gyventojai pastatė kiaušinį ir paskelbė, kad angelas dar išsiris. Gatavas angelas pasirodė 2002 metais.",story:"Paminklas skirtas animatoriui ir karikatūristui Zenonui Šteiniui, padėjusiam atgaivinti rajoną. Bendruomenė jį finansavo parduodama mažas kopijas – viešasis simbolis tiesiogine prasme buvo nupirktas dalimis.",lookFor:"Kiaušinis vėliau parduotas aukcione ir dabar stovi Pylimo gatvėje, kitoje miesto dalyje."},"uzupis-mermaid":{name:"Užupio undinėlė",hook:"Potvynis ją nusinešė. Miestas ją susigrąžino.",fact:"Mažą bronzinę undinėlę 2004 m. potvynis nuplovė į Vilnią, tačiau ji buvo surasta. Vietos legenda perspėja: per ilgai žiūrėsite – galite Užupyje likti amžinai.",story:"Rajono angelą sukūręs Romas Vilčiauskas undinėlę įkurdino nišoje po tiltu. Jos mastelis – visa gudrybė: reikia pasilenkti virš upės ir sąmoningai jos ieškoti.",lookFor:"Į upę atsukta niša yra vos žemiau gatvės lygio prie Užupio tilto."},"bernardine-cemetery":{name:"Bernardinų kapinės",hook:"Romantiškas mirusiųjų miestas, į pakraštį išstumtas įstatymo.",fact:"Kapinės atidarytos 1810 m., carinei valdžiai uždraudus laidoti prie bažnyčių. Tuomet jos buvo miesto pakraštyje, ant šlaito virš upės.",story:"Po Antrojo pasaulinio karo kapinės buvo beveik apleistos. Samanos užklojo smengančius kapus, vienas kolumbariumas vos neišnyko. Vėliau bendromis Lietuvos ir Lenkijos pastangomis atkurta daugiau kaip šimtas istorinių paminklų.",lookFor:"Statūs takai ir nutrūkstančios perspektyvos kuria jų atmosferą – tai ne taisyklingas parkas."},naujamiestis:{name:"Naujamiestis",hook:"Kontrolei statytos institucijos dabar pilnos meno, maisto ir muzikos.",story:"Čia Vilnius keičia paskirtį. Kalėjimas tampa kultūros kompleksu, sovietinis kino teatras – privačiu meno muziejumi, senas turgus marinuotus agurkus derina su natūraliu vynu, o su Lietuva nesusijęs muzikantas tampa laisvės testu."},"lukiskes-prison":{name:"Lukiškių kalėjimas",hook:"Šimtmetis nelaisvės, po jo – labai garsus antrasis gyvenimas.",fact:"1905 m. komplekse buvo stačiatikių ir katalikų bažnyčios bei maža sinagoga. Tuo metu tai buvo brangiausias pastatas visame regione.",story:"Skirtingi režimai šiose kamerose laikė nusikaltėlius, politinius kalinius, Vilniaus geto žydus ir būsimą Izraelio premjerą Menachemą Beginą. Kalėjimas uždarytas 2019 m. Netrukus čia filmuotas serialas „Stranger Things“, o šiandien veikia ekskursijos, menininkų studijos, barai ir koncertai.",lookFor:"Spindulinis planas perėmė Jeremy Benthamo panoptikumo logiką."},"zappa-memorial":{name:"Franko Zappos paminklas",hook:"Paminklas žmogui, niekada nebuvusiam Lietuvoje, tapo laisvės išbandymu.",fact:"1995 m. atidengtas biustas buvo pirmasis bronzinis Franko Zappos paminklas pasaulyje. Jo autorius Konstantinas Bogdanas anksčiau kūrė Lenino portretus.",story:"Zappa neturėjo tiesioginio ryšio su Lietuva – tai ir buvo sumanymo esmė. Po nepriklausomybės menininkai jį pasiūlė norėdami patikrinti, ar naujoji valdžia leis ką nors didingai nereikalingo. Pats leidimas įrodė, kad viešoji kultūra pasikeitė.",lookFor:"Baltimorė vėliau priėmė netikėto Vilniaus originalo kopiją."},"mo-museum":{name:"MO muziejus",hook:"Muziejus, dešimtmetį gyvavęs be pastato.",fact:"MO prasidėjo kaip privati kolekcija ir „muziejus be sienų“. 2018 m. atidarytame pastate Danielis Libeskindas pirmą kartą savo architektūroje panaudojo spiralės formą.",story:"Muziejus stovi didžiulio kino teatro „Lietuva“ vietoje. Kolekcija saugo Lietuvos meną nuo kultūrinio atšilimo laikų, taip pat kūrinius, kuriuos sovietinės institucijos ignoravo dėl ideologinių priežasčių.",lookFor:"Įstrižas viešas pasažas kerta baltą tūrį ir jungia senąjį miestą su naujuoju."},"hales-market":{name:"Halės turgus",hook:"Šioje vietoje vilniečiai prekiavo dar tada, kai pagrindinė prekė buvo arkliai.",fact:"XV a. čia veikė arklių, vėliau – grūdų turgus. 1906 m. halės geležinis karkasas priklauso tai pačiai inžinerijos epochai kaip geležinkelio stotys ir Eifelio bokštas.",story:"Tai seniausias iki šiol veikiantis miesto turgus. Dabartinis derinys labai vilnietiškas: ūkininkai ir seni prekystaliai dalijasi hale su beigeliais, sūriais, bistro ir barais – jų neišstumia sterili renovacija.",lookFor:"Pagrindinis eksponatas – stogo konstrukcija. Pirmiausia pakelkite akis, tik tada rinkitės, ką valgyti."},snipiskes:{name:"Šnipiškės",hook:"Naujojo Baltijos dangoraižių silueto viduje išliko medinis kaimas.",story:"Žvelgiant per Nerį, Šnipiškės atrodo kaip korporatyvinis Vilnius. Užėjus už bokštų, tekstūra staiga pasikeičia: negrįstos gatvelės ir mediniai namai stovi šalia stiklo biurų. Dabar miestui tenka spręsti, kaip apsaugoti šį susidūrimą."},"wooden-snipiskes":{name:"Medinės Šnipiškės",hook:"Už dangoraižių esanti gatvelė per kelis žingsnius pakeičia šimtmetį.",fact:"XIX a. pabaigos ir XX a. pradžios mediniai namai išliko šalia centrinio verslo rajono, vietovėje, kurią vilniečiai praminė Šanchajumi.",story:"Tai ne atkurtas etnografinis kaimas, o gyvas rajonas, patekęs į sparčiausiai augančios miesto dalies spaudimą. Medžio, betono, daržų ir bokštų kratinys tarptautinėse parodose rodomas kaip savitas urbanistinis reiškinys.",lookFor:"Kontrastas stipriausias ten, kur siauros gatvelės įrėmina „Europos“ bokštą už medinių stogų."},"europa-tower":{name:"„Europos“ verslo centras",hook:"Panoramos ženklas, tiksliai sutapęs su geopolitiniu įvykiu.",fact:"Bokštas atidarytas 2004 m. gegužės 1 d. – tą pačią dieną Lietuva įstojo į Europos Sąjungą. 153 metrų aukščio smaigalys paskelbė apie naują centrą kitoje upės pusėje.",story:"Dėl trijų papildomų aukštų kilo konfliktas su paveldosaugininkais, nerimavusiais dėl Senamiesčio panoramos. Pastatas vienu metu yra ir orientyras, ir įsibrovėlis – būtent ši įtampa daro rajoną įdomų.",lookFor:"114 metrų aukštyje yra atvira stogo terasa. 2006 m. pastato išore užkopė Alainas Robertas."},"energy-museum":{name:"Energetikos ir technikos muziejus",hook:"Vilnių elektrifikavusi mašina tebėra viduje.",fact:"Pirmoji viešoji Vilniaus elektrinė čia pradėjo veikti 1903 m. Vietoje išliko jos turbinos, generatoriai, katilai, siurbliai, vamzdynai ir valdymo pultas.",story:"Dabar pastate veikia Energetikos ir technikos muziejus. Užuot išvalius elektrinę iki tuščios galerijos, sena įranga palikta kaip pati architektūra – miesto šuolį į elektros amžių galima perskaityti fiziškai.",lookFor:"Atsistokite prie turbinų salės ir įsivaizduokite jos triukšmą prieš tampant ekspozicija."},"green-bridge":{name:"Žaliasis tiltas",hook:"Tiltas griautas tiek kartų, kad jo vardas gyvuoja ilgiau už pačius statinius.",fact:"Pirmajame tilte viršuje gyveno muitininkai. Vėlesni variantai degė per karus, neatlaikė ledonešių ir buvo susprogdinti. Žaliuoju ši perėja vadinama nuo 1739 metų.",story:"1952 m. tiltas nešė keturias sovietinių „didvyrių“ skulptūrų grupes iki jų nuėmimo 2015-aisiais. Tai virto nacionaliniu ginču: ar viešasis paminklas yra menas, propaganda, ar abu kartu? Tuščias vietas dabar laikinai užima nauji kūriniai.",lookFor:"Atviri postamentai ir šiandien paverčia dingusias skulptūras vaizdo dalimi."},zverynas:{name:"Žvėrynas",hook:"Didikų žvėrynas tapo mediniu kurortu pačioje sostinėje.",story:"Neris apjuosia rajoną iš trijų pusių. Už ambasadų ir vilų jo vardas tebesaugo atmintį apie žvėris, laikytus Radvilų medžioklėms. Iš kurortinių laikų išliko daugiau kaip šimtas medinių namų."},"zverynas-villas":{name:"Medinės Žvėryno vilos",hook:"Senas medžioklės plotas vis dar atrodo pasiruošęs ilgai vasaros popietei.",fact:"Čia išliko daugiau kaip šimtas medinių vasarnamių ir miesto vilų. Dauguma pastatytos 1890–1910 m., kai Žvėrynas buvo kurortinis priemiestis.",story:"Prieš kurortą čia buvo miško rezervatas, vėliau – laukiniais gyvūnais apgyvendinta Radvilų medžioklės valda. Šią istoriją saugo pats vardas: Žvėrynas tiesiogine prasme reiškia vietą žvėrims.",lookFor:"Drožinėti langų apvadai ir gilios verandos kiekvieną namą paverčia atskira kompozicija."},"vilnius-kenesa":{name:"Vilniaus kenesa",hook:"Vieninteliai miesto karaimų maldos namai išgyveno virtę klubu, archyvu ir butais.",fact:"1949 m. sovietų valdžia kenesą nacionalizavo ir padalijo klubui, archyvui bei gyvenamiesiems butams. 1988 m. ji grąžinta karaimų bendruomenei.",story:"Nedidelis maurų atgimimo stiliaus pastatas priklauso savitai judaizmo tradicijai, į Lietuvą atkeliavusiai prieš daugelį amžių. 1989–1993 m. restauruojant atkurtas pradinis vidaus planas ir dekoras.",lookFor:"Pasagos formos arkos ir geometriniai langų apvadai ją aiškiai išskiria iš aplinkinių medinių vilų."},"vingis-park":{name:"Vingio parkas",hook:"Tolstojus, Napoleonas ir ketvirčio milijono žmonių mitingas dalijasi tuo pačiu upės vingiu.",fact:"1812 m. birželį caras Aleksandras I per čia vykusį pokylį sužinojo, kad Napoleonas įsiveržė į Rusiją. Tolstojus vėliau šią sceną perkėlė į „Karą ir taiką“.",story:"Rūmai sudegė dar tais pačiais metais, kai juose veikė prancūzų karo ligoninė. 1988 m. apie 250 000 žmonių parke susirinko į Sąjūdžio mitingą, reikalavusį tiesos apie Molotovo–Ribentropo paktą.",lookFor:"Milžiniškos estrados projektas perėmė Talino dainų švenčių estrados erdvinę logiką."},"sign-church":{name:"Dievo Motinos Ženklo iš Dangaus cerkvė",hook:"Cerkvė, neuždaryta nei per du pasaulinius karus, nei sovietmečiu.",fact:"Kitaip nei daugelis Vilniaus stačiatikių šventovių, ši cerkvė liko atvira per Pirmąjį ir Antrąjį pasaulinius karus bei visą sovietmetį.",story:"Stačiatikių brolija rinko lėšas visoje Rusijos imperijoje, kad 1903 m. ją pastatytų. Arkivyskupas taip pat įkūrė mokyklą neturtingiems vaikams ir biblioteką, todėl parapija tapo ne vien maldos, bet ir socialine institucija.",lookFor:"Neobizantinių kupolų grupė netikėtai iškyla virš medinio rajono."},antakalnis:{hook:"Baroko ambicija susitinka su sudėtingiausiu miesto atminties lauku.",story:"Antakalnis driekiasi palei upę į šiaurės rytus per rūmus, miškingus šlaitus, bažnyčias ir kapines. Jo pastatai santūrumu nepasižymi: jie sukurti visa jėga rodyti valdžią, tikėjimą, kalbą ir atminimą."},"peter-paul":{name:"Šv. apaštalų Petro ir Povilo bažnyčia",hook:"Du tūkstančiai baltų figūrų, vienas skeletas ir laivo formos sietynas.",fact:"Interjere – apie 2 000 stiuko figūrų: šventieji, kareiviai, augalai, demonai, drakonai, kentaurai, buities įrankiai ir ant karūnų stovinti giltinė.",story:"Fundatorius Mykolas Kazimieras Pacas prašė palaidoti jį po įėjimu ir iškalti žodžius „Čia guli nusidėjėlis“. Vėliau žaibas numušė skulptūrą, kuri suskaldė jo antkapį, ir pasklido kalbos, kad pastatas teisia savo mecenatą.",lookFor:"Žalvario ir stiklo sietynas yra žvejų laivas – nuoroda į pirmąjį šv. Petro amatą."},"sapieha-palace":{name:"Sapiegų rūmai",hook:"Rūmai, suprojektuoti kaip politinė kandidatūra.",fact:"Jonas Kazimieras Sapiega ansamblį statė norėdamas pranokti karališkuosius projektus ir parodyti, kad yra vertas tapti didžiuoju kunigaikščiu ar karaliumi.",story:"Ši ambicija išliko ašiniame parke ir barokiniuose vartuose, nors vėlesni šeimininkai užmūrijo arkadas, o Rusijos valdžia rūmus pavertė karo ligonine. 2024 m. restauravimas atvėrė naują svarbų jų gyvenimo etapą.",lookFor:"Rūmai stovi įstrižai formalaus sodo, nes projektuojant į juos įtrauktas senesnis pastatas."},"vileisis-palace":{name:"Vileišių rūmai",hook:"Privatūs rūmai, kurių rūsyje dirbo lietuvių kalbos judėjimas.",fact:"Petras Vileišis svečių namų rūsyje įrengė pirmojo legalaus lietuviško dienraščio spaustuvę.",story:"Pasibaigus cariniam spaudos draudimui, Vileišis savo inžinieriaus turtą naudojo knygoms leisti, knygynui išlaikyti, dienraščiui spausdinti ir pirmajai lietuvių dailės parodai surengti. Niekas nenešė pelno, bet padėjo Vilnių paversti lietuviško viešojo gyvenimo centru.",lookFor:"Restauruojant sienose rasta dokumentų, tačiau ne legendomis apipinto Nepriklausomybės Akto originalo."},"antakalnis-cemetery":{name:"Antakalnio kapinės",hook:"Trys tūkstančiai Napoleono karių šių laidotuvių laukė beveik du šimtmečius.",fact:"2003 m. čia perlaidota daugiau kaip 3 000 žlugusio 1812 m. Napoleono žygio karių, kurių masinė kapavietė buvo aptikta po sovietiniu kariniu objektu.",story:"Kapinėse taip pat palaidota 12 1991 m. sovietų agresijos aukų ir kelių armijų bei karų kariai. Tai ne tiek vienas nacionalinis panteonas, kiek sudėtinga rodyklė, kas ir kada kovojo dėl šio miesto.",lookFor:"Skirtingų konfliktų memorialai stovi taip arti, kad istorija atrodo nejaukiai vienalaikė."},"three-crosses":{name:"Trys Kryžiai",hook:"Atstatytas paminklas stovi virš sovietų sunaikinto pirmtako nuolaužų.",fact:"1950 m. sovietų valdžia betoninius kryžius susprogdino. 1989 m. juos atstačius, senojo paminklo skeveldros paliktos matomos papėdėje.",story:"Kryžiai siejami su ginčijama legenda apie nužudytus pranciškonus. Nesvarbu, ar viduramžių pasakojimas tikslus, pats paminklas įgijo antrąją prasmę, kai buvo sunaikintas ir sugrįžo kartu su nepriklausomybės judėjimu.",lookFor:"Atstatyti kryžiai yra 1,8 metro aukštesni už 1916 m. variantą."},karoliniskes:{name:"Karoliniškės",hook:"Čia miesto panorama tapo nepriklausomybės fronto linija.",story:"Karoliniškės – sovietmečio gyvenamasis rajonas vakariniame šlaite. Jo televizijos bokštas statytas transliuoti visai respublikai. 1991 m. sausį signalo kontrolė tapo tankų, minios ir gyvybių klausimu."},"tv-tower":{name:"Vilniaus televizijos bokštas",hook:"Transliacijų bokštas, besisukantis restoranas ir kadaise didžiausias pasaulyje krepšinio lankas.",fact:"Per 2011 m. Europos krepšinio čempionatą 326,5 metro bokštas virto milžinišku krepšiu su 35 metrų skersmens lanku, 40 metrų tinklu ir 545 šviesomis.",story:"Žaismingas mastelis stovi greta sunkios istorijos. 1991 m. sausio 13-ąją beginkliai žmonės gynė bokštą nuo sovietų pajėgų. Per platesnį puolimą žuvo keturiolika civilių, šimtai buvo sužeisti.",lookFor:"165 metrų aukštyje esantis restoranas „Paukščių takas“ pilną ratą apsuka per valandą."},"january-13-memorial":{name:"Sausio 13-osios memorialas",hook:"Vardai aplink bokštą žymi tikslias vietas, kuriose žmonės žuvo.",fact:"Ženklai prie bokšto nurodo, kur žuvo sovietų kariuomenės blokadą laikiusieji civiliai. Vėliau netoliese esančios gatvės pavadintos devynių aukų vardais.",story:"Žmonės iš visos Lietuvos apsupo bokštą, parlamentą, Radijo ir televizijos pastatą bei telefono stotį. Transliacija buvo užgrobta, tačiau jų ginta valstybė išliko. Sausio 13-oji dabar minima kaip Laisvės gynėjų diena.",lookFor:"Memorialas pasklidęs po kraštovaizdį, o ne sutalpintas į vieną objektą."},"press-house":{name:"Spaudos rūmai",hook:"Pirmosios Sausio įvykių kulkos pataikė į žodžiams statytą pastatą.",fact:"1991 m. sausio 11 d. sovietų kariuomenė apsupo ir užėmė Spaudos rūmus. Kariai šaudė koviniais šoviniais, keli civiliai pateko į ligoninę.",story:"Puolimas įvyko likus dviem dienoms iki žudynių prie Televizijos bokšto. Taikinių seka atskleidžia strategiją: kontroliuoti gynybą, spaudą, televiziją, telefonus ir parlamentą, o tada – patį pasakojimą, ar Lietuva egzistuoja.",lookFor:"Aukšta modernistinė plokštė tebedominuoja vakariniame privažiavime prie centro."},"sacred-strange":{name:"Šventa ir keista",hook:"Šešios vietos, kuriose tikėjimas atsisako būti paprastas."},"power-resistance":{name:"Galia ir pasipriešinimas",hook:"Nuo palaidotų paminklų iki kovos dėl televizijos signalo."},"second-lives":{name:"Antrasis miesto gyvenimas",hook:"Pastatai, tapę beveik savo ankstesnės paskirties priešingybe."},klaipeda:{eyebrow:"Uostas – pagrindinis veikėjas",headline:"Miestas atsiveria kaip jūros vartai.",intro:"Klaipėda – judančių slenksčių miestas: sausuma ir marios, Lietuva ir Prūsija, tvirtovė ir uostas. Sekite signalines spalvas į kiekvieną rajoną.",story:"Klaipėda ne šiaip stovi prie vandens – ji sukonstruota aplink vandenį. Pilies grioviai virto turgumis, tiltai sukasi dėl stiebų, Prūsijos forte plaukioja tropinės žuvys, o Kuršių nerija nuo centro vis dar pasiekiama keltu. Šiame atlase miestas veikia kaip gyvas uosto mechanizmas.",quickFacts:["Vieną žiemą šis uostas buvo tapęs Prūsijos sostine.","Vienam tiltui pasukti iki šiol reikia dviejų žmonių.","Akvariumas įrengtas forte, kuris beveik nekariavo.","Mėgstamiausias miesto vaiduoklis sargybinį perspėjo apie maisto ir malkų trūkumą."]},"klaipeda-old-town":{name:"Senamiestis",hook:"Vokiškas gatvių tinklas, kuriame pilies grioviai tapo viešomis erdvėmis.",story:"Klaipėdos senasis centras nepanašus į vingiuotus kitų Lietuvos miestų viduramžių branduolius. Stačiu kampu susikertančios gatvės, fachverkas, turgaus aikštės ir mūriniai sandėliai saugo Memelio – po gaisrų ir karų vis perstatyto Prūsijos prekybos miesto – atmintį."},"klaipeda-theatre-square":{name:"Teatro aikštė",hook:"Reprezentacinė miesto aikštė prasidėjo nuo užpilto griovio ir mėsininkų turgaus.",fact:"1819 m. dalį Klaipėdos pilies gynybinio griovio užpylus, čia atidarytas Naujasis turgus. Vėliau žvejai laimikį pardavinėjo iš laivelių, puoštų Kuršių marių vėtrungėmis.",story:"Nuo mėsos ir žuvies aikštė perėjo prie teatro, bet pomėgio minioms neprarado. Keliaujantys aktoriai netoliese vaidino po atviru dangumi jau XVII amžiuje. Šiandien Jūros šventė ir koncertai užima vietą, kurioje kadaise stovėjo turgaus vežimai ir pilies įtvirtinimai.",lookFor:"Neįprastai plati aikštės forma tampa aiškesnė įsivaizdavus po ja vandenį ir turgaus prekystalius."},"klaipeda-ann-tharau":{name:"Taravos Anikė",hook:"Garsioji mergina iš tiesų yra paminklo poetui pagrindinė veikėja.",fact:"Fontanas skirtas Klaipėdoje gimusiam poetui Simonui Dachui. Anikė – jo žinomiausios meilės dainos herojė; melodiją iki šiol groja Miuncheno Naujosios rotušės varpai.",story:"1912 m. skulptūros originalas dingo per Antrąjį pasaulinį karą. Klaipėdos ir Vokietijos gyventojų lėšomis atkurta Anikė sugrįžo 1989-aisiais. Tai kompaktiška miesto tapatybės pamoka: lietuviška aikštė, vokiškai rašęs poetas ir per Europą nukeliavusi daina.",lookFor:"Anikė žvelgia į teatrą ir ramiai laiko aikštės centrą, kol aplink ją viskas keičiasi."},"klaipeda-old-warehouses":{name:"Du broliai",hook:"Net sandėliai čia turėjo sceninius vardus.",fact:"Du panašūs paupio sandėliai buvo vadinami „Germania-Speicher“ ir „Dange-Speicher“, o paskui tiesiog Dviem broliais. Kiti turėjo Leopardo, Hermio, Trijų stogų ir Žaliojo sandėlio vardus.",story:"Sandėliai prie upės matomi seniausiame žinomame 1535 m. Klaipėdos vaizde. Vardai praktiškus prekybos pastatus pavertė miesto personažais. Išlikęs medinis karkasas nėra kaimiška puošmena – tai vaizdinis uosto, sukurto prekėms laikyti, sverti ir judinti, įrašas.",lookFor:"Tamsios konstrukcinės sijos aiškiai matomos šviesiame užpilde – tarsi pastatas rodytų savo skeletą."},"klaipeda-bastions":{name:"Jono kalnelio bastionai",hook:"Olandiška tvirtovė virto sodu su šokančiais fontanais.",fact:"Nuo 1627 m. inžinieriai Klaipėdą apjuosė olandiško tipo žemės įtvirtinimais. Per Septynerių metų karą čia komendantu tarnavo būsimas Rusijos karvedys Aleksandras Suvorovas.",story:"Į pylimų, bastionų, griovių ir ravelino sistemą kadaise vedė tik treji vartai. Jono kalnelyje senoji karinė geometrija išliko, bet jos paskirtis apsivertė: takai, žaidimų erdvės, šviesos ir fontanai dabar užima žemę, kuri buvo sukurta žmonėms neįleisti.",lookFor:"Žemus žalius šlaitus skaitykite kaip sienas. Tuščias atrodantis reljefas ir yra architektūra."},"klaipeda-castle-quarter":{name:"Pilies kvartalas",hook:"Miestas prasidėjo pelkėtoje žemėje ir vis perstatinėjo savo slenkstį.",story:"Prie Danės žiočių persidengia pilies inžinerija, dokų mechanizmai, skulptūra ir išlikę pramoniniai pastatai. Čia aiškiausiai matyti pagrindinis Klaipėdos įprotis: gynybinę infrastruktūrą paversti miesto teatru, nenugludinant jos mechanikos."},"klaipeda-castle":{name:"Klaipėdos piliavietė",hook:"Geografinė klaida padėjo miestui gauti Memelburgo vardą.",fact:"Kryžiuočiai manė, kad Kuršių marios yra Nemuno – vokiškai vadinto Memeliu – atšaka. Naujoji pilis tapo Memelburgu, o pats miestas šimtmečius vadintas Memeliu.",story:"Pirmasis medinis įtvirtinimas pelkėtame kyšulyje iškilo 1252 m. Gaisrai, lietuvių ir žemaičių antpuoliai, švedų pajėgos bei kintanti artilerija vertė vis statyti naujas sienas ir pylimus. Tai, kas liko, labiau primena 700 metų karinės adaptacijos pjūvį nei sustingusią pilį.",lookFor:"Pamatų planas ir atidengtas mūras buvusį tūrį parodo tiksliau nei vaizdingi griuvėsiai."},"klaipeda-black-ghost":{name:"Juodasis vaiduoklis",hook:"Klaipėdos pabaisa išniro pasikalbėti apie grūdus ir malkas.",fact:"1595 m. kronikoje pasakojama apie prie pilies iškilusią apsiaustą figūrą. Ji sargybinio Hanso von Heide paklausė, ar sandėliai pilni, perspėjo apie būsimą grūdų ir malkų trūkumą ir pradingo.",story:"Svajūno Jurkaus ir Sergejaus Plotnikovo skulptūra kyla tiesiai iš uosto krašto. Praktinis perspėjimas apie atsargas čia virto teatrališkiausia miesto nuotraukų vieta. Tai uosto nerimo suformuotas folkloras: oras, apgultis ir tiekimas visada atkeliauja nuo vandens.",lookFor:"Figūra nestovi ant postamento – jos bronzinis apsiaustas slenksčiu paverčia pačią krantinę."},"klaipeda-swing-bridge":{name:"Pasukamasis tiltelis",hook:"Uostas vis dar trumpam sustoja, kol du žmonės tiltą pasuka rankomis.",fact:"1855 m. iš kniedyto metalo pastatytas tiltelis – vienintelis toks Lietuvoje. Du darbuotojai jį fiziškai pasuka, kad laivai galėtų įplaukti į buvusį pilies griovį.",story:"Kol elektros varikliai infrastruktūros nepaslėpė mygtuke, kelio atvėrimas buvo matomas darbas. Klaipėda šią choreografiją išsaugojo: pėstieji laukia, darbuotojai stumia, tiltas sukasi, stiebai praplaukia, miestas vėl užsiveria.",lookFor:"Grandinės ir kniedės atvirai rodo, kokios jėgos veikia tiltą. Nieko nepaslėpta po apdaila."},"klaipeda-bokstas":{name:"„Bokštas“",hook:"Bronzinis namas užima per karą ištrinto namo adresą.",fact:"1990 m. skulptūra stovi vietoje pastato, sudegusio per Antrąjį pasaulinį karą. Ji laimėjo konkursą, kai buvo atsisakyta ankstesnio fontano sumanymo.",story:"Algirdas Bosas į vieną bronzinį bokštą sutraukė architektūros stilius, gyventojus, vietos papročius, vardus ir datas. Jis veikia kaip atminties pastatas: prarastas adresas tebėra gyvenamas, tik kelių epochų vienu metu.",lookFor:"Mažos figūros ir fragmentai atsiskleidžia apeinant skulptūrą, o ne žvelgiant į vieną oficialų fasadą."},"klaipeda-dane":{name:"Danės krantinė",hook:"Tiltai, valdovai, laivai ir prekyba atsukti į tą pačią vandens juostą.",story:"Danė – judanti pagrindinė Klaipėdos gatvė. Jos krantus lydi sandėliai ir visuomeniniai pastatai, tiltai atsiveria laivams, o mokomasis burlaivis tapo miesto ženklu. Politinė istorija čia pasakojama veikiančiais objektais, ne vien paminklais."},"klaipeda-meridianas":{name:"„Meridianas“",hook:"Suomijos karo reparacijų laivas tapo Klaipėdos valgomojo stiebų siluetu.",fact:"1948 m. Turku pastatytas burlaivis buvo dalis Suomijos pokario reparacijų Sovietų Sąjungai. Vėliau juo mokėsi Klaipėdos jūrininkai. Iš 48 giminingų laivų išliko vos keli.",story:"1967 m. baigęs mokomąją tarnybą, laivas sugrįžo kaip plaukiojantis restoranas – jūrinę atmintį susiejo su paprastais miesto vakarais. Po didelės restauracijos į šią vietą Danėje jis grįžo 2013-aisiais.",lookFor:"Takelažas žemą paupio panoramą paverčia uosto siluetu net tada, kai nematyti nė vieno krovininio laivo."},"klaipeda-birzos-bridge":{name:"Biržos tiltas",hook:"Tiltas kadaise veikė kaip kasos aparatas kiekvienam praplaukiančiam stiebui.",fact:"Medinis pirmtakas turėjo išimamą vidurinę dalį. Laivai mokėjo rinkliavą už praplaukimą, tad tiltas buvo ir inžineriniai vartai, ir prekybos matuoklis.",story:"1879 m. jį pakeitė plieninis pakeliamas tiltas. Per Antrąjį pasaulinį karą jis sunaikintas, 1948 m. atstatytas, o 2007-aisiais vėl rekonstruotas. Vardas kilo nuo netoliese stovėjusios biržos – vienoje perėjoje susitelkė judėjimas, pinigai ir laivų kelias.",lookFor:"Atsitraukite tiek, kad kelio dangą pamatytumėte kaip judėti sukurtą mechanizmą, o ne nekintamą žemę."},"klaipeda-town-hall":{name:"Klaipėdos rotušė",hook:"Napoleonas vijosi Prūsijos dvarą, kol Klaipėda tapo sostine.",fact:"1807–1808 m. čia gyveno karalius Frydrichas Vilhelmas III ir karalienė Luizė. Jiems pasitraukus nuo Napoleono, Klaipėda trumpam tapo Prūsijos sostine.",story:"Pastatas iš pradžių buvo Danijos konsulo Lorcko namas. 1846 m. miestas jį nupirko ir privačią paupio rezidenciją pavertė rotuše. Kuklus mastelis sostinės epizodą daro dar keistesnį: svarbūs Prūsijos sprendimai buvo priimami name prie Danės.",lookFor:"Santūrus klasicistinis fasadas beveik neišduoda karališko jo gyvenimo tarpsnio."},"klaipeda-arka":{name:"„Arka“",hook:"150 tonų sveriantis susijungimas viršuje palieka amžiną trūkį.",fact:"Raudono granito kolona reiškia Mažąją Lietuvą, pilko – Didžiąją. Nulaužta viršutinė dalis žymi prarastą žemę ir nutrūkusį ryšį.",story:"8,5 metro paminklą Arūnas Sakalauskas sukūrė 2003 m., minint Klaipėdos krašto prijungimo prie Lietuvos 80-metį. Du akmenys susitinka, tačiau jungtis nelieka visiškai sveika. Vienybė rodoma kaip svoris, įtampa ir prisimenama netektis.",lookFor:"Tuščia erdvė viršuje neša tiek pat prasmės, kiek ir po ja esantis akmuo."},"klaipeda-new-town":{name:"Naujamiestis",hook:"Raudonų plytų institucijos keičia darbą, bet nepraranda laikysenos.",story:"Į šiaurę nuo senojo centro Klaipėdos plėtra atrodo kaip drausmingų mūrinių ansamblių grandinė: paštas, geležinkelis, kareivinės ir kapinės. Jų antrieji gyvenimai parodo, kaip miestas panaudojo labai skirtingų politinių sistemų paliktus statinius."},"klaipeda-post-office":{name:"Klaipėdos centrinis paštas",hook:"Ryšių pastatas vis dar transliuoja 48 varpais.",fact:"Viename sparne buvo laikomos prekės ir arkliai, kitame veikė karietinė. Virš jų skambantis 48 Nyderlanduose nulietų varpų karilionas tęsia pastato signalų siuntimo darbą.",story:"Ansamblis sujungia neogotikines smailes, žalią glazūruotą keramiką, klasicistines tvoros detales ir pašto logistiką iki variklių eros. Architektūra ryšius paverčia visu miesteliu žmonėms, siuntiniams, gyvūnams, transportui ir garsui.",lookFor:"Žali glazūros akcentai pertraukia raudonų klinkerio plytų plokštumas būtent ten, kur nori keliauti žvilgsnis."},"klaipeda-sculpture-park":{name:"Skulptūrų parkas",hook:"Sovietinis skulptūrų parkas įrengtas virš pagrindinių miesto kapinių.",fact:"12 hektarų parkas 1977 m. atidarytas Klaipėdos centrinėse kapinėse, veikusiose nuo 1820-ųjų. Dabar čia yra 116 kūrinių, kuriuos sukūrė 67 Lietuvos menininkai, ir paminklai žemėje tebepalaidotiems žmonėms.",story:"Tai kartu ir modernizmo galerija po atviru dangumi, ir sužeista atminties vieta. Tarp skulptūrų stovi autentiškas 1925 m. pasienio stulpas, skyręs Mažąją ir Didžiąją Lietuvą. Parko ramybės neįmanoma sąžiningai suprasti be abiejų sluoksnių.",lookFor:"Dvi senos įėjimo kolonos tyliai liudija, kad ši vieta kadaise turėjo kitą vardą ir kitą ritualą."},"klaipeda-university":{name:"Klaipėdos universiteto miestelis",hook:"Arsenale ir kareivinėse dabar išduodami bibliotekos pažymėjimai.",fact:"1904–1907 m. pastatyti šeši neogotikiniai raudonų plytų pastatai su kareivinėmis, koplyčia, valgyklomis ir ginklų sandėliu. Po kelių dešimtmečių kariniame ansamblyje įsikūrė Klaipėdos universitetas.",story:"Universitetas įkurtas tik 1991 m., Lietuvai po sovietmečio atkuriant savo institucijas. Miestelis šį virsmą rodo erdvėje: drausmei ir ginklams organizuota vieta dabar skirta jūrų tyrimams, leidybai, studijoms ir botanikos sodui.",lookFor:"Pasikartojantys langai ir statūs mūriniai frontonai tebesaugo karinio komplekso tvarką."},"klaipeda-siaurukas":{name:"Siauruko stotis",hook:"Mažas geležinkelis regionui suteikė pirmąjį kasdienės kelionės pojūtį.",fact:"Nuo 1906 m. iš šios stoties privatūs traukiniai išvykdavo vos 1 000 milimetrų pločio bėgiais. „Memeler Kleinbahn“ vežė keleivius, kalkes ir lentpjūvių produkciją.",story:"Traukiniai buvo lėti, bet patikimi; amžininkų atmintyje pati kelionė, ypač vaikams, tapo įvykiu. Tamsiai raudona stotis – likusi sąsaja su tinklu, dėl kurio maži aplinkiniai miesteliai pasijuto sujungti su uostu.",lookFor:"Mastelis yra užuomina: tai ne monumentalus terminalas, o kuklios vietinės sistemos prieangis."},"klaipeda-smiltyne":{name:"Smiltynė",hook:"Miesto rajonas, kurį pasieksite tik persikėlę per vandenį.",story:"Smiltynė yra šiaurinis Kuršių nerijos galas ir miesto kasdienybėje tebėra panaši į salą. Gatves pakeičia keltai, kvartalus – kopos, pušyse stovi vilos, o po poilsio takais slepiasi pakrantės gynybos sluoksniai."},"klaipeda-sea-museum":{name:"Lietuvos jūrų muziejus",hook:"Tropinis akvariumas įrengtas Prūsijos artilerijos forto formoje.",fact:"1865 m. fortas beveik nebuvo naudotas kovai. Vienintelis praktiškas jo karo vaidmuo – per Rusijos okupaciją Pirmajame pasauliniame kare slėpti miestiečius. Akvariumas čia atidarytas 1979 metais.",story:"Antrojo pasaulinio karo pabaigoje besitraukiantys vokiečiai susprogdino centrinį redutą. Dabartinis akvariumas atkartoja jo apskritą formą, o buvusiose kazematuose, parako sandėliuose ir kaponieriuose įrengtos jūrinės ekspozicijos. Kelionė į gynybinę žemės gelmę dabar veda nuo Lietuvos upelių iki tropinių jūrų.",lookFor:"Vandens pilnas griovys ir vienintelis tiltas išsaugo pradinę įėjimo į fortą seką."},"klaipeda-smiltyne-resort":{name:"Smiltynės pakrantė",hook:"Šio miesto rajono su likusiu miestu nejungia nei kelias, nei tunelis.",fact:"1429 m. gyvenvietė paminėta kaip Sandbergas, vėliau – Sandkrugas, „smėlio smuklė“. Tilto į centrinę Klaipėdą iki šiol nėra: gyventojai ir lankytojai keliasi keltu.",story:"XIX a. Smiltynė tapo paplūdimių, miško pasivaikščiojimų ir vilų kurortu. Trumpa kelionė laivu sukuria stiprų erdvinį montažą: vienoje pusėje – mūrinis uostamiestis, kitoje – pušys ir kopos, nors abi vietos yra Klaipėda.",lookFor:"Senų vilų medžio detalės balansuoja tarp kurortinės fantazijos ir praktiškos pajūrio statybos."},"klaipeda-jachmann-battery":{name:"Jachmanno baterija",hook:"Pamesta laikyta pakrantės baterija ramiai laukė po kopomis.",fact:"1939 m. pradėta statyti keturiems 150 mm jūriniams pabūklams. Nuolatinė ginkluotė taip ir nebuvo baigta, o pabūklai liko ant laikinų betoninių platformų.",story:"Vokietijos viceadmirolo Eduardo von Jachmanno vardu pavadintas „Memel Süd“ gynė jūros kelią į uostą. Išlikęs dviaukštis ugnies valdymo postas ir betono pėdsakai be ženklų bei oficialaus tako susilieja su pušimis ir smėliu, todėl atradimas maloniai atsitiktinis.",lookFor:"Kopos profilio lūžiai ir staigūs betono kraštai yra pats žemėlapis. Įtvirtinimas slepiasi virsdamas kraštovaizdžiu."},"klaipeda-sea-gate":{name:"Jūros vartų molai",hook:"Dvi ilgos akmens linijos neleidžia ledinei jūrai perbraižyti uosto žiočių.",fact:"Šiaurinis ir pietinis molai vienu metu slopina bangavimą, atlaiko ledą ir neleidžia sąnašoms užkimšti įplaukos į uostą.",story:"Molai – infrastruktūra, kuria galima nueiti gilyn į jūrą. Tarp jų plaukia krovininiai laivai, išorėje daužosi bangos, todėl apsaugoto uosto geometriją galima pajusti per vėją, purslus ir mastelį.",lookFor:"Stebėkite skirtumą tarp neramios Baltijos pusės ir ramesnio kanalo vartų viduje."},"klaipeda-moving-parts":{name:"Judantis uostas",hook:"Keturi mechanizmai, paverčiantys vandenį gatvių plano dalimi."},"klaipeda-memel-afterimages":{name:"Memelio atvaizdai",hook:"Prūsijos miesto nebėra, bet jo statiniai vis gauna naują darbą."},"klaipeda-between-waters":{name:"Tarp dviejų vandenų",hook:"Persikelkite per marias į kopas, fortus ir Baltijos kraštą."}},u0=(n,e={})=>Object.entries(e).reduce((t,[i,s])=>t.replaceAll(`{${i}}`,String(s)),n),Fe=(n,e,t)=>{const i=Uc[n]?.[e]??Uc.en[e]??e;return Array.isArray(i)?i:u0(i,t)};function po(n,e){if(e!=="lt")return n;const t=s=>{const a=c0[s.id]||{},r={...s,...a};return s.type&&(r.typeLabel=l0[s.type]||s.type),s.photo&&(r.photo={...s.photo,alt:`${a.name||s.localName||s.name} – nuotrauka`}),r},i=t(n);return i.districts=n.districts.map(s=>{const a=t(s);return a.landmarks=s.landmarks.map(t),a}),i.trails=n.trails.map(t),i}const De=n=>document.querySelector(n),Y={app:De("#app"),canvas:De("#city-canvas"),viewport:De("#viewport"),bar:De(".bar"),citySwitcher:De("#city-switcher"),brandHome:De("#brand-home"),indexLink:De(".bar-index"),languageControl:De("#language-control"),introTitle:De("#intro-title"),introBody:De("#intro-body"),titleBlock:De("#title-block"),sky:De("#sky"),skyDay:De("#sky-day"),skyNight:De("#sky-night"),sun:De("#sun"),sunReadout:De("#sun-readout"),sunHint:De("#sun-hint"),hotspots:De("#hotspots"),districtRail:De("#district-rail"),story:De("#story"),storyScroll:De(".story-scroll"),storyImage:De("#story-image"),storyImageSkeleton:De("#story-image-skeleton"),storyTitle:De("#story-title"),storyMeta:De("#story-meta"),storyHook:De("#story-hook"),storyFact:De("#story-fact"),storyBody:De("#story-body"),storyLook:De("#story-look"),factBlock:De("#fact-block"),lookBlock:De("#look-block"),placeList:De("#place-list"),panelBack:De("#panel-back"),panelBackLabel:De("#panel-back-label"),storySource:De("#story-source"),imageSource:De("#image-source"),imageCredit:De("#image-credit"),placePager:De("#place-pager"),previousPlace:De("#previous-place"),nextPlace:De("#next-place"),trailsDialog:De("#trails-dialog"),aboutDialog:De("#about-dialog"),trailOptions:De("#trail-options"),trailProgress:De("#trail-progress"),trailCount:De("#trail-count"),trailName:De("#trail-name"),trailExit:De("#trail-exit"),trailNext:De("#trail-next"),liveStatus:De("#live-status"),webglError:De("#webgl-error"),fallbackDistricts:De("#fallback-districts")},mo=window.matchMedia("(prefers-reduced-motion: reduce)"),go=Qc(),vo=tu("cities-inside-language"),h0=window.navigator.language?.toLowerCase().startsWith("lt")?"lt":"en",Oc=vo==="lt"||vo==="en"?vo:h0,Bc=new URLSearchParams(window.location.search),fa=Bc.has("still");let tt=po(ha(go.cityId),Oc),an=tt.districts,rn=tt.trails,_s=da(tt);const pa=n=>ho(tt,n),zc=n=>fo(tt,n),d0=n=>r0(tt,n),Vc=Number.parseFloat(Bc.get("sun")??tu("cities-inside-sun")),ie={cityId:tt.id,level:"city",districtId:null,landmarkId:null,language:Oc,trailId:null,trailIndex:0,sun:Number.isFinite(Vc)?Vc:.8};let Lt=null,ma=new Map,_o=0,yo=!1,xo=null;const f0=14,Hc=160,Gc=n=>1e3*(.95-.9*n),jc=n=>Hc-Hn.sunElevation(n)*((Hc-f0)/54);Y.app.classList.toggle("is-still",fa),Kc(),wo(),Yc(),Ao(),ko(),Co(),g0(),m0(),v0(),p0();function p0(){try{Lt=Wc()}catch(n){console.error("Unable to create the 3D city",n),Zc()}on(ie.sun),go.level!=="city"?Jc(go,{history:!1,announce:!1,immediate:!0}):ln(!0),document.fonts?.ready.then(()=>To(!0))}function Wc(){return new Hn(Y.canvas,tt,{onSelectDistrict:n=>Gn(n),onSelectLandmark:n=>Bi(n),onProject:w0,onHover:E0},{sun:ie.sun,still:fa,maxDpr:fa?2:void 0,preserveDrawingBuffer:fa})}function m0(){Y.citySwitcher.querySelectorAll("[data-city-id]").forEach(e=>{e.addEventListener("click",()=>Xc(e.dataset.cityId))}),Y.brandHome.addEventListener("click",()=>ga()),["","-2"].forEach(e=>{De(`#surprise-button${e}`).addEventListener("click",()=>y0()),De(`#trails-button${e}`).addEventListener("click",()=>eu(Y.trailsDialog)),De(`#about-button${e}`).addEventListener("click",()=>eu(Y.aboutDialog))}),Y.languageControl.querySelectorAll("[data-language]").forEach(e=>{e.addEventListener("click",()=>_0(e.dataset.language))}),Y.panelBack.addEventListener("click",()=>qc()),Y.previousPlace.addEventListener("click",()=>$c(-1)),Y.nextPlace.addEventListener("click",()=>$c(1)),Y.trailExit.addEventListener("click",()=>ys()),Y.trailNext.addEventListener("click",()=>k0()),document.querySelectorAll("[data-close-dialog]").forEach(e=>{e.addEventListener("click",()=>document.getElementById(e.dataset.closeDialog)?.close())}),[Y.trailsDialog,Y.aboutDialog].forEach(e=>{e.addEventListener("click",t=>{t.target===e&&e.close()})}),window.addEventListener("keydown",e=>{if(Y.trailsDialog.open||Y.aboutDialog.open)return;if(e.key==="Escape"){qc();return}const t=e.target;t instanceof HTMLElement&&(t.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(t.tagName))||t===Y.sun||e.altKey||e.metaKey||e.ctrlKey||(e.key==="ArrowLeft"||e.key==="ArrowRight")&&(e.preventDefault(),Mo(e.key==="ArrowLeft"?.03:-.03))}),window.addEventListener("popstate",()=>{yo=!0,Jc(Qc(),{history:!1,announce:!0}),yo=!1});let n=0;window.addEventListener("resize",()=>{cancelAnimationFrame(n),n=requestAnimationFrame(()=>To(!0))},{passive:!0})}function g0(){const n=[],e=[];for(let i=0;i<=100;i+=1){const s=i/100,a=`${Gc(s).toFixed(1)},${jc(s).toFixed(1)}`;(Hn.sunElevation(s)>=0?n:e).push(a)}const t=Math.floor(e.length/2);Y.skyDay.setAttribute("d",`M${n.join("L")}`),Y.skyNight.setAttribute("d",`M${e.slice(0,t).join("L")}M${e.slice(t).join("L")}`)}function on(n){ie.sun=Math.min(1,Math.max(0,n));const e=Lt?Lt.setSun(ie.sun):{elevation:Hn.sunElevation(ie.sun),night:0},t=Math.round(e.elevation);Y.sun.style.left=`${Gc(ie.sun)/10}%`,Y.sun.style.top=`${jc(ie.sun)/232*100}%`;const s=Fe(ie.language,"dirs")[Math.min(4,Math.floor((ie.sun+.125)/.25))],a=t>=0?Fe(ie.language,"sunAbove",{deg:t,dir:s}):Fe(ie.language,"sunBelow",{deg:Math.abs(t)});Y.sunReadout.textContent!==a&&(Y.sunReadout.textContent=a),Y.sun.setAttribute("aria-valuenow",String(Math.round(ie.sun*100))),Y.sun.setAttribute("aria-valuetext",a),Y.app.dataset.night=e.night>.5?"true":"false",Y.app.style.setProperty("--night",String(e.night.toFixed(3)))}function bo(){iu("cities-inside-sun",ie.sun.toFixed(3))}function So(){return mo.matches?null:(!xo&&window.Hand&&(xo=window.Hand.Spring(()=>ie.sun,n=>on(n),bo)),xo)}function Mo(n){const e=So(),t=e?.moving()?e.to:ie.sun,i=Math.min(1,Math.max(0,t+n));e?e.go(i,{resp:.35,damp:1,tol:1e-4}):(on(i),bo())}function v0(){const n=Y.sun;let e=null;const t=s=>{const a=Y.sky.getBoundingClientRect();return(.95-(s-a.left)/a.width)/.9};n.addEventListener("pointerdown",s=>{s.preventDefault(),n.setPointerCapture(s.pointerId),So()?.stop();const a=window.Hand?.Tracker();a?.add(t(s.clientX),s.timeStamp),e={tracker:a,offset:ie.sun-t(s.clientX)},n.classList.add("is-held"),n.focus({preventScroll:!0})}),n.addEventListener("pointermove",s=>{if(!e)return;const a=t(s.clientX)+e.offset;e.tracker?.add(a,s.timeStamp);const r=window.Hand?.rubber;on(r?r(a,0,1,.08):a)});const i=()=>{if(!e)return;const s=e.tracker?.velocity()||0;e=null,n.classList.remove("is-held");const a=So(),r=window.Hand&&!mo.matches?ie.sun+window.Hand.project(s*1e3,.994)/1e3:ie.sun,o=Math.min(1,Math.max(0,r));a?a.go(o,{resp:.55,damp:.9,tol:1e-4,v:s}):(on(o),bo())};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("keydown",s=>{const a={ArrowLeft:.03,ArrowUp:.03,ArrowRight:-.03,ArrowDown:-.03,PageUp:.12,PageDown:-.12};s.key in a?(s.preventDefault(),Mo(a[s.key])):(s.key==="Home"||s.key==="End")&&(s.preventDefault(),Mo((s.key==="Home"?0:1)-ie.sun))})}function Xc(n,e={}){const t=po(ha(n),ie.language);if(t.id===tt.id){e.route?Ro(e.route,e):ie.level!=="city"&&ga(e);return}Lt?.destroy(),Lt=null,tt=t,an=tt.districts,rn=tt.trails,_s=da(tt),Object.assign(ie,{cityId:tt.id,level:"city",districtId:null,landmarkId:null,trailId:null,trailIndex:0}),Y.webglError.hidden=!0,wo(),Ao(),ko(),Co();try{Lt=Wc()}catch(i){console.error(`Unable to create the ${tt.name} model`,i),Zc()}on(ie.sun),e.route?Ro(e.route,{...e,history:!1}):ln(!0),e.history!==!1&&_a(va()),e.announce!==!1&&cn(Fe(ie.language,"cityReady",{city:tt.name,districts:Oi(ie.language,an.length,"district"),places:Oi(ie.language,_s.length,"place")}))}function wo(){const n=ie.language;document.documentElement.dataset.city=tt.id,Y.app.dataset.city=tt.id,Y.viewport.setAttribute("aria-label",Fe(n,"viewportLabel",{city:tt.name})),Y.canvas.setAttribute("aria-label",Fe(n,"canvasLabel",{city:tt.name})),Y.introTitle.textContent=Fe(n,"headline",{city:tt.name,cityGen:Fc(tt.id)}),Y.introBody.textContent=Fe(n,"introBody",{districts:Oi(n,an.length,"district"),places:Oi(n,_s.length,"place")}),Y.citySwitcher.querySelectorAll("[data-city-id]").forEach(e=>{e.setAttribute("aria-current",String(e.dataset.cityId===tt.id))}),document.title=n==="lt"?`${Fc(tt.id)} maketas | Miestai iš vidaus`:`${tt.name}, a model | Cities Inside`}function Kc(){document.documentElement.lang=ie.language,Y.languageControl.setAttribute("aria-label",Fe(ie.language,"languageLabel")),Y.languageControl.querySelectorAll("[data-language]").forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.language===ie.language))})}function Yc(){const n=ie.language,e=(t,i)=>document.querySelectorAll(t).forEach(s=>s.textContent=i);e(".skip-link",Fe(n,"skip")),e("#brand-home",n==="lt"?"Miestai iš vidaus":"Cities Inside"),Y.brandHome.setAttribute("aria-label",Fe(n,"returnCity")),Y.indexLink.lastChild.textContent=` ${Fe(n,"index")}`,Y.indexLink.setAttribute("aria-label",Fe(n,"indexLabel")),Y.citySwitcher.setAttribute("aria-label",Fe(n,"chooseCity")),Y.hotspots.setAttribute("aria-label",Fe(n,"visiblePlaces")),Y.placeList.setAttribute("aria-label",Fe(n,"placesInDistrict")),Y.districtRail.setAttribute("aria-label",Fe(n,"districtsLabel")),e("#surprise-button, #surprise-button-2",Fe(n,"surprise")),e("#trails-button, #trails-button-2",Fe(n,"trails")),e("#about-button, #about-button-2",Fe(n,"about")),e("#fact-label",Fe(n,"worthKnowing")),e("#look-label",Fe(n,"lookCloser")),e("#trails-title",Fe(n,"routesTitle")),e("[data-close-dialog]",Fe(n,"close")),e("#about-title",Fe(n,"aboutTitle")),e("#trail-exit",Fe(n,"leaveTrail")),e("#webgl-title",Fe(n,"storiesWork")),e("#webgl-fallback-copy",Fe(n,"fallback")),Y.sun.setAttribute("aria-label",Fe(n,"sunLabel")),Y.sunHint.textContent=Fe(n,"sunHint"),document.querySelectorAll(".about-copy p").forEach((t,i)=>{t.textContent=Fe(n,["aboutOne","aboutTwo","aboutThree","aboutFour"][i])})}function _0(n){!["en","lt"].includes(n)||n===ie.language||(ie.language=n,tt=po(ha(ie.cityId),n),an=tt.districts,rn=tt.trails,_s=da(tt),Kc(),Lt?.setContentData(tt),wo(),Yc(),Ao(),ko(),Co(),on(ie.sun),ln(),iu("cities-inside-language",n),cn(Fe(n,"languageChanged")))}function ga(n={}){ie.trailId&&ys({render:!1}),Object.assign(ie,{level:"city",districtId:null,landmarkId:null}),ln(n.immediate),Lt?.setSelection({level:"city",districtId:null,landmarkId:null},n.immediate),n.history!==!1&&_a(va()),n.announce!==!1&&cn(Fe(ie.language,"returnedCity",{city:tt.name}))}function Gn(n,e={}){const t=pa(n);if(!t)return;ie.trailId&&!e.fromTrail&&ys({render:!1});const i=ie.level;Object.assign(ie,{level:"district",districtId:n,landmarkId:null}),ln(e.immediate),Lt?.setSelection({level:"district",districtId:n,landmarkId:null},e.immediate),e.history!==!1&&_a(va("district",n)),e.announce!==!1&&cn(Fe(ie.language,"districtOpened",{district:t.name,places:Oi(ie.language,t.landmarks.length,"place")})),i==="city"&&e.focus!==!1&&Eo()}function Bi(n,e={}){const t=zc(n),i=d0(n);if(!(!t||!i)){if(ie.trailId&&!e.fromTrail){const a=rn.find(r=>r.id===ie.trailId)?.stops.indexOf(n)??-1;a===-1?ys({render:!1}):ie.trailIndex=a}Object.assign(ie,{level:"landmark",districtId:i.id,landmarkId:n}),ln(e.immediate),Lt?.setSelection({level:"landmark",districtId:i.id,landmarkId:n},e.immediate),e.history!==!1&&_a(va("place",n)),e.announce!==!1&&cn(`${t.name}. ${t.hook}`),e.focus!==!1&&e.announce!==!1&&Eo()}}function Eo(){requestAnimationFrame(()=>Y.story.focus({preventScroll:!0}))}function qc(){ie.level==="landmark"&&ie.districtId?Gn(ie.districtId,{focus:!1}):ie.level==="district"&&(ga(),Y.titleBlock.focus({preventScroll:!0}))}function $c(n){const e=pa(ie.districtId);if(!e||!ie.landmarkId)return;const i=(e.landmarks.findIndex(s=>s.id===ie.landmarkId)+n+e.landmarks.length)%e.landmarks.length;Bi(e.landmarks[i].id)}function y0(){const n=_s.filter(t=>t.id!==ie.landmarkId),e=n[Math.floor(Math.random()*n.length)];e&&Bi(e.id)}function ln(n=!1){Y.app.dataset.level=ie.level,x0(),M0(),T0(),C0(),To(n)}function To(n=!1){if(!Lt)return;if(window.innerWidth>=900)Lt.setInset(ie.level==="city"?0:Y.story.offsetWidth,0,n);else{const t=ie.level==="city"?Y.titleBlock:Y.story,i=t.hidden?0:t.offsetHeight;Lt.setInset(0,i,n)}n&&Lt.setSelection({level:ie.level,districtId:ie.districtId,landmarkId:ie.landmarkId},!0)}function x0(){const n=ie.language,e=pa(ie.districtId),t=zc(ie.landmarkId);if(Y.story.hidden=!e,!e)return;const i=t||e,s=!!t;Y.panelBackLabel.textContent=s?e.name:Fe(n,"wholeCity"),Y.storyTitle.textContent=i.name;const a=P0(i.coordinates);if(s){const r=e.landmarks.findIndex(o=>o.id===t.id);Y.storyMeta.textContent=`${e.name}, ${Fe(n,"placeOf",{index:r+1,count:e.landmarks.length})}. ${R0(t.typeLabel||t.type)}. ${a}`}else{const r=n==="lt"?"":`${e.localName}. `;Y.storyMeta.textContent=`${r}${Oi(n,e.landmarks.length,"place")}. ${a}`}if(Y.storyHook.textContent=i.hook||"",Y.storyBody.textContent=i.story||"",Y.factBlock.hidden=!s,Y.storyFact.textContent=t?.fact||"",Y.lookBlock.hidden=!s||!t.lookFor,Y.storyLook.textContent=t?.lookFor||"",b0(e,s),Y.placePager.hidden=!s||!!ie.trailId,s){const r=e.landmarks.findIndex(l=>l.id===t.id),o=e.landmarks.length;Y.previousPlace.textContent=Fe(n,"previous",{name:e.landmarks[(r-1+o)%o].name}),Y.nextPlace.textContent=Fe(n,"next",{name:e.landmarks[(r+1)%o].name})}Y.storySource.href=i.sourceUrl,Y.storySource.textContent=n==="lt"?Fe(n,"readSource"):i.sourceLabel||Fe(n,"readSource"),Y.imageSource.href=i.photo.source,Y.imageSource.textContent=Fe(n,"photo"),Y.imageCredit.textContent=`${i.photo.credit}, ${i.photo.license}, Wikimedia Commons`,S0(i.photo),Y.storyScroll.scrollTo({top:0,behavior:"instant"})}function b0(n,e){Y.placeList.replaceChildren(),Y.placeList.hidden=e,!e&&n.landmarks.forEach((t,i)=>{const s=document.createElement("button");s.type="button",s.className="place",s.setAttribute("aria-label",Fe(ie.language,"openPlace",{name:t.name})),s.addEventListener("click",()=>Bi(t.id));const a=document.createElement("span");a.className="place-n",a.textContent=String(i+1);const r=document.createElement("img");r.src=t.photo.url,r.alt="",r.loading="lazy",r.referrerPolicy="no-referrer";const o=document.createElement("span");o.className="place-text";const l=document.createElement("strong");l.textContent=t.name;const c=document.createElement("span");c.textContent=t.hook,o.append(l,c),s.append(a,o,r),Y.placeList.append(s)})}function S0(n){const e=++_o;Y.storyImage.classList.remove("is-loaded"),Y.storyImageSkeleton.classList.remove("is-hidden","is-error"),Y.storyImageSkeleton.textContent="",Y.storyImage.alt=n.alt,Y.storyImage.onload=()=>{e===_o&&(Y.storyImage.classList.add("is-loaded"),Y.storyImageSkeleton.classList.add("is-hidden"))},Y.storyImage.onerror=()=>{e===_o&&(Y.storyImageSkeleton.classList.add("is-error"),Y.storyImageSkeleton.textContent=Fe(ie.language,"imageUnavailable"))},Y.storyImage.src=n.url,Y.storyImage.complete&&Y.storyImage.naturalWidth&&Y.storyImage.onload()}function M0(){const n=pa(ie.districtId),e=ie.level==="city"?an.map((t,i)=>({type:"district",data:t,index:i})):(n?.landmarks||[]).map((t,i)=>({type:"landmark",data:t,index:i}));Y.hotspots.replaceChildren(),ma=new Map,e.forEach(({type:t,data:i,index:s})=>{const a=document.createElement("button");a.type="button",a.className="tag",a.dataset.type=t,a.setAttribute("aria-label",Fe(ie.language,t==="district"?"exploreDistrict":"openHotspot",{name:i.name,hook:i.hook})),i.id===ie.landmarkId&&a.classList.add("is-current");const r=document.createElement("span");r.className="tag-card";const o=document.createElement("span");o.className="tag-n",o.textContent=String(s+1);const l=document.createElement("span");l.className="tag-name",l.textContent=i.name,r.append(o,l);const c=document.createElement("span");c.className="tag-stem",c.setAttribute("aria-hidden","true"),a.append(r,c),a.addEventListener("click",()=>t==="district"?Gn(i.id):Bi(i.id)),a.addEventListener("pointerenter",()=>Lt?.setHover({type:t,id:i.id})),a.addEventListener("pointerleave",()=>Lt?.setHover(null)),Y.hotspots.append(a),ma.set(`${t}:${i.id}`,a)})}function w0(n){const e=window.innerWidth,t=Y.hotspots.getBoundingClientRect(),i=u=>{const b=u.getBoundingClientRect();return{left:b.left,right:b.right,top:b.top-t.top,bottom:b.bottom-t.top}},s=e>=900,a=6,r=s&&ie.level!=="city"?e-Y.story.offsetWidth-8:e-8,o=s?null:ie.level==="city"?Y.titleBlock:Y.story,l=Y.titleBlock.hidden?null:i(Y.titleBlock),c=o&&!o.hidden?i(o).top-6:t.height-8,h=l&&s?[l]:[];ie.level!=="city"&&h.push(i(Y.sky));const d=n.flatMap(u=>{const b=ma.get(`${u.type}:${u.id}`);return b?[{...u,element:b,w:b.firstChild.offsetWidth,h:b.firstChild.offsetHeight}]:[]}),f=u=>{const b=[...h],S=new Map;return u.forEach(v=>{if(!v.visible||v.y>c)return;const A=v.w/2-10,T=[[0,18],[0,44],[A,18],[-A,18],[0,70],[A,44],[-A,44],[A,70],[-A,70],[0,96],[A,96],[-A,96]];for(const[C,L]of T){const M={left:v.x+C-v.w/2-4,right:v.x+C+v.w/2+4,top:v.y-L-v.h-4,bottom:v.y-L+4};if(!b.some(R=>!(M.right<R.left||M.left>R.right||M.bottom<R.top||M.top>R.bottom))&&M.top>=a&&M.left>=4&&M.right<=r){b.push(M),S.set(v.id,{stem:L,dx:C});break}}}),S},m=u=>(b,S)=>(S.id===u)-(b.id===u),_=m(ie.landmarkId),g=[()=>0,(u,b)=>u.y-b.y,(u,b)=>b.y-u.y,(u,b)=>u.x-b.x,(u,b)=>b.x-u.x];let p=new Map;for(const{id:u}of d){for(const b of g){const S=f([...d].sort((v,A)=>_(v,A)||m(u)(v,A)||b(v,A)));S.size>p.size&&(p=S)}if(p.size===d.length)break}d.forEach(u=>{const b=p.get(u.id);u.element.style.transform=`translate(${u.x.toFixed(1)}px, ${u.y.toFixed(1)}px)`,u.element.style.setProperty("--stem",`${b?.stem??18}px`),u.element.style.setProperty("--dx",`${b?.dx??0}px`),u.element.classList.toggle("is-hidden",!b)})}function E0(n){const e=n?`${n.type}:${n.id}`:"";ma.forEach((t,i)=>t.classList.toggle("is-hover",i===e))}function Ao(){Y.districtRail.replaceChildren();const n=document.createElement("ol");an.forEach(e=>{const t=document.createElement("li"),i=document.createElement("button");i.type="button",i.dataset.districtId=e.id,i.textContent=e.name,i.setAttribute("aria-label",Fe(ie.language,"exploreDistrict",{name:e.name,hook:e.hook})),i.addEventListener("click",()=>Gn(e.id)),t.append(i),n.append(t)}),Y.districtRail.append(n)}function T0(){Y.districtRail.querySelectorAll("button").forEach(n=>{n.setAttribute("aria-current",n.dataset.districtId===ie.districtId?"true":"false")})}function ko(){Y.trailOptions.replaceChildren(),rn.forEach(n=>{const e=document.createElement("button");e.type="button",e.className="trail-option",e.addEventListener("click",()=>A0(n.id));const t=document.createElement("strong");t.textContent=n.name;const i=document.createElement("span");i.textContent=n.hook;const s=document.createElement("span");s.className="trail-option-count",s.textContent=Oi(ie.language,n.stops.length,"place"),e.append(t,i,s),Y.trailOptions.append(e)})}function A0(n){const e=rn.find(t=>t.id===n);e&&(ie.trailId=n,ie.trailIndex=0,Y.trailsDialog.close(),Bi(e.stops[0],{fromTrail:!0,announce:!1}),Eo(),cn(Fe(ie.language,"trailStarted",{trail:e.name,places:Oi(ie.language,e.stops.length,"place")})))}function k0(){const n=rn.find(e=>e.id===ie.trailId);if(n){if(ie.trailIndex>=n.stops.length-1){ys(),cn(Fe(ie.language,"trailComplete",{trail:n.name}));return}ie.trailIndex+=1,Bi(n.stops[ie.trailIndex],{fromTrail:!0,focus:!1})}}function ys({render:n=!0}={}){ie.trailId=null,ie.trailIndex=0,n&&ln()}function C0(){const n=rn.find(e=>e.id===ie.trailId);Y.trailProgress.hidden=!n,n&&(Y.trailName.textContent=`${Fe(ie.language,"trailLabel")} ${n.name},`,Y.trailCount.textContent=`${ie.trailIndex+1} / ${n.stops.length}`,Y.trailNext.textContent=Fe(ie.language,ie.trailIndex===n.stops.length-1?"finishTrail":"nextPlace"))}function Co(){Y.fallbackDistricts.replaceChildren(),an.forEach(n=>{const e=document.createElement("button");e.type="button",e.className="bar-link",e.textContent=n.name,e.addEventListener("click",()=>{Y.webglError.hidden=!0,Gn(n.id)}),Y.fallbackDistricts.append(e)})}function Zc(){Y.webglError.hidden=!1}function Jc(n,e={}){if(n.cityId!==tt.id){Xc(n.cityId,{...e,route:n});return}Ro(n,e)}function Ro(n,e={}){n.level==="landmark"?Bi(n.id,{...e,focus:!1}):n.level==="district"?Gn(n.id,{...e,focus:!1}):ga(e)}function Qc(){const n=new URLSearchParams(window.location.hash.replace(/^#/,"")),e=n.get("place"),t=n.get("district");let i=n.get("city")||"vilnius";!n.get("city")&&e&&(i=ua.find(a=>fo(a,e))?.id||i),!n.get("city")&&t&&(i=ua.find(a=>ho(a,t))?.id||i);const s=ha(i);return e&&fo(s,e)?{cityId:s.id,level:"landmark",id:e}:t&&ho(s,t)?{cityId:s.id,level:"district",id:t}:{cityId:s.id,level:"city"}}function va(n,e){const t=new URLSearchParams({city:tt.id});return n&&e&&t.set(n,e),`#${t.toString()}`}function _a(n){yo||window.location.hash===n||window.history.pushState({},"",n)}function R0(n){return n?n[0].toLocaleUpperCase(ie.language)+n.slice(1):""}function P0([n,e]){return`${n.toFixed(4)}° N, ${e.toFixed(4)}° E`}function eu(n){n.open||n.showModal()}function cn(n){Y.liveStatus.textContent="",window.setTimeout(()=>Y.liveStatus.textContent=n,20)}function tu(n){try{return window.localStorage.getItem(n)}catch{return null}}function iu(n,e){try{window.localStorage.setItem(n,e)}catch{}}mo.addEventListener?.("change",()=>window.location.reload())})();
