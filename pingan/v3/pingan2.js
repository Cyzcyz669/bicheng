(()=>{var vm=Object.defineProperty;var _m=(i,t)=>{for(var e in t)vm(i,e,{get:t[e],enumerable:!0})};var T={};_m(T,{AddEquation:()=>Bn,AdditiveBlending:()=>jr,BackSide:()=>Ve,BoxGeometry:()=>qn,BufferAttribute:()=>Fe,BufferGeometry:()=>Ee,Camera:()=>ji,CanvasTexture:()=>Cr,CapsuleGeometry:()=>Ir,CircleGeometry:()=>Fr,Color:()=>ee,ConeGeometry:()=>Lr,CustomBlending:()=>ks,CylinderGeometry:()=>Is,DataTexture:()=>Ci,DoubleSide:()=>dn,DstColorFactor:()=>Vs,Euler:()=>Xn,ExtrudeGeometry:()=>Hr,Float32BufferAttribute:()=>Jt,FrontSide:()=>Mn,Group:()=>Rn,HalfFloatType:()=>Sn,IcosahedronGeometry:()=>Ns,InstancedBufferAttribute:()=>Rs,InstancedBufferGeometry:()=>$r,LatheGeometry:()=>Wr,LineBasicMaterial:()=>Ps,LineSegments:()=>Er,LinearFilter:()=>ke,Matrix4:()=>ye,MaxEquation:()=>ja,Mesh:()=>Ne,MeshBasicMaterial:()=>li,NotEqualStencilFunc:()=>ao,Object3D:()=>on,OctahedronGeometry:()=>Xr,OneFactor:()=>Qa,OrthographicCamera:()=>Us,PerspectiveCamera:()=>cn,PlaneGeometry:()=>Ki,Points:()=>$i,Quaternion:()=>Pn,RGBAFormat:()=>pn,Raycaster:()=>Jr,RepeatWrapping:()=>Ai,ReplaceStencilOp:()=>oo,Scene:()=>br,ShaderMaterial:()=>Ge,Shape:()=>Ls,SphereGeometry:()=>qr,TorusGeometry:()=>Yr,UnsignedByteType:()=>fn,Vector2:()=>ut,Vector3:()=>O,Vector4:()=>Ae,WebGLRenderTarget:()=>hn,WebGLRenderer:()=>Vl,ZeroFactor:()=>Gs});var Md=0,iu=1,Sd=2;var Kr=1,bd=2,Os=3,Mn=0,Ve=1,dn=2,Qi=0,zs=1,jr=2,su=3,ru=4,ks=5;var Bn=100,wd=101,Ad=102,Ed=103,ja=104,Gs=200,Qa=201,Td=202,Cd=203,ou=204,au=205,Rd=206,Pd=207,Vs=208,Id=209,Fd=210,Ld=211,Dd=212,Nd=213,Ud=214,fa=0,pa=1,ma=2,ws=3,ga=4,xa=5,va=6,_a=7,lu=0,Bd=1,Od=2,Yn=0,cu=1,uu=2,hu=3,du=4,fu=5,pu=6,mu=7;var gu=300,ts=301,Hs=302,tl=303,el=304,Ai=1e3,Hn=1001,ya=1002,je=1003,zd=1004;var Qr=1005;var ke=1006,nl=1007;var ui=1008;var fn=1009,xu=1010,vu=1011,Ws=1012,il=1013,On=1014,zn=1015,Sn=1016,sl=1017,rl=1018,es=1020,_u=35902,yu=35899,Mu=1021,Su=1022,pn=1023,oi=1026,hi=1027,bu=1028,ol=1029,Fi=1030,al=1031;var ll=1033,to=33776,eo=33777,no=33778,io=33779,cl=35840,ul=35841,hl=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,so=37490,vl=37491,_l=37808,yl=37809,Ml=37810,Sl=37811,bl=37812,wl=37813,Al=37814,El=37815,Tl=37816,Cl=37817,Rl=37818,Pl=37819,Il=37820,Fl=37821,Ll=36492,Dl=36494,Nl=36495,Ul=36283,Bl=36284,ro=36285,Ol=36286;var xr=2300,Ma=2301,ha=2302,Xc=2303,qc=2400,Yc=2401,Zc=2402;var kd=3200;var wu=0,Gd=1,di="",vn="srgb",vr="srgb-linear",_r="linear",Me="srgb";var da=7680,oo=7681;var ao=517;var Vd=519,Hd=512,Wd=513,Xd=514,Au=515,qd=516,Yd=517,Eu=518,Tu=519,Zd=35044;var Cu="300 es",Cn=2e3,yr=2001;function ym(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Mr("canvas");return i.style.display="block",i}var kh={},As=null;function Ru(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function Jd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Jd(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=Jd(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pr(...i){let t=i.join(" ");t in kh||(kh[t]=!0,Ht(...i))}function Kd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jd={[fa]:fa,[ma]:va,[ga]:ga,[ws]:xa,[pa]:pa,[va]:ma,[_a]:_a,[xa]:ws},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,Sa=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Sm(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function Qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bm(i,t){if(t.constructor===Float32Array)return i;let e=Pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wm(i,t){if(t.constructor===Float32Array)return i;let e=Pu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Uu=class Uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uu.prototype.isVector2=!0;var ut=Uu,Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(h!==y||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*y;g<0&&(f=-f,d=-d,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+y*o}else{l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-o*d,t[e+2]=c*m+u*d+o*f-l*h,t[e+3]=u*m-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bu=class Bu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bu.prototype.isVector3=!0;var O=Bu,Sc=new O,Gh=new Pn,Ou=class Ou{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],_=s[1],b=s[4],S=s[7],v=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*v,r[3]=a*g+o*b+l*w,r[6]=a*p+o*S+l*x,r[1]=c*y+u*_+h*v,r[4]=c*g+u*b+h*w,r[7]=c*p+u*S+h*x,r[2]=f*y+d*_+m*v,r[5]=f*g+d*b+m*w,r[8]=f*p+d*S+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;var Zt=Ou,bc=new Zt,Vh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Am(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var me=Am();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=Mr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Em=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Tm=0,Ac=new O,un=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=ke,a=ui,o=pn,l=fn,c=i.DEFAULT_ANISOTROPY,u=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Xs(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=gu;un.DEFAULT_ANISOTROPY=1;var zu=class zu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(d+1)/2,v=(p+1)/2,w=(u+f)/4,x=(h+y)/4,M=(m+g)/4;return b>S&&b>v?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=x/n):S>v?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=M/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zu.prototype.isVector4=!0;var Ae=zu,wa=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ka=class Ka{constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,m,y,g)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,m=c*u,y=c*h;e[0]=f+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,m=c*u,y=c*h;e[0]=f-y*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-y*h}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Rm)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),_i.crossVectors(n,gn),_i.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),_i.crossVectors(n,gn)),_i.normalize(),zo.crossVectors(gn,_i),s[0]=_i.x,s[4]=zo.x,s[8]=gn.x,s[1]=_i.y,s[5]=zo.y,s[9]=gn.y,s[2]=_i.z,s[6]=zo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],_=n[3],b=n[7],S=n[11],v=n[15],w=s[0],x=s[4],M=s[8],D=s[12],F=s[1],P=s[5],E=s[9],L=s[13],R=s[2],U=s[6],z=s[10],k=s[14],j=s[3],X=s[7],K=s[11],it=s[15];return r[0]=a*w+o*F+l*R+c*j,r[4]=a*x+o*P+l*U+c*X,r[8]=a*M+o*E+l*z+c*K,r[12]=a*D+o*L+l*k+c*it,r[1]=u*w+h*F+f*R+d*j,r[5]=u*x+h*P+f*U+d*X,r[9]=u*M+h*E+f*z+d*K,r[13]=u*D+h*L+f*k+d*it,r[2]=m*w+y*F+g*R+p*j,r[6]=m*x+y*P+g*U+p*X,r[10]=m*M+y*E+g*z+p*K,r[14]=m*D+y*L+g*k+p*it,r[3]=_*w+b*F+S*R+v*j,r[7]=_*x+b*P+S*U+v*X,r[11]=_*M+b*E+S*z+v*K,r[15]=_*D+b*L+S*k+v*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15],_=l*d-c*f,b=o*d-c*h,S=o*f-l*h,v=a*d-c*u,w=a*f-l*u,x=a*h-o*u;return e*(y*_-g*b+p*S)-n*(m*_-g*v+p*w)+s*(m*b-y*v+p*x)-r*(m*S-y*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],_=e*o-n*a,b=e*l-s*a,S=e*c-r*a,v=n*l-s*o,w=n*c-r*o,x=s*c-r*l,M=u*y-h*m,D=u*g-f*m,F=u*p-d*m,P=h*g-f*y,E=h*p-d*y,L=f*p-d*g,R=_*L-b*E+S*P+v*F-w*D+x*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*L-l*E+c*P)*U,t[1]=(s*E-n*L-r*P)*U,t[2]=(y*x-g*w+p*v)*U,t[3]=(f*w-h*x-d*v)*U,t[4]=(l*F-a*L-c*D)*U,t[5]=(e*L-s*F+r*D)*U,t[6]=(g*S-m*x-p*b)*U,t[7]=(u*x-f*S+d*b)*U,t[8]=(a*E-o*F+c*M)*U,t[9]=(n*F-e*E-r*M)*U,t[10]=(m*w-y*S+p*_)*U,t[11]=(h*S-u*w-d*_)*U,t[12]=(o*D-a*P-l*M)*U,t[13]=(e*P-n*D+s*M)*U,t[14]=(y*b-m*v-g*_)*U,t[15]=(u*v-h*b+f*_)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,y=a*u,g=a*h,p=o*h,_=l*c,b=l*u,S=l*h,v=n.x,w=n.y,x=n.z;return s[0]=(1-(y+p))*v,s[1]=(d+S)*v,s[2]=(m-b)*v,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+p))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(m+b)*x,s[9]=(g-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,u=1/o,h=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Cn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===yr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Cn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===yr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ka.prototype.isMatrix4=!0;var ye=Ka,hs=new O,Ln=new ye,Cm=new O(0,0,0),Rm=new O(1,1,1),_i=new O,zo=new O,gn=new O,Wh=new ye,Xh=new Pn,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,qh=new O,ds=new Pn,ti=new ye,ko=new O,lr=new O,Im=new O,Fm=new Pn,Yh=new O(1,0,0),Zh=new O(0,1,0),$h=new O(0,0,1),Jh={type:"added"},Lm={type:"removed"},fs={type:"childadded",child:null},Ec={type:"childremoved",child:null},on=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Xn,n=new Pn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Zt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(lr,ko,this.up):ti.lookAt(ko,lr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ti),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jh),fs.child=t,this.dispatchEvent(fs),fs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lm),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new O(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Sm(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Tc(a,r,t+1/3),this.g=Tc(a,r,t),this.b=Tc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return me.workingToColorSpace(rn.copy(this),t),Math.round(le(rn.r*255,0,255))*65536+Math.round(le(rn.g*255,0,255))*256+Math.round(le(rn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=vn){me.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Go);let n=Mc(yi.h,Go.h,e),s=Mc(yi.s,Go.s,e),r=Mc(yi.l,Go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ee;ee.NAMES=tf;var br=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new O,ei=new O,Cc=new O,ni=new O,ps=new O,ms=new O,Kh=new O,Rc=new O,Pc=new O,Ic=new O,Fc=new Ae,Lc=new Ae,Dc=new Ae,wi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ei.subVectors(n,e),Cc.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ei),l=Dn.dot(Cc),c=ei.dot(ei),u=ei.dot(Cc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Fc.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ei.subVectors(t,e),Dn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),Rc.subVectors(t,n);let l=ps.dot(Rc),c=ms.dot(Rc);if(l<=0&&c<=0)return e.copy(n);Pc.subVectors(t,s);let u=ps.dot(Pc),h=ms.dot(Pc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(ps,a);Ic.subVectors(t,r);let d=ps.dot(Ic),m=ms.dot(Ic);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ms,o);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Kh.subVectors(r,s),o=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Kh,o);let p=1/(g+y+f);return a=y*p,o=f*p,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),Ho.subVectors(this.max,cr),gs.subVectors(t.a,cr),xs.subVectors(t.b,cr),vs.subVectors(t.c,cr),Mi.subVectors(xs,gs),Si.subVectors(vs,xs),Vi.subVectors(gs,vs);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Vi.y,Vi.x,0];return!Nc(e,gs,xs,vs,Ho)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,gs,xs,vs,Ho))?!1:(Wo.crossVectors(Mi,Si),e=[Wo.x,Wo.y,Wo.z],Nc(e,gs,xs,vs,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new O,new O,new O,new O,new O,new O,new O,new O],Nn=new O,Vo=new Ei,gs=new O,xs=new O,vs=new O,Mi=new O,Si=new O,Vi=new O,cr=new O,Ho=new O,Wo=new O,Hi=new O;function Nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ze=new O,Xo=new ut,Nm=0,Fe=class extends Wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Pu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wm(t,this.array)}};var wr=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Um=new Ei,ur=new O,Uc=new O,Ti=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Uc)),this.expandByPoint(ur.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bm=0,Tn=new ye,Bc=new on,_s=new O,xn=new Ei,hr=new Ei,Ke=new O,Ee=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ym(t)?Ar:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(xn.min,hr.min),xn.expandByPoint(Ke),Ke.addVectors(xn.max,hr.max),xn.expandByPoint(Ke)):(xn.expandByPoint(hr.min),xn.expandByPoint(hr.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ke.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Ke.add(_s)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;let u=new O,h=new O,f=new O,d=new ut,m=new ut,y=new ut,g=new O,p=new O;function _(D,F,P){c[D]=c[F]=c[P]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,F),y.fromBufferAttribute(r,P),h.sub(u),f.sub(u),m.sub(d),y.sub(d);let E=1/(m.x*y.y-y.x*m.y);isFinite(E)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(E),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(E),o[D].add(g),o[F].add(g),o[P].add(g),l[D].add(p),l[F].add(p),l[P].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,F=b.length;D<F;++D){let P=b[D],E=P.start,L=P.count;for(let R=E,U=E+L;R<U;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new O,v=new O,w=new O,x=new O;function M(D){w.fromBufferAttribute(s,D),x.copy(w);let F=o[D];S.copy(F),S.sub(w.multiplyScalar(w.dot(F))).normalize(),v.crossVectors(x,F);let E=v.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,E)}for(let D=0,F=n.count;D<F;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Fe(f,u,h)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new O,Om=new O,zm=new Zt,Un=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zm.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},km=0,ai=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=zs,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new O,zc=new O,qo=new O,Yo=new O,Yi=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zc.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zc).addScaledVector(qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,p=n.x-a.x,_=n.y-a.y,b=n.z-a.z,S=Math.abs(l),v=Math.abs(c),w=Math.abs(u),x,M,D,F,P,E,L,R,U,z,k,j;if(S>=v&&S>=w?(D=l,E=h,U=m,j=p,l>=0?(x=c,M=u,F=f,P=d,L=y,R=g,z=_,k=b):(x=u,M=c,F=d,P=f,L=g,R=y,z=b,k=_)):v>=w?(D=c,E=f,U=y,j=_,c>=0?(x=u,M=l,F=d,P=h,L=g,R=m,z=b,k=p):(x=l,M=u,F=h,P=d,L=m,R=g,z=p,k=b)):(D=u,E=d,U=g,j=b,u>=0?(x=l,M=c,F=h,P=f,L=m,R=y,z=p,k=_):(x=c,M=l,F=f,P=h,L=y,R=m,z=_,k=p)),D===0)return null;let X=x/D,K=M/D,it=1/D,wt=F-X*E,Bt=P-K*E,J=L-X*U,St=R-K*U,Pt=z-X*j,kt=k-K*j,bt=Pt*St-kt*J,Gt=wt*kt-Bt*Pt,Re=J*Bt-St*wt;if(s){if(bt<0||Gt<0||Re<0)return null}else if((bt<0||Gt<0||Re<0)&&(bt>0||Gt>0||Re>0))return null;let Wt=bt+Gt+Re;if(Wt===0)return null;let oe=it*(bt*E+Gt*U+Re*j);return(Wt>0?oe<0:oe>0)?null:this.at(oe/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jh=new ye,Wi=new Yi,Zo=new Ti,Qh=new O,$o=new O,Jo=new O,Ko=new O,kc=new O,jo=new O,td=new O,Qo=new O,Ne=class extends on{constructor(t=new Ee,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(kc.fromBufferAttribute(h,t),a?jo.addScaledVector(kc,u):jo.addScaledVector(kc.sub(e),u))}e.add(jo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Zo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Zo,Qh)===null||Wi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,v=b;S<v;S+=3){let w=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);s=ta(this,p,t,n,c,u,h,w,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=ta(this,a,t,n,c,u,h,_,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,v=b;S<v;S+=3){let w=S,x=S+1,M=S+2;s=ta(this,p,t,n,c,u,h,w,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=g,b=g+1,S=g+2;s=ta(this,a,t,n,c,u,h,_,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Gm(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Mn,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qo);return c<e.near||c>e.far?null:{distance:c,point:Qo.clone(),object:i}}function ta(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,$o),i.getVertexPosition(l,Jo),i.getVertexPosition(c,Ko);let u=Gm(i,t,e,n,$o,Jo,Ko,td);if(u){let h=new O;wi.getBarycoord(td,$o,Jo,Ko,h),s&&(u.uv=wi.getInterpolatedAttribute(s,o,l,c,h,new ut)),r&&(u.uv1=wi.getInterpolatedAttribute(r,o,l,c,h,new ut)),a&&(u.normal=wi.getInterpolatedAttribute(a,o,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};wi.getNormal($o,Jo,Ko,f.normal),u.face=f,u.barycoord=h}return u}var Ci=class extends un{constructor(t=null,e=1,n=1,s,r,a,o,l,c=je,u=je,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Xi=new Ti,Vm=new ut(.5,.5),ea=new O,Zi=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],_=r[12],b=r[13],S=r[14],v=r[15];if(s[0].setComponents(c-a,d-u,p-m,v-_).normalize(),s[1].setComponents(c+a,d+u,p+m,v+_).normalize(),s[2].setComponents(c+o,d+h,p+y,v+b).normalize(),s[3].setComponents(c-o,d-h,p-y,v-b).normalize(),n)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,d-f,p-g,v-S).normalize();else if(s[4].setComponents(c-l,d-f,p-g,v-S).normalize(),e===Cn)s[5].setComponents(c+l,d+f,p+g,v+S).normalize();else if(e===yr)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=Vm.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new ye,Ea=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ps=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ta=new O,Ca=new O,nd=new ye,dr=new Yi,na=new Ti,Gc=new O,id=new O,Ra=class extends on{constructor(t=new Ee,e=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s-1),Ca.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(Ca);t.setAttribute("lineDistance",new Jt(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;nd.copy(s).invert(),dr.copy(t.ray).applyMatrix4(nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let p=u.getX(y),_=u.getX(y+1),b=ia(this,t,dr,l,p,_,y);b&&e.push(b)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(d),p=ia(this,t,dr,l,y,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let p=ia(this,t,dr,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=ia(this,t,dr,l,m-1,d,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),Ca.fromBufferAttribute(o,r),e.distanceSqToSegment(Ta,Ca,Gc,id)>n)return;Gc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gc);if(!(c<t.near||c>t.far))return{distance:c,point:id.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var sd=new O,rd=new O,Er=class extends Ra{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)sd.fromBufferAttribute(e,s),rd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sd.distanceTo(rd);t.setAttribute("lineDistance",new Jt(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pa=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},od=new ye,$c=new Yi,sa=new Ti,ra=new O,$i=class extends on{constructor(t=new Ee,e=new Pa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;od.copy(s).invert(),$c.copy(t.ray).applyMatrix4(od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,y=d;m<y;m++){let g=c.getX(m);ra.fromBufferAttribute(h,g),ad(ra,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,y=d;m<y;m++)ra.fromBufferAttribute(h,m),ad(ra,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ad(i,t,e,n,s,r,a){let o=$c.distanceSqToPoint(i);if(o<e){let l=new O;$c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends un{constructor(t=[],e=ts,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends un{constructor(t,e,n=On,s,r,a,o=je,l=je,c,u=oi,h=1){if(u!==oi&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends ci{constructor(t,e=On,n=ts,s,r,a=je,o=je,l,c=oi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function m(y,g,p,_,b,S,v,w,x,M,D){let F=S/x,P=v/M,E=S/2,L=v/2,R=w/2,U=x+1,z=M+1,k=0,j=0,X=new O;for(let K=0;K<z;K++){let it=K*P-L;for(let wt=0;wt<U;wt++){let Bt=wt*F-E;X[y]=Bt*_,X[g]=it*b,X[p]=R,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[p]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(wt/x),h.push(1-K/M),k+=1}}for(let K=0;K<M;K++)for(let it=0;it<x;it++){let wt=f+it+U*K,Bt=f+it+U*(K+1),J=f+(it+1)+U*(K+1),St=f+(it+1)+U*K;l.push(wt,Bt,St),l.push(Bt,J,St),j+=6}o.addGroup(d,j,D),d+=j,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ir=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=n*2+r,y=s+1,g=new O,p=new O;for(let _=0;_<=m;_++){let b=0,S=0,v=0,w=0;if(_<=n){let D=_/n,F=D*Math.PI/2;S=-u-t*Math.cos(F),v=t*Math.sin(F),w=-t*Math.cos(F),b=D*h}else if(_<=n+r){let D=(_-n)/r;S=-u+D*e,v=t,w=0,b=h+D*f}else{let D=(_-n-r)/n,F=D*Math.PI/2;S=u+t*Math.sin(F),v=t*Math.cos(F),w=t*Math.sin(F),b=h+f+D*h}let x=Math.max(0,Math.min(1,b/d)),M=0;_===0?M=.5/s:_===m&&(M=-.5/s);for(let D=0;D<=s;D++){let F=D/s,P=F*Math.PI*2,E=Math.sin(P),L=Math.cos(P);p.x=-v*L,p.y=S,p.z=v*E,o.push(p.x,p.y,p.z),g.set(-v*L,w,v*E),g.normalize(),l.push(g.x,g.y,g.z),c.push(F+M,x)}if(_>0){let D=(_-1)*y;for(let F=0;F<s;F++){let P=D+F,E=D+F+1,L=_*y+F,R=_*y+F+1;a.push(P,E,L),a.push(E,R,L)}}}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Fr=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Is=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,y=[],g=n/2,p=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function _(){let S=new O,v=new O,w=0,x=(e-t)/n;for(let M=0;M<=r;M++){let D=[],F=M/r,P=F*(e-t)+t;for(let E=0;E<=s;E++){let L=E/s,R=L*l+o,U=Math.sin(R),z=Math.cos(R);v.x=P*U,v.y=-F*n+g,v.z=P*z,h.push(v.x,v.y,v.z),S.set(U,x,z).normalize(),f.push(S.x,S.y,S.z),d.push(L,1-F),D.push(m++)}y.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let F=y[D][M],P=y[D+1][M],E=y[D+1][M+1],L=y[D][M+1];(t>0||D!==0)&&(u.push(F,P,L),w+=3),(e>0||D!==r-1)&&(u.push(P,E,L),w+=3)}c.addGroup(p,w,0),p+=w}function b(S){let v=m,w=new ut,x=new O,M=0,D=S===!0?t:e,F=S===!0?1:-1;for(let E=1;E<=s;E++)h.push(0,g*F,0),f.push(0,F,0),d.push(.5,.5),m++;let P=m;for(let E=0;E<=s;E++){let R=E/s*l+o,U=Math.cos(R),z=Math.sin(R);x.x=D*z,x.y=g*F,x.z=D*U,h.push(x.x,x.y,x.z),f.push(0,F,0),w.x=U*.5+.5,w.y=z*.5*F+.5,d.push(w.x,w.y),m++}for(let E=0;E<s;E++){let L=v+E,R=P+E;S===!0?u.push(R,R+1,L):u.push(R+1,R,L),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class i extends Is{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new O,S=new O,v=new O;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],S),d(e[w+2],v),l(b,S,v,_)}function l(_,b,S,v){let w=v+1,x=[];for(let M=0;M<=w;M++){x[M]=[];let D=_.clone().lerp(S,M/w),F=b.clone().lerp(S,M/w),P=w-M;for(let E=0;E<=P;E++)E===0&&M===w?x[M][E]=D:x[M][E]=D.clone().lerp(F,E/P)}for(let M=0;M<w;M++)for(let D=0;D<2*(w-M)-1;D++){let F=Math.floor(D/2);D%2===0?(f(x[M][F+1]),f(x[M+1][F]),f(x[M][F])):(f(x[M][F+1]),f(x[M+1][F+1]),f(x[M+1][F]))}}function c(_){let b=new O;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(_),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){let _=new O;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let S=g(_)/2/Math.PI+.5,v=p(_)/Math.PI+.5;a.push(S,1-v)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let b=a[_+0],S=a[_+2],v=a[_+4],w=Math.max(b,S,v),x=Math.min(b,S,v);w>.9&&x<.1&&(b<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),v<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let S=_*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function m(){let _=new O,b=new O,S=new O,v=new O,w=new ut,x=new ut,M=new ut;for(let D=0,F=0;D<r.length;D+=9,F+=6){_.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),w.set(a[F+0],a[F+1]),x.set(a[F+2],a[F+3]),M.set(a[F+4],a[F+5]),v.copy(_).add(b).add(S).divideScalar(3);let P=g(v);y(w,F+0,_,P),y(x,F+2,b,P),y(M,F+4,S,P)}}function y(_,b,S,v){v<0&&_.x===1&&(a[b]=_.x-1),S.x===0&&S.z===0&&(a[b]=v/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new ye;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ia=class extends Fs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ld=new O,cd=new O,Vc=new Iu,Hc=new Iu,Wc=new Iu,Fa=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(cd.subVectors(s[0],s[1]).add(s[0]),c=cd);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ld),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Vc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,g),Hc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,g),Wc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Hc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Wc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Vc.calc(l),Hc.calc(l),Wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ud(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Hm(i,t){let e=1-i;return e*e*t}function Wm(i,t){return 2*(1-i)*i*t}function Xm(i,t){return i*i*t}function mr(i,t,e,n){return Hm(i,t)+Wm(i,e)+Xm(i,n)}function qm(i,t){let e=1-i;return e*e*e*t}function Ym(i,t){let e=1-i;return 3*e*e*i*t}function Zm(i,t){return 3*(1-i)*i*i*t}function $m(i,t){return i*i*i*t}function gr(i,t,e,n,s){return qm(i,t)+Ym(i,e)+Zm(i,n)+$m(i,s)}var Nr=class extends _n{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends _n{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ur=class extends _n{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends _n{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends _n{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends _n{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(ud(o,l.x,c.x,u.x,h.x),ud(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:Fa,CubicBezierCurve:Nr,CubicBezierCurve3:La,EllipseCurve:Fs,LineCurve:Ur,LineCurve3:Da,QuadraticBezierCurve:Br,QuadraticBezierCurve3:Na,SplineCurve:Or}),Ua=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zr=class extends Ua{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ur(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Br(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Nr(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Or(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Fs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ls=class extends zr{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zr().fromJSON(s))}return this}};function Jm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ef(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=e0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return kr(r,a,e,o,l,c,0),a}function ef(i,t,e,n,s){let r;if(s===d0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&Ds(r,r.next)&&(Vr(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||De(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&o0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jm(i,n,s,r):Km(i)){t.push(l.i,i.i,c.i),Vr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qm(Ji(i),t),kr(i,t,e,n,s,r,2)):a===2&&t0(i,t,e,n,s,r):kr(Ji(i),t,e,n,s,r,1);break}}}function Km(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&fr(s,o,r,l,a,c,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),y=Math.max(o,l,c),g=Math.max(u,h,f),p=Kc(d,m,t,e,n),_=Kc(y,g,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=p&&S&&S.z<=_;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&fr(o,u,l,h,c,f,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&fr(o,u,l,h,c,f,S.x,S.y)&&De(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&fr(o,u,l,h,c,f,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&fr(o,u,l,h,c,f,S.x,S.y)&&De(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Qm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ds(n,s)&&sf(n,e,e.next,s)&&Gr(n,s)&&Gr(s,n)&&(t.push(n.i,e.i,s.i),Vr(e),Vr(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function t0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&c0(a,o)){let l=rf(a,o);a=Ji(a,a.next),l=Ji(l,l.next),kr(a,t,e,n,s,r,0),kr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function e0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ef(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(l0(c))}s.sort(n0);for(let r=0;r<s.length;r++)e=i0(s[r],e);return e}function n0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function i0(i,t){let e=s0(i,t);if(!e)return t;let n=rf(e,i);return Ji(n,n.next),Ji(e,e.next)}function s0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ds(i,e))return e;do{if(Ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Gr(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&r0(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function r0(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function o0(i,t,e,n){let s=i;do s.z===0&&(s.z=Kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a0(s)}function a0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function l0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function fr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&nf(i,t,e,n,s,r,a,o)}function c0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!u0(i,t)&&(Gr(i,t)&&Gr(t,i)&&h0(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ds(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ds(i,t){return i.x===t.x&&i.y===t.y}function sf(i,t,e,n){let s=aa(De(i,t,e)),r=aa(De(i,t,n)),a=aa(De(e,n,i)),o=aa(De(e,n,t));return!!(s!==r&&a!==o||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||a===0&&oa(e,i,n)||o===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function u0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function h0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rf(i,t){let e=jc(i.i,i.x,i.y),n=jc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){let s=jc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qc=class{static triangulate(t,e,n=2){return Jm(t,e,n)}},qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];dd(t),fd(n,t);let a=t.length;e.forEach(dd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,fd(n,e[l]);let o=Qc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hr=class i extends Ee{constructor(t=new Ls([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:f0,b,S=!1,v,w,x,M;if(p){b=p.getSpacedPoints(u),S=!0,f=!1;let rt=p.isCatmullRomCurve3?p.closed:!1;v=p.computeFrenetFrames(u,rt),w=new O,x=new O,M=new O}f||(g=0,d=0,m=0,y=0);let D=o.extractPoints(c),F=D.shape,P=D.holes;if(!qi.isClockWise(F)){F=F.reverse();for(let rt=0,pt=P.length;rt<pt;rt++){let ht=P[rt];qi.isClockWise(ht)&&(P[rt]=ht.reverse())}}function L(rt){let ht=10000000000000001e-36,Rt=rt[0];for(let Mt=1;Mt<=rt.length;Mt++){let jt=Mt%rt.length,Ut=rt[jt],ue=Ut.x-Rt.x,de=Ut.y-Rt.y,ve=ue*ue+de*de,V=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Rt.x),Math.abs(Rt.y)),Be=ht*V*V;if(ve<=Be){rt.splice(jt,1),Mt--;continue}Rt=Ut}}L(F),P.forEach(L);let R=P.length,U=F;for(let rt=0;rt<R;rt++){let pt=P[rt];F=F.concat(pt)}function z(rt,pt,ht){return pt||Xt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(pt,ht)}let k=F.length;function j(rt,pt,ht){let Rt,Mt,jt,Ut=rt.x-pt.x,ue=rt.y-pt.y,de=ht.x-rt.x,ve=ht.y-rt.y,V=Ut*Ut+ue*ue,Be=Ut*ve-ue*de;if(Math.abs(Be)>Number.EPSILON){let ae=Math.sqrt(V),be=Math.sqrt(de*de+ve*ve),vt=pt.x-ue/ae,Ue=pt.y+Ut/ae,Vt=ht.x-ve/be,qt=ht.y+de/be,N=((Vt-vt)*ve-(qt-Ue)*de)/(Ut*ve-ue*de);Rt=vt+Ut*N-rt.x,Mt=Ue+ue*N-rt.y;let A=Rt*Rt+Mt*Mt;if(A<=2)return new ut(Rt,Mt);jt=Math.sqrt(A/2)}else{let ae=!1;Ut>Number.EPSILON?de>Number.EPSILON&&(ae=!0):Ut<-Number.EPSILON?de<-Number.EPSILON&&(ae=!0):Math.sign(ue)===Math.sign(ve)&&(ae=!0),ae?(Rt=-ue,Mt=Ut,jt=Math.sqrt(V)):(Rt=Ut,Mt=ue,jt=Math.sqrt(V/2))}return new ut(Rt/jt,Mt/jt)}let X=[];for(let rt=0,pt=U.length,ht=pt-1,Rt=rt+1;rt<pt;rt++,ht++,Rt++)ht===pt&&(ht=0),Rt===pt&&(Rt=0),X[rt]=j(U[rt],U[ht],U[Rt]);let K=[],it,wt=X.concat();for(let rt=0,pt=R;rt<pt;rt++){let ht=P[rt];it=[];for(let Rt=0,Mt=ht.length,jt=Mt-1,Ut=Rt+1;Rt<Mt;Rt++,jt++,Ut++)jt===Mt&&(jt=0),Ut===Mt&&(Ut=0),it[Rt]=j(ht[Rt],ht[jt],ht[Ut]);K.push(it),wt=wt.concat(it)}let Bt;if(g===0)Bt=qi.triangulateShape(U,P);else{let rt=[],pt=[];for(let ht=0;ht<g;ht++){let Rt=ht/g,Mt=d*Math.cos(Rt*Math.PI/2),jt=m*Math.sin(Rt*Math.PI/2)+y;for(let Ut=0,ue=U.length;Ut<ue;Ut++){let de=z(U[Ut],X[Ut],jt);Gt(de.x,de.y,-Mt),Rt===0&&rt.push(de)}for(let Ut=0,ue=R;Ut<ue;Ut++){let de=P[Ut];it=K[Ut];let ve=[];for(let V=0,Be=de.length;V<Be;V++){let ae=z(de[V],it[V],jt);Gt(ae.x,ae.y,-Mt),Rt===0&&ve.push(ae)}Rt===0&&pt.push(ve)}}Bt=qi.triangulateShape(rt,pt)}let J=Bt.length,St=m+y;for(let rt=0;rt<k;rt++){let pt=f?z(F[rt],wt[rt],St):F[rt];S?(x.copy(v.normals[0]).multiplyScalar(pt.x),w.copy(v.binormals[0]).multiplyScalar(pt.y),M.copy(b[0]).add(x).add(w),Gt(M.x,M.y,M.z)):Gt(pt.x,pt.y,0)}for(let rt=1;rt<=u;rt++)for(let pt=0;pt<k;pt++){let ht=f?z(F[pt],wt[pt],St):F[pt];S?(x.copy(v.normals[rt]).multiplyScalar(ht.x),w.copy(v.binormals[rt]).multiplyScalar(ht.y),M.copy(b[rt]).add(x).add(w),Gt(M.x,M.y,M.z)):Gt(ht.x,ht.y,h/u*rt)}for(let rt=g-1;rt>=0;rt--){let pt=rt/g,ht=d*Math.cos(pt*Math.PI/2),Rt=m*Math.sin(pt*Math.PI/2)+y;for(let Mt=0,jt=U.length;Mt<jt;Mt++){let Ut=z(U[Mt],X[Mt],Rt);Gt(Ut.x,Ut.y,h+ht)}for(let Mt=0,jt=P.length;Mt<jt;Mt++){let Ut=P[Mt];it=K[Mt];for(let ue=0,de=Ut.length;ue<de;ue++){let ve=z(Ut[ue],it[ue],Rt);S?Gt(ve.x,ve.y+b[u-1].y,b[u-1].x+ht):Gt(ve.x,ve.y,h+ht)}}}Pt(),kt();function Pt(){let rt=s.length/3;if(f){let pt=0,ht=k*pt;for(let Rt=0;Rt<J;Rt++){let Mt=Bt[Rt];Re(Mt[2]+ht,Mt[1]+ht,Mt[0]+ht)}pt=u+g*2,ht=k*pt;for(let Rt=0;Rt<J;Rt++){let Mt=Bt[Rt];Re(Mt[0]+ht,Mt[1]+ht,Mt[2]+ht)}}else{for(let pt=0;pt<J;pt++){let ht=Bt[pt];Re(ht[2],ht[1],ht[0])}for(let pt=0;pt<J;pt++){let ht=Bt[pt];Re(ht[0]+k*u,ht[1]+k*u,ht[2]+k*u)}}n.addGroup(rt,s.length/3-rt,0)}function kt(){let rt=s.length/3,pt=0;bt(U,pt),pt+=U.length;for(let ht=0,Rt=P.length;ht<Rt;ht++){let Mt=P[ht];bt(Mt,pt),pt+=Mt.length}n.addGroup(rt,s.length/3-rt,1)}function bt(rt,pt){let ht=rt.length;for(;--ht>=0;){let Rt=ht,Mt=ht-1;Mt<0&&(Mt=rt.length-1);for(let jt=0,Ut=u+g*2;jt<Ut;jt++){let ue=k*jt,de=k*(jt+1),ve=pt+Rt+ue,V=pt+Mt+ue,Be=pt+Mt+de,ae=pt+Rt+de;Wt(ve,V,Be,ae)}}}function Gt(rt,pt,ht){l.push(rt),l.push(pt),l.push(ht)}function Re(rt,pt,ht){oe(rt),oe(pt),oe(ht);let Rt=s.length/3,Mt=_.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);ce(Mt[0]),ce(Mt[1]),ce(Mt[2])}function Wt(rt,pt,ht,Rt){oe(rt),oe(pt),oe(Rt),oe(pt),oe(ht),oe(Rt);let Mt=s.length/3,jt=_.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);ce(jt[0]),ce(jt[1]),ce(jt[3]),ce(jt[1]),ce(jt[2]),ce(jt[3])}function oe(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ce(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return p0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jc[s.type]().fromJSON(s)),new i(n,t.options)}},f0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-h),new ut(f,1-m),new ut(y,1-p)]:[new ut(o,1-l),new ut(u,1-h),new ut(d,1-m),new ut(g,1-p)]}};function p0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ns=class i extends Dr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Wr=class i extends Ee{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new O,f=new ut,d=new O,m=new O,y=new O,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let _=0;_<=e;_++){let b=n+_*u*s,S=Math.sin(b),v=Math.cos(b);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*S,h.y=t[w].y,h.z=t[w].x*v,a.push(h.x,h.y,h.z),f.x=_/e,f.y=w/(t.length-1),o.push(f.x,f.y);let x=l[3*w+0]*S,M=l[3*w+1],D=l[3*w+0]*v;c.push(x,M,D)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let S=b+_*t.length,v=S,w=S+t.length,x=S+t.length+1,M=S+1;r.push(v,w,M),r.push(x,M,w)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Xr=class i extends Dr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ki=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let _=p*f-a;for(let b=0;b<c;b++){let S=b*h-r;m.push(S,-_,0),y.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let b=_+c*p,S=_+c*(p+1),v=_+1+c*(p+1),w=_+1+c*p;d.push(b,S,w),d.push(S,v,w)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qr=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new O,f=new O,d=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let _=[],b=p/n,S=a+b*o,v=t*Math.cos(S),w=Math.sqrt(t*t-v*v),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let D=M/e,F=s+D*r;h.x=-w*Math.cos(F),h.y=v,h.z=w*Math.sin(F),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),g.push(D+x,1-b),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let b=u[p][_+1],S=u[p][_],v=u[p+1][_],w=u[p+1][_+1];(p!==0||a>0)&&d.push(b,S,w),(p!==n-1||l<Math.PI)&&d.push(S,v,w)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yr=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new O,d=new O,m=new O;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let p=0;p<=s;p++){let _=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,S=(s+1)*y+g;l.push(p,_,S),l.push(_,b,S)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pd(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var of={clone:ns,merge:an},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oa=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,o=2*e-n;break;case Zc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=t,l=2*n-e;break;case Zc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*y+.5*m,S=d*g-d*y;for(let v=0;v!==o;++v)r[v]=p*a[u+v]+_*a[c+v]+b*a[l+v]+S*a[h+v];return r}},Ga=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Va=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ha=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],p=d*f+m*2,_=h[p],b=h[p+1],S=t*f+m*2,v=u[S],w=u[S+1],x=_0(n,e,_,v,s);r[m]=af(x,y,b,w,g)}return r}};function af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function v0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=af(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=v0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Mm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let y=e[h+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ma;var Pi=class extends yn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=xr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends yn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=xr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="vector";var Za=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new Za,$a=class{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new O,ua=new Pn,Vn=new O,ji=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ua,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ua,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ca,ua,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ua,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new O,xd=new ut,vd=new ut,cn=class extends ji{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,xd,vd),e.subVectors(vd,xd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Us=class extends ji{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var $r=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ms=-90,Ss=1,Bs=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new cn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new cn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new cn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let l=new cn(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new cn(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ja=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lu="\\[\\]\\.:\\/",y0=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",M0="[^"+Lu.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",Du),b0=/(WCOD+)?/.source.replace("WCOD",M0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),E0=new RegExp("^"+S0+b0+w0+A0+"$"),T0=["material","materials","bones","map"],tu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=tu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);var _d=new ye,Jr=class{constructor(t,e,n=0,s=1/0){this.ray=new Yi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(t,e=!0,n=[]){return eu(t,this,n,e),n.sort(yd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)eu(t[s],this,n,e);return n.sort(yd),n}};function yd(i,t){return i.distance-t.distance}function eu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)eu(r[a],t,e,!0)}}var ku=class ku{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ku.prototype.isMatrix2=!0;var nu=ku;function Nu(i,t,e,n){let s=C0(n);switch(e){case Mu:return i*t;case bu:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case hl:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case so:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C0(i){switch(i){case fn:case xu:return{byteLength:1,components:1};case Ws:case vu:case Sn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case On:case il:case zn:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function U0(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let y=h[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ng=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,tv=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,ov=`#define STANDARD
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
}`,av=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,cv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:B0,alphahash_pars_fragment:O0,alphamap_fragment:z0,alphamap_pars_fragment:k0,alphatest_fragment:G0,alphatest_pars_fragment:V0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:Z0,bsdfs:$0,iridescence_fragment:J0,bumpmap_pars_fragment:K0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:rg,common:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:ug,emissivemap_pars_fragment:hg,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Cg,envmap_vertex:vg,fog_vertex:_g,fog_pars_vertex:yg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Fg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ng,lights_fragment_maps:Ug,lights_fragment_end:Bg,lightprobes_pars_fragment:Og,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Vg,map_fragment:Hg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:$g,morphcolor_vertex:Jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:jg,morphtarget_vertex:Qg,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:ux,packing:hx,premultiplied_alpha_fragment:dx,project_vertex:fx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:_x,shadowmap_vertex:yx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:wx,skinnormal_vertex:Ax,specularmap_fragment:Ex,specularmap_pars_fragment:Tx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Rx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Fx,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Nx,background_vert:Ux,background_frag:Bx,backgroundCube_vert:Ox,backgroundCube_frag:zx,cube_vert:kx,cube_frag:Gx,depth_vert:Vx,depth_frag:Hx,distance_vert:Wx,distance_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:$x,meshbasic_vert:Jx,meshbasic_frag:Kx,meshlambert_vert:jx,meshlambert_frag:Qx,meshmatcap_vert:tv,meshmatcap_frag:ev,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:ov,meshphysical_frag:av,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:uv,points_frag:hv,shadow_vert:dv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},Et={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},$n={basic:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:an([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:an([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ee(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:an([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:an([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:an([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:an([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:an([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:an([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:an([Et.common,Et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:an([Et.lights,Et.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};$n.physical={uniforms:an([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var zl={r:0,b:0,g:0},gv=new ye,If=new Zt;If.set(-1,0,0,0,1,0,0,0,1);function xv(i,t,e,n,s,r){let a=new ee(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let S=_.backgroundBlurriness>0;b=t.get(b,S)}return b}function m(_){let b=!1,S=d(_);S===null?g(a,o):S&&S.isColor&&(g(S,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,b){let S=d(b);S&&S.isCubeTexture?(c===void 0&&(c=new Ne(new qn(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:ns($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gv.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=me.getTransfer(S.colorSpace)!==Me,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ne(new Ki(2,2),new Ge({name:"BackgroundMaterial",uniforms:ns($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=me.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(zl,Fu(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:y,dispose:p}}function vv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,E,L,R,U){let z=!1,k=h(P,R,L,E);r!==k&&(r=k,c(r.object)),z=d(P,R,L,U),z&&m(P,R,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(P,E,L,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,E,L,R){let U=R.wireframe===!0,z=n[E.id];z===void 0&&(z={},n[E.id]=z);let k=P.isInstancedMesh===!0?P.id:0,j=z[k];j===void 0&&(j={},z[k]=j);let X=j[L.id];X===void 0&&(X={},j[L.id]=X);let K=X[U];return K===void 0&&(K=f(l()),X[U]=K),K}function f(P){let E=[],L=[],R=[];for(let U=0;U<e;U++)E[U]=0,L[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:R,object:P,attributes:{},index:null}}function d(P,E,L,R){let U=r.attributes,z=E.attributes,k=0,j=L.getAttributes();for(let X in j)if(j[X].location>=0){let it=U[X],wt=z[X];if(wt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor)),it===void 0||it.attribute!==wt||wt&&it.data!==wt.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function m(P,E,L,R){let U={},z=E.attributes,k=0,j=L.getAttributes();for(let X in j)if(j[X].location>=0){let it=z[X];it===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(it=P.instanceColor));let wt={};wt.attribute=it,it&&it.data&&(wt.data=it.data),U[X]=wt,k++}r.attributes=U,r.attributesNum=k,r.index=R}function y(){let P=r.newAttributes;for(let E=0,L=P.length;E<L;E++)P[E]=0}function g(P){p(P,0)}function p(P,E){let L=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;L[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),U[P]!==E&&(i.vertexAttribDivisor(P,E),U[P]=E)}function _(){let P=r.newAttributes,E=r.enabledAttributes;for(let L=0,R=E.length;L<R;L++)E[L]!==P[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function b(P,E,L,R,U,z,k){k===!0?i.vertexAttribIPointer(P,E,L,U,z):i.vertexAttribPointer(P,E,L,R,U,z)}function S(P,E,L,R){y();let U=R.attributes,z=L.getAttributes(),k=E.defaultAttributeValues;for(let j in z){let X=z[j];if(X.location>=0){let K=U[j];if(K===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let it=K.normalized,wt=K.itemSize,Bt=t.get(K);if(Bt===void 0)continue;let J=Bt.buffer,St=Bt.type,Pt=Bt.bytesPerElement,kt=St===i.INT||St===i.UNSIGNED_INT||K.gpuType===il;if(K.isInterleavedBufferAttribute){let bt=K.data,Gt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Re=K.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Wt=0;Wt<X.locationSize;Wt++)p(X.location+Wt,bt.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)g(X.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Wt=0;Wt<X.locationSize;Wt++)b(X.location+Wt,wt/X.locationSize,St,it,Gt*Pt,(Re+wt/X.locationSize*Wt)*Pt,kt)}else{if(K.isInstancedBufferAttribute){for(let bt=0;bt<X.locationSize;bt++)p(X.location+bt,K.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let bt=0;bt<X.locationSize;bt++)g(X.location+bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let bt=0;bt<X.locationSize;bt++)b(X.location+bt,wt/X.locationSize,St,it,wt*Pt,wt/X.locationSize*bt*Pt,kt)}}else if(k!==void 0){let it=k[j];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(X.location,it);break;case 3:i.vertexAttrib3fv(X.location,it);break;case 4:i.vertexAttrib4fv(X.location,it);break;default:i.vertexAttrib1fv(X.location,it)}}}}_()}function v(){D();for(let P in n){let E=n[P];for(let L in E){let R=E[L];for(let U in R){let z=R[U];for(let k in z)u(z[k].object),delete z[k];delete R[U]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let E=n[P.id];for(let L in E){let R=E[L];for(let U in R){let z=R[U];for(let k in z)u(z[k].object),delete z[k];delete R[U]}}delete n[P.id]}function x(P){for(let E in n){let L=n[E];for(let R in L){let U=L[R];if(U[P.id]===void 0)continue;let z=U[P.id];for(let k in z)u(z[k].object),delete z[k];delete U[P.id]}}}function M(P){for(let E in n){let L=n[E],R=P.isInstancedMesh===!0?P.id:0,U=L[R];if(U!==void 0){for(let z in U){let k=U[z];for(let j in k)u(k[j].object),delete k[j];delete U[z]}delete L[R],Object.keys(L).length===0&&delete n[E]}}}function D(){F(),a=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:F,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function _v(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==pn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==zn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:v,samples:w}}function Mv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,b=_*4,S=p.clippingState||null;l.value=S,S=u(m,f,b,d);for(let v=0;v!==b;++v)S[v]=e[v];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,S=d;b!==y;++b,S+=4)a.copy(h[b]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var uo=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Qi});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=ke),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cf=256,Sv=3,bv=20,Ff=256,Lf=16,wv=3,Av=new O,Ev=new ee,Gl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Ne(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Av}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Ev));let g=new Bs(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cf,Qd(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Hs?this._setSize(t.image.length===0?cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uf(t,!1,!1),n=Math.log2(t)-Sv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tv(),this._integrationMaterial=Cv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function uf(i,t,e){return new uo(i,{minFilter:ui,generateMipmaps:t,type:Sn,colorSpace:vr,depthBuffer:e})}function ho(i,t,e){return new Ge({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ve,blending:Qi,depthTest:!1,depthWrite:!1})}function Tv(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function Cv(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function Rv(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bv}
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
	`)}function hf(){return ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(){return ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===tl||d===el)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new uo(m.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===tl||d===el,y=d===ts||d===Hs;if(m||y){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Gl(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Gl(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===tl?f.mapping=ts:d===el&&(f.mapping=Hs),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pr("WebGLRenderer: "+n+" extension not supported."),s}}}function Fv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,b=g.count>=65535?Ar:wr,S=new b(Math.ceil(_/3)*6,1),v=S.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,D=0;M<_;M+=3){let F=x[M+0],P=x[M+1],E=x[M+2];v[D++]=F,v[D++]=P,v[D++]=P,v[D++]=E,v[D++]=E,v[D++]=F}}else{p=g.version;for(let x=0,M=0;x<_;x+=3){let D=x+0,F=x+1,P=x+2;v[M++]=D,v[M++]=F,v[M++]=F,v[M++]=P,v[M++]=P,v[M++]=D}}S.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,S)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Lv(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Dv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nv(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let S=o.attributes.position.count*b,v=1;S>t.maxTextureSize&&(v=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*v*4*h),x=new Sr(w,S,v,h);x.type=zn,x.needsUpdate=!0;let M=b*4;for(let F=0;F<h;F++){let P=g[F],E=p[F],L=_[F],R=S*v*4*F;for(let U=0;U<P.count;U++){let z=U*M;d===!0&&(s.fromBufferAttribute(P,U),w[R+z+0]=s.x,w[R+z+1]=s.y,w[R+z+2]=s.z,w[R+z+3]=0),m===!0&&(s.fromBufferAttribute(E,U),w[R+z+4]=s.x,w[R+z+5]=s.y,w[R+z+6]=s.z,w[R+z+7]=0),y===!0&&(s.fromBufferAttribute(L,U),w[R+z+8]=s.x,w[R+z+9]=s.y,w[R+z+10]=s.z,w[R+z+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new ut(S,v)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Uv(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Bv={[cu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function Ov(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ee;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ne(u,h),d=new Us(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,_=null,b=[],S=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),l!==null&&l.setSize(v,w);for(let x=0;x<b.length;x++){let M=b[x];M.setSize&&M.setSize(v,w)}},this.setEffects=function(v){b=v,S=b.length>0&&b[0].isRenderPass===!0;let w=a.width,x=a.height;b.length>0&&o===null&&(o=new hn(w,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(w,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ci(w,x),r===!0&&(c.format=hi,c.type=es)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<b.length;D++){let F=b[D];F.setSize&&F.setSize(w,x),M&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(v,w){if(g||v.toneMapping===Yn&&b.length===0)return!1;if(_=w,w!==null){let x=w.width,M=w.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=Yn,!0},this.hasRenderPass=function(){return S},this.end=function(v,w){v.toneMapping=p,g=!0;let x=a,M=o;for(let D=0;D<b.length;D++){let F=b[D];F.enabled!==!1&&(F.render(v,M,x,w),F.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,h.defines={},me.getTransfer(m)===Me&&(h.defines.SRGB_TRANSFER="");let D=Bv[y];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,v.setRenderTarget(_),v.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Df=new un,Nf=new ci(1,1),Uf=new Rr(1),Bf=new Sr,Of=new Aa,zf=new Tr,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),xf=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hl(i,t){let e=pf[t];e===void 0&&(e=new Int32Array(t),pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),Ze(e,n)}}function Wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;gf.set(n),i.uniformMatrix3fv(this.addr,!1,gf),Ze(e,n)}}function Xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;mf.set(n),i.uniformMatrix4fv(this.addr,!1,mf),Ze(e,n)}}function qv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Wl(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(Nf):r=Df,e.setTexture2D(t||r,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Of,s)}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(Uf):r=zf,e.setTextureCube(t||r,s)}function i_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function s_(i){switch(i){case 5126:return zv;case 35664:return kv;case 35665:return Gv;case 35666:return Vv;case 35674:return Hv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Jv;case 36294:return Kv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(i,t){i.uniform1fv(this.addr,t)}function o_(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function a_(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function l_(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function c_(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u_(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d_(i,t){i.uniform1iv(this.addr,t)}function f_(i,t){i.uniform2iv(this.addr,t)}function p_(i,t){i.uniform3iv(this.addr,t)}function m_(i,t){i.uniform4iv(this.addr,t)}function g_(i,t){i.uniform1uiv(this.addr,t)}function x_(i,t){i.uniform2uiv(this.addr,t)}function v_(i,t){i.uniform3uiv(this.addr,t)}function __(i,t){i.uniform4uiv(this.addr,t)}function y_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(Nf):a=Df;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function M_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Of,r[a])}function S_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(Uf):a=zf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function b_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function w_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return u_;case 35676:return h_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return v_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}var Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}},Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w_(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function A_(i,t,e){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vf(e,c===void 0?new Hu(o,i,t):new Wu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Xu(o),vf(e,h)),e=h}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);A_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E_=37297,T_=0;function C_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yf=new Zt;function R_(i){me._getMatrix(yf,me.workingColorSpace,i);let t=`mat3( ${yf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C_(i.getShaderSource(t),o)}else return r}function P_(i,t){let e=R_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[cu]:"Linear",[uu]:"Reinhard",[hu]:"Cineon",[du]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function F_(i,t){let e=I_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new O;function L_(){me.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function N_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function co(i){return i!==""}function Sf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(i){return i.replace(B_,O_)}function O_(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qu(e)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(z_,k_)}function k_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var G_={[Kr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function V_(i){return G_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H_={[Hs]:"ENVMAP_MODE_REFRACTION"};function W_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X_={[lu]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X_[i.combine]||"ENVMAP_BLENDING_NONE"}function Y_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=V_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=W_(e),h=q_(e),f=D_(e),d=N_(r),m=s.createProgram(),y,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),g.length>0&&(g+=`
`)):(y=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),g=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?se.tonemapping_pars_fragment:"",e.toneMapping!==Yn?F_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,P_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),a=qu(a),a=Sf(a,e),a=bf(a,e),o=qu(o),o=Sf(o,e),o=bf(o,e),a=wf(a),o=wf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+y+a,b=p+g+o,S=_f(s,s.VERTEX_SHADER,_),v=_f(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,v),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(F){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",E=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(v)||"",R=P.trim(),U=E.trim(),z=L.trim(),k=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,v);else{let X=Mf(s,S,"vertex"),K=Mf(s,v,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+R+`
`+X+`
`+K)}else R!==""?Ht("WebGLProgram: Program Info Log:",R):(U===""||z==="")&&(j=!1);j&&(F.diagnostics={runnable:k,programLog:R,vertexShader:{log:U,prefix:y},fragmentShader:{log:z,prefix:g}})}s.deleteShader(S),s.deleteShader(v),x=new qs(s,m),M=U_(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,E_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=v,this}var Z_=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zu(t),e.set(t,n)),n}},Zu=class{constructor(t){this.id=Z_++,this.code=t,this.usedTimes=0}};function $_(i){return i===Fi||i===so||i===ro}function J_(i,t,e,n,s,r){let a=new Ts,o=new Yu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,D,F,P,E){let L=F.fog,R=P.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||U,z),j=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,it=K!==void 0?K.length:0,wt=0;R.morphAttributes.position!==void 0&&(wt=1),R.morphAttributes.normal!==void 0&&(wt=2),R.morphAttributes.color!==void 0&&(wt=3);let Bt,J,St,Pt;if(j){let At=$n[j];Bt=At.vertexShader,J=At.fragmentShader}else{Bt=x.vertexShader,J=x.fragmentShader;let At=o.getVertexShaderStage(x),Se=o.getFragmentShaderStage(x);o.update(x,At,Se),St=At.id,Pt=Se.id}let kt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Gt=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,Wt=!!x.map,oe=!!x.matcap,ce=!!k,rt=ce&&k.isPMREMTexture===!0,pt=!!x.aoMap,ht=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,jt=!!x.displacementMap,Ut=!!x.emissiveMap,ue=!!x.metalnessMap,de=!!x.roughnessMap,ve=x.anisotropy>0,V=x.clearcoat>0,Be=x.diffuseRoughness>0,ae=x.dispersion>0,be=x.retroreflectivity>0,vt=x.iridescence>0,Ue=x.sheen>0,Vt=x.transmission>0,qt=ve&&!!x.anisotropyMap,N=V&&!!x.clearcoatMap,A=V&&!!x.clearcoatNormalMap,W=V&&!!x.clearcoatRoughnessMap,ot=Be&&!!x.diffuseRoughnessMap,st=vt&&!!x.iridescenceMap,dt=vt&&!!x.iridescenceThicknessMap,_t=Ue&&!!x.sheenColorMap,Q=Ue&&!!x.sheenRoughnessMap,et=!!x.specularMap,mt=!!x.specularColorMap,B=!!x.specularIntensityMap,nt=Vt&&!!x.transmissionMap,$=Vt&&!!x.thicknessMap,gt=!!x.gradientMap,lt=!!x.alphaMap,ft=x.alphaTest>0,Ot=!!x.alphaHash,ie=!!x.extensions,at=Yn;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(at=i.toneMapping);let zt=rt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,te={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:J,defines:x.defines,customVertexShaderID:St,customFragmentShaderID:Pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&P.instanceColor!==null,instancingMorph:Gt&&P.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:oe,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:rt,envMapMaxLod:rt?zt.length-1:null,envMapSize:rt?zt[0].width:null,aoMap:pt,lightMap:ht,bumpMap:Rt,normalMap:Mt,displacementMap:jt,emissiveMap:Ut,normalMapObjectSpace:Mt&&x.normalMapType===Gd,normalMapTangentSpace:Mt&&x.normalMapType===wu,packedNormalMap:Mt&&x.normalMapType===wu&&$_(x.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:ve,anisotropyMap:qt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:Be,diffuseRoughnessMap:ot,dispersion:ae,retroreflection:be,iridescence:vt,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:Ue,sheenColorMap:_t,sheenRoughnessMap:Q,specularMap:et,specularColorMap:mt,specularIntensityMap:B,transmission:Vt,transmissionMap:nt,thicknessMap:$,gradientMap:gt,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:ft,alphaHash:Ot,combine:x.combine,mapUv:Wt&&d(x.map.channel),aoMapUv:pt&&d(x.aoMap.channel),lightMapUv:ht&&d(x.lightMap.channel),bumpMapUv:Rt&&d(x.bumpMap.channel),normalMapUv:Mt&&d(x.normalMap.channel),displacementMapUv:jt&&d(x.displacementMap.channel),emissiveMapUv:Ut&&d(x.emissiveMap.channel),metalnessMapUv:ue&&d(x.metalnessMap.channel),roughnessMapUv:de&&d(x.roughnessMap.channel),anisotropyMapUv:qt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:mt&&d(x.specularColorMap.channel),specularIntensityMapUv:B&&d(x.specularIntensityMap.channel),transmissionMapUv:nt&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:lt&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Mt||ve),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Wt||lt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:E.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===Ve,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=f[x.type],D;if(M){let F=$n[M];D=of.clone(F.uniforms)}else D=x.uniforms;return D}function b(x,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new Y_(i,M,x,s),c.push(D),u.set(M,D)),D}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function v(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:v,programs:c,dispose:w}}function K_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,y,g,p){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:p},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=p),t++,_}function l(f,d,m,y,g,p,_){_.reversedDepth===!0&&(g=-g);let b=o(f,d,m,y,g,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(f,d,m,y,g,p){let _=o(f,d,m,y,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||j_),n.length>1&&n.sort(d||Ef),s.length>1&&s.sort(d||Ef)}function h(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Q_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tf,i.set(n,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new ee};break;case"SpotLight":e={position:new O,direction:new O,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ny=0;function iy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sy(i){let t=new ty,e=ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new ye,a=new ye;function o(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,_=0,b=0,S=0,v=0,w=0,x=0,M=0,D=0,F=0;c.sort(iy);for(let E=0,L=c.length;E<L;E++){let R=c[E],U=R.color,z=R.intensity,k=R.distance,j=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Fi?j=R.shadow.map.texture:j=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=U.r*z,h+=U.g*z,f+=U.b*z;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],z);F++}else if(R.isSunLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,it=e.get(R);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=it,n.sunShadowMap[m]=j;let wt=K.getViewportCount();for(let Bt=0;Bt<wt;Bt++)n.sunShadowMatrix[y+Bt]=K.getMatrix(Bt),n.sunShadowCascade[y+Bt]=K._cascadeData[Bt];y+=wt,m++}n.sun[d]=X,d++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,it=e.get(R);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=R.shadow.matrix,v++}n.directional[g]=X,g++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(U).multiplyScalar(z),X.distance=k,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[_]=X;let K=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,K.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[_]=K.matrix,R.castShadow){let it=e.get(R);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,n.spotShadow[_]=it,n.spotShadowMap[_]=j,x++}_++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(U).multiplyScalar(z),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=X,b++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let K=R.shadow,it=e.get(R);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,it.shadowCameraNear=K.camera.near,it.shadowCameraFar=K.camera.far,n.pointShadow[p]=it,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=R.shadow.matrix,w++}n.point[p]=X,p++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(z),X.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[S]=X,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==b||P.hemiLength!==S||P.numSunShadows!==m||P.numDirectionalShadows!==v||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==F)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=F,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=_,P.rectAreaLength=b,P.hemiLength=S,P.numSunShadows=m,P.numDirectionalShadows=v,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=F,n.version=ny++)}function l(c,u){let h=0,f=0,d=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let S=c[_];if(S.isSunLight){let v=n.sun[h];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),h++}else if(S.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(S.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let v=n.rectArea[y];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Cf(i){let t=new sy(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ry(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cf(i),t.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ly=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],cy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Rf=new ye,lo=new O,Vu=new O;function uy(i,t,e){let n=new Zi,s=new ut,r=new ut,a=new Ae,o=new Oa,l=new za,c={},u=e.maxTextureSize,h={[Mn]:Ve,[Ve]:Mn,[dn]:dn},f=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let p=this.type;this.render=function(w,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===bd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let D=i.getRenderTarget(),F=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Qi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let L=p!==this.type;L&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=w.length;R<U;R++){let z=w[R],k=z.shadow;if(k===void 0){Ht("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Os){if(z.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new hn(s.x,s.y,{format:Fi,type:Sn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new ci(s.x,s.y,zn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=oi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}else z.isPointLight?(k.map=new uo(s.x),k.map.depthTexture=new Rr(s.x,On)):(k.map=new hn(s.x,s.y),k.map.depthTexture=new ci(s.x,s.y,On)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=oi,this.type===Kr?(k.map.depthTexture.compareFunction=X?Eu:Au,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);let it=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let wt=0;wt<K;wt++){let Bt=k.getCamera(wt);if(z.isPointLight){let J=k.camera,St=k.matrix,Pt=z.distance||J.far;Pt!==J.far&&(J.far=Pt,J.updateProjectionMatrix()),lo.setFromMatrixPosition(z.matrixWorld),J.position.copy(lo),Vu.copy(J.position),Vu.add(ly[wt]),J.up.copy(cy[wt]),J.lookAt(Vu),J.updateMatrixWorld(),St.makeTranslation(-lo.x,-lo.y,-lo.z),Rf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Rf,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(wt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),E.viewport(a)}n=k.getFrustum(wt),S(x,M,Bt,z,it,this.type)}k.isPointLightShadow!==!0&&this.type===Os&&_(k,M),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(D,F,P)};function _(w,x){let M=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new hn(s.x,s.y,{format:Fi,type:Sn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,d,y,null)}function b(w,x,M,D){let F=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)F=P;else if(F=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let E=F.uuid,L=x.uuid,R=c[E];R===void 0&&(R={},c[E]=R);let U=R[L];U===void 0&&(U=F.clone(),R[L]=U,x.addEventListener("dispose",v)),F=U}if(F.visible=x.visible,F.wireframe=x.wireframe,D===Os?F.side=x.shadowSide!==null?x.shadowSide:x.side:F.side=x.shadowSide!==null?x.shadowSide:h[x.side],F.alphaMap=x.alphaMap,F.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,F.map=x.map,F.clipShadows=x.clipShadows,F.clippingPlanes=x.clippingPlanes,F.clipIntersection=x.clipIntersection,F.displacementMap=x.displacementMap,F.displacementScale=x.displacementScale,F.displacementBias=x.displacementBias,F.wireframeLinewidth=x.wireframeLinewidth,F.linewidth=x.linewidth,M.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let E=i.properties.get(F);E.light=M}return F}function S(w,x,M,D,F,P){if(w.visible===!1)return;if(w.layers.test(F)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Os)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let R=t.update(w),U=w.material;if(Array.isArray(U)){let z=R.groups;for(let k=0,j=z.length;k<j;k++){let X=z[k],K=U[X.materialIndex];if(K&&K.visible){let it=b(w,K,D,P);w.onBeforeShadow(i,w,x,M,R,it,X),i.renderBufferDirect(M,null,R,it,w,X),w.onAfterShadow(i,w,x,M,R,it,X)}}}else if(U.visible){let z=b(w,U,D,P);w.onBeforeShadow(i,w,x,M,R,z,null),i.renderBufferDirect(M,null,R,z,w,null),w.onAfterShadow(i,w,x,M,R,z,null)}}let L=w.children;for(let R=0,U=L.length;R<U;R++)S(L[R],x,M,D,F,P)}function v(w){w.target.removeEventListener("dispose",v);for(let M in c){let D=c[M],F=w.target.uuid;F in D&&(D[F].dispose(),delete D[F])}}}function hy(i,t){function e(){let B=!1,nt=new Ae,$=null,gt=new Ae(0,0,0,0);return{setMask:function(lt){$!==lt&&!B&&(i.colorMask(lt,lt,lt,lt),$=lt)},setLocked:function(lt){B=lt},setClear:function(lt,ft,Ot,ie,at){at===!0&&(lt*=ie,ft*=ie,Ot*=ie),nt.set(lt,ft,Ot,ie),gt.equals(nt)===!1&&(i.clearColor(lt,ft,Ot,ie),gt.copy(nt))},reset:function(){B=!1,$=null,gt.set(-1,0,0,0)}}}function n(){let B=!1,nt=!1,$=null,gt=null,lt=null;return{setReversed:function(ft){if(nt!==ft){let Ot=t.get("EXT_clip_control");ft?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),nt=ft;let ie=lt;lt=null,this.setClear(ie)}},getReversed:function(){return nt},setTest:function(ft){ft?bt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(ft){$!==ft&&!B&&(i.depthMask(ft),$=ft)},setFunc:function(ft){if(nt&&(ft=jd[ft]),gt!==ft){switch(ft){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=ft}},setLocked:function(ft){B=ft},setClear:function(ft){lt!==ft&&(lt=ft,nt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){B=!1,$=null,gt=null,lt=null,nt=!1}}}function s(){let B=!1,nt=null,$=null,gt=null,lt=null,ft=null,Ot=null,ie=null,at=null;return{setTest:function(zt){B||(zt?bt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(zt){nt!==zt&&!B&&(i.stencilMask(zt),nt=zt)},setFunc:function(zt,te,At){($!==zt||gt!==te||lt!==At)&&(i.stencilFunc(zt,te,At),$=zt,gt=te,lt=At)},setOp:function(zt,te,At){(ft!==zt||Ot!==te||ie!==At)&&(i.stencilOp(zt,te,At),ft=zt,Ot=te,ie=At)},setLocked:function(zt){B=zt},setClear:function(zt){at!==zt&&(i.clearStencil(zt),at=zt)},reset:function(){B=!1,nt=null,$=null,gt=null,lt=null,ft=null,Ot=null,ie=null,at=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,b=null,S=null,v=null,w=null,x=null,M=new ee(0,0,0),D=0,F=!1,P=null,E=null,L=null,R=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=j>=2);let K=null,it={},wt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),J=new Ae().fromArray(wt),St=new Ae().fromArray(Bt);function Pt(B,nt,$,gt){let lt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(B,ft),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<$;Ot++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(nt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ft}let kt={};kt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(ws),Rt(!1),Mt(iu),bt(i.CULL_FACE),pt(Qi);function bt(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Gt(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Re(B,nt){return f[B]!==nt?(i.bindFramebuffer(B,nt),f[B]=nt,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Wt(B,nt){let $=m,gt=!1;if(B){$=d.get(nt),$===void 0&&($=[],d.set(nt,$));let lt=B.textures;if($.length!==lt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ot=lt.length;ft<Ot;ft++)$[ft]=i.COLOR_ATTACHMENT0+ft;$.length=lt.length,gt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,gt=!0);gt&&i.drawBuffers($)}function oe(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let ce={[Bn]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};ce[Ed]=i.MIN,ce[ja]=i.MAX;let rt={[Gs]:i.ZERO,[Qa]:i.ONE,[Td]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[Vs]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[Id]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Nd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(B,nt,$,gt,lt,ft,Ot,ie,at,zt){if(B===Qi){g===!0&&(Gt(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),B!==ks){if(B!==p||zt!==F){if((_!==Bn||v!==Bn)&&(i.blendEquation(i.FUNC_ADD),_=Bn,v=Bn),zt)switch(B){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",B);break}else switch(B){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",B);break}b=null,S=null,w=null,x=null,M.set(0,0,0),D=0,p=B,F=zt}return}lt=lt||nt,ft=ft||$,Ot=Ot||gt,(nt!==_||lt!==v)&&(i.blendEquationSeparate(ce[nt],ce[lt]),_=nt,v=lt),($!==b||gt!==S||ft!==w||Ot!==x)&&(i.blendFuncSeparate(rt[$],rt[gt],rt[ft],rt[Ot]),b=$,S=gt,w=ft,x=Ot),(ie.equals(M)===!1||at!==D)&&(i.blendColor(ie.r,ie.g,ie.b,at),M.copy(ie),D=at),p=B,F=!1}function ht(B,nt){B.side===dn?Gt(i.CULL_FACE):bt(i.CULL_FACE);let $=B.side===Ve;nt&&($=!$),Rt($),B.blending===zs&&B.transparent===!1?pt(Qi):pt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let gt=B.stencilWrite;o.setTest(gt),gt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ut(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(B){P!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),P=B)}function Mt(B){B!==Md?(bt(i.CULL_FACE),B!==E&&(B===iu?i.cullFace(i.BACK):B===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),E=B}function jt(B){B!==L&&(k&&i.lineWidth(B),L=B)}function Ut(B,nt,$){B?(bt(i.POLYGON_OFFSET_FILL),(R!==nt||U!==$)&&(R=nt,U=$,a.getReversed()&&(nt=-nt,$=-$),i.polygonOffset(nt,$))):Gt(i.POLYGON_OFFSET_FILL)}function ue(B){B?bt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function de(B){B===void 0&&(B=i.TEXTURE0+z-1),K!==B&&(i.activeTexture(B),K=B)}function ve(B,nt,$){$===void 0&&(K===null?$=i.TEXTURE0+z-1:$=K);let gt=it[$];gt===void 0&&(gt={type:void 0,texture:void 0},it[$]=gt),(gt.type!==B||gt.texture!==nt)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(B,nt||kt[B]),gt.type=B,gt.texture=nt)}function V(){let B=it[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Be(){try{i.compressedTexImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function be(){try{i.texSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function vt(){try{i.texSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function qt(){try{i.texStorage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function N(){try{i.texStorage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function A(){try{i.texImage2D(...arguments)}catch(B){Xt("WebGLState:",B)}}function W(){try{i.texImage3D(...arguments)}catch(B){Xt("WebGLState:",B)}}function ot(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function st(B,nt){h[B]!==nt&&(i.pixelStorei(B,nt),h[B]=nt)}function dt(B){J.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),J.copy(B))}function _t(B){St.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),St.copy(B))}function Q(B,nt){let $=c.get(nt);$===void 0&&($=new WeakMap,c.set(nt,$));let gt=$.get(B);gt===void 0&&(gt=i.getUniformBlockIndex(nt,B.name),i.uniformBlockBinding(nt,gt,gt),$.set(B,gt))}function et(B,nt,$){let lt=c.get(nt).get(B);l[lt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,lt,$),l[lt]=$)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,it={},f={},l={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,b=null,S=null,v=null,w=null,x=null,M=new ee(0,0,0),D=0,F=!1,P=null,E=null,L=null,R=null,U=null,J.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Gt,bindFramebuffer:Re,drawBuffers:Wt,useProgram:oe,setBlending:pt,setMaterial:ht,setFlipSided:Rt,setCullFace:Mt,setLineWidth:jt,setPolygonOffset:Ut,setScissorTest:ue,activeTexture:de,bindTexture:ve,unbindTexture:V,compressedTexImage2D:Be,compressedTexImage3D:ae,texImage2D:A,texImage3D:W,pixelStorei:st,getParameter:ot,updateUBOMapping:Q,uniformBlockBinding:et,texStorage2D:qt,texStorage3D:N,texSubImage2D:be,texSubImage3D:vt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Vt,scissor:dt,viewport:_t,reset:mt}}function dy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return g?new OffscreenCanvas(N,A):Mr("canvas")}function _(N,A,W){let ot=1,st=qt(N);if((st.width>W||st.height>W)&&(ot=W/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let dt=Math.floor(ot*st.width),_t=Math.floor(ot*st.height);f===void 0&&(f=p(dt,_t));let Q=A?p(dt,_t):f;return Q.width=dt,Q.height=_t,Q.getContext("2d").drawImage(N,0,0,dt,_t),Ht("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+_t+")."),Q}else return"data"in N&&Ht("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),N;return N}function b(N){return N.generateMipmaps}function S(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,A,W,ot,st,dt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.R16_EXT),W===i.SHORT&&_t&&(Q=_t.R16_SNORM_EXT)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),A===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RG16_EXT),W===i.SHORT&&_t&&(Q=_t.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGB16_EXT),W===i.SHORT&&_t&&(Q=_t.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),A===i.RGBA){let et=dt?_r:me.getTransfer(st);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=et===Me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGBA16_EXT),W===i.SHORT&&_t&&(Q=_t.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(N,A){let W;return N?A===null||A===On||A===es?W=i.DEPTH24_STENCIL8:A===zn?W=i.DEPTH32F_STENCIL8:A===Ws&&(W=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===On||A===es?W=i.DEPTH_COMPONENT24:A===zn?W=i.DEPTH_COMPONENT32F:A===Ws&&(W=i.DEPTH_COMPONENT16),W}function M(N,A){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==je&&N.minFilter!==ke?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function D(N){let A=new WeakRef(N);n.get(N).__ref=A,m.add(A),y.register(N,A,A)}function F(N){let A=n.get(N).__ref;A!==void 0&&(m.delete(A),y.unregister(A))}function P(N){L(N.target)}function E(N){R(N.target)}function L(N){N.removeEventListener("dispose",P),F(N),z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function R(N){N.removeEventListener("dispose",E),F(N),j(N)}function U(){for(let N of m){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):L(A))}m.clear(),h.clear()}function z(N){let A=n.get(N);if(A.__webglInit===void 0)return;let W=N.source,ot=d.get(W);if(ot){let st=ot[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&k(N),Object.keys(ot).length===0&&d.delete(W)}n.remove(N)}function k(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let W=N.source,ot=d.get(W);delete ot[A.__cacheKey],a.memory.textures--}function j(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&L(W),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let dt=0;dt<A.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(A.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=N.textures;for(let st=0,dt=ot.length;st<dt;st++){let _t=n.get(ot[st]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ot[st])}n.remove(N)}let X=0;function K(){X=0}function it(){return X}function wt(N){X=N}function Bt(){let N=X;return N>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,N}function J(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function St(N,A){let W=n.get(N);if(N.isVideoTexture&&Ue(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let ot=N.image;if(ot===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(W,N,A);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}function Pt(N,A){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){ht(W,N,A);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A)}function kt(N,A){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){ht(W,N,A);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)}function bt(N,A){let W=n.get(N);if(N.version>0&&W.__version!==N.version){Rt(W,N,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)}let Gt={[Ai]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},Re={[je]:i.NEAREST,[zd]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Wt={[Hd]:i.NEVER,[Tu]:i.ALWAYS,[Wd]:i.LESS,[Au]:i.LEQUAL,[Xd]:i.EQUAL,[Eu]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function oe(N,A){if(A.type===zn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ke||A.magFilter===nl||A.magFilter===Qr||A.magFilter===ui||A.minFilter===ke||A.minFilter===nl||A.minFilter===Qr||A.minFilter===ui)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Gt[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Gt[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Gt[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Re[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Re[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Wt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===je||A.minFilter!==Qr&&A.minFilter!==ui||A.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ce(N,A){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",P),D(A));let ot=A.source,st=d.get(ot);st===void 0&&(st={},d.set(ot,st));let dt=J(A);if(dt!==N.__cacheKey){st[dt]===void 0&&(st[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[dt].usedTimes++;let _t=st[N.__cacheKey];_t!==void 0&&(st[N.__cacheKey].usedTimes--,_t.usedTimes===0&&k(A)),N.__cacheKey=dt,N.__webglTexture=st[dt].texture}return W}function rt(N,A,W){return Math.floor(Math.floor(N/W)/A)}function pt(N,A,W,ot){let dt=N.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,W,ot,A.data);else{dt.sort((B,nt)=>B.start-nt.start);let _t=0;for(let B=1;B<dt.length;B++){let nt=dt[_t],$=dt[B],gt=nt.start+nt.count,lt=rt($.start,A.width,4),ft=rt(nt.start,A.width,4);$.start<=gt+1&&lt===ft&&rt($.start+$.count-1,A.width,4)===lt?nt.count=Math.max(nt.count,$.start+$.count-nt.start):(++_t,dt[_t]=$)}dt.length=_t+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let B=0,nt=dt.length;B<nt;B++){let $=dt[B],gt=Math.floor($.start/4),lt=Math.ceil($.count/4),ft=gt%A.width,Ot=Math.floor(gt/A.width),ie=lt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(i.TEXTURE_2D,0,ft,Ot,ie,at,W,ot,A.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ht(N,A,W){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);let st=ce(N,A),dt=A.source;e.bindTexture(ot,N.__webglTexture,i.TEXTURE0+W);let _t=n.get(dt);if(dt.version!==_t.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let at=me.getPrimaries(me.workingColorSpace),zt=A.colorSpace===di?null:me.getPrimaries(A.colorSpace),te=A.colorSpace===di||at===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let et=_(A.image,!1,s.maxTextureSize);et=Vt(A,et);let mt=r.convert(A.format,A.colorSpace),B=r.convert(A.type),nt=w(A.internalFormat,mt,B,A.normalized,A.colorSpace,A.isVideoTexture);oe(ot,A);let $,gt=A.mipmaps,lt=A.isVideoTexture!==!0,ft=_t.__version===void 0||st===!0,Ot=dt.dataReady,ie=M(A,et);if(A.isDepthTexture)nt=x(A.format===hi,A.type),ft&&(lt?e.texStorage2D(i.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,mt,B,null));else if(A.isDataTexture)if(gt.length>0){lt&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,nt,gt[0].width,gt[0].height);for(let at=0,zt=gt.length;at<zt;at++)$=gt[at],lt?Ot&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,mt,B,$.data):e.texImage2D(i.TEXTURE_2D,at,nt,$.width,$.height,0,mt,B,$.data);A.generateMipmaps=!1}else lt?(ft&&e.texStorage2D(i.TEXTURE_2D,ie,nt,et.width,et.height),Ot&&pt(A,et,mt,B)):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,mt,B,et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){lt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,nt,gt[0].width,gt[0].height,et.depth);for(let at=0,zt=gt.length;at<zt;at++)if($=gt[at],A.format!==pn)if(mt!==null)if(lt){if(Ot)if(A.layerUpdates.size>0){let te=Nu($.width,$.height,A.format,A.type);for(let At of A.layerUpdates){let Se=$.data.subarray(At*te/$.data.BYTES_PER_ELEMENT,(At+1)*te/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,At,$.width,$.height,1,mt,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,et.depth,mt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,nt,$.width,$.height,et.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,et.depth,mt,B,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,nt,$.width,$.height,et.depth,0,mt,B,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{lt&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,nt,gt[0].width,gt[0].height);for(let at=0,zt=gt.length;at<zt;at++)$=gt[at],A.format!==pn?mt!==null?lt?Ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,at,nt,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Ot&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,mt,B,$.data):e.texImage2D(i.TEXTURE_2D,at,nt,$.width,$.height,0,mt,B,$.data)}else if(A.isDataArrayTexture)if(lt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,nt,et.width,et.height,et.depth),Ot)if(A.layerUpdates.size>0){let at=Nu(et.width,et.height,A.format,A.type);for(let zt of A.layerUpdates){let te=et.data.subarray(zt*at/et.data.BYTES_PER_ELEMENT,(zt+1)*at/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,et.width,et.height,1,mt,B,te)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,B,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,mt,B,et.data);else if(A.isData3DTexture)lt?(ft&&e.texStorage3D(i.TEXTURE_3D,ie,nt,et.width,et.height,et.depth),Ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,B,et.data)):e.texImage3D(i.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,mt,B,et.data);else if(A.isFramebufferTexture){if(ft)if(lt)e.texStorage2D(i.TEXTURE_2D,ie,nt,et.width,et.height);else{let at=et.width,zt=et.height;for(let te=0;te<ie;te++)e.texImage2D(i.TEXTURE_2D,te,nt,at,zt,0,mt,B,null),at>>=1,zt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),et.parentNode!==at){at.appendChild(et),h.add(A),at.onpaint=zt=>{let te=zt.changedElements;for(let At of h)te.includes(At.image)&&(At.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let te=i.RGBA,At=i.RGBA,Se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,te,At,Se,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(lt&&ft){let at=qt(gt[0]);e.texStorage2D(i.TEXTURE_2D,ie,nt,at.width,at.height)}for(let at=0,zt=gt.length;at<zt;at++)$=gt[at],lt?Ot&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,mt,B,$):e.texImage2D(i.TEXTURE_2D,at,nt,mt,B,$);A.generateMipmaps=!1}else if(lt){if(ft){let at=qt(et);e.texStorage2D(i.TEXTURE_2D,ie,nt,at.width,at.height)}Ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,B,et)}else e.texImage2D(i.TEXTURE_2D,0,nt,mt,B,et);b(A)&&A.mipmapsAutoUpdate===!0&&S(ot),_t.__version=dt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Rt(N,A,W){if(A.image.length!==6)return;let ot=ce(N,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let dt=n.get(st);if(st.version!==dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let _t=me.getPrimaries(me.workingColorSpace),Q=A.colorSpace===di?null:me.getPrimaries(A.colorSpace),et=A.colorSpace===di||_t===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let mt=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,nt=[];for(let At=0;At<6;At++)!mt&&!B?nt[At]=_(A.image[At],!0,s.maxCubemapSize):nt[At]=B?A.image[At].image:A.image[At],nt[At]=Vt(A,nt[At]);let $=nt[0],gt=r.convert(A.format,A.colorSpace),lt=r.convert(A.type),ft=w(A.internalFormat,gt,lt,A.normalized,A.colorSpace),Ot=A.isVideoTexture!==!0,ie=dt.__version===void 0||ot===!0,at=st.dataReady,zt=M(A,$);oe(i.TEXTURE_CUBE_MAP,A);let te;if(A.isDepthTexture){if(ft=x(A.format===hi,A.type),ie)if(Ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ft,$.width,$.height,0,gt,lt,null)}else if(mt){Ot&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ft,$.width,$.height);for(let At=0;At<6;At++){te=nt[At].mipmaps;for(let Se=0;Se<te.length;Se++){let $e=te[Se];A.format!==pn?gt!==null?Ot?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,0,0,$e.width,$e.height,gt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,ft,$e.width,$e.height,0,$e.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,0,0,$e.width,$e.height,gt,lt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,ft,$e.width,$e.height,0,gt,lt,$e.data)}}}else{if(te=A.mipmaps,Ot&&ie){te.length>0&&zt++;let At=qt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ft,At.width,At.height)}for(let At=0;At<6;At++)if(B){Ot?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,nt[At].width,nt[At].height,gt,lt,nt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ft,nt[At].width,nt[At].height,0,gt,lt,nt[At].data);for(let Se=0;Se<te.length;Se++){let xi=te[Se].image[At].image;Ot?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,0,0,xi.width,xi.height,gt,lt,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,ft,xi.width,xi.height,0,gt,lt,xi.data)}}else{Ot?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,gt,lt,nt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ft,gt,lt,nt[At]);for(let Se=0;Se<te.length;Se++){let $e=te[Se];Ot?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,0,0,gt,lt,$e.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,ft,gt,lt,$e.image[At])}}}b(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),dt.__version=st.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Mt(N,A,W,ot,st,dt){let _t=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),et=w(W.internalFormat,_t,Q,W.normalized,W.colorSpace),mt=n.get(A),B=n.get(W);if(B.__renderTarget=A,!mt.__hasExternalTextures){let nt=Math.max(1,A.width>>dt),$=Math.max(1,A.height>>dt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,dt,et,nt,$,A.depth,0,_t,Q,null):e.texImage2D(st,dt,et,nt,$,0,_t,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),vt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,st,B.__webglTexture,0,be(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,st,B.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(N,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let ot=A.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,dt=x(A.stencilBuffer,st),_t=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),dt,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),dt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,N)}else{let ot=A.textures;for(let st=0;st<ot.length;st++){let dt=ot[st],_t=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),et=w(dt.internalFormat,_t,Q,dt.normalized,dt.colorSpace);vt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),et,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(N,A,W){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(A.depthTexture);st.__renderTarget=A;let dt=ot?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||dt.width!==A.width||dt.height!==A.height)&&(dt.width=A.width,dt.height=A.height,A.depthTexture.needsUpdate=!0),ot?bt(A.depthTexture,0):St(A.depthTexture,0);let _t=st.__webglTexture,Q=be(A),et=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=A.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===oi)vt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,et,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,et,_t,0);else if(A.depthTexture.format===hi)vt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,et,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,et,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(N){let A=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let ot=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=ot}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Ut(A.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?Ut(A.__webglFramebuffer[0],N,0):Ut(A.__webglFramebuffer,N,0);else if(W){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),jt(A.__webglDepthbuffer[ot],N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),jt(A.__webglDepthbuffer,N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(N,A,W){let ot=n.get(N);A!==void 0&&Mt(ot.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ue(N)}function ve(N){let A=N.texture,W=n.get(N),ot=n.get(A);N.addEventListener("dispose",E),D(N);let st=N.textures,dt=N.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,a.memory.textures++),dt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let et=0;et<A.mipmaps.length;et++)W.__webglFramebuffer[Q][et]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Q=0,et=st.length;Q<et;Q++){let mt=n.get(st[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&vt(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<st.length;Q++){let et=st[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let mt=r.convert(et.format,et.colorSpace),B=r.convert(et.type),nt=w(et.internalFormat,mt,B,et.normalized,et.colorSpace,N.isXRRenderTarget===!0),$=be(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,nt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),oe(i.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let et=0;et<A.mipmaps.length;et++)Mt(W.__webglFramebuffer[Q][et],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,et);else Mt(W.__webglFramebuffer[Q],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Q=0,et=st.length;Q<et;Q++){let mt=st[Q],B=n.get(mt),nt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,B.__webglTexture),oe(nt,mt),Mt(W.__webglFramebuffer,N,mt,i.COLOR_ATTACHMENT0+Q,nt,0),b(mt)&&S(nt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),oe(Q,A),A.mipmaps.length>0)for(let et=0;et<A.mipmaps.length;et++)Mt(W.__webglFramebuffer[et],N,A,i.COLOR_ATTACHMENT0,Q,et);else Mt(W.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,Q,0);b(A)?S(Q):A.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ue(N)}function V(N){let A=N.textures;for(let W=0,ot=A.length;W<ot;W++){let st=A[W];if(b(st)&&st.mipmapsAutoUpdate===!0){let dt=v(N),_t=n.get(st).__webglTexture;e.bindTexture(dt,_t),S(dt),e.unbindTexture()}}}let Be=[];function ae(N){if(N.samples>0){if(vt(N)===!1){let A=N.textures,W=N.width,ot=N.height,st=i.COLOR_BUFFER_BIT,dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(N),Q=A.length>1;if(Q)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);let B=n.get(A[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,W,ot,0,0,W,ot,st,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Be.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);let B=n.get(A[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function be(N){return Math.min(s.maxSamples,N.samples)}function vt(N){let A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ue(N){let A=a.render.frame;u.get(N)!==A&&(u.set(N,A),N.update())}function Vt(N,A){let W=N.colorSpace,ot=N.format,st=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==vr&&W!==di&&(me.getTransfer(W)===Me?(ot!==pn||st!==fn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",W)),A}function qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=K,this.getTextureUnits=it,this.setTextureUnits=wt,this.setTexture2D=St,this.setTexture2DArray=Pt,this.setTexture3D=kt,this.setTextureCube=bt,this.rebindTextures=de,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=vt,this.dispose=U}function fy(i,t){function e(n,s=di){let r,a=me.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===vu)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===Su)return i.RGB;if(n===pn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===bu)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===ul||n===hl||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===so||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Al||n===El||n===Tl||n===Cl||n===Rl||n===Pl||n===Il||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Bl||n===ro||n===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Wn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new $u,p={},_=e.getContextAttributes(),b=null,S=null,v=[],w=[],x=new ut,M=null,D=null,F=new cn;F.viewport=new Ae;let P=new cn;P.viewport=new Ae;let E=[F,P],L=new Ja,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let St=v[J];return St===void 0&&(St=new Cs,v[J]=St),St.getTargetRaySpace()},this.getControllerGrip=function(J){let St=v[J];return St===void 0&&(St=new Cs,v[J]=St),St.getGripSpace()},this.getHand=function(J){let St=v[J];return St===void 0&&(St=new Cs,v[J]=St),St.getHandSpace()};function z(J){let St=w.indexOf(J.inputSource);if(St===-1)return;let Pt=v[St];Pt!==void 0&&(Pt.update(J.inputSource,J.frame,c||a),Pt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let J=0;J<v.length;J++){let St=w[J];St!==null&&(w[J]=null,v[J].disconnect(St))}R=null,U=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(b),d=null,f=null,h=null,s=null,S=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,kt=null,bt=null;_.depth&&(bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=_.stencil?hi:oi,kt=_.stencil?es:On);let Gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new hn(f.textureWidth,f.textureHeight,{format:pn,type:fn,depthTexture:new ci(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new hn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(J){for(let St=0;St<J.removed.length;St++){let Pt=J.removed[St],kt=w.indexOf(Pt);kt>=0&&(w[kt]=null,v[kt].disconnect(Pt))}for(let St=0;St<J.added.length;St++){let Pt=J.added[St],kt=w.indexOf(Pt);if(kt===-1){for(let Gt=0;Gt<v.length;Gt++)if(Gt>=w.length){w.push(Pt),kt=Gt;break}else if(w[Gt]===null){w[Gt]=Pt,kt=Gt;break}if(kt===-1)break}let bt=v[kt];bt&&bt.connect(Pt)}}function X(J,St){St===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(St.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let St=J.near,Pt=J.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),L.near=P.near=F.near=St,L.far=P.far=F.far=Pt,(R!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,U=L.far),L.layers.mask=J.layers.mask|6,F.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let kt=J.parent,bt=L.cameras;X(L,kt);for(let Gt=0;Gt<bt.length;Gt++)X(bt[Gt],kt);L.projectionMatrix.copy(F.projectionMatrix),L.projectionMatrixInverse.copy(F.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),K(J,L,kt)};function K(J,St,Pt){Pt===null?J.matrix.copy(St.matrixWorld):(J.matrix.copy(Pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(St.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(St.projectionMatrix),J.projectionMatrixInverse.copy(St.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let it=null;function wt(J,St){if(u=St.getViewerPose(c||a),m=St,u!==null){let Pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let kt=!1;Pt.length!==L.cameras.length&&(L.cameras.length=0,kt=!0);for(let Wt=0;Wt<Pt.length;Wt++){let oe=Pt[Wt],ce=null;if(d!==null)ce=d.getViewport(oe);else{let pt=h.getViewSubImage(f,oe);ce=pt.viewport,Wt===0&&(t.setRenderTargetTextures(S,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(S))}let rt=E[Wt];rt===void 0&&(rt=new cn,rt.layers.enable(Wt),rt.viewport=new Ae,E[Wt]=rt),rt.matrix.fromArray(oe.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(oe.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ce.x,ce.y,ce.width,ce.height),Wt===0&&(L.matrix.copy(rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),kt===!0&&L.cameras.push(rt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Wt=h.getDepthInformation(Pt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let Wt=0;Wt<Pt.length;Wt++){let oe=Pt[Wt].camera;if(oe){let ce=p[oe];ce||(ce=new Pr,p[oe]=ce);let rt=h.getCameraImage(oe);ce.sourceTexture=rt}}}}for(let Pt=0;Pt<v.length;Pt++){let kt=w[Pt],bt=v[Pt];kt!==null&&bt!==void 0&&bt.update(kt,St,c||a)}it&&it(J,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let Bt=new Pf;Bt.setAnimationLoop(wt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},gy=new ye,kf=new Zt;kf.set(-1,0,0,0,1,0,0,0,1);function xy(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Fu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ve&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ve&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vy(i,t,e,n){let s={},r={};function a(_,b){let S=b.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,b){let S=s[_.id];S===void 0&&(m(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let v=b.program;n.updateUBOMapping(_,v);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let b=i.createBuffer(),S=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,v),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],S=_.uniforms,v=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,x=S.length;w<x;w++){let M=S[w];if(Array.isArray(M))for(let D=0,F=M.length;D<F;D++)u(M[D],w,D,v);else u(M,w,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,S,v){if(f(_,b,S,v)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let F=x[D],P=y(F,!0);h(F,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function h(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function f(_,b,S,v){let w=_.value,x=b+"_"+S;if(Array.isArray(w)){v[x]===void 0&&(v[x]=[]);let M=v[x],D=!1;for(let F=0;F<w.length;F++)d(w[F],M,F)===!0&&(D=!0);return D}return d(w,v,x)}function d(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let v=b[S];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function m(_){let b=_.uniforms,S=0,v=16;for(let x=0,M=b.length;x<M;x++){let D=Array.isArray(b[x])?b[x]:[b[x]];for(let F=0,P=D.length;F<P;F++){let E=D[F],L=Array.isArray(E.value)?E.value:[E.value],R=Array.isArray(b[x])||Array.isArray(E.value),U=S;for(let k=0,j=L.length;k<j;k++){let X=L[k],K=y(X,R),it=S%v,wt=it%K.boundary,Bt=it+wt;S+=wt,Bt!==0&&v-Bt<K.storage&&(S+=v-Bt),k===0&&(U=S),S+=K.storage}let z=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new z((S-U)/Float32Array.BYTES_PER_ELEMENT),E.__offset=U}}let w=S%v;return w>0&&(S+=v-w),_.__size=S,_.__cache={},this}function y(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function yy(){return Zn===null&&(Zn=new Ci(_y,16,16,Fi,Sn),Zn.name="DFG_LUT",Zn.minFilter=ke,Zn.magFilter=ke,Zn.wrapS=Hn,Zn.wrapT=Hn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Vl=class{constructor(t={}){let{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,g=new Set([ll,al,ol]),p=new Set([fn,On,Ws,es,sl,rl]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},v=null,w=null,x=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,P=!1,E=null,L=null,R=null,U=null;this._outputColorSpace=vn;let z=0,k=0,j=null,X=-1,K=null,it=new Ae,wt=new Ae,Bt=null,J=new ee(0),St=0,Pt=e.width,kt=e.height,bt=1,Gt=null,Re=null,Wt=new Ae(0,0,Pt,kt),oe=new Ae(0,0,Pt,kt),ce=!1,rt=new Zi,pt=new Ea,ht=!1,Rt=!1,Mt=new ye,jt=new O,Ut=new Ae,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ve(){return j===null?bt:1}let V=n;function Be(C,G){return e.getContext(C,G)}let ae,be,vt,Ue,Vt,qt,N,A,W,ot,st,dt,_t,Q,et,mt,B,nt,$,gt,lt,ft,Ot;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",At,!1),V===null){let G="webgl2";if(V=Be(G,C),V===null)throw Be(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(C){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Xt("WebGLRenderer: "+C.message),C}function ie(){ae=new Iv(V),ae.init(),lt=new fy(V,ae),be=new yv(V,ae,t,lt),vt=new hy(V,ae),be.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),L=V.createFramebuffer(),R=V.createFramebuffer(),U=V.createFramebuffer(),Ue=new Dv(V),Vt=new K_,qt=new dy(V,ae,vt,Vt,be,lt,Ue),N=new Pv(F),A=new U0(V),ft=new vv(V,A),W=new Fv(V,A,Ue,ft),ot=new Uv(V,W,A,ft,Ue),nt=new Nv(V,be,qt),et=new Mv(Vt),st=new J_(F,N,ae,be,ft,et),dt=new xy(F,Vt),_t=new Q_,Q=new ry(ae),B=new xv(F,N,vt,ot,m,l),mt=new uy(F,ot,be),Ot=new vy(V,Ue,be,vt),$=new _v(V,ae,Ue),gt=new Lv(V,ae,Ue),Ue.programs=st.programs,F.capabilities=be,F.extensions=ae,F.properties=Vt,F.renderLists=_t,F.shadowMap=mt,F.state=vt,F.info=Ue}y!==fn&&(D=new Ov(y,e.width,e.height,o,s,r));let at=new Ju(F,V);this.xr=at,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(C){C!==void 0&&(bt=C,this.setSize(Pt,kt,!1))},this.getSize=function(C){return C.set(Pt,kt)},this.setSize=function(C,G,Z=!0){if(at.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=C,kt=G,e.width=Math.floor(C*bt),e.height=Math.floor(G*bt),Z===!0&&(e.style.width=C+"px",e.style.height=G+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(Pt*bt,kt*bt).floor()},this.setDrawingBufferSize=function(C,G,Z){Pt=C,kt=G,bt=Z,e.width=Math.floor(C*Z),e.height=Math.floor(G*Z),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(y===fn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(it)},this.getViewport=function(C){return C.copy(Wt)},this.setViewport=function(C,G,Z,H){C.isVector4?Wt.set(C.x,C.y,C.z,C.w):Wt.set(C,G,Z,H),vt.viewport(it.copy(Wt).multiplyScalar(ve()).round())},this.getScissor=function(C){return C.copy(oe)},this.setScissor=function(C,G,Z,H){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,G,Z,H),vt.scissor(wt.copy(oe).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){vt.setScissorTest(ce=C)},this.setOpaqueSort=function(C){Gt=C},this.setTransparentSort=function(C){Re=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,Z=!0){let H=0;if(C){let q=!1;if(j!==null){let yt=j.texture.format;q=g.has(yt)}if(q){let yt=j.texture.type,It=p.has(yt),xt=B.getClearColor(),Tt=B.getClearAlpha(),Nt=xt.r,$t=xt.g,fe=xt.b;It?(_[0]=Nt,_[1]=$t,_[2]=fe,_[3]=Tt,V.clearBufferuiv(V.COLOR,0,_)):(b[0]=Nt,b[1]=$t,b[2]=fe,b[3]=Tt,V.clearBufferiv(V.COLOR,0,b))}else H|=V.COLOR_BUFFER_BIT}G&&(H|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&V.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),E=C},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",At,!1),B.dispose(),_t.dispose(),Q.dispose(),qt.dispose(),Vt.dispose(),N.dispose(),ot.dispose(),W.dispose(),ft.dispose(),Ot.dispose(),st.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ph),at.removeEventListener("sessionend",Ih),zi.stop()};function zt(C){C.preventDefault(),Ru("WebGLRenderer: Context Lost."),P=!0}function te(){Ru("WebGLRenderer: Context Restored."),P=!1;let C=Ue.autoReset,G=mt.enabled,Z=mt.autoUpdate,H=mt.needsUpdate,q=mt.type;ie(),Ue.autoReset=C,mt.enabled=G,mt.autoUpdate=Z,mt.needsUpdate=H,mt.type=q}function At(C){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Se(C){let G=C.target;G.removeEventListener("dispose",Se),$e(G)}function $e(C){xi(C),Vt.remove(C)}function xi(C){let G=Vt.get(C).programs;G!==void 0&&(G.forEach(function(Z){st.releaseProgram(Z)}),C.isShaderMaterial&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,Z,H,q,yt){G===null&&(G=ue);let It=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=mm(C,G,Z,H,q);vt.setMaterial(H,It);let Tt=Z.index,Nt=1;if(H.wireframe===!0){if(Tt=W.getWireframeAttribute(Z),Tt===void 0)return;Nt=2}let $t=Z.drawRange,fe=Z.attributes.position,Lt=$t.start*Nt,pe=($t.start+$t.count)*Nt;yt!==null&&(Lt=Math.max(Lt,yt.start*Nt),pe=Math.min(pe,(yt.start+yt.count)*Nt)),Tt!==null?(Lt=Math.max(Lt,0),pe=Math.min(pe,Tt.count)):fe!=null&&(Lt=Math.max(Lt,0),pe=Math.min(pe,fe.count));let Oe=pe-Lt;if(Oe<0||Oe===1/0)return;ft.setup(q,H,xt,Z,Tt);let Ce,we=$;if(Tt!==null&&(Ce=A.get(Tt),we=gt,we.setIndex(Ce)),q.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*ve()),we.setMode(V.LINES)):we.setMode(V.TRIANGLES);else if(q.isLine){let en=H.linewidth;en===void 0&&(en=1),vt.setLineWidth(en*ve()),q.isLineSegments?we.setMode(V.LINES):q.isLineLoop?we.setMode(V.LINE_LOOP):we.setMode(V.LINE_STRIP)}else q.isPoints?we.setMode(V.POINTS):q.isSprite&&we.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))we.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let en=q._multiDrawStarts,Dt=q._multiDrawCounts,ln=q._multiDrawCount,_e=Tt?A.get(Tt).bytesPerElement:1,ki=Vt.get(H).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)ki.setValue(V,"_gl_DrawID",nn),we.render(en[nn]/_e,Dt[nn])}else if(q.isInstancedMesh)we.renderInstances(Lt,Oe,q.count);else if(Z.isInstancedBufferGeometry){let en=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,en);we.renderInstances(Lt,Oe,Dt)}else we.render(Lt,Oe)};function Rh(C,G,Z,H){E!==null&&C.isNodeMaterial&&E.setObject(H,C),ht===!0&&et.setState(C,Z,!1),C.transparent===!0&&C.side===dn&&C.forceSinglePass===!1?(C.side=Ve,C.needsUpdate=!0,ar(C,G,H),C.side=Mn,C.needsUpdate=!0,ar(C,G,H),C.side=dn):ar(C,G,H)}this.compile=function(C,G,Z=null){Z===null&&(Z=C),E!==null&&E.renderStart(C,G,Z),w=Q.get(Z),w.init(G),M.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),C!==Z&&C.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),E!==null&&E.updateLights(w.state.lightsArray),Rt=this.localClippingEnabled,ht=et.init(this.clippingPlanes,Rt),ht===!0&&et.setGlobalState(this.clippingPlanes,G),E!==null&&mt.render(w.state.shadowsArray,Z,G);let H=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let xt=yt[It];Rh(xt,Z,G,q),H.add(xt)}else Rh(yt,Z,G,q),H.add(yt)}),w=M.pop(),E!==null&&E.renderEnd(),H},this.compileAsync=function(C,G,Z=null){let H=this.compile(C,G,Z);return new Promise(q=>{function yt(){if(H.forEach(function(It){let Tt=Vt.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&H.delete(It)}),H.size===0){q(C);return}setTimeout(yt,10)}ae.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let vc=null;function fm(C){vc&&vc(C)}function Ph(){zi.stop()}function Ih(){zi.start()}let zi=new Pf;zi.setAnimationLoop(fm),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(C){vc=C,at.setAnimationLoop(C),C===null?zi.stop():zi.start()},at.addEventListener("sessionstart",Ph),at.addEventListener("sessionend",Ih),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;E!==null&&E.renderStart(C,G);let Z=at.enabled===!0&&at.isPresenting===!0,H=D!==null&&(j===null||Z)&&D.begin(F,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(G),G=at.getCamera()),C.isScene===!0&&C.onBeforeRender(F,C,G,j),w=Q.get(C,M.length),w.init(G),w.state.textureUnits=qt.getTextureUnits(),M.push(w),Mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pt.setFromArrayCamera(G):rt.setFromProjectionMatrix(Mt,Cn,G.reversedDepth),Rt=this.localClippingEnabled,ht=et.init(this.clippingPlanes,Rt),v=_t.get(C,x.length),v.init(),x.push(v),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let It=F.xr.getDepthSensingMesh();It!==null&&_c(It,G,-1/0,F.sortObjects)}_c(C,G,0,F.sortObjects),v.finish(),E!==null&&E.updateLights(w.state.lightsArray),F.sortObjects===!0&&v.sort(Gt,Re),de=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,de&&B.addToRenderList(v,C),this.info.autoReset===!0&&this.info.reset(),ht===!0&&et.beginShadows();let q=w.state.shadowsArray;if(mt.render(q,C,G),ht===!0&&et.endShadows(),(H&&D.hasRenderPass())===!1){let It=v.opaque,xt=v.transmissive;if(w.setupLights(),G.isArrayCamera){let Tt=G.cameras;if(xt.length>0)for(let Nt=0,$t=Tt.length;Nt<$t;Nt++){let fe=Tt[Nt];Lh(It,xt,C,fe)}de&&B.render(C);for(let Nt=0,$t=Tt.length;Nt<$t;Nt++){let fe=Tt[Nt];Fh(v,C,fe,fe.viewport)}}else xt.length>0&&Lh(It,xt,C,G),de&&B.render(C),Fh(v,C,G)}j!==null&&k===0&&(qt.updateMultisampleRenderTarget(j),qt.updateRenderTargetMipmap(j)),H&&D.end(F),C.isScene===!0&&C.onAfterRender(F,C,G),ft.resetDefaultState(),X=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],qt.setTextureUnits(w.state.textureUnits),ht===!0&&et.setGlobalState(F.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,E!==null&&E.renderEnd()};function _c(C,G,Z,H){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let It=G.isArrayCamera?pt:rt;if(!C.frustumCulled||C.intersectsFrustum(It)){H&&Ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Mt);let xt=ot.update(C),Tt=C.material;Tt.visible&&v.push(C,xt,Tt,Z,Ut.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let It=G.isArrayCamera?pt:rt;if(!C.frustumCulled||C.intersectsFrustum(It)){let xt=ot.update(C),Tt=C.material;if(H&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ut.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ut.copy(xt.boundingSphere.center)),Ut.applyMatrix4(C.matrixWorld).applyMatrix4(Mt)),Array.isArray(Tt)){let Nt=xt.groups;for(let $t=0,fe=Nt.length;$t<fe;$t++){let Lt=Nt[$t],pe=Tt[Lt.materialIndex];pe&&pe.visible&&v.push(C,xt,pe,Z,Ut.z,Lt,G)}}else Tt.visible&&v.push(C,xt,Tt,Z,Ut.z,null,G)}}}let yt=C.children;for(let It=0,xt=yt.length;It<xt;It++)_c(yt[It],G,Z,H)}function Fh(C,G,Z,H){let{opaque:q,transmissive:yt,transparent:It}=C;w.setupLightsView(Z),ht===!0&&et.setGlobalState(F.clippingPlanes,Z),H&&vt.viewport(it.copy(H)),q.length>0&&Bo(q,G,Z),yt.length>0&&Bo(yt,G,Z),It.length>0&&Bo(It,G,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Lh(C,G,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Lt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new hn(1,1,{generateMipmaps:!0,type:Lt?Sn:fn,minFilter:ui,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let yt=w.state.transmissionRenderTarget[H.id],It=H.viewport||it;yt.setSize(It.z*F.transmissionResolutionScale,It.w*F.transmissionResolutionScale);let xt=F.getRenderTarget(),Tt=F.getActiveCubeFace(),Nt=F.getActiveMipmapLevel();F.setRenderTarget(yt),F.getClearColor(J),St=F.getClearAlpha(),St<1&&F.setClearColor(16777215,.5),F.clear(),de&&B.render(Z);let $t=F.toneMapping;F.toneMapping=Yn;let fe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),ht===!0&&et.setGlobalState(F.clippingPlanes,H),Bo(C,Z,H),qt.updateMultisampleRenderTarget(yt),qt.updateRenderTargetMipmap(yt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let pe=0,Oe=G.length;pe<Oe;pe++){let Ce=G[pe],{object:we,geometry:en,material:Dt,group:ln}=Ce;if(Dt.side===dn&&we.layers.test(H.layers)){let _e=Dt.side;Dt.side=Ve,Dt.needsUpdate=!0,Dh(we,Z,H,en,Dt,ln),Dt.side=_e,Dt.needsUpdate=!0,Lt=!0}}Lt===!0&&(qt.updateMultisampleRenderTarget(yt),qt.updateRenderTargetMipmap(yt))}F.setRenderTarget(xt,Tt,Nt),F.setClearColor(J,St),fe!==void 0&&(H.viewport=fe),F.toneMapping=$t}function Bo(C,G,Z){let H=G.isScene===!0?G.overrideMaterial:null;for(let q=0,yt=C.length;q<yt;q++){let It=C[q],{object:xt,geometry:Tt,group:Nt}=It,$t=It.material;$t.allowOverride===!0&&H!==null&&($t=H),xt.layers.test(Z.layers)&&Dh(xt,G,Z,Tt,$t,Nt)}}function Dh(C,G,Z,H,q,yt){E!==null&&q.isNodeMaterial&&E.setObject(C,q),C.onBeforeRender(F,G,Z,H,q,yt),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(F,G,Z,H,C,yt),q.transparent===!0&&q.side===dn&&q.forceSinglePass===!1?(q.side=Ve,q.needsUpdate=!0,F.renderBufferDirect(Z,G,H,q,C,yt),q.side=Mn,q.needsUpdate=!0,F.renderBufferDirect(Z,G,H,q,C,yt),q.side=dn):F.renderBufferDirect(Z,G,H,q,C,yt),C.onAfterRender(F,G,Z,H,q,yt)}function Nh(C){let G=0;for(let Z of C)Z.texture!==null&&G++;return G}function ar(C,G,Z){G.isScene!==!0&&(G=ue);let H=Vt.get(C),q=w.state.lights,yt=w.state.shadowsArray,It=q.state.version,xt=st.getParameters(C,q.state,yt,G,Z,w.state.lightProbeGridArray),Tt=st.getProgramCacheKey(xt),Nt=H.programs;H.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,H.fog=G.fog;let $t=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;H.envMap=N.get(C.envMap||H.environment,$t),H.envMapRotation=H.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Nt===void 0&&(C.addEventListener("dispose",Se),Nt=new Map,H.programs=Nt,H.programVariants=new Map);let fe=Nt.get(Tt);if(fe!==void 0){if(H.currentProgram===fe&&H.lightsStateVersion===It)return Bh(C,xt),fe}else xt.uniforms=st.getUniforms(C),E!==null&&C.isNodeMaterial&&E.build(C,Z,xt),C.onBeforeCompile(xt,F),fe=st.acquireProgram(xt,Tt),Nt.set(Tt,fe),H.uniforms=xt.uniforms;let Lt=H.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=et.uniform),Bh(C,xt),H.needsLights=xm(C),H.lightsStateVersion=It,H.needsLights&&(Lt.ambientLightColor.value=q.state.ambient,Lt.lightProbe.value=q.state.probe,Lt.sunLights.value=q.state.sun,Lt.sunLightShadows.value=q.state.sunShadow,Lt.directionalLights.value=q.state.directional,Lt.directionalLightShadows.value=q.state.directionalShadow,Lt.spotLights.value=q.state.spot,Lt.spotLightShadows.value=q.state.spotShadow,Lt.rectAreaLights.value=q.state.rectArea,Lt.ltc_1.value=q.state.rectAreaLTC1,Lt.ltc_2.value=q.state.rectAreaLTC2,Lt.pointLights.value=q.state.point,Lt.pointLightShadows.value=q.state.pointShadow,Lt.hemisphereLights.value=q.state.hemi,Lt.sunShadowMatrix.value=q.state.sunShadowMatrix,Lt.sunShadowCascade.value=q.state.sunShadowCascade,Lt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Lt.spotLightMatrix.value=q.state.spotLightMatrix,Lt.spotLightMap.value=q.state.spotLightMap,Lt.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Nh(w.state.lightProbeGridArray),H.currentProgram=fe,H.uniformsList=null,fe}function pm(C,G,Z,H,q){let yt=Vt.get(C),It=yt.currentProgram.id+","+H+","+q,xt=yt.programVariants.get(It);return xt===void 0?(xt=ar(C,G,Z),yt.programVariants.set(It,xt)):(yt.currentProgram=xt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=q),xt}function Uh(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=qs.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Bh(C,G){let Z=Vt.get(C);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function mm(C,G,Z,H,q){G.isScene!==!0&&(G=ue),qt.resetTextureUnits();let yt=G.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?G.environment:null,xt=j===null?F.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:me.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Nt=N.get(H.envMap||It,Tt),$t=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,fe=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Z.morphAttributes.position,pe=!!Z.morphAttributes.normal,Oe=!!Z.morphAttributes.color,Ce=Yn;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=F.toneMapping);let we=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,en=we!==void 0?we.length:0,Dt=Vt.get(H),ln=w.state.lights;if(ht===!0&&(Rt===!0||C!==K)){let Le=C===K&&H.id===X;et.setState(H,C,Le)}let _e=!1,ki=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==ln.state.version||q.isBatchedMesh&&Dt.batching===!1||!q.isBatchedMesh&&Dt.batching===!0||q.isBatchedMesh&&Dt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Dt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Dt.instancing===!1||!q.isInstancedMesh&&Dt.instancing===!0||q.isSkinnedMesh&&Dt.skinning===!1||!q.isSkinnedMesh&&Dt.skinning===!0||q.isInstancedMesh&&Dt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Dt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Dt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Dt.instancingMorph===!1&&q.morphTexture!==null||Dt.envMap!==Nt||H.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==et.numPlanes||Dt.numIntersection!==et.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==fe||Dt.morphTargets!==Lt||Dt.morphNormals!==pe||Dt.morphColors!==Oe||Dt.morphTargetsCount!==en||Dt.numLightProbeGrids!==Nh(w.state.lightProbeGridArray)?_e=!0:(Dt.outputColorSpace!==xt||Dt.toneMapping!==Ce)&&(ki=!0):(_e=!0,Dt.__version=H.version);let nn=Dt.currentProgram;(_e===!0||ki===!0)&&(nn=ki===!0?pm(H,G,q,xt,Ce):ar(H,G,q),E&&H.isNodeMaterial&&E.onUpdateProgram(H,nn,Dt));let Oo=!1,vi=!1,Gi=!1,xe=nn.getUniforms(),tn=Dt.uniforms;if(vt.useProgram(nn.program)&&(Oo=!0,vi=!0,Gi=!0),H.id!==X&&(X=H.id,vi=!0),Oo||K!==C){vt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xe.setValue(V,"projectionMatrix",C.projectionMatrix),xe.setValue(V,"viewMatrix",C.matrixWorldInverse);let Je=xe.map.cameraPosition;Je!==void 0&&Je.setValue(V,jt.setFromMatrixPosition(C.matrixWorld)),be.logarithmicDepthBuffer&&xe.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xe.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,vi=!0,Gi=!0)}if(Dt.needsLights&&(ln.state.sunShadowMap.length>0&&xe.setValue(V,"sunShadowMap",ln.state.sunShadowMap,qt),ln.state.directionalShadowMap.length>0&&xe.setValue(V,"directionalShadowMap",ln.state.directionalShadowMap,qt),ln.state.spotShadowMap.length>0&&xe.setValue(V,"spotShadowMap",ln.state.spotShadowMap,qt),ln.state.pointShadowMap.length>0&&xe.setValue(V,"pointShadowMap",ln.state.pointShadowMap,qt)),q.isSkinnedMesh){xe.setOptional(V,q,"bindMatrix"),xe.setOptional(V,q,"bindMatrixInverse");let Le=q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),xe.setValue(V,"boneTexture",Le.boneTexture,qt))}q.isBatchedMesh&&(xe.setOptional(V,q,"batchingTexture"),xe.setValue(V,"batchingTexture",q._matricesTexture,qt),xe.setOptional(V,q,"batchingIdTexture"),xe.setValue(V,"batchingIdTexture",q._indirectTexture,qt),xe.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&xe.setValue(V,"batchingColorTexture",q._colorsTexture,qt));let Fn=Z.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&nt.update(q,Z,nn),(vi||Dt.receiveShadow!==q.receiveShadow)&&(Dt.receiveShadow=q.receiveShadow,xe.setValue(V,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&G.environment!==null&&(tn.envMapIntensity.value=G.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=yy()),vi){if(xe.setValue(V,"toneMappingExposure",F.toneMappingExposure),Dt.needsLights&&gm(tn,Gi),yt&&H.fog===!0&&dt.refreshFogUniforms(tn,yt),dt.refreshMaterialUniforms(tn,H,bt,kt,w.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Le=S,Je=0;for(let Qn of w.state.lightProbeGridArray)Qn.texture!==null&&(Le.textures[Je]=Qn.texture,Le.min[Je]=Qn.boundingBox.min,Le.max[Je]=Qn.boundingBox.max,Le.resolution[Je]=Qn.resolution,Je++);for(let Qn in Le)Le[Qn].length=Je;tn.probesSH.value=Le.textures,tn.probesMin.value=Le.min,tn.probesMax.value=Le.max,tn.probesResolution.value=Le.resolution}qs.upload(V,Uh(Dt),tn,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qs.upload(V,Uh(Dt),tn,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xe.setValue(V,"center",q.center),xe.setValue(V,"modelViewMatrix",q.modelViewMatrix),xe.setValue(V,"normalMatrix",q.normalMatrix),xe.setValue(V,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Le=H.uniformsGroups;for(let Je=0,Qn=Le.length;Je<Qn;Je++){let zh=Le[Je];Ot.update(zh,nn),Ot.bind(zh,nn)}}return nn}function gm(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function xm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,G,Z){let H=Vt.get(C);H.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(C.texture).__webglTexture=G,Vt.get(C.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let Z=Vt.get(C);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,Z=0){j=C,z=G,k=Z;let H=null,q=!1,yt=!1;if(C){let xt=Vt.get(C);if(xt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(V.FRAMEBUFFER,xt.__webglFramebuffer),it.copy(C.viewport),wt.copy(C.scissor),Bt=C.scissorTest,vt.viewport(it),vt.scissor(wt),vt.setScissorTest(Bt),X=-1;return}else if(xt.__webglFramebuffer===void 0)qt.setupRenderTarget(C);else if(xt.__hasExternalTextures)qt.rebindTextures(C,Vt.get(C.texture).__webglTexture,Vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $t=C.depthTexture;if(xt.__boundDepthTexture!==$t){if($t!==null&&Vt.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(C)}}let Tt=C.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);let Nt=Vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Nt[G])?H=Nt[G][Z]:H=Nt[G],q=!0):C.samples>0&&qt.useMultisampledRTT(C)===!1?H=Vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[Z]:H=Nt,it.copy(C.viewport),wt.copy(C.scissor),Bt=C.scissorTest}else it.copy(Wt).multiplyScalar(bt).floor(),wt.copy(oe).multiplyScalar(bt).floor(),Bt=ce;if(Z!==0&&(H=L),vt.bindFramebuffer(V.FRAMEBUFFER,H)&&vt.drawBuffers(C,H),vt.viewport(it),vt.scissor(wt),vt.setScissorTest(Bt),q){let xt=Vt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,xt.__webglTexture,Z)}else if(yt){let xt=G;for(let Tt=0;Tt<C.textures.length;Tt++){let Nt=Vt.get(C.textures[Tt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Tt,Nt.__webglTexture,Z,xt)}}else if(C!==null&&Z!==0){let xt=Vt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,Z)}X=-1};function Oh(C){let G=Vt.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=be.textureFormatReadable(C.format),G.__typeReadable=be.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,Z,H,q,yt,It,xt=0){if(!(C&&C.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){vt.bindFramebuffer(V.FRAMEBUFFER,Tt);try{let Nt=C.textures[xt],$t=Nt.format,fe=Nt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let Lt=Oh(Nt);if(Lt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-H&&Z>=0&&Z<=C.height-q&&V.readPixels(G,Z,H,q,lt.convert($t),lt.convert(fe),yt)}finally{let Nt=j!==null?Vt.get(j).__webglFramebuffer:null;vt.bindFramebuffer(V.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,G,Z,H,q,yt,It,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(G>=0&&G<=C.width-H&&Z>=0&&Z<=C.height-q){vt.bindFramebuffer(V.FRAMEBUFFER,Tt);let Nt=C.textures[xt],$t=Nt.format,fe=Nt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let Lt=Oh(Nt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,pe),V.bufferData(V.PIXEL_PACK_BUFFER,yt.byteLength,V.STREAM_READ),V.readPixels(G,Z,H,q,lt.convert($t),lt.convert(fe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Oe=j!==null?Vt.get(j).__webglFramebuffer:null;vt.bindFramebuffer(V.FRAMEBUFFER,Oe);let Ce=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Kd(V,Ce,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,pe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,yt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(pe),V.deleteSync(Ce),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,Z=0){let H=Math.pow(2,-Z),q=Math.floor(C.image.width*H),yt=Math.floor(C.image.height*H),It=G!==null?G.x:0,xt=G!==null?G.y:0;qt.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,It,xt,q,yt),vt.unbindTexture()},this.copyTextureToTexture=function(C,G,Z=null,H=null,q=0,yt=0){let It,xt,Tt,Nt,$t,fe,Lt,pe,Oe,Ce=C.isCompressedTexture?C.mipmaps[yt]:C.image;if(Z!==null)It=Z.max.x-Z.min.x,xt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,$t=Z.min.y,fe=Z.isBox3?Z.min.z:0;else{let xe=Math.pow(2,-q);It=Math.floor(Ce.width*xe),xt=Math.floor(Ce.height*xe),C.isDataArrayTexture?Tt=Ce.depth:C.isData3DTexture?Tt=Math.floor(Ce.depth*xe):Tt=1,Nt=0,$t=0,fe=0}H!==null?(Lt=H.x,pe=H.y,Oe=H.z):(Lt=0,pe=0,Oe=0);let we=lt.convert(G.format),en=lt.convert(G.type),Dt;G.isData3DTexture?(qt.setTexture3D(G,0),Dt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qt.setTexture2DArray(G,0),Dt=V.TEXTURE_2D_ARRAY):(qt.setTexture2D(G,0),Dt=V.TEXTURE_2D),vt.activeTexture(V.TEXTURE0),vt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),vt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),vt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let ln=vt.getParameter(V.UNPACK_ROW_LENGTH),_e=vt.getParameter(V.UNPACK_IMAGE_HEIGHT),ki=vt.getParameter(V.UNPACK_SKIP_PIXELS),nn=vt.getParameter(V.UNPACK_SKIP_ROWS),Oo=vt.getParameter(V.UNPACK_SKIP_IMAGES);vt.pixelStorei(V.UNPACK_ROW_LENGTH,Ce.width),vt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce.height),vt.pixelStorei(V.UNPACK_SKIP_PIXELS,Nt),vt.pixelStorei(V.UNPACK_SKIP_ROWS,$t),vt.pixelStorei(V.UNPACK_SKIP_IMAGES,fe);let vi=C.isDataArrayTexture||C.isData3DTexture,Gi=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let xe=Vt.get(C),tn=Vt.get(G),Fn=Vt.get(xe.__renderTarget),Le=Vt.get(tn.__renderTarget);vt.bindFramebuffer(V.READ_FRAMEBUFFER,Fn.__webglFramebuffer),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Je=0;Je<Tt;Je++)vi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vt.get(C).__webglTexture,q,fe+Je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vt.get(G).__webglTexture,yt,Oe+Je)),V.blitFramebuffer(Nt,$t,Nt+It,$t+xt,Lt,pe,Lt+It,pe+xt,V.DEPTH_BUFFER_BIT,V.NEAREST);vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Vt.has(C)){let xe=Vt.get(C),tn=Vt.get(G);vt.bindFramebuffer(V.READ_FRAMEBUFFER,R),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let Fn=0;Fn<Tt;Fn++)vi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.__webglTexture,q,fe+Fn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xe.__webglTexture,q),Gi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tn.__webglTexture,yt,Oe+Fn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tn.__webglTexture,yt),q!==0?V.blitFramebuffer(Nt,$t,Nt+It,$t+xt,Lt,pe,Lt+It,pe+xt,V.COLOR_BUFFER_BIT,V.NEAREST):Gi?V.copyTexSubImage3D(Dt,yt,Lt,pe,Oe+Fn,Nt,$t,It,xt):V.copyTexSubImage2D(Dt,yt,Lt,pe,Nt,$t,It,xt);vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Gi?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Dt,yt,Lt,pe,Oe,It,xt,Tt,we,en,Ce.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,yt,Lt,pe,Oe,It,xt,Tt,we,Ce.data):V.texSubImage3D(Dt,yt,Lt,pe,Oe,It,xt,Tt,we,en,Ce):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,yt,Lt,pe,It,xt,we,en,Ce.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,yt,Lt,pe,Ce.width,Ce.height,we,Ce.data):V.texSubImage2D(V.TEXTURE_2D,yt,Lt,pe,It,xt,we,en,Ce);vt.pixelStorei(V.UNPACK_ROW_LENGTH,ln),vt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e),vt.pixelStorei(V.UNPACK_SKIP_PIXELS,ki),vt.pixelStorei(V.UNPACK_SKIP_ROWS,nn),vt.pixelStorei(V.UNPACK_SKIP_IMAGES,Oo),yt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Dt),vt.unbindTexture()},this.initRenderTarget=function(C){Vt.get(C).__webglFramebuffer===void 0&&qt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qt.setTextureCube(C,0):C.isData3DTexture?qt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qt.setTexture2DArray(C,0):qt.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){z=0,k=0,j=null,vt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};function fi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Gf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<a[u].length;++y)d.push(a[u][y][f]);let m=Gf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Gf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Fe(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){let y=u.getComponent(f,m);o.setComponent(f+h,m,y)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}function Xl(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],f=t*.5,d=Math.log10(1/t),m=Math.pow(10,d),y=f*m;for(let p=0;p<r;p++){let _=n?n.getX(p):p,b="";for(let S=0,v=o.length;S<v;S++){let w=o[S],x=i.getAttribute(w),M=x.itemSize;for(let D=0;D<M;D++)b+=`${Math.trunc(x[h[D]](_)*m+y)},`}b in e?u.push(e[b]):(l.push(_),e[b]=a,u.push(a),a++)}let g=i.clone();for(let p in i.attributes)g.setAttribute(p,Vf(i.attributes[p],l,c));for(let p in i.morphAttributes)g.morphAttributes[p]=i.morphAttributes[p].map(_=>Vf(_,l,c));return g.setIndex(u),g}function Vf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[t[c]*r+u];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var tt={plane:"#EE6455",sakura:"#FEA9C8",peacock:"#00A88A",cobalt:"#1F5BD8",cobaltDeep:"#1A43A8",cream:"#FFF3E2",paper:"#F7F1E4",lemon:"#F9C80E",orangey:"#F4A63A",mint:"#8ED8C2",ink:"#34345A",gold:"#E2B04A",navy:"#26305C",teal:"#0E8F78",sky:"#2C86E0",warm:"#FFC86A"},Qt=i=>new ee(i);function My(){let t=new Uint8Array(262144),e=12345;for(let s=0;s<256*256;s++){e=e*1664525+1013904223>>>0;let r=e>>>24;t[s*4]=r,t[s*4+1]=r*7+91&255,t[s*4+2]=0,t[s*4+3]=255}let n=new Ci(t,256,256,pn);return n.wrapS=n.wrapT=Ai,n.magFilter=ke,n.minFilter=ke,n.generateMipmaps=!1,n.needsUpdate=!0,n}var Ct={uTime:{value:0},uL:{value:new O(-.5,.8,.45).normalize()},uRes:{value:new ut(1080,1920)},uTint:{value:Qt("#C9B8EA")},uFogCol:{value:Qt("#FFE6EE")},uFogNear:{value:60},uFogFar:{value:420},uInk:{value:Qt(tt.ink)},uPaper:{value:Qt(tt.paper)},uNoiseT:{value:My()},uPaintT:{value:null},uPaintBox:{value:new Ae(-64,40,1/128,-1/2048)},uPaintOn:{value:1},uNight:{value:0},uLitAll:{value:0},uWave:{value:-50},uWaveOn:{value:0},uG:{value:0}},Qe=`
uniform sampler2D uNoiseT;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoiseT,(i+f+.5)/256.).r; }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=.5; } return s; }
float fbm2(vec2 p){ return vnoise(p)*.64 + vnoise(p*2.03+vec2(17.1,9.7))*.36; }
`,pi=`
uniform sampler2D uPaintT; uniform vec4 uPaintBox; uniform float uPaintOn;
vec2 paintMask(vec3 wp){
  if(uPaintOn<.5) return vec2(1.,0.);
  vec2 uv = vec2((wp.x-uPaintBox.x)*uPaintBox.z, (wp.z-uPaintBox.y)*uPaintBox.w);
  vec4 t = texture2D(uPaintT, clamp(uv, vec2(.002), vec2(.998)));
  float n = (fbm2(wp.xz*.33 + wp.y*.27)-.5)*.34 + (fbm2(wp.xz*1.6 + wp.y*1.1 + 3.)-.5)*.12;
  float re = t.r + n;
  float cov = smoothstep(.24,.33,re);
  float sat = cov*mix(.62, 1., smoothstep(.34,.85,t.r));
  float ring = cov*(1.-smoothstep(.33,.5,re));
  return vec2(max(sat, t.g), ring);
}
`,qf=`
attribute float emis;
varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vE;
void main(){
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix;
  #endif
  vec4 wp = M * vec4(position,1.); vWP = wp.xyz;
  vN = normalize(mat3(M) * normal);
  vC = vec3(1.); vE = emis;
  #ifdef USE_COLOR
    vC = color;
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;function $s(i={}){let t=Object.assign({},Ct,{uLit:{value:Qt(i.lit||"#ffffff")},uShade:{value:Qt(i.shade||"#000")},uDeep:{value:Qt(i.deep||"#000")},uHasShade:{value:i.shade?1:0},uRim:{value:i.rim??.32},uRimCol:{value:Qt(i.rimCol||"#FFF6E8")},uFog:{value:i.fog??1},uMottle:{value:i.mottle??.08},uSoft:{value:i.soft??0},uKeyCam:{value:i.keyCam??0},uNoPaint:{value:i.noPaint?1:0}});return new Ge({uniforms:t,vertexColors:!0,side:i.side||Mn,transparent:!!i.transparent,vertexShader:qf,fragmentShader:`
uniform vec2 uRes; uniform vec3 uL, uLit, uShade, uDeep, uTint, uRimCol, uFogCol, uInk, uPaper; uniform float uHasShade, uRim, uFog, uFogNear, uFogFar, uMottle, uTime, uSoft, uKeyCam, uNoPaint, uNight, uLitAll, uWave, uWaveOn;
varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vE;
${Qe}${pi}
void main(){
  vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
  vec3 V = normalize(cameraPosition - vWP);
  vec3 Lk = uKeyCam>.5 ? normalize(V + vec3(0.,.9,0.) + uL*.4) : uL;
  float ndl = dot(N, Lk)*.5+.5;
  ndl += (fbm2(vWP.xz*1.3 + vWP.y*.9)-.5)*.16;
  float t1 = smoothstep(.50,.53,ndl), t2 = smoothstep(.30,.33,ndl);
  if(uSoft>.5){ t1 = smoothstep(.15,.65,ndl); t2 = smoothstep(.0,.15,ndl); }
  float lum0 = dot(vC, vec3(.3,.59,.11));
  vec3 lit = uLit*vC*mix(vec3(1.), mix(vec3(.66,.78,1.04), vec3(1.,.96,.86), smoothstep(.78,.93,lum0)), uNight*uFog);   // \u591C\uFF1A\u989C\u8272\u5F80\u94B4\u84DD\u504F\u800C\u4E0D\u662F\u538B\u7070\uFF1B\u767D\uFF08\u79EF\u96EA\uFF09\u53D8\u5976\u767D
  vec3 sh = uHasShade>.5 ? uShade : lit*uTint;
  vec3 dp = uHasShade>.5 ? uDeep : lit*uTint*uTint;
  vec3 col = mix(dp, mix(sh, lit, t1), t2);
  col *= 1. + (fbm2(vWP.xz*3.7 + vWP.y*2.3)-.5)*uMottle*2.;
  float rim = pow(1.-max(dot(N,V),0.), 3.);
  col = mix(col, uRimCol, rim*uRim*t2);
  // \u7A97\u706F/\u91D1\u7403\uFF1A\u81EA\u53D1\u5149\uFF08vE>0\uFF09\uFF0CvE \u7684\u5C0F\u6570\u90E8\u5206\u662F\u201C\u70B9\u4EAE\u95E8\u69DB\u201D\uFF0C\u5348\u591C uLitAll \u8BA9\u5168\u90E8\u4EAE\u8D77
  float glow = 0.;
  if(vE>.5){ float th = fract(vE); float wd = length(vWP.xz - vec2(0.,-1912.)); float on = mix(clamp(step(th, .62) + step(th, uLitAll), 0., 1.), step(wd + th*14., uWave), uWaveOn*step(wd, 1500.)); glow = clamp(on,0.,1.); float front = exp(-pow((uWave - wd - th*14.)/7., 2.))*uWaveOn*1.4; col = mix(vC*.32, vC*(1.05+.12*sin(uTime*1.7+vWP.x*3.)) + vec3(.5,.35,.1)*front, glow); }
  float dist = length(cameraPosition - vWP);
  col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, dist)*uFog*(1.-glow*.6));
  if(uNoPaint<.5 && uPaintOn>.5){
    vec2 pm = paintMask(vWP);
    float hs = uRes.y/1920.;
    float hatch = smoothstep(.72,.97, sin((gl_FragCoord.x+gl_FragCoord.y)*.42/hs + fbm2(vWP.xz*2.)*2.))*((1.-t2)*.5 + (1.-t1)*.18);
    vec3 paper = mix(uPaper, vec3(.24,.36,.74), uNight*.88);
    vec3 line = mix(paper, uInk, hatch*.55);
    line = mix(line, uFogCol, smoothstep(uFogNear, uFogFar, dist)*uFog*.8);
    if(glow>.5) line = mix(line, col, .85);   // \u4EAE\u7740\u7684\u7A97\u5728\u7EBF\u7A3F\u91CC\u4E5F\u4EAE
    col *= 1. - pm.y*.16;
    col = mix(line, col, pm.x);
  }
  gl_FragColor = vec4(col, 1.);
}`})}function Yl(){return new Ge({uniforms:Object.assign({},Ct),side:Ve,vertexColors:!0,vertexShader:`uniform vec2 uRes; attribute float hw; varying vec3 vWP; varying vec3 vC; ${Qe}${pi}
void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP=wp.xyz; vC=color; vec3 wn = normalize(mat3(modelMatrix)*normal);
  float wk = uPaintOn>.5 ? mix(1.7, 1., paintMask(wp.xyz).x) : 1.;
  vec4 cp = projectionMatrix*viewMatrix*wp; vec4 cn = projectionMatrix*viewMatrix*vec4(wn,0.);
  vec2 d = normalize(cn.xy + 1e-5); cp.xy += d * hw * wk * cp.w * 2. * (uRes.y/1920.) / uRes; cp.z += .0004*cp.w; gl_Position = cp; }`,fragmentShader:`uniform vec3 uInk, uFogCol; uniform float uFogNear, uFogFar; varying vec3 vWP; varying vec3 vC; ${Qe}${pi}
void main(){ vec2 pm = paintMask(vWP); vec3 c = mix(uInk, vC, pm.x);
  c = mix(c, uFogCol, smoothstep(uFogNear, uFogFar, length(cameraPosition-vWP))); gl_FragColor=vec4(c,1.); }`})}function Zl(i){let t=new Ge({uniforms:Object.assign({},Ct,{uTintS:{value:Qt(i)}}),transparent:!0,depthWrite:!1,vertexShader:`uniform vec3 uL; uniform float uG; varying vec3 vWP;
void main(){ vec4 wp = modelMatrix*vec4(position,1.); wp.xyz -= uL * (wp.y-uG)/max(uL.y,.05); wp.y = uG+.012; vWP=wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }`,fragmentShader:`uniform vec3 uTintS, uFogCol; uniform float uFogNear, uFogFar; varying vec3 vWP; ${Qe}${pi}
void main(){ vec2 pm = paintMask(vWP); float f = 1.-smoothstep(uFogNear, uFogFar, length(cameraPosition-vWP)); vec3 t = mix(vec3(1.), uTintS, pm.x*f); gl_FragColor = vec4(t,1.); }`});return t.blending=ks,t.blendEquation=Bn,t.blendSrc=Vs,t.blendDst=Gs,t.stencilWrite=!0,t.stencilRef=1,t.stencilFunc=ao,t.stencilZPass=oo,t}var Sy=new li;function Y(i,t,e={}){let n=new Ne(i,Sy);return n.userData.p={col:Qt(t),ink:e.ink?Qt(e.ink):Qt(t).multiplyScalar(.42),w:e.w||1.5,outline:e.outline!==!1,shadow:e.shadow!==!1,emis:e.emis||0},n}function Hf(i,t){let e=i.index?i.toNonIndexed():i.clone();for(let n of Object.keys(e.attributes))n!=="position"&&n!=="normal"&&!(t&&n==="color")&&e.deleteAttribute(n);return e.attributes.normal||e.computeVertexNormals(),e}function by(i){let t=i.index?i.toNonIndexed():i.clone();for(let n of Object.keys(t.attributes))n!=="position"&&t.deleteAttribute(n);let e=Xl(t,.001);return e.computeVertexNormals(),e.toNonIndexed()}function Wf(i){let t=i.attributes.position.array,e=i.attributes.normal?i.attributes.normal.array:null,n=i.attributes.color?i.attributes.color.array:null,s=(r,a)=>{if(r)for(let o=0;o<r.length;o+=a*3)for(let l=0;l<a;l++){let c=o+a+l,u=o+2*a+l,h=r[c];r[c]=r[u],r[u]=h}};s(t,3),s(e,3),s(n,3)}var Zs=new ye,Xf=new ye,wn=class{constructor(){this.body=[],this.hull=[],this.shadow=[]}addGroup(t,e){t.updateMatrixWorld(!0),e&&(e.updateMatrixWorld(!0),Xf.copy(e.matrixWorld).invert()),t.traverse(n=>{if(!n.isMesh||!n.userData.p)return;let s=n.userData.p;Zs.copy(n.matrixWorld),e&&Zs.premultiply(Xf);let r=Zs.determinant()<0,a=Hf(n.geometry,!0);a.applyMatrix4(Zs),r&&Wf(a);let o=a.attributes.position.count,l=new Float32Array(o*3),c=new Float32Array(o),u=a.attributes.color;for(let h=0;h<o;h++){let f=s.col.r,d=s.col.g,m=s.col.b;u&&(f*=u.getX(h),d*=u.getY(h),m*=u.getZ(h)),l[h*3]=f,l[h*3+1]=d,l[h*3+2]=m,c[h]=s.emis}if(a.setAttribute("color",new Fe(l,3)),a.setAttribute("emis",new Fe(c,1)),this.body.push(a),s.outline){let h=by(n.geometry);h.applyMatrix4(Zs),r&&Wf(h);let f=h.attributes.position.count,d=new Float32Array(f*3),m=new Float32Array(f).fill(s.w);for(let y=0;y<f;y++)d[y*3]=s.ink.r,d[y*3+1]=s.ink.g,d[y*3+2]=s.ink.b;h.setAttribute("color",new Fe(d,3)),h.setAttribute("hw",new Fe(m,1)),this.hull.push(h)}if(s.shadow){let h=Hf(n.geometry,!1);h.applyMatrix4(Zs),h.deleteAttribute("normal"),this.shadow.push(h)}})}build(t,e={}){let n=new Rn;if(this.body.length){let s=new Ne(fi(this.body),t.body);n.add(s),n.bodyMesh=s}if(this.hull.length){let s=new Ne(fi(this.hull),t.hull);n.add(s),n.hullMesh=s}if(e.shadow&&this.shadow.length&&t.shadow){let s=new Ne(fi(this.shadow),t.shadow);s.renderOrder=1,n.add(s),n.shadowMesh=s}return n.traverse(s=>{s.isMesh&&(s.geometry.computeBoundingSphere(),e.noCull&&(s.frustumCulled=!1))}),n}};function An(i){let t=i>>>0,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return e.get=()=>t,e.set=n=>{t=n},e}var wy=qf.replace("attribute float emis;","attribute float emis; attribute float pal; varying float vPal;").replace("vE = emis;","vE = emis; vPal = pal;");function Yf(i){let t=n=>i.map(s=>Qt(s[n]||"#FFFAF2"));for(;i.length<8;)i.push(i[0]);let e=n=>new Ge({uniforms:Object.assign({},Ct,{uLitA:{value:t("lit")},uMidA:{value:t("mid")},uDeepA:{value:t("deep")},uRimA:{value:t("rim")},uFeather:{value:n},uFogAmt:{value:1}}),transparent:n===1,depthWrite:n!==1,side:Mn,vertexShader:wy,fragmentShader:`
uniform vec3 uLitA[8], uMidA[8], uDeepA[8], uRimA[8]; varying float vPal;
uniform vec3 uL, uFogCol, uInk, uPaper; uniform float uFeather, uFogNear, uFogFar, uFogAmt, uTime, uNight; uniform vec2 uRes;
varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vE;
${Qe}${pi}
void main(){
  int pi = int(vPal+.5); vec3 uLit = uLitA[pi], uMid = uMidA[pi], uDeep = uDeepA[pi], uRimCol = uRimA[pi];
  vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vWP);
  // \u5148\u7B97\u8F6E\u5ED3\u4E0E\u8FD1\u5904\u900F\u660E\uFF0C\u4E0D\u9700\u8981\u7684\u7247\u5143\u5C3D\u65E9\u4E22\u6389\uFF08\u7701\u6389\u540E\u9762\u7684\u566A\u58F0\u548C\u4E0A\u8272\u8BA1\u7B97\uFF09
  float ndv = max(dot(N,V),0.);
  float en = fbm2(vWP.xy*.9+vWP.z*.5);
  float edge = smoothstep(.0, .55, ndv + (en-.5)*.35);
  float dist = length(cameraPosition - vWP);
  float nearF = smoothstep(1.2, 4.2, dist);
  if(uFeather>1.5){ if(edge<.42) discard; }
  else if(uFeather<.5){ if(edge<.72 || nearF < h21(gl_FragCoord.xy*.37)) discard; }
  else if(edge>.985 && nearF>.99) discard;
  float ndl = dot(N,uL)*.5+.5;
  float br = fbm(vWP.xz*.22 + vWP.y*.31);
  ndl += (br-.5)*.30 + (fbm2(vWP.xy*.9+vWP.z*.4)-.5)*.10;
  float t1 = smoothstep(.60,.64,ndl), t2 = smoothstep(.38,.43,ndl);
  vec3 col = mix(uDeep, mix(uMid, uLit, t1), t2);
  float rim = pow(1.-ndv, 2.5);
  col = mix(col, uRimCol, rim*.3*t1);
  col *= 1. + (fbm2(vWP.xz*1.9+vWP.y*1.3)-.5)*.07;
  float fogk = smoothstep(uFogNear, uFogFar, dist)*uFogAmt;
  vec2 pm = paintMask(vWP);
  if(uPaintOn>.5){
    vec3 paper = mix(uPaper, vec3(.24,.36,.74), uNight*.88);
    float contour = smoothstep(.84,.76, edge) * (1.-fogk);          // \u7EBF\u7A3F\uFF1A\u6CBF\u8F6E\u5ED3\u4E00\u6761\u58A8\u7EBF
    float hs = uRes.y/1920.;
    float hatch = smoothstep(.75,.97, sin((gl_FragCoord.x+gl_FragCoord.y)*.4/hs + en*3.))*(1.-t2)*.15;
    vec3 line = mix(paper, uInk, max(hatch*(1.-fogk), contour*.75));
    col = mix(line, col*(1.-pm.y*.12), pm.x);
  }
  col = mix(col, uFogCol, fogk);
  if(uFeather<.5 || uFeather>1.5){ gl_FragColor=vec4(col,1.); }
  else { gl_FragColor=vec4(col, edge*mix(.35,1.,pm.x)*nearF); }
}`});return[e(0),e(1),e(2)]}function Ku(i,t){let e=new Ne(i,t[0]);e.renderOrder=0;let n=new Ne(i,t[1]);n.renderOrder=2;let s=new Rn;return s.add(e,n),i.computeBoundingSphere(),s}var bn=7;function Zf(){let i=Object.assign({},Ct,{uSA:{value:Array.from({length:bn},()=>new ee)},uHA:{value:new Array(bn).fill(0)},uSB:{value:Array.from({length:bn},()=>new ee)},uHB:{value:new Array(bn).fill(0)},uBlend:{value:0},uSoftA:{value:.3},uSoftB:{value:.3},uPencil:{value:0},uFwd:{value:new O(0,0,-1)}});return new Ge({uniforms:i,side:Ve,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uSA[${bn}], uSB[${bn}]; uniform float uHA[${bn}], uHB[${bn}]; uniform float uBlend, uSoftA, uSoftB, uPencil, uTime; uniform vec3 uInk, uPaper, uFwd; varying vec3 vD; ${Qe}
vec3 pal(vec3 S[${bn}], float H[${bn}], float h, float soft){ vec3 c = S[0]; for(int i=1;i<${bn};i++){ float w = .006 + (H[i]-H[i-1])*soft; c = mix(c, S[i], smoothstep(H[i]-w, H[i]+w, h)); } return c; }
void main(){ vec3 d = normalize(vD); float az = atan(d.x, -d.z);
  float h = d.y + (fbm(vec2(az*3.1, d.y*5.))-.5)*.07 + (fbm2(vec2(az*11., d.y*18.))-.5)*.018;
  vec3 a = pal(uSA, uHA, h, uSoftA), b = pal(uSB, uHB, h, uSoftB);
  // \u6655\u67D3\uFF1A\u4ECE\u524D\u65B9\u5730\u5E73\u7EBF\u4E00\u56E2\u4E00\u56E2\u5316\u5F00\uFF08\u6C34\u5F69\u5728\u6E7F\u7EB8\u4E0A\u7684\u8FB9\uFF09
  float far = acos(clamp(dot(d, normalize(uFwd*vec3(1.,0.,1.)+vec3(0.,.05,0.))), -1., 1.)) / 3.1416;
  float n = fbm(vec2(az*2.2, d.y*3.5)+3.) ;
  float wv = uBlend*1.25 - .08 - far*2. - (n-.5)*.35;
  float k = smoothstep(-.03, .03, wv);
  vec3 c = mix(a, b, k);
  float rim = smoothstep(.0,.04, wv) * (1.-smoothstep(.04,.14, wv));
  c *= 1. - rim*.10*step(.01,uBlend)*step(uBlend,.99);
  c *= 1. + (fbm2(vec2(az*7., d.y*24.))-.5)*.06 + (fbm2(vec2(az*2.2, d.y*6.))-.5)*.05;
  // \u767D\u7EB8\u5929\u7A7A\uFF1A\u6DE1\u6DE1\u7684\u94C5\u7B14\u6392\u7EBF + \u4E00\u6761\u5730\u5E73\u7EBF
  if(uPencil>.01){ float hl = 1.-smoothstep(.0,.004, abs(d.y+.004 + (fbm2(vec2(az*9.,1.))-.5)*.006));
    float hatch = smoothstep(.93,1., sin((d.x*1.3-d.y*2.)*420.)) * smoothstep(.35,.9,d.y) * (.4+.6*fbm2(vec2(az*4., d.y*6.)));
    c = mix(c, uInk, (hl*.55 + hatch*.12)*uPencil); }
  gl_FragColor = vec4(c,1.); }`})}function $f(i,t,e="#FFFFFF",n=7){let s=new Ee,r=new Float32Array(i*3),a=new Float32Array(i),o=An(77);for(let u=0;u<i;u++)r[u*3]=(o()-.5)*t[0],r[u*3+1]=o()*t[1],r[u*3+2]=-o()*t[2],a[u]=o();s.setAttribute("position",new Fe(r,3)),s.setAttribute("r",new Fe(a,1));let l=new Ge({uniforms:Object.assign({},Ct,{uCol:{value:Qt(e)},uBox:{value:new O(...t)},uO:{value:new O},uSize:{value:n},uA:{value:1}}),transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime, uSize; uniform vec3 uBox, uO; uniform vec2 uRes; attribute float r; varying float vR;
void main(){ vR=r; vec3 p = position; p.y = mod(p.y - uTime*(.6+r*.7) - uO.y, uBox.y) + uO.y - uBox.y*.35; p.x += sin(uTime*.7 + r*30.)*.4; p.x = mod(p.x - uO.x + uBox.x*.5, uBox.x) + uO.x - uBox.x*.5; p.z = mod(p.z - uO.z, -uBox.z) + uO.z;
  vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uSize*(.5+r)*(uRes.y/1920.)*(18./max(-mv.z,1.)); gl_PointSize = clamp(gl_PointSize, 1.5, 36.); }`,fragmentShader:"uniform vec3 uCol; uniform float uA; varying float vR; void main(){ vec2 q = gl_PointCoord-.5; float d = length(q); float a = smoothstep(.5,.18,d); gl_FragColor = vec4(uCol, a*(.55+.4*vR)*uA); }"}),c=new $i(s,l);return c.frustumCulled=!1,c.renderOrder=5,c}var ql=class{constructor(t,e=40,n="#FFF6EA",s=tt.sakura,r=.12,a=.7,o=.55){this.n=e,this.pts=[],this.w0=r,this.w1=a;let l=new Ee;this.pos=new Float32Array(e*2*3),this.uv=new Float32Array(e*2*2),l.setAttribute("position",new Fe(this.pos,3)),l.setAttribute("uv",new Fe(this.uv,2));let c=[];for(let u=0;u<e-1;u++){let h=u*2;c.push(h,h+1,h+2,h+1,h+3,h+2)}l.setIndex(c),this.geo=l,this.mat=new Ge({uniforms:Object.assign({},Ct,{uC0:{value:Qt(n)},uC1:{value:Qt(s)},uA:{value:o}}),transparent:!0,depthWrite:!1,side:dn,vertexShader:"varying vec2 vUv; varying vec3 vWP; void main(){ vUv=uv; vec4 wp=modelMatrix*vec4(position,1.); vWP=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform vec3 uC0, uC1; uniform float uA; varying vec2 vUv; varying vec3 vWP; ${Qe}
void main(){ float t = vUv.x; float n = fbm(vec2(t*9., vUv.y*3.) + vWP.xz*.3);
  float side = 1.-smoothstep(.15, .5+.08*n, abs(vUv.y-.5));
  float fib = fbm2(vec2(t*60., vUv.y*14.));                                  // \u7EB8\u7EA4\u7EF4
  float a = side * pow(1.-t, 1.4) * smoothstep(0., .06, t) * (.7+.5*n) * (.85+.3*fib) * uA * smoothstep(1.6, 4.5, length(cameraPosition-vWP));
  vec3 c = mix(uC0, uC1, smoothstep(.0,.8,t + (n-.5)*.4));
  gl_FragColor = vec4(c, a); }`}),this.mesh=new Ne(l,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh),this.side=new O(1,0,0)}reset(){this.pts.length=0}push(t,e){for(this.pts.unshift(t.clone()),e&&this.side.copy(e);this.pts.length>this.n;)this.pts.pop();this.update()}update(){let t=this.n;for(let e=0;e<t;e++){let n=this.pts[Math.min(e,this.pts.length-1)];if(!n)continue;let s=e/(t-1),r=this.w0+(this.w1-this.w0)*Math.pow(s,.7);this.pos.set([n.x-this.side.x*r,n.y-this.side.y*r,n.z-this.side.z*r,n.x+this.side.x*r,n.y+this.side.y*r,n.z+this.side.z*r],e*6),this.uv.set([s,0,s,1],e*4)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0}};function ju(){let i=new Ee,t=[0,0,-1.1],e=[-.8,.21,.85],n=[.8,.21,.85],s=[0,0,.85],r=[0,-.3,.78],a=[...t,...e,...s,...t,...s,...n,...t,...s,...r,...t,...r,...s];i.setAttribute("position",new Jt(a,3)),i.computeVertexNormals();let o=[];for(let l=0;l<12;l++)o.push(1,1,l>=6?.93:1);return i.setAttribute("color",new Jt(o,3)),i.setAttribute("emis",new Jt(new Array(12).fill(0),1)),i}function Jf(i){let t=ju(),e=$s({lit:tt.plane,side:dn,shade:"#DC5E5C",deep:"#C95A63",rim:.3,rimCol:"#FFE2D6",fog:0,mottle:.04,soft:1,keyCam:1,noPaint:!0,transparent:!0}),n=new Ne(t,e),s=new Ne(new qn(.018,.012,1.9).translate(0,.012,-.12),new li({color:"#F7A69B"}));n.add(s),n.scale.setScalar(.72),n.renderOrder=10;let r=Zl(i||"#DDB295"),a=new Ne(t,r);return a.renderOrder=1,a.frustumCulled=!1,{mesh:n,shadow:a,mat:e}}var $l=(i,t)=>new T.CapsuleGeometry(i,t,3,8);function Qu(i={}){let t=new T.Group,e=i.skin||"#F6D2B8",n=i.shirt||tt.cobalt,s=i.pants||"#F3E6CC",r=i.hair||tt.navy,a="#2E3355",o=i.pose||"stand";i.wave&&o!=="sit"&&(o="stand");let l=Y($l(.058,.12),n,{w:1.3});t.add(l);let c=new T.Group;t.add(c);let u=Y(new T.SphereGeometry(.058,12,9),e,{w:1.3});c.add(u);let h=Y(new T.SphereGeometry(.064,12,9,0,Math.PI*2,0,Math.PI*.55),r,{w:1.2});h.rotation.x=-.35,h.position.y=.012,c.add(h);let f=()=>{let b=Y($l(.026,.14),s,{w:1.2}),S=Y($l(.028,.03),a,{w:1.1});return S.position.y=-.09,b.add(S),b},d=()=>Y($l(.02,.11),i.sleeve||n,{w:1.1}),m=f(),y=f(),g=d(),p=d();if(t.add(m,y,g,p),o==="stand"||o==="carry"?(m.position.set(-.032,.1,0),y.position.set(.032,.1,0),l.position.y=.29,c.position.y=.43,g.position.set(-.085,.29,0),p.position.set(.085,.29,0),g.rotation.z=-.12,p.rotation.z=.12,o==="carry"&&(g.rotation.x=-.6,p.rotation.x=-.6,g.position.z=-.04,p.position.z=-.04),i.wave&&(p.position.set(.1,.38,0),p.rotation.z=i.wave===1?2.35:2.95,i.both&&(g.position.set(-.1,.38,0),g.rotation.z=-(i.wave===1?2.95:2.35)))):o==="sit"?(l.position.y=.1,c.position.y=.24,m.rotation.x=Math.PI/2,y.rotation.x=Math.PI/2,m.position.set(-.032,.03,-.07),y.position.set(.032,.03,-.07),g.position.set(-.085,.1,-.01),p.position.set(.085,.1,-.01),g.rotation.set(-.4,0,-.2),p.rotation.set(-.4,0,.2),i.wave&&(p.position.set(.1,.19,0),p.rotation.set(0,0,i.wave===1?2.35:2.95))):o==="lie"?(t.rotation.x=-Math.PI/2,t.position.y=.08,m.position.set(-.032,.1,0),y.position.set(.032,.1,0),l.position.y=.29,c.position.y=.43,g.position.set(-.07,.4,.02),p.position.set(.07,.4,.02),g.rotation.z=-2.6,p.rotation.z=2.6):o==="crouch"&&(l.position.set(0,.16,-.03),l.rotation.x=-.5,c.position.set(0,.27,-.09),c.rotation.x=.5,m.position.set(-.04,.06,0),y.position.set(.04,.06,0),m.rotation.x=.9,y.rotation.x=.9,g.position.set(-.08,.15,-.08),p.position.set(.08,.15,-.08),g.rotation.x=-1.2,p.rotation.x=-1.2),i.look&&(c.rotation.x=-.45),i.hat){let b=Y(new T.CylinderGeometry(.095,.095,.012,16),i.hat,{w:1.1}),S=Y(new T.CylinderGeometry(.05,.058,.06,12),i.hat,{w:1.1});S.position.y=.035,b.add(S),b.position.set(0,.045,0),c.add(b)}if(i.beanie){let b=Y(new T.SphereGeometry(.066,12,8,0,Math.PI*2,0,Math.PI*.5),i.beanie,{w:1.1});b.position.y=.018,c.add(b);let S=Y(new T.SphereGeometry(.022,8,6),"#FFF6EA",{w:1});S.position.y=.085,c.add(S)}if(i.scarf){let b=Y(new T.TorusGeometry(.05,.016,6,14).rotateX(Math.PI/2),i.scarf,{w:1});b.position.set(0,-.065,0),c.add(b)}if(i.bag){let b=Y(new T.BoxGeometry(.09,.1,.05),i.bag,{w:1.1});b.position.set(0,l.position.y,.07),t.add(b)}let _=new T.Group;return _.add(t),_.scale.setScalar(i.s||1.3),_}function fo(i={}){let t=new T.Group,e=i.main||tt.cobalt,n=i.cream||"#F6ECD6",s=i.accent||tt.orangey,r=i.ink||"#18306E",a=[],o=3.6;for(let d=0;d<=24;d++){let m=d/24,y=m*o,g=.42*Math.pow(Math.sin(Math.PI*Math.min(1,m*1.08+.02)),.55);m>.78&&(g*=1-(m-.78)*2.6),a.push(new T.Vector2(Math.max(.02,g),y-o*.55))}let l=new T.LatheGeometry(a,28).rotateX(Math.PI/2);{let d=l.attributes.position,m=new Float32Array(d.count*3),y=Qt(e),g=Qt(n),p=Qt(s);for(let _=0;_<d.count;_++){let b=d.getY(_),S=d.getZ(_),v=y;b<-.08&&(v=g),Math.abs(b+.02)<.045&&S>-1.6&&(v=Qt(s).lerp(g,.15)),S<-1.72&&(v=p),m.set([v.r,v.g,v.b],_*3)}l.setAttribute("color",new T.BufferAttribute(m,3))}t.add(Y(l,"#FFFFFF",{ink:r,w:1.7}));let c=Y(new T.SphereGeometry(.3,16,10).scale(.7,.55,1.4),"#B7E2EE",{ink:"#2A4A7A"});c.position.set(0,.3,-.55),t.add(c);let u=(d,m)=>{let y=new T.ExtrudeGeometry(d,{depth:m,bevelEnabled:!0,bevelThickness:m*.35,bevelSize:.025,bevelSegments:1,curveSegments:8});return y.rotateX(Math.PI/2),y.translate(0,m/2,0),y},h=(d,m,y,g,p,_=!0)=>{let b=new T.Group,S=d-.42,v=m+(y-m)*S/d,w=new T.Shape;w.moveTo(0,-m/2),w.lineTo(S,-v/2),w.lineTo(S,v/2),w.lineTo(0,m/2),w.closePath();let x=new T.Shape;if(x.moveTo(S,-v/2),x.lineTo(d-.22,-y/2),x.quadraticCurveTo(d+.06,0,d-.22,y/2),x.lineTo(S,v/2),x.closePath(),b.add(Y(u(w,g),n,{ink:"#7A6440",w:1.5})),b.add(Y(u(x,g*1.15),s,{ink:"#8A5A20",w:1.5})),_){let M=d*.44,D=d*.52,F=m+(y-m)*M/d,P=m+(y-m)*D/d,E=new T.Shape;E.moveTo(M,-F/2),E.lineTo(D,-P/2),E.lineTo(D,P/2),E.lineTo(M,F/2),E.closePath(),b.add(Y(u(E,g*1.12),e,{ink:r,w:1.2}))}return b.scale.x=p,b};for(let d of[-1,1]){let m=h(2.15,1.05,.62,.09,d);m.position.set(d*.2,-.02,-.2),t.add(m)}for(let d of[-1,1]){let m=h(.85,.55,.32,.06,d,!1);m.position.set(d*.05,.05,1.35),t.add(m)}{let d=h(.75,.7,.38,.06,1,!1);d.rotation.z=Math.PI/2,d.position.set(.03,.12,1.32),t.add(d)}for(let d of[-1,1]){let m=new T.LatheGeometry([0,.1,.16,.17,.15,.08,.02].map((_,b)=>new T.Vector2(_+.01,b*.16-.45)),16).rotateX(-Math.PI/2),y=Y(m,n,{ink:"#6A5A40"});y.position.set(d*1.05,-.12,-.35),t.add(y);let g=Y(new T.TorusGeometry(.15,.035,6,16),s,{ink:"#7A4A20"});g.position.set(d*1.05,-.12,-.78),t.add(g);let p=Y(new T.ConeGeometry(.07,.16,10).rotateX(-Math.PI/2),s,{ink:"#7A4A20"});p.position.set(d*1.05,-.12,-.88),t.add(p);for(let _=0;_<3;_++){let b=Y(new T.BoxGeometry(.055,.32,.015).translate(0,.16,0),n,{ink:"#6A5A40",w:1.1});b.position.set(d*1.05,-.12,-.86),b.rotation.z=_*Math.PI*2/3+d*.4,t.add(b)}}for(let d=0;d<3;d++){let m=Y(new T.BoxGeometry(.065,.42,.02).translate(0,.21,0),n,{ink:"#6A5A40",w:1.1});m.position.set(0,-.02,-2.02),m.rotation.z=d*Math.PI*2/3+.3,t.add(m)}if(!i.flying)for(let[d,m]of[[-.75,-.45],[.75,-.45],[0,1.25]]){let y=Y(new T.CylinderGeometry(.025,.025,.32,6),"#5A6080",{w:1});y.position.set(d,-.3,m),t.add(y);let g=Y(new T.CylinderGeometry(.09,.09,.06,12).rotateZ(Math.PI/2),tt.navy,{w:1});g.position.set(d,-.44,m),t.add(g)}t.position.y=.53;let f=new T.Group;return f.add(t),f}function th(i="#A9C0D3"){let t=new T.Group,e=Y(new T.BoxGeometry(.32,.2,.22).translate(0,.14,0),i,{ink:"#4A5D75"});t.add(e);let n=Y(new T.TorusGeometry(.06,.015,5,10,Math.PI),"#F3E6CC",{ink:"#6A5A40",w:1});n.position.y=.24,e.add(n);for(let s of[-.12,.12])for(let r of[-.08,.08]){let a=Y(new T.CylinderGeometry(.03,.03,.025,8).rotateZ(Math.PI/2),tt.navy,{w:.8});a.position.set(s,.035,r),e.add(a)}return t}function Qf(i=tt.orangey){let t=new T.Group,e=Y(new T.BoxGeometry(.26,.2,.1).translate(0,.12,0),i,{w:1.1});t.add(e);let n=Y(new T.TorusGeometry(.04,.012,5,10,Math.PI),tt.navy,{w:.9});n.position.y=.22,e.add(n);let s=Y(new T.BoxGeometry(.27,.03,.105).translate(0,.12,0),"#F6ECD6",{w:.8,outline:!1});return t.add(s),t}function Jl(i=1,t={}){let e=new T.Group;if(!t.noPot){let o=Y(new T.CylinderGeometry(.16,.12,.18,12).translate(0,.09,0),"#F2E4C8",{ink:"#6A5A40"});e.add(o)}let n=t.night?"#1A6E5C":tt.teal,s=t.night?"#22846C":"#13A086";for(let o=0;o<3;o++){let l=Y(new T.ConeGeometry(.3-o*.07,.32,9).translate(0,.3+o*.17,0),o%2?s:n,{ink:"#0A4A40"});if(e.add(l),t.snow){let c=Y(new T.ConeGeometry(.2-o*.055,.14,9).translate(0,.43+o*.17,0),"#F4F6FF",{ink:"#8A94B8",w:1.1});e.add(c)}}let r=An(t.seed||5);for(let o=0;o<9;o++){let l=r()*6.28,c=.25+r()*.45,u=(.3-(c-.2)*.35)*.95,h=Y(new T.SphereGeometry(.025,6,5),o%3===0&&t.night?"#FFE3A0":tt.gold,{outline:!1,shadow:!1,emis:t.night?1.01:0});h.position.set(Math.cos(l)*u,c,Math.sin(l)*u),e.add(h)}let a=Y(new T.OctahedronGeometry(.06),tt.gold,{ink:"#8A6420",emis:t.night?1.01:0});return a.position.y=.88,e.add(a),e.scale.setScalar(i),e}function eh(i=1,t=1){let e=new T.Group,n=An(t),s=Y(new T.CylinderGeometry(.06,.08,.4,6).translate(0,.2,0),"#6A4E3E",{ink:"#3A2A20"});e.add(s);for(let r=0;r<4;r++){let a=.62-r*.13,o=.35+r*.34;e.add(Y(new T.ConeGeometry(a,.55,8).translate(0,o+.27,0),r%2?"#2E9A74":"#238462",{ink:"#0C3E34"})),e.add(Y(new T.ConeGeometry(a*.78,.26,8).translate(0,o+.47,0),"#F2F5FF",{ink:"#8890B4",w:1.1}))}return e.scale.setScalar(i*(.85+n()*.3)),e}function nh(){let i=new T.Group,t=[tt.mint,"#F6ECD6",tt.sakura,"#F6ECD6",tt.mint];for(let n=0;n<5;n++){let s=Y(new T.BoxGeometry(.09,.025,.55),t[n],{ink:"#3A6A5A",w:1});s.position.set(-.18+n*.09,.08,0),i.add(s)}let e=new T.Group;for(let n=0;n<5;n++){let s=Y(new T.BoxGeometry(.09,.025,.3),t[n],{ink:"#3A6A5A",w:1});s.position.set(-.18+n*.09,0,-.15),e.add(s)}return e.position.set(0,.1,-.27),e.rotation.x=.6,i.add(e),i}function tp(){let i=new T.Group;for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=Y(new T.BoxGeometry(.2,.012,.2),(n+s)%2?tt.sakura:"#FFF6EA",{outline:!1,shadow:!1});r.position.set(-.3+n*.2,.006,-.3+s*.2),i.add(r)}let t=Y(new T.CylinderGeometry(.11,.09,.12,10).translate(0,.06,0),"#E2B04A",{ink:"#7A5A20"});t.position.set(.18,0,.12),i.add(t);let e=Y(new T.TorusGeometry(.09,.012,5,12,Math.PI),"#B88A30",{ink:"#6A4A20",w:1});return e.position.set(.18,.12,.12),i.add(e),i}function ep(){let i=new T.Group;for(let r of[-1,1]){let a=Y(new T.CylinderGeometry(.012,.012,.7,5).translate(0,.35,0),"#B88A5A",{w:1});a.position.x=r*.1,a.rotation.z=r*-.12,i.add(a)}let t=Y(new T.CylinderGeometry(.012,.012,.7,5).translate(0,.35,0),"#B88A5A",{w:1});t.rotation.x=.3,t.position.z=.12,i.add(t);let e=Y(new T.BoxGeometry(.32,.26,.02),"#FFF8EC",{ink:"#8A7458",w:1.1});e.position.set(0,.5,-.02),e.rotation.x=-.1,i.add(e);let n=Y(new T.BoxGeometry(.14,.1,.022),tt.peacock,{outline:!1});n.position.set(-.04,.52,-.025),n.rotation.x=-.1,i.add(n);let s=Y(new T.BoxGeometry(.1,.08,.022),tt.sakura,{outline:!1});return s.position.set(.07,.47,-.026),s.rotation.x=-.1,i.add(s),i}function ih(i=3.4){let t=new T.Group;t.add(Y(new T.CylinderGeometry(.05,.06,i,8).translate(0,i/2,0),"#F6ECD6",{ink:"#7A6440"}));let e=Y(new T.SphereGeometry(.1,10,8),tt.lemon,{ink:"#8A6420"});e.position.y=i+.05,t.add(e);let n=Y(new T.CylinderGeometry(.2,.24,.12,12).translate(0,.06,0),tt.cobalt,{ink:"#18306E"});return t.add(n),t}function np(i,t,e,n,s,r=.5){let a=new T.Group,o=[tt.sakura,tt.lemon,tt.mint,tt.cobalt,"#FFF6EA"],l=Math.max(4,Math.round(Math.hypot(e-i,n-t)/.45)),c=new T.BufferGeometry;c.setAttribute("position",new T.Float32BufferAttribute([-.14,0,0,.14,0,0,0,-.3,0,.14,0,0,-.14,0,0,0,-.3,0],3)),c.computeVertexNormals();let u=Math.atan2(n-t,e-i);for(let h=0;h<=l;h++){let f=h/l,d=i+(e-i)*f,m=t+(n-t)*f,y=s-Math.sin(Math.PI*f)*r;if(h<l){let g=Y(c,o[h%o.length],{w:1,ink:"#5A5A7A"});g.position.set(d+(e-i)/l*.5,y-Math.sin(Math.PI*(f+.5/l))*0,m+(n-t)/l*.5),g.rotation.y=-u,a.add(g)}}for(let h=0;h<l;h++){let f=h/l,d=(h+1)/l,m=new T.Vector3(i+(e-i)*f,s-Math.sin(Math.PI*f)*r,t+(n-t)*f),y=new T.Vector3(i+(e-i)*d,s-Math.sin(Math.PI*d)*r,t+(n-t)*d),g=m.distanceTo(y),p=Y(new T.CylinderGeometry(.012,.012,g,4),"#6A6A8A",{outline:!1,shadow:!0});p.position.copy(m).add(y).multiplyScalar(.5),p.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),y.clone().sub(m).normalize()),a.add(p)}return a}function sh(i,t=2.6){let e=new T.Group;e.add(Y(new T.CylinderGeometry(.045,.065,t,8).translate(0,t/2,0),i?"#2E3A66":"#2F4A8A",{ink:"#151C38"}));let n=Y(new T.CylinderGeometry(.03,.03,.4,6).rotateZ(Math.PI/2).translate(.18,t,0),i?"#2E3A66":"#2F4A8A",{ink:"#151C38"});e.add(n);let s=Y(new T.CylinderGeometry(.08,.14,.2,8).translate(.36,t-.12,0),i?"#FFD27A":"#FFF3D6",{ink:"#6A5020",emis:i?1.01:0});e.add(s);let r=Y(new T.ConeGeometry(.17,.12,8).translate(.36,t+.03,0),i?"#2E3A66":"#2F4A8A",{ink:"#151C38"});if(e.add(r),i){let a=Y(new T.ConeGeometry(.16,.06,8).translate(.36,t+.1,0),"#F2F5FF",{ink:"#8890B4",w:1});e.add(a)}return e}function ip(){let i=new T.Group,t=Y(new T.SphereGeometry(.34,14,10).translate(0,.3,0),"#F4F6FF",{ink:"#8890B4"});i.add(t);let e=Y(new T.SphereGeometry(.24,14,10).translate(0,.72,0),"#F4F6FF",{ink:"#8890B4"});i.add(e);let n=Y(new T.SphereGeometry(.17,14,10).translate(0,1.03,0),"#F4F6FF",{ink:"#8890B4"});i.add(n);let s=Y(new T.ConeGeometry(.035,.16,8).rotateX(-Math.PI/2).translate(0,1.03,-.22),tt.orangey,{ink:"#8A5A20",w:1});i.add(s);let r=Y(new T.TorusGeometry(.17,.045,6,14).rotateX(Math.PI/2).translate(0,.88,0),tt.mint,{ink:"#2A6A5A",w:1});i.add(r);let a=Y(new T.CylinderGeometry(.12,.12,.16,10).translate(0,1.24,0),tt.navy,{ink:"#10142A"});i.add(a);let o=Y(new T.CylinderGeometry(.19,.19,.025,12).translate(0,1.165,0),tt.navy,{ink:"#10142A"});i.add(o);for(let l of[-1,1]){let c=Y(new T.CylinderGeometry(.015,.012,.4,4).rotateZ(l*1).translate(l*.36,.82,0),"#6A4E3E",{w:1});i.add(c)}return i}function sp(){let i=new T.Group;i.add(Y(new T.CylinderGeometry(.16,.16,.7,12).translate(0,.35,0),tt.cobalt,{ink:"#18306E"}));let t=Y(new T.SphereGeometry(.16,12,8,0,Math.PI*2,0,Math.PI/2).translate(0,.7,0),tt.cobalt,{ink:"#18306E"});i.add(t);let e=Y(new T.BoxGeometry(.16,.025,.02).translate(0,.58,-.16),"#F6ECD6",{outline:!1});i.add(e);let n=Y(new T.SphereGeometry(.17,12,6,0,Math.PI*2,0,Math.PI/3).translate(0,.73,0),"#F2F5FF",{ink:"#8890B4",w:1});return i.add(n),i}var Kf=["#F1E3C8","#9CC3B2","#E9A9B8","#E7B65A","#6F8FDA","#B9D8E8","#F3D2A6"];function rp(i,t={}){let e=new T.Group,n=t.w||2+i()*1.6,s=t.d||2+i()*1.4,r=t.h||1.6+i()*1.8,a=.8+i()*.5,o=Kf[Math.floor(i()*Kf.length)];e.add(Y(new T.BoxGeometry(n,r,s).translate(0,r/2,0),o,{w:1.6}));let l=new T.Shape;l.moveTo(-n/2-.18,0),l.lineTo(0,a),l.lineTo(n/2+.18,0),l.closePath();let c=new T.ExtrudeGeometry(l,{depth:s+.3,bevelEnabled:!1});c.translate(0,r,-(s+.3)/2);let u=["#2F4F9E","#2C6E78","#3D4C96"][Math.floor(i()*3)];e.add(Y(c,u,{ink:"#141A34",w:1.6}));let h=new T.Shape;h.moveTo(-n/2-.26,-.02),h.lineTo(0,a+.1),h.lineTo(n/2+.26,-.02),h.lineTo(n/2+.1,-.02+.1),h.lineTo(0,a-.02),h.lineTo(-n/2-.1,.08),h.closePath();let f=new T.ExtrudeGeometry(h,{depth:s+.4,bevelEnabled:!1});f.translate(0,r+.04,-(s+.4)/2),e.add(Y(f,"#F2F5FF",{ink:"#8890B4",w:1.3}));let d="#FFC86A",m=Math.max(1,Math.floor(r/1));for(let y of[-1,1])for(let g=0;g<m;g++){let p=Math.max(1,Math.floor(s/1));for(let _=0;_<p;_++){if(i()<.15)continue;let b=-s/2+(_+.5)*s/p,S=.55+g*(r-.3)/m,v=1+i()*.98,w=Y(new T.BoxGeometry(.05,.36,.26),d,{outline:!1,shadow:!1,emis:v});w.position.set(y*(n/2+.01),S,b),w.userData.win=v-1,w.userData.nx=y,e.add(w);let x=Y(new T.BoxGeometry(.04,.44,.34),"#F6ECD6",{ink:"#6A5A40",w:1});x.position.set(y*(n/2+.002),S,b),e.add(x)}}for(let y of[-1,1])for(let g=0;g<m;g++){let p=Math.max(1,Math.floor(n/1));for(let _=0;_<p;_++){if(i()<.2)continue;let b=-n/2+(_+.5)*n/p,S=.55+g*(r-.3)/m,v=1+i()*.98,w=Y(new T.BoxGeometry(.26,.36,.05),d,{outline:!1,shadow:!1,emis:v});w.position.set(b,S,y*(s/2+.01)),w.userData.win=v-1,w.userData.nz=y,e.add(w);let x=Y(new T.BoxGeometry(.34,.44,.04),"#F6ECD6",{ink:"#6A5A40",w:1});x.position.set(b,S,y*(s/2+.002)),e.add(x)}}if(i()<.75){let y=(i()-.5)*n*.5,g=.7,p=Y(new T.BoxGeometry(.28,g,.28).translate(y,r+a*(1-Math.abs(y)/(n/2+.18))+g*.2,(i()-.5)*s*.4),"#9A7660",{ink:"#3A2A20"});e.add(p),e.userData.chim=1}return e.userData.size={w:n,d:s,h:r+a},e}function op(){let i=new T.Group;i.add(Y(new T.BoxGeometry(3,7,3).translate(0,3.5,0),"#F1E3C8",{w:2})),i.add(Y(new T.BoxGeometry(3.3,.3,3.3).translate(0,7.15,0),"#9CC3B2",{w:1.6})),i.add(Y(new T.BoxGeometry(2.6,2.4,2.6).translate(0,8.5,0),"#E7B65A",{w:1.8}));for(let[r,a,o]of[[0,1.52,0],[0,-1.52,Math.PI],[1.52,0,Math.PI/2],[-1.52,0,-Math.PI/2]]){let l=Y(new T.CircleGeometry(.95,28),"#FFF2C8",{outline:!1,shadow:!1,emis:1.2});l.position.set(r,5.2,a),l.rotation.y=o,i.add(l);let c=Y(new T.TorusGeometry(.98,.07,6,28),tt.navy,{outline:!1});c.position.set(r*1.005,5.2,a*1.005),c.rotation.y=o,i.add(c);let u=Y(new T.BoxGeometry(.07,.55,.02).translate(0,.25,0),tt.navy,{outline:!1});u.position.set(r*1.01,5.2,a*1.01),u.rotation.y=o,i.add(u);let h=Y(new T.BoxGeometry(.05,.8,.02).translate(0,.38,0),tt.navy,{outline:!1});h.position.set(r*1.012,5.2,a*1.012),h.rotation.set(0,o,.02),i.add(h);let f=Y(new T.BoxGeometry(1.1,1.4,.05),"#2A3466",{outline:!1});f.position.set(r*.87,8.4,a*.87),f.rotation.y=o,i.add(f)}let t=Y(new T.CylinderGeometry(.25,.55,.8,14).translate(0,8.3,0),tt.gold,{ink:"#7A5A20",emis:0});i.add(t);let e=Y(new T.ConeGeometry(2.2,3.6,4).rotateY(Math.PI/4).translate(0,11.5,0),"#3A4A7A",{ink:"#141A34",w:1.8});i.add(e);let n=Y(new T.ConeGeometry(1.6,2.2,4).rotateY(Math.PI/4).translate(0,12.2,0),"#F2F5FF",{ink:"#8890B4",w:1.4});i.add(n);let s=Y(new T.OctahedronGeometry(.45).scale(1,1.3,.4),tt.gold,{ink:"#8A6420",emis:1.2});s.position.y=13.9,i.add(s);for(let r=0;r<3;r++)for(let a of[-1,1]){let o=Y(new T.BoxGeometry(.05,.5,.34),"#FFC86A",{outline:!1,emis:1+r*.3+.05});o.position.set(a*1.51,1.2+r*1.3,0),i.add(o)}return i}var Ie={L:10,z0:-4.6,rearZ:1.2,flukeZ:4.55,finZ:-1.3,finX:.78,finY:-.42,blowZ:-2.1,blowY:.78};function Ay(i){return i<.3?1.05*Math.pow(Math.sin(i/.3*Math.PI/2),.62)*(.72+.28*i/.3):i<.46?1.05:Math.max(.09,1.05*Math.pow(Math.cos(Math.min(1,(i-.46)/.46)*Math.PI/2),1.25))}function jf(i,t,e=26){let n=[],s=Math.max(4,Math.round(e*(t-i)/.5));for(let o=0;o<=s;o++){let l=i+(t-i)*o/s;n.push(new T.Vector2(Math.max(.02,Ay(l)),Ie.z0+l*Ie.L))}i===0&&n.unshift(new T.Vector2(0,Ie.z0));let r=new T.LatheGeometry(n,22);r.rotateX(Math.PI/2);let a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getZ(o),c=a.getY(o),u=(l-Ie.z0)/Ie.L,h=c*.8;h>0?h*=u<.25?.62+u*1.5:1:h*=1.06+Math.max(0,.3-u)*.5,a.setY(o,h)}return r.computeVertexNormals(),r}function ap(i="#1F2D80",t={}){let e=t.belly||"#93A6EA",n=t.fin||"#C9C6F2",s=t.ink||"#0E1440",r=new T.Group,a=new T.Group,o=new T.Group,l=new T.Group,c=new T.Group;r.add(Y(jf(0,.6),i,{ink:s,w:1.6})),a.add(Y(jf(.56,1),i,{ink:s,w:1.5}));let u=new T.SphereGeometry(1,20,10,0,Math.PI*2,Math.PI*.52,Math.PI*.48);u.scale(.9,.78,3.4),u.translate(0,-.06,-1.3),r.add(Y(u,e,{outline:!1}));for(let h=-4;h<=4;h++){let f=h*.17,d=new T.CylinderGeometry(.024,.024,5.2,4);d.rotateX(Math.PI/2);let m=Math.sin(f)*.8,y=-Math.cos(f)*.74-.1;d.translate(m,y,-1.7),r.add(Y(d,"#4A5EB4",{outline:!1,shadow:!1}))}for(let h=0;h<9;h++){let f=Ie.z0+.35+h*.3,d=h%2?1:-1,m=Y(new T.SphereGeometry(.07,6,5),i,{outline:!1});m.position.set(d*(.12+h%3*.07),(.58-Math.abs(.5-h/9)*.12)*Math.min(1,.35+h*.1)+.02,f),r.add(m)}{let h=Y(new T.SphereGeometry(.1,8,6).scale(1.4,.4,1),"#121C5A",{outline:!1});h.position.set(0,Ie.blowY,Ie.blowZ),r.add(h)}for(let h of[-1,1]){let f=Y(new T.SphereGeometry(.06,6,5),"#0E1440",{outline:!1});f.position.set(h*.74,-.18,Ie.z0+1.55),r.add(f)}{let h=new T.Shape;h.moveTo(-.55,0),h.quadraticCurveTo(.05,.12,.2,.42),h.quadraticCurveTo(.3,.2,.55,0);let f=new T.ExtrudeGeometry(h,{depth:.14,bevelEnabled:!1});f.translate(0,0,-.07),f.rotateY(-Math.PI/2),f.translate(0,.55,2),a.add(Y(f,i,{ink:s,w:1.3}))}for(let[h,f]of[[l,-1],[c,1]]){let d=new T.Shape;d.moveTo(0,-.22);let m=7;for(let S=1;S<=m;S++){let v=S/m;d.lineTo(v*3.4,-.22+v*.1-(S%2?.06:0))}d.quadraticCurveTo(3.55,.05,3.3,.14),d.quadraticCurveTo(1.8,.28,0,.3),d.lineTo(0,-.22);let y=new T.ExtrudeGeometry(d,{depth:.07,bevelEnabled:!1});y.rotateX(Math.PI/2),y.translate(0,.035,0);let g=new T.ExtrudeGeometry(d,{depth:.04,bevelEnabled:!1});g.rotateX(Math.PI/2),g.translate(0,-.04,0);let p=Y(y,i,{ink:s,w:1.3}),_=Y(g,n,{outline:!1}),b=new T.Group;b.add(p,_),b.scale.x=f,b.rotation.set(0,f*-.95,f*-.85,"ZYX"),h.add(b)}{let h=new T.Shape;h.moveTo(0,-.05),h.quadraticCurveTo(.9,.25,1.75,.95);let f=8;for(let g=0;g<=f;g++){let p=g/f,_=1.75*(1-p)+.12*p,b=.95*(1-p)+.5*p+Math.sin(p*Math.PI)*.12+(g%2?.05:0);h.lineTo(_,b)}h.lineTo(0,.34);for(let g=0;g<=f;g++){let p=g/f,_=-(.12*(1-p)+1.75*p),b=.5*(1-p)+.95*p+Math.sin(p*Math.PI)*.12+(g%2?.05:0);h.lineTo(_,b)}h.quadraticCurveTo(-.9,.25,0,-.05);let d=new T.ExtrudeGeometry(h,{depth:.1,bevelEnabled:!1});d.rotateX(Math.PI/2),d.translate(0,.05,0);let m=new T.ExtrudeGeometry(h,{depth:.03,bevelEnabled:!1});m.rotateX(Math.PI/2),m.translate(0,-.06,0),o.add(Y(d,i,{ink:s,w:1.4})),o.add(Y(m,n,{outline:!1}));let y=Y(new T.CylinderGeometry(.11,.2,.9,10).rotateX(Math.PI/2).scale(.8,1.3,1).translate(0,0,-.35),i,{ink:s,w:1.3});o.add(y)}return{front:r,rear:a,fluke:o,finL:l,finR:c}}function lp(i=1){let t=new T.Group;t.add(Y(new T.BoxGeometry(.42,.03,.28),"#FFF8EC",{ink:"#8A7458",w:1.3}));let e=new T.BufferGeometry;e.setAttribute("position",new T.Float32BufferAttribute([-.21,.017,-.14,.21,.017,-.14,0,.017,.03],3)),e.computeVertexNormals(),t.add(Y(e,"#F1E6D2",{outline:!1}));let n=Y(new T.CylinderGeometry(.04,.04,.014,10).translate(0,.022,.02),tt.gold,{outline:!1,emis:0});return t.add(n),t.scale.setScalar(i),t}function cp(i){let t=new T.Group,e=[[tt.sakura,"#FFF6EA"],[tt.mint,"#FFF6EA"],[tt.lemon,"#FFF6EA"],[tt.cobalt,"#FFF6EA"]][Math.floor(i()*4)];t.add(Y(new T.CylinderGeometry(.03,.03,1.7,6).translate(0,.85,0),"#F6ECD6",{ink:"#7A6440",w:1}));let n=8;for(let r=0;r<n;r++){let a=Y(new T.ConeGeometry(1.15,.38,2,1,!0,r*Math.PI*2/n,Math.PI*2/n).translate(0,1.82,0),e[r%2],{ink:"#5A5A7A",w:1.1});t.add(a)}let s=Y(new T.SphereGeometry(.05,6,5).translate(0,2.03,0),tt.gold,{outline:!1});return t.add(s),t.rotation.set((i()-.5)*.2,i()*6,(i()-.5)*.2),t.scale.setScalar(1.2+i()*.3),t}function up(i){let t=new T.Group;t.add(Y(new T.CylinderGeometry(.32,.26,.36,12).translate(0,.18,0),"#F2E4C8",{ink:"#6A5A40"}));for(let e=0;e<4;e++){let n=Y(new T.SphereGeometry(.22+i()*.08,10,8).translate((i()-.5)*.25,.46+i()*.1,(i()-.5)*.25),e%2?"#13A086":tt.teal,{ink:"#0A4A40",w:1.1});t.add(n)}if(i()<.6)for(let e=0;e<4;e++){let n=Y(new T.SphereGeometry(.05,6,5).translate((i()-.5)*.4,.62+i()*.1,(i()-.5)*.4),tt.sakura,{outline:!1});t.add(n)}return t.scale.setScalar(1.3),t}function hp(){let i=new T.Group;return i.add(Y(new T.CylinderGeometry(1.6,1.7,.4,24).translate(0,.2,0),"#F2E4C8",{ink:"#6A5A40",w:1.6})),i.add(Y(new T.CylinderGeometry(1.38,1.38,.06,24).translate(0,.38,0),"#3C7CE6",{outline:!1,shadow:!1})),i.add(Y(new T.CylinderGeometry(.18,.26,.9,12).translate(0,.6,0),"#F2E4C8",{ink:"#6A5A40"})),i.add(Y(new T.SphereGeometry(.42,14,10).scale(1,.45,1).translate(0,1.08,0),"#F2E4C8",{ink:"#6A5A40"})),i.add(Y(new T.SphereGeometry(.3,12,8).scale(1,.9,1).translate(0,1.3,0),"#B8E6F5",{ink:"#3A6A8A",w:1})),i}var We=[{k:"paper",name:"\u8FD8\u6CA1\u753B\u5B8C\u7684\u5929\u7A7A",d0:0,d1:300},{k:"pink",name:"\u7C89\u8272\u4E91\u6D77",d0:360,d1:690},{k:"plaza",name:"\u9EC4\u74F7\u7816\u5E7F\u573A",d0:760,d1:1060},{k:"whale",name:"\u9CB8\u9C7C\u6E38\u8FC7\u7684\u5929\u7A7A",d0:1130,d1:1460},{k:"town",name:"\u96EA\u591C\u5C0F\u9547",d0:1530,d1:1870}],rh=1870,Li=1912,jl=[{L:[.5,.8,-.4],tint:"#D8CFEA",fog:"#F7F1E4",fn:40,ff:330,night:0,top:0,spd:1,y:[1.2,7.4],snow:0,pencil:1,sky:[[-1,"#F2ECDD"],[0,"#F7F1E4"],[.12,"#F8F3E8"],[.3,"#F6F0E4"],[.55,"#F3ECDE"],[.8,"#F1E9DA"],[1,"#EFE6D6"]],soft:.5},{L:[.62,.5,-.6],tint:"#D9C4EC",fog:"#FFE0EB",fn:50,ff:380,night:0,top:0,spd:1,y:[1.2,7.4],snow:.25,pencil:0,sky:[[-.3,"#FFE0EB"],[.02,"#FFE0EB"],[.05,"#6FD0BC"],[.085,"#00A88A"],[.14,"#0F9BA6"],[.26,"#1A86CE"],[.5,"#1F5BD8"]],soft:.45},{L:[.48,.78,-.4],tint:"#E8C2B0",fog:"#FFF3DA",fn:60,ff:300,night:0,top:1,spd:.82,y:[1,5],snow:.35,pencil:0,sky:[[-1,"#BFE6F2"],[0,"#A6DCEF"],[.08,"#6CBDEA"],[.2,"#2C86E0"],[.4,"#2468DC"],[.7,"#1F5BD8"],[1,"#1A4CC0"]],soft:.4},{L:[.45,.55,-.7],tint:"#BCB2EA",fog:"#FFCADF",fn:50,ff:360,night:0,top:0,spd:1,y:[1.2,7.4],snow:.3,pencil:0,sky:[[-.3,"#FFD3E4"],[0,"#FFC4DA"],[.06,"#F59AC2"],[.15,"#8478D8"],[.27,"#3158D2"],[.5,"#1D3FB0"],[1,"#132A7A"]],soft:.5},{L:[-.45,.7,-.55],tint:"#6A8CE6",fog:"#2A4C9E",fn:30,ff:200,night:1,top:0,spd:1,y:[1,6.5],snow:1,pencil:0,sky:[[-.3,"#2D55B4"],[0,"#3A66C8"],[.05,"#2A52B0"],[.15,"#1F429C"],[.35,"#183588"],[.6,"#132B72"],[1,"#0E205A"]],soft:.6}],po=[0,.22,.2,.22,.4];function oh(i){for(let t=0;t<We.length;t++){if(i<We[t].d1||t===We.length-1)return{a:t,b:t,t:0};if(i<We[t+1].d0){let e=(i-We[t].d1)/(We[t+1].d0-We[t].d1);return{a:t,b:t+1,t:e*e*(3-2*e)}}}return{a:0,b:0,t:0}}function ah(i){let t=oh(i);return t.t<.5?t.a:t.b}var Ft=i=>-i,Js=60;function Ey(){return new T.ShaderMaterial({uniforms:Object.assign({},Ct),vertexShader:"varying vec3 vWP; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform vec3 uFogCol, uInk, uPaper; uniform float uFogNear, uFogFar, uNight; varying vec3 vWP; ${Qe}${pi}
void zone(float d, out vec3 A, out vec3 B, out vec3 D){
  vec3 A0=vec3(1.,.86,.91), B0=vec3(1.,.95,.96), D0=vec3(.97,.75,.84);
  vec3 A1=vec3(.969,.639,.776), B1=vec3(1.,.824,.886), D1=vec3(.925,.553,.725);
  vec3 A3=vec3(.957,.627,.784), B3=vec3(1.,.816,.886), D3=vec3(.69,.54,.86);
  vec3 A4=vec3(.36,.50,.86), B4=vec3(.60,.70,.94), D4=vec3(.22,.36,.74);
  float w1=smoothstep(300.,360.,d), w3=smoothstep(1060.,1130.,d), w4=smoothstep(1460.,1530.,d);
  A=mix(mix(mix(A0,A1,w1),A3,w3),A4,w4); B=mix(mix(mix(B0,B1,w1),B3,w3),B4,w4); D=mix(mix(mix(D0,D1,w1),D3,w3),D4,w4);
}
void main(){ vec2 p = vWP.xz; float n = fbm(p*.045 + fbm(p*.02)*2.); float m = fbm2(p*.13+7.);
  vec3 A,B,D; zone(-vWP.z + (n-.5)*60., A,B,D);
  float e2 = n + (m-.5)*.25;
  vec3 c = mix(D, A, smoothstep(.38,.43,n)); c = mix(c, B, smoothstep(.56,.60,e2));
  c *= 1. + (fbm2(p*.6)-.5)*.05;
  float dist = length(cameraPosition-vWP), fk = smoothstep(uFogNear, uFogFar, dist);
  vec2 pm = paintMask(vWP);
  float l1 = 1.-smoothstep(.0, fwidth(n)*1.6, abs(n-.405)), l2 = 1.-smoothstep(.0, fwidth(e2)*1.6, abs(e2-.58));
  vec3 paper = mix(uPaper, vec3(.24,.36,.74), uNight*.88);
  vec3 line = mix(paper, uInk, max(l1, l2*.6)*.55*(.7+.3*m)*(1.-fk));
  c = mix(line, c*(1.-pm.y*.12), pm.x);
  c = mix(c, uFogCol, fk);
  gl_FragColor = vec4(c,1.); }`})}function Ty(){return new T.ShaderMaterial({uniforms:Object.assign({},Ct,{uLemon:{value:Qt("#F8C318")},uLemon2:{value:Qt("#FFDB55")},uCob:{value:Qt("#2563D6")},uCob2:{value:Qt("#3C7CE6")},uGrout:{value:Qt("#F4E6C4")},uWash:{value:Qt("#5FC2A2")},uWalk:{value:Qt("#F3E3BF")},uLine:{value:Qt("#B8875A")}}),vertexShader:"varying vec3 vWP; varying vec3 vN; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP = wp.xyz; vN = normal; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`
uniform vec3 uLemon, uLemon2, uCob, uCob2, uGrout, uWash, uWalk, uLine, uInk, uPaper, uFogCol; uniform float uFogNear, uFogFar;
varying vec3 vWP; varying vec3 vN; ${Qe}${pi}
float aline(float d, float w){ float fw = fwidth(d)*1.2; return 1.-smoothstep(w-fw, w+fw, d); }
void main(){
  vec2 p = vWP.xz;
  if(vN.y < .5){ // \u5E7F\u573A\u7684\u4FA7\u8FB9\uFF1A\u5976\u767D\u539A\u8FB9\uFF08\u50CF\u4E00\u5757\u6D6E\u5728\u4E91\u4E0A\u7684\u74F7\u7816\u5C9B\uFF09
    vec3 c = mix(vec3(.96,.9,.78), vec3(.86,.74,.6), smoothstep(-.2,-1.2,vWP.y)); vec2 pm = paintMask(vWP); c = mix(mix(uPaper, uInk, .15), c, pm.x);
    gl_FragColor = vec4(mix(c, uFogCol, smoothstep(uFogNear, uFogFar, length(cameraPosition-vWP))),1.); return; }
  vec2 q = p + (vec2(fbm2(p*.6), fbm2(p*.6+5.3))-.5)*.10;
  float S = 3.;
  vec2 cell = floor(q/S), f = q/S - cell;
  float gd = min(min(f.x,1.-f.x), min(f.y,1.-f.y))*S;
  float hc = h21(cell+.31);
  float band = abs(mod(cell.x + cell.y*.8 + 40., 26.) - 13.) ;
  float chk = step(band, 1.4) + step(.88, hc);
  vec2 dq = mat2(.7071,-.7071,.7071,.7071) * q / .62;
  vec2 df = fract(dq);
  float checker = mod(floor(dq.x)+floor(dq.y), 2.);
  float dEdge = min(min(df.x,1.-df.x), min(df.y,1.-df.y))*.62;
  float wd = abs(mod(dot(q, normalize(vec2(1.,.9))) + 30., 60.) - 30.) ;
  float walk = 1.-smoothstep(2.2, 2.25, wd);
  float walkLine = aline(abs(wd-2.22), .025);
  float mt = fbm(q*.45);
  vec3 lem = mix(uLemon, uLemon2, smoothstep(.35,.75,mt)) * (1. + (fbm2(q*2.7)-.5)*.10);
  vec3 cob = mix(uCob, uCob2, fbm2(q*1.3)) * (1. + (fbm2(q*4.1)-.5)*.10);
  vec3 tile = lem;
  if(chk>.5){ tile = mix(lem, cob, checker); tile = mix(tile, uGrout, aline(dEdge, .018)*.65); }
  float wash = smoothstep(.62,.70, fbm(q*.12+2.)+ (fbm2(q*.9)-.5)*.12);
  tile = mix(tile, mix(uWash, tile, .35), wash*.55*(1.-chk*.6));
  vec3 col = mix(tile, uGrout*(1.+(fbm2(q*3.)-.5)*.06), aline(gd, .07));
  col = mix(col, uWalk*(1.+(fbm2(q*1.8)-.5)*.07), walk);
  col = mix(col, uLine, walkLine*.8);
  float dist = length(cameraPosition-vWP);
  float sl = 1.-smoothstep(.0, fwidth(gd)*1.6, gd);
  float sw = 1.-smoothstep(.0, fwidth(wd)*1.4, abs(wd-2.22));
  float ln = max(sl, sw*.8);
  if(chk>.5) ln = max(ln, (1.-smoothstep(.0, fwidth(dEdge)*1.3, dEdge))*.45);
  ln *= .75 + .25*fbm2(p*3.);
  vec3 line = mix(uPaper*(1.+(fbm2(p*2.)-.5)*.03), uInk, ln*.8);
  line = mix(line, uPaper, smoothstep(16., 40., dist)*.7);
  vec2 pm = paintMask(vWP);
  col *= 1. - pm.y*.18;
  col = mix(line, col, pm.x);
  col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, dist)*.6);
  gl_FragColor = vec4(col,1.);
}`})}function Cy(){return new T.ShaderMaterial({uniforms:Object.assign({},Ct,{uLamp:{value:Array.from({length:1},()=>new T.Vector4)}}),vertexShader:"varying vec3 vWP; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform vec3 uFogCol, uInk, uPaper, uL; uniform float uFogNear, uFogFar, uNight, uLitAll, uTime, uWave, uWaveOn; varying vec3 vWP; ${Qe}${pi}
void main(){ vec2 p = vWP.xz;
  float h = fbm(p*.18), hx = fbm(p*.18+vec2(.08,0.)), hz = fbm(p*.18+vec2(0.,.08));
  vec3 N = normalize(vec3((h-hx)*9., 1., (h-hz)*9.));
  float ndl = dot(N, normalize(uL))*.5+.5;
  vec3 lit = vec3(.96,.93,.85), sh = vec3(.64,.74,.95), dp = vec3(.40,.53,.86);
  vec3 c = mix(dp, mix(sh, lit, smoothstep(.52,.56,ndl)), smoothstep(.36,.40,ndl));
  // \u8857\u9053\uFF1A\u538B\u5B9E\u7684\u96EA + \u6696\u8272\u77F3\u677F\uFF0C\u8DEF\u706F\u4E0B\u4E00\u5708\u6696\u5149\uFF08\u6BCF 20 \u5355\u4F4D\u4E00\u5BF9\u706F\uFF09
  float street = 1.-smoothstep(5.6, 6.0, abs(p.x + (fbm2(p*.2)-.5)*.6));
  vec3 stone = mix(vec3(.62,.50,.44), vec3(.72,.60,.50), fbm2(floor(p*1.6)*.7));
  float joint = 1.-smoothstep(.0,.06, min(fract(p.x*1.6), fract(p.y*1.6+floor(p.x*1.6)*.5)));
  stone = mix(stone, stone*.8, joint);
  float snowOn = smoothstep(.36,.56, fbm(p*.7+3.));
  c = mix(c, mix(stone, lit*.95, snowOn), street*.85);
  float lz = mod(-p.y - 1530., 20.) - 10.;
  float pool = exp(-(pow(abs(p.x)-5.6,2.)+lz*lz)/8.)*(.55+.45*uLitAll) + exp(-(p.x*p.x)/40.)*.0;
  c += vec3(1.,.70,.32)*pool*.8*uNight;
  // \u5348\u591C\u949F\u58F0\uFF1A\u4E00\u5708\u6696\u91D1\u8272\u7684\u5149\u4ECE\u949F\u697C\u6CBF\u96EA\u5730\u6F3E\u5F00\uFF08\u706F\u968F\u5B83\u4EAE\u8D77\uFF09\uFF0C\u8EAB\u540E\u7559\u4E0B\u6DE1\u6DE1\u7684\u6696\u8272
  { float wd = length(p - vec2(0.,-1912.)) + (fbm2(p*.08)-.5)*10.; float fr = exp(-pow((uWave - wd)/5.5, 2.)); float behind = smoothstep(uWave, uWave - 40., wd)*step(0., uWave); float ahead = smoothstep(uWave - 6., uWave + 10., wd); c = mix(c, mix(c*vec3(1.08,.93,.76) + vec3(.06,.03,0.), c*vec3(.5,.58,.86), ahead), uWaveOn); c += vec3(1.,.74,.36)*fr*.9*uWaveOn; }
  c *= 1. + (fbm2(p*2.3)-.5)*.05;
  float sp = step(.993, h21(floor(p*9.)))*smoothstep(.22,.0,length(fract(p*9.)-.5))*smoothstep(.6,.9,ndl); c += sp*.3;   // \u96EA\u7C92\u95EA\u5149
  float dist = length(cameraPosition-vWP), fk = smoothstep(uFogNear, uFogFar, dist);
  vec2 pm = paintMask(vWP);
  vec3 paper = mix(uPaper, vec3(.24,.36,.74), uNight*.88);
  float sl = (1.-smoothstep(.0, fwidth(abs(p.x)-5.8)*1.5, abs(abs(p.x)-5.8)));
  vec3 line = mix(paper, uInk, sl*.5*(1.-fk));
  line += vec3(1.,.72,.36)*pool*.25*uNight;
  c = mix(line, c*(1.-pm.y*.1), pm.x);
  c = mix(c, uFogCol, fk);
  gl_FragColor = vec4(c,1.); }`})}function Ry(i,t,e){let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function dp(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r,c=y=>y*y*(3-2*y),u=c(a),h=c(o),f=c(l),d=(y,g,p)=>y+(g-y)*p,m=(y,g,p)=>Ry(n+y,s+g,r+p);return d(d(d(m(0,0,0),m(1,0,0),u),d(m(0,1,0),m(1,1,0),u),h),d(d(m(0,0,1),m(1,0,1),u),d(m(0,1,1),m(1,1,1),u),h),f)}var Kl={};function gp(i,t){let e=i;if(!Kl[e]){Kl[e]=[];for(let n=0;n<16;n++){let s=new T.IcosahedronGeometry(1,i);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=Xl(s,1e-4);let r=s.attributes.position,a=n*13.7+3;for(let o=0;o<r.count;o++){let l=r.getX(o),c=r.getY(o),u=r.getZ(o),h=1+.13*(dp(l*1.2+a,c*1.2,u*1.2)-.5)*2+.04*(dp(l*3+a,c*3,u*3)-.5)*2;r.setXYZ(o,l*h,c*h,u*h)}Kl[e].push(s)}}return Kl[e][t%16]}function fp(i,t,e,n,s=3){let r=i.get(),a=pp(i,t,e,n,s),o=i.get();return i.set(r),a.userData.lo=pp(i,t,e,n,s-1),i.set(o),a}function pp(i,t,e,n,s){let r=[];for(let l=0;l<26;l++){let c=Math.pow(i(),.85),u=-3.2+c*n,h=(1.65-c*.7)*(.75+i()*.4),f=(1-c*.5)*.75,d=i()*6.28,m=Math.sqrt(i())*f,y=gp(s,Math.floor(i()*16)).clone(),g=y.attributes.position;for(let p=0;p<g.count;p++)g.setXYZ(p,g.getX(p)*h+t+Math.cos(d)*m,g.getY(p)*h*.9+u,g.getZ(p)*h+e+Math.sin(d)*m);r.push(y)}let o=fi(r);return o.computeVertexNormals(),o}function He(i,t){let e=t.det??3,n=i.get(),s=mp(i,t),r=i.get();return i.set(n),s.userData.lo=mp(i,Object.assign({},t,{det:Math.max(1,e-1)})),i.set(r),s}function mp(i,t){let e=[],n=t.base,s=t.det??3;for(let a=0;a<t.n;a++){let o=t.n>1?a/(t.n-1):.5,l=t.r0+(t.r1-t.r0)*i(),c,u,h;if(t.tower){let _=Math.pow(o,1.3);c=(i()-.5)*t.w*(1-_*.5),h=(i()-.5)*t.d*(1-_*.45),u=n+_*t.h+l*.2}else{c=(i()-.5)*t.w,h=(i()-.5)*t.d;let _=1-Math.min(1,Math.hypot(c/(t.w*.5),h/(t.d*.5)));u=n+l*(.15+.45*_)+_*(t.h||0)}let f=gp(s,Math.floor(i()*16)).clone(),d=t.squash||.82,m=i()*6.28,y=Math.cos(m),g=Math.sin(m),p=f.attributes.position;for(let _=0;_<p.count;_++){let b=p.getX(_)*l,S=p.getY(_)*l*d,v=p.getZ(_)*l,w=b*y-v*g,x=b*g+v*y,M=S+u;M<n&&(M=n-(n-M)*.18),p.setXYZ(_,w+c+t.x,M+t.y,x+h+t.z)}e.push(f)}let r=fi(e);return r.computeVertexNormals(),r}function xp(i){let t={obst:[],trav:[],pick:[],deco:[],anim:[],snowmen:[],glows:[],lamps:[]},e={body:$s({}),hull:Yl(),shPlaza:Zl("#DDB295"),shTown:Zl("#9AA6D8")};t.MAT=e;let n=new Map,s=(v,w,x)=>{let M=v+":"+Math.floor(w/Js)+(x?":s":"");return n.has(M)||n.set(M,{b:new wn,shadow:x}),n.get(M).b},r=(v,w,x="m",M=null)=>{s(x,w,M).addGroup(v)},a=new Map,o={paper:{lit:"#FFF4F7",mid:"#FFD6E4",deep:"#F4B3CB",rim:"#FFFFFF"},paperB:{lit:"#FFFBF0",mid:"#CFF0E6",deep:"#9ED9C8",rim:"#FFFFFF"},pink:{lit:"#FFE9F1",mid:"#FEB2CE",deep:"#F08DBA",rim:"#FFF8F0"},cream:{lit:"#FFF6EE",mid:"#FFD3E2",deep:"#F6A9C9",rim:"#FFFFFF"},far:{lit:"#FFF0F5",mid:"#FFCADD",deep:"#F8B0CD",rim:"#FFFFFF"},whale:{lit:"#FFE6F0",mid:"#F8B6D3",deep:"#CDA2DE",rim:"#FFF4FA"},whaleFar:{lit:"#FFD8E8",mid:"#E9A6D0",deep:"#A98AD6",rim:"#FFF4FA"},night:{lit:"#C4D2F6",mid:"#7E9AE4",deep:"#4D69C8",rim:"#EAF0FF"}},l=Object.keys(o),c=Yf(l.map(v=>o[v]));t.CM=o;let u=(v,w)=>(v.setAttribute("pal",new T.BufferAttribute(new Float32Array(v.attributes.position.count).fill(w),1)),v),h=(v,w,x)=>{w.computeBoundingBox();let M=w.boundingBox,D=Math.min(Math.abs(M.min.x),Math.abs(M.max.x))>40&&M.min.x*M.max.x>0,F=l.indexOf(v),P=D?"F"+Math.floor(x/150):"N"+Math.floor(x/Js);a.has(P)||a.set(P,{far:D,c:D?null:Math.floor(x/Js),hi:[],lo:[]});let E=a.get(P),L=w.userData.lo||w;D||E.hi.push(u(w,F)),E.lo.push(u(L,F))},f=new T.Raycaster,d=(v,w,x)=>{let M=new T.Mesh(v);v.computeBoundingSphere(),v.computeBoundingBox(),f.set(new T.Vector3(w,80,x),new T.Vector3(0,-1,0));let D=f.intersectObject(M)[0];return D?D.point.y:v.boundingBox.max.y},m=new T.Mesh(new T.SphereGeometry(150,40,20),Zf());m.renderOrder=-10,m.frustumCulled=!1,i.add(m),t.sky=m;let y=new T.Mesh(new T.PlaneGeometry(1600,2e3).rotateX(-Math.PI/2),Ey());y.position.set(0,-3.2,-760),i.add(y),t.floor=y;let g=new T.Mesh(new T.BoxGeometry(150,1.4,350).translate(0,-.7,0),Ty());g.position.set(0,0,Ft(912)),i.add(g),t.plaza=g;let p=new T.Mesh(new T.PlaneGeometry(320,520).rotateX(-Math.PI/2),Cy());p.position.set(0,0,Ft(1760)),i.add(p),t.snowG=p;{let w=new T.BufferGeometry,x=new Float32Array(900*3),M=new Float32Array(900),D=An(9);for(let R=0;R<900;R++){let U=D()*6.28,z=.06+Math.pow(D(),.7)*1.4,k=800;x.set([Math.cos(U)*Math.cos(z)*k,Math.sin(z)*k,Math.sin(U)*Math.cos(z)*k],R*3),M[R]=D()}w.setAttribute("position",new T.BufferAttribute(x,3)),w.setAttribute("r",new T.BufferAttribute(M,1));let F=new T.ShaderMaterial({uniforms:Object.assign({},Ct),transparent:!0,depthWrite:!1,vertexShader:"uniform float uTime; uniform vec2 uRes; attribute float r; varying float vA; void main(){ vA = .55+.45*sin(uTime*(1.+r*2.)+r*40.); vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_Position.z = gl_Position.w*.9999; gl_PointSize = (1.5+r*r*3.5)*(uRes.y/1920.)*1.6; }",fragmentShader:"uniform float uNight; varying float vA; void main(){ float d = length(gl_PointCoord-.5); float a = smoothstep(.5,.0,d); gl_FragColor = vec4(1.,.95,.82, a*vA*uNight); }"}),P=new T.Points(w,F);P.frustumCulled=!1,P.renderOrder=-9,i.add(P),t.stars=P;let E=new T.ShaderMaterial({uniforms:Object.assign({},Ct),transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); p.z = p.w*.9998; gl_Position = p; }",fragmentShader:`uniform float uNight; varying vec2 vUv; ${Qe} void main(){ vec2 q = vUv-.5; float d = length(q); float disc = smoothstep(.2,.19,d); float cres = smoothstep(.2,.19,length(q-vec2(.07,.05)));
        float halo = exp(-d*d*28.)*.45; vec3 c = vec3(1.,.95,.8)*(1.-.06*fbm2(vUv*9.)); float a = (disc*(1.-cres*.0) + halo)*uNight; gl_FragColor = vec4(c, a); }`}),L=new T.Mesh(new T.PlaneGeometry(150,150),E);L.renderOrder=-8,L.frustumCulled=!1,i.add(L),t.moon=L}let _=e;function b(v,w,x,M,D,F={}){let P=new T.Group;P.position.set(w,x,Ft(M)),P.rotation.y=D.ry??0;let E=k=>{let j=new wn,X=Qu(Object.assign({},D,k));return j.addGroup(X),j.build({body:_.body,hull:_.hull,shadow:F.shadow?v===4?e.shTown:e.shPlaza:null},{shadow:!!F.shadow})},L=E({}),R=E({wave:1,look:1}),U=E({wave:2,look:1});R.visible=U.visible=!1,P.add(L,R,U),i.add(P);let z={seg:v,x:w,y:x,d:M,root:P,idle:L,w1:R,w2:U,done:0,t:0,line:F.line||"",parent:F.parent||null,local:new T.Vector3(w,x,Ft(M))};return F.parent&&(F.parent.add(P),P.position.copy(F.localPos)),t.trav.push(z),z}let S=(v,w,x)=>{t.pick.push({x:v,y:w,d:x,got:0})};{let v=An(101),w=1;for(let M=46;M<292;M+=21+v()*9){w=-w;let D=w*(1+v()*4.2),F=fp(v,D,Ft(M),12.5);if(h(v()<.72?"paper":"paperB",F,M),t.obst.push({t:"cyl",x:D,d:M,r:1.45,y0:-9,y1:9.5}),v()<.45){let P=2+v()*4,E=-w*(1.5+v()*3.5),L=M+10,R=He(v,{n:4,w:1.6,d:1.6,r0:.7,r1:1,base:P-.7,h:.3,x:E,y:0,z:Ft(L),det:3});h("paper",R,L),t.obst.push({t:"sph",x:E,y:P-.1,d:L,r:1.15})}}for(let M=0;M<70;M++){let D=-30+v()*360,F=v()<.5?-1:1,P=F*(10+Math.pow(v(),1.3)*60),E=5+v()*9,L=-3+v()*9-Math.abs(P)*.02;h(v()<.6?"paper":"paperB",He(v,{n:4+(v()*3|0),w:E,d:E*.8,r0:E*.25,r1:E*.42,base:L-1,h:.5+v(),x:P,y:0,z:Ft(D),det:2}),D)}for(let M=0;M<46;M++){let D=-20+v()*360,F=(v()-.5)*70,P=6+v()*8;h("paper",He(v,{n:5,w:P,d:P*.7,r0:P*.25,r1:P*.4,base:-5,h:.4,x:F,y:0,z:Ft(D),det:2}),D)}for(let[M,D,F]of[[-46,120,38],[64,230,46],[-80,320,56]])h("paperB",He(v,{tower:!0,n:26,w:22,d:18,h:F,r0:4,r1:7,base:-4,squash:.95,x:M,y:0,z:Ft(D),det:2}),D);let x=[[4.6,78,{pose:"sit",shirt:tt.cobalt,pants:"#F3E6CC",hair:tt.navy,scarf:tt.gold,ry:-.6},"\u7ED9\u4E91\u4E0A\u7684\u90AE\u5DEE\uFF1A\u8F9B\u82E6\u5566"],[-5,136,{pose:"stand",shirt:tt.mint,pants:tt.cobaltDeep,hair:"#5A3A2A",hat:tt.lemon,bag:tt.orangey,ry:.7},"\u7ED9\u80CC\u5305\u5BA2\uFF1A\u524D\u9762\u6709\u597D\u5929\u6C14"],[5.2,196,{pose:"sit",shirt:"#F3E6CC",pants:tt.navy,hair:"#2A2440",beanie:tt.sakura,ry:-.5},"\u7ED9\u770B\u4E91\u7684\u4EBA\uFF1A\u5723\u8BDE\u5FEB\u4E50"],[-4.4,258,{pose:"stand",shirt:tt.sakura,pants:tt.navy,hair:"#3A2A20",scarf:tt.mint,ry:.5},"\u7ED9\u7B49\u4FE1\u7684\u4EBA\uFF1A\u4FE1\u5230\u5566"]];for(let[M,D,F,P]of x){let E=He(v,{n:4,w:2.2,d:1.8,r0:.7,r1:.95,base:0,h:.2,squash:.55,x:M,y:.3,z:Ft(D),det:3});h("paper",E,D);let L=d(E,M,Ft(D))-.06;b(0,M,L,D,Object.assign({s:2.1},F),{line:P});let R=Qf(F.bag||tt.orangey);R.position.set(M+.35,L,Ft(D)+.1),R.rotation.y=.4,r(R,D)}S(1.5,4.2,112),S(-2.2,2.4,232)}{let v=An(202);for(let P=0;P<190;P++){let E=300+v()*420,L=(v()-.5)*(46+v()*40),R=6+v()*6,U=Math.abs(L)<6?-.4:.9,z=He(v,{n:4+(v()*3|0),w:R,d:R*.8,r0:R*.3,r1:R*.52,base:-1.8,h:.2+v()*.9,x:L,y:-v()*.6,z:Ft(E),det:Math.abs(L)<11?3:2});if(z.computeBoundingBox(),z.boundingBox.max.y>U&&Math.abs(L)<9){let k=U-z.boundingBox.max.y;z.translate(0,k,0),z.userData.lo.translate(0,k,0)}h(v()<.25?"cream":"pink",z,E)}for(let P=0;P<70;P++){let E=330+v()*420,L=v()<.5?-1:1,R=L*(45+v()*140),U=1.5+v()*1.5;h(v()<.5?"far":"pink",He(v,{n:6,w:10*U,d:7*U,r0:2.6*U,r1:4*U,base:-2,h:(1+v()*2)*U,x:R,y:0,z:Ft(E),det:2}),E)}for(let[P,E,L,R]of[[-26,420,26,20],[40,520,40,26],[-58,620,52,34],[70,700,58,36]])h("pink",He(v,{tower:!0,n:34,w:R*1.1,d:R*.8,h:L*.85,r0:R*.16,r1:R*.3,base:-2,squash:.95,x:P,y:0,z:Ft(E),det:2}),E);h("cream",He(v,{n:12,w:46,d:22,r0:7,r1:12,base:0,h:6,squash:.7,x:-40,y:30,z:Ft(480),det:2}),480),h("cream",He(v,{n:8,w:26,d:14,r0:4,r1:7,base:0,h:3,squash:.65,x:44,y:44,z:Ft(600),det:2}),600);let w=1;for(let P=380;P<680;P+=22+v()*10)if(w=-w,v()<.55){let E=w*(1+v()*4);h(v()<.5?"pink":"cream",fp(v,E,Ft(P),11.5),P),t.obst.push({t:"cyl",x:E,d:P,r:1.5,y0:-9,y1:9.5})}else{let E=w*(v()*4.5),L=2.6+v()*3.6,R=1+v()*.5;h("cream",He(v,{n:5,w:R*1.6,d:R*1.6,r0:R*.62,r1:R*.85,base:L-R*.7,h:.2,x:E,y:0,z:Ft(P),det:3,squash:.9}),P),t.obst.push({t:"sph",x:E,y:L-.05,d:P,r:R*1.05})}let x=[[4.8,410,{pose:"sit",shirt:tt.cobalt,pants:"#F3E6CC",hair:tt.navy,scarf:tt.gold,ry:-.5},"\u7ED9\u4E91\u4E0A\u7684\u65C5\u4EBA\uFF1A\u7C89\u8272\u7684\u4E91\u5F88\u597D\u5403\u5417"],[-5.2,478,{pose:"stand",shirt:"#F3E6CC",pants:tt.navy,hair:"#2A2440",bag:tt.orangey,ry:.6},"\u7ED9\u62CE\u7BB1\u5B50\u7684\u4EBA\uFF1A\u4E00\u8DEF\u5E73\u5B89"],[5.4,556,{pose:"sit",shirt:tt.mint,pants:tt.cobaltDeep,hair:"#5A3A2A",hat:tt.lemon,ry:-.7},"\u7ED9\u6234\u8349\u5E3D\u7684\u4F60\uFF1A\u5E73\u5B89\u591C\u5FEB\u4E50"],[-4.8,636,{pose:"stand",shirt:tt.lemon,pants:tt.cobaltDeep,hair:tt.navy,beanie:tt.mint,ry:.4},"\u7ED9\u770B\u65E5\u843D\u7684\u4EBA\uFF1A\u660E\u5929\u89C1"]];for(let[P,E,L,R]of x){let U=He(v,{n:5,w:4.5,d:3.4,r0:1.3,r1:1.7,base:-1.6,h:.4,squash:.6,x:P,y:-.4,z:Ft(E),det:3});h("pink",U,E);let z=d(U,P,Ft(E))-.06;b(1,P,z,E,Object.assign({s:2.2},L),{line:R})}S(-1.5,3.4,470),S(2.4,5.2,612);let M=fo({flying:!0}),D=new wn;D.addGroup(M);let F=D.build(e);F.position.set(-16,9,Ft(430)),F.rotation.y=0,F.scale.setScalar(1.6),i.add(F),t.anim.push({k:"aircraft",o:F,d0:430,v:11,x:-16,y:9});for(let P=0;P<26;P++){let E=(P-12.5)*7+(v()-.5)*3,L=712+v()*10;P>=11&&P<=14||h(v()<.5?"cream":"pink",He(v,{tower:!0,n:16,w:12,d:14,h:30+v()*14,r0:4,r1:6.5,base:-3,squash:.95,x:E,y:0,z:Ft(L),det:2}),L)}}{let v=new T.ShaderMaterial({uniforms:{uTime:Ct.uTime,uA:{value:0}},transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime, uA; varying vec2 vUv; ${Qe}
void main(){ vec2 q = vUv-.5; float r = length(q)*2.; float an = atan(q.y, q.x);
  float rays = pow(.5+.5*sin(an*11. + fbm2(vec2(an*2., uTime*.05))*4. + uTime*.04), 5.) * .8 + pow(.5+.5*sin(an*23. - uTime*.03), 8.)*.4;
  float a = exp(-r*r*9.)*1.2 + rays*pow(max(0., 1.-r), 2.2)*.7 + exp(-r*r*40.)*.8;
  gl_FragColor = vec4(vec3(1.,.95,.84)*a*uA, 1.); }`}),w=new T.Mesh(new T.PlaneGeometry(1,1),v);w.scale.setScalar(420),w.renderOrder=-1,w.frustumCulled=!1,i.add(w),t.sun=w}{let v=An(303),w=e.shPlaza,x=(P,E,L)=>{L!=null&&P.position.set(L,0,Ft(E)),r(P,E,"p",w)},M=fo();M.position.set(3.2,0,Ft(830)),M.rotation.y=-.55,x(M,830),t.obst.push({t:"box",x:3.2,d:830,hx:2.3,hz:2,y1:1.25});let D=fo({main:"#2BA58A",accent:tt.sakura,ink:"#0E4A40"});D.position.set(-3.6,0,Ft(1e3)),D.rotation.y=.7,x(D,1e3),t.obst.push({t:"box",x:-3.6,d:1e3,hx:2.3,hz:2,y1:1.25});for(let P of[790,905,1040]){let E=ih(),L=ih();E.position.set(-6.4,0,Ft(P)),L.position.set(6.4,0,Ft(P+1.5)),x(E,P),x(L,P),x(np(-6.4,Ft(P),6.4,Ft(P+1.5),3.3,.55),P),t.obst.push({t:"cyl",x:-6.4,d:P,r:.25,y0:0,y1:3.4},{t:"cyl",x:6.4,d:P+1.5,r:.25,y0:0,y1:3.4},{t:"seg",ax:-6.4,bx:6.4,d:P+.75,y:3.3,sag:.55,r:.28})}for(let[P,E,L]of[[-1.8,852,2.4],[2.6,940,2.2],[-.6,968,2.6],[1.2,1022,2.3],[-4.2,880,2],[5,990,2]]){let R=Jl(L,{seed:E});R.position.set(P,0,Ft(E)),x(R,E),t.obst.push({t:"cyl",x:P,d:E,r:.32*L,y0:0,y1:.92*L})}for(let P=775;P<1060;P+=30)for(let E of[-1,1]){let L=sh(!1,2.4);L.position.set(E*7.6,0,Ft(P+(E>0?15:0))),L.rotation.y=E>0?Math.PI:0,x(L,P)}for(let P=0;P<26;P++){let E=770+v()*285,L=(v()<.5?-1:1)*(2+v()*9),R=th(["#A9C0D3","#F3E6CC","#B8E0D2"][P%3]);R.position.set(L,0,Ft(E)),R.rotation.y=v()*6,R.scale.setScalar(1.25),x(R,E)}for(let P=0;P<8;P++){let E=780+v()*270,L=(v()<.5?-1:1)*(6+v()*6),R=nh();R.position.set(L,0,Ft(E)),R.rotation.y=v()*6,R.scale.setScalar(1.3),x(R,E)}for(let P=0;P<10;P++){let E=770+v()*285,L=(v()<.5?-1:1)*(8+v()*10),R=Jl(1.2+v()*.6,{seed:P});R.position.set(L,0,Ft(E)),x(R,E)}for(let P=0;P<14;P++){let E=770+v()*285,L=(v()<.5?-1:1)*(3+v()*8),R=new T.Group;for(let[U,z,k]of[[0,0,tt.cobalt],[.18,.18,"#F3E6CC"],[.12,-.18,tt.orangey]]){let j=Y(new T.CylinderGeometry(.06,.06,.12,10).translate(0,.06,0),k,{w:1});j.position.set(U,0,z),R.add(j)}R.position.set(L,0,Ft(E)),R.scale.setScalar(1.4),x(R,E)}for(let P=0;P<16;P++){let E=772+P*18+v()*8,L=P%2?1:-1,R=L*(7.8+v()*4);x(cp(v),E,R)}for(let P=0;P<18;P++){let E=770+v()*290,L=(v()<.5?-1:1)*(2.4+v()*9),R=up(v);R.position.set(L,0,Ft(E)),x(R,E)}for(let[P,E]of[[-8.5,860],[8.8,960],[-8.2,1046]]){let L=hp();L.position.set(P,0,Ft(E)),x(L,E)}let F=[[-4.6,812,{pose:"sit",shirt:tt.sakura,pants:tt.cobaltDeep,hair:"#2A2440",ry:.8},"\u7ED9\u91CE\u9910\u7684\u4EBA\uFF1A\u591A\u5E26\u4E00\u5757\u86CB\u7CD5","picnic"],[4.8,866,{pose:"stand",shirt:tt.mint,pants:"#F3E6CC",hair:tt.navy,scarf:tt.sakura,ry:-2.4},"\u7ED9\u753B\u753B\u7684\u4EBA\uFF1A\u4F60\u753B\u7684\u5929\u7A7A\u771F\u597D\u770B","easel"],[-4.4,924,{pose:"lie",shirt:"#F6EEDC",pants:tt.navy,hair:"#6A3A26",ry:2.4},"\u7ED9\u6652\u592A\u9633\u7684\u4EBA\uFF1A\u522B\u7761\u7740\u5566","chair"],[-1.4,1004,{pose:"crouch",shirt:"#E9A23B",pants:"#3A4A78",hair:"#3A2A20",hat:"#F3E6CC",ry:1.3},"\u7ED9\u4FEE\u98DE\u673A\u7684\u5E08\u5085\uFF1A\u660E\u5929\u4F1A\u662F\u6674\u5929","tools"],[4.6,1050,{pose:"carry",shirt:tt.cobalt,pants:"#2E3355",hair:"#1E2340",ry:.8},"\u7ED9\u4E3E\u7740\u753B\u677F\u7684\u4EBA\uFF1A\u4F60\u5728\u7B49\u8C01","board"]];for(let[P,E,L,R,U]of F){let z=b(2,P,L.pose==="lie"?.2:0,E,Object.assign({s:2.3},L),{line:R,shadow:!0});if(U==="picnic"){let k=tp();k.position.set(P+.5,0,Ft(E)+.2),k.scale.setScalar(2.1),x(k,E)}if(U==="easel"){let k=ep();k.position.set(P-.55,0,Ft(E)-.3),k.rotation.y=.6,k.scale.setScalar(2.1),x(k,E)}if(U==="chair"){let k=nh();k.position.set(P,0,Ft(E)),k.rotation.y=2.4,k.scale.setScalar(2.1),x(k,E),z.root.position.y=.36}if(U==="tools"){let k=th();k.position.set(P+.8,0,Ft(E)+.5),k.scale.setScalar(2.1),x(k,E)}if(U==="board"){let k=new T.Group,j=Y(new T.BoxGeometry(.42,.02,.3),tt.sakura,{ink:"#9A4A6A"});j.position.set(0,.3*2.3,-.15*2.3),j.rotation.x=-.2,k.add(j),k.position.copy(z.root.position),k.rotation.y=.8,x(k,E)}}S(0,2.2,885),S(-2.5,1.6,975),t.takeoff=[];for(let[P,E,L,R]of[[-2.6,0,{},1.7],[-6.2,7,{main:"#2BA58A",accent:tt.sakura,ink:"#0E4A40"},1.5],[3.6,4,{main:tt.lemon,cream:"#FFF6EA",accent:tt.cobalt,ink:"#7A5A10"},1.6]]){let U=new wn;U.addGroup(fo(Object.assign({flying:!0},L)));let z=U.build(e);z.scale.setScalar(R),i.add(z),t.takeoff.push({o:z,x:P,d0:858+E,s0:R})}for(let P=0;P<34;P++){let E=(P-16.5)*4.4+(v()-.5)*2,L=1074+v()*22,R=6+v()*4,U=Math.abs(E)<9,z=He(v,{n:5,w:R,d:R*.9,r0:R*.28,r1:R*.45,base:-2.2,h:.3+v()*.6,x:E,y:0,z:Ft(L),det:U?3:2,squash:.7});z.computeBoundingBox();let k=U?.35:1.6+v()*1.6;if(z.boundingBox.max.y>k){let j=k-z.boundingBox.max.y;z.translate(0,j,0),z.userData.lo.translate(0,j,0)}h(P%3?"whale":"cream",z,L)}}{let v=An(404);for(let E=0;E<110;E++){let L=1090+v()*420,R=(v()-.5)*(60+v()*60),U=7+v()*7,z=He(v,{n:4+(v()*3|0),w:U,d:U*.8,r0:U*.3,r1:U*.5,base:-2.4,h:.2+v()*.8,x:R,y:-v()*.8,z:Ft(L),det:Math.abs(R)<11?3:2});if(z.computeBoundingBox(),Math.abs(R)<10&&z.boundingBox.max.y>-.2){let k=-.2-z.boundingBox.max.y;z.translate(0,k,0),z.userData.lo.translate(0,k,0)}h("whale",z,L)}for(let E=0;E<50;E++){let L=1100+v()*420,R=v()<.5?-1:1,U=R*(40+v()*150),z=1.5+v()*2;h("whaleFar",He(v,{n:6,w:10*z,d:7*z,r0:2.6*z,r1:4*z,base:-2,h:(1+v()*3)*z,x:U,y:0,z:Ft(L),det:2}),L)}for(let E=0;E<14;E++){let L=1150+E*24,R=30+E*4+v()*8;h("whale",He(v,{n:7,w:26,d:14,r0:4,r1:7,base:6+E*.8,h:2,squash:.55,x:R,y:0,z:Ft(L),det:2}),L)}let w=1;for(let E=1150;E<1450;E+=20+v()*9){w=-w;let L=w*(v()*4.6),R=2.4+v()*4,U=1.1+v()*.5;h("whale",He(v,{n:5,w:U*1.6,d:U*1.6,r0:U*.62,r1:U*.85,base:R-U*.7,h:.2,x:L,y:0,z:Ft(E),det:3,squash:.9}),E),t.obst.push({t:"sph",x:L,y:R-.05,d:E,r:U*1.05})}let x={body:$s({noPaint:!0,rim:.3,rimCol:"#B9C2F6",mottle:.06}),hull:e.hull};t.whales=[];let M=E=>{let L=ap(E.col||"#1F2D80",E),R=new T.Group,U=(j,X)=>{let K=new wn,it=new T.Object3D;it.position.copy(X),it.updateMatrixWorld(!0),K.addGroup(j,it);let wt=K.build(x);return wt.hullMesh&&(wt.hullMesh.visible=!E.noHull),wt},z=new T.Vector3;if(E.simple){let j=new T.Group;L.rear.position.set(0,0,0),j.add(L.front,L.rear);let X=L.fluke;X.position.set(0,0,Ie.flukeZ),j.add(X);for(let[K,it]of[[L.finL,-1],[L.finR,1]])K.position.set(it*Ie.finX,Ie.finY,Ie.finZ),j.add(K);R.add(U(j,z))}else{let j=U(L.front,z);R.add(j);let X=new T.Group;X.position.set(0,0,Ie.rearZ),R.add(X),X.add(U(L.rear,new T.Vector3(0,0,Ie.rearZ)));let K=new T.Group;K.position.set(0,0,Ie.flukeZ-Ie.rearZ),X.add(K),K.add(U(L.fluke,z));let it=[];for(let[wt,Bt]of[[L.finL,-1],[L.finR,1]]){let J=new T.Group;J.position.set(Bt*Ie.finX,Ie.finY,Ie.finZ),J.add(U(wt,z)),R.add(J),it.push(J)}R.userData.rig={rp:X,fp:K,fins:it}}R.scale.setScalar(E.s),i.add(R);let k=Object.assign({o:R,ph:E.ph??Math.random()*6,t:0,spT:2+Math.random()*6},E);return t.whales.push(k),k};for(let[E,L,R,U,z,k]of[[-10,10,1192,3.6,0,.8],[9.5,13,1212,4.2,1.7,-.65],[19,7,1180,3,3.1,-1]])M({k:"rise",x:E,yE:L,y0:-16,d:R,s:U,ph:z,ry:k,col:"#1D2B7C"});{let E=M({k:"giant",x:-9.6,y:-.6,d:1262,s:4.2,ph:.4,col:"#1A2672"});t.obst.push({t:"whale",ref:E.o,d:1262,r:4}),t.whaleGiant=E}{let E=M({k:"cross",y:8.6,d:1336,s:1.6,col:"#22318A"});t.obst.push({t:"whale",ref:E.o,d:1336,r:1.6})}let F=M({k:"carry",x:-6.4,y:-.35,d0:1180,s:.9,col:"#2A3A96"}).o;t.obst.push({t:"sph",ref:F,x:-6.4,y:-.2,d:1180,r:.95,move:1});for(let[E,L,R,U,z]of[[30,7,1240,2.6,.55],[-34,12,1300,3,.5],[40,16,1360,3.4,.6],[-28,5,1420,2.4,.45]])M({k:"swim",x:E,y:L,d:R,s:U,sp:z,ry:(L>=12?1:-1)*Math.sign(E)*-.75*-1,col:"#22318A"});for(let[E,L,R,U,z]of[[-110,38,1330,8.5,-.35],[130,46,1250,10,.3],[-150,26,1440,7,.15]])M({k:"far",x:E,y:L,d:R,s:U,ry:z,simple:!0,noHull:!0,col:"#22318A"});t.whaleCarry=F;let P=[[5,1214,{pose:"sit",shirt:tt.sakura,pants:tt.navy,hair:tt.navy,scarf:tt.gold,ry:-.6},"\u7ED9\u8FFD\u9CB8\u9C7C\u7684\u4EBA\uFF1A\u5B83\u4EEC\u4E5F\u5728\u9001\u4FE1"],[5.4,1296,{pose:"stand",shirt:tt.cobalt,pants:"#F3E6CC",hair:"#3A2A20",hat:"#F6ECD6",ry:-.4},"\u7ED9\u5B88\u706F\u5854\u7684\u4EBA\uFF1A\u4ECA\u665A\u6709\u661F\u661F"],[-4.6,1392,{pose:"sit",shirt:tt.lemon,pants:tt.cobaltDeep,hair:"#2A2440",beanie:tt.mint,ry:.6},"\u7ED9\u6570\u661F\u661F\u7684\u4EBA\uFF1A\u7B2C\u4E00\u9897\u662F\u4F60\u7684"]];for(let[E,L,R,U]of P){let z=He(v,{n:4,w:2.4,d:2,r0:.75,r1:1,base:0,h:.2,squash:.55,x:E,y:.2,z:Ft(L),det:3});h("whale",z,L);let k=d(z,E,Ft(L))-.06;b(3,E,k,L,Object.assign({s:2.1},R),{line:U})}b(3,0,0,1180,{s:2/.9,pose:"sit",shirt:tt.mint,pants:"#F3E6CC",hair:"#5A3A2A",scarf:tt.sakura,ry:Math.PI},{line:"\u7ED9\u9A91\u9CB8\u9C7C\u7684\u5B69\u5B50\uFF1A\u6293\u7D27\u5566",parent:F,localPos:new T.Vector3(0,.86,-.9)}),S(1.2,5,1250),S(-1.8,2.6,1410);for(let E=0;E<26;E++){let L=(E-12.5)*7+(v()-.5)*3,R=1478+v()*14;E>=11&&E<=14||h(E%3?"whale":"night",He(v,{tower:!0,n:16,w:12,d:14,h:30+v()*16,r0:4,r1:6.5,base:-3,squash:.95,x:L,y:0,z:Ft(R),det:2}),R)}}{let v=An(505),w=e.shTown,x=(E,L)=>r(E,L,"t",w);for(let E of[-1,1])for(let L of[0,1,2]){let R=1508+v()*3;for(;R<1990;){let U=rp(v,L===2?{h:1.4+v()*1.4}:{}),z=U.userData.size,k=E*((L===0?8.6:L===1?14.5:22)+z.w/2+v()*(L?2.5:.8));if(U.position.set(k,0,Ft(R+z.d/2)),U.rotation.y=(v()-.5)*.08,x(U,R),U.updateMatrixWorld(!0),U.traverse(j=>{if(j.userData.win!=null){let X=j.getWorldPosition(new T.Vector3);X.x+=(j.userData.nx||0)*.25,X.z+=(j.userData.nz||0)*.25,t.glows.push(X.x,X.y,X.z,j.userData.win)}}),v()<.35){let j=eh(1.6+v(),R|0);j.position.set(k+E*(v()*2),0,Ft(R+z.d+.7)),x(j,R)}R+=z.d+.9+v()*(L?2.5:1.2)}}for(let E=0;E<90;E++){let L=1500+v()*500,R=v()<.5?-1:1,U=R*(30+v()*60),z=eh(2.5+v()*2,E);z.position.set(U,0,Ft(L)),r(z,L,"t")}for(let E=1540;E<1900;E+=20)for(let L of[-1,1]){let R=sh(!0,2.7);R.position.set(L*5.9,0,Ft(E)),R.rotation.y=L>0?Math.PI:0,x(R,E),t.obst.push({t:"cyl",x:L*5.9,d:E,r:.22,y0:0,y1:2.9}),t.lamps.push(new T.Vector3(L*5.54,2.6,Ft(E)))}for(let[E,L,R]of[[-.8,1586,3.4],[2.2,1694,3.2],[-2.6,1782,3.6],[.6,1846,3.2]]){let U=Jl(R,{night:!0,snow:!0,noPot:!0,seed:L});U.position.set(E,0,Ft(L)),x(U,L),t.obst.push({t:"cyl",x:E,d:L,r:.3*R,y0:0,y1:.92*R})}for(let[E,L]of[[3.4,1622],[-3.6,1734],[3,1812]]){let R=ip();R.position.set(E,0,Ft(L)),R.rotation.y=v()*.6-.3,R.scale.setScalar(1.3),x(R,L),t.obst.push({t:"sph",x:E,y:.7,d:L,r:.62})}for(let E of[1560,1662,1756,1876]){let L=new T.Group,R=24,U=.9,z=4.6;for(let k=0;k<R;k++){let j=k/R,X=(k+1)/R,K=new T.Vector3(-8.6+17.2*j,z-Math.sin(Math.PI*j)*U,Ft(E)),it=new T.Vector3(-8.6+17.2*X,z-Math.sin(Math.PI*X)*U,Ft(E)),wt=Y(new T.CylinderGeometry(.13,.13,K.distanceTo(it)+.05,6),k%2?"#1E7A62":"#196A55",{ink:"#0C3E34",w:1.2});if(wt.position.copy(K).add(it).multiplyScalar(.5),wt.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),it.clone().sub(K).normalize()),L.add(wt),k%2===0){let Bt=Y(new T.SphereGeometry(.09,8,6),k%4?"#FFE3A0":tt.gold,{outline:!1,shadow:!1,emis:1.01});Bt.position.copy(K).add(new T.Vector3(0,-.16,0)),L.add(Bt)}}r(L,E,"t"),t.obst.push({t:"seg",ax:-8.6,bx:8.6,d:E,y:z,sag:U,r:.2})}let M=[[4.4,1604,{pose:"stand",shirt:tt.cobalt,pants:tt.navy,hair:"#3A2A20",beanie:tt.lemon,scarf:tt.sakura,ry:-.9},"\u7ED9\u5806\u96EA\u4EBA\u7684\u5B69\u5B50\uFF1A\u9F3B\u5B50\u6B6A\u5566"],[-4.8,1672,{pose:"stand",shirt:tt.mint,pants:"#F3E6CC",hair:tt.navy,beanie:tt.sakura,scarf:tt.gold,ry:.9},"\u7ED9\u5531\u8BD7\u7684\u4EBA\uFF1A\u518D\u5531\u4E00\u9996"],[5.2,1744,{pose:"stand",shirt:"#F3E6CC",pants:tt.cobaltDeep,hair:"#2A2440",hat:tt.navy,scarf:tt.mint,ry:-1.2},"\u7ED9\u90AE\u7B52\u8FB9\u7684\u4EBA\uFF1A\u8FD9\u5C01\u662F\u4F60\u7684"],[-4.6,1820,{pose:"sit",shirt:tt.sakura,pants:tt.navy,hair:"#6A3A26",beanie:tt.mint,ry:1},"\u7ED9\u957F\u6905\u4E0A\u7684\u4F60\uFF1A\u5723\u8BDE\u5FEB\u4E50"]];for(let[E,L,R,U]of M)b(4,E,R.pose==="sit"?.5:0,L,Object.assign({s:2.2},R),{line:U,shadow:!0});{let E=sp();E.position.set(6.1,0,Ft(1745.6)),E.scale.setScalar(1.6),x(E,1744)}{let E=new T.Group,L=Y(new T.BoxGeometry(1.4,.08,.42).translate(0,.42,0),"#7A5A48",{ink:"#3A2A20"});E.add(L);let R=Y(new T.BoxGeometry(1.4,.4,.06).translate(0,.7,.2),"#7A5A48",{ink:"#3A2A20"});E.add(R);for(let z of[-1,1])E.add(Y(new T.BoxGeometry(.08,.42,.4).translate(z*.6,.21,0),tt.navy,{ink:"#141A34"}));let U=Y(new T.BoxGeometry(1.4,.06,.42).translate(0,.49,0),"#F2F5FF",{ink:"#8890B4",w:1});E.add(U),E.position.set(-4.6,0,Ft(1820)),E.rotation.y=Math.PI/2+1,E.scale.setScalar(1.3),x(E,1820)}for(let E=0;E<2;E++){let L=Qu({pose:"stand",shirt:[tt.lemon,tt.cobalt][E],pants:tt.navy,hair:tt.navy,beanie:[tt.mint,tt.lemon][E],s:2.2});L.position.set(-5.3-E*.5,0,Ft(1672)+(E-.5)*.9),L.rotation.y=1.2,x(L,1672)}S(0,2,1640),S(-1.6,3.4,1790);let D=op();D.position.set(0,0,Ft(Li));let F=new wn;F.addGroup(D);let P=F.build({body:e.body,hull:e.hull,shadow:w},{shadow:!0});i.add(P),t.tower=P,t.towerTop=new T.Vector3(0,13.9,Ft(Li))}t.meshes=[],t.cloudLod=[];for(let v of a.values()){let w=fi(v.lo);if(w.computeBoundingSphere(),v.far){let F=new T.Mesh(w,c[2]);i.add(F),t.meshes.push(F);continue}let x=fi(v.hi),M=Ku(x,c),D=Ku(w,c);D.visible=!1,i.add(M,D),t.meshes.push(M,D),t.cloudLod.push({d0:v.c*Js,d1:v.c*Js+Js,hi:M,lo:D})}t.lod=v=>{for(let w of t.cloudLod){let M=Math.max(0,w.d0-v,v-w.d1)<32;w.hi.visible=M,w.lo.visible=!M}};for(let[v,{b:w,shadow:x}]of n){let M=w.build({body:e.body,hull:e.hull,shadow:x},{shadow:!!x});i.add(M),t.meshes.push(M)}for(let v of t.lamps)t.glows.push(v.x,v.y-.1,v.z,-1);{let v=t.glows.length/4,w=new T.BufferGeometry,x=new Float32Array(v*3),M=new Float32Array(v);for(let P=0;P<v;P++)x.set(t.glows.slice(P*4,P*4+3),P*3),M[P]=t.glows[P*4+3];w.setAttribute("position",new T.BufferAttribute(x,3)),w.setAttribute("th",new T.BufferAttribute(M,1));let D=new T.ShaderMaterial({uniforms:Object.assign({},Ct),transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,vertexShader:`uniform float uLitAll, uNight, uTime, uWave, uWaveOn; uniform vec2 uRes; attribute float th; varying float vA; void main(){ float lamp = step(th, -.5); float wd = length(position.xz - vec2(0.,-1912.)); float on = mix(max(step(th, .62), step(th, uLitAll)), step(wd + max(th,0.)*14., uWave), uWaveOn); on = max(on, lamp);
        float front = exp(-pow((uWave - wd - max(th,0.)*14.)/8., 2.))*uWaveOn*(1.-lamp);
        vA = on*uNight*(.75+.25*sin(uTime*1.3+position.x*2.1+position.z))*(1.+front*1.6)*(1.+uWaveOn*.35); vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = (lamp>.5 ? 3.2 : 1.3*(1.+front*1.4+uWaveOn*.7))*90.*(uRes.y/1920.)/max(-mv.z,1.); }`,fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord-.5)*2.; float a = exp(-d*d*3.5)*(1.-d); gl_FragColor = vec4(1.,.74,.36, max(a,0.)*vA*.72); }"}),F=new T.Points(w,D);F.renderOrder=6,i.add(F),t.glowPts=F}return t.trav.forEach((v,w)=>v.i=w),t}var ct=null,Jn=null,gi=null,Ni=null,Ks=null,mo=null,js=null,lh=!1,tc=i=>440*Math.pow(2,(i-69)/12),ch={C4:60,D4:62,E4:64,F4:65,G4:67,A4:69,B4:71,C5:72,D5:74,E5:76,F5:77,G5:79},vp=[["G4",3],["A4",1],["G4",2],["E4",6],["G4",3],["A4",1],["G4",2],["E4",6],["D5",4],["D5",2],["B4",6],["C5",4],["C5",2],["G4",6],["A4",4],["A4",2],["C5",3],["B4",1],["A4",2],["G4",3],["A4",1],["G4",2],["E4",6],["A4",4],["A4",2],["C5",3],["B4",1],["A4",2],["G4",3],["A4",1],["G4",2],["E4",6],["D5",4],["D5",2],["F5",3],["D5",1],["B4",2],["C5",6],["E5",6],["C5",3],["G4",1],["E4",2],["G4",3],["F4",1],["D4",2],["C4",12]],_p=["C3","C3","C3","C3","G2","G2","C3","C3","F2","F2","C3","C3","F2","F2","C3","C3","G2","G2","C3","C3","C3","G2","C3","C3"],Py={C3:48,G2:43,F2:41},yp={C3:[60,64,67],G2:[59,62,67],F2:[60,65,69]},is=.36;function Iy(i=2.6){let t=ct.sampleRate*i,e=ct.createBuffer(2,t,ct.sampleRate);for(let n=0;n<2;n++){let s=e.getChannelData(n);for(let r=0;r<t;r++)s[r]=(Math.random()*2-1)*Math.pow(1-r/t,2.6)}return e}var Ql=null;function Fy(){if(ct){ct.state==="suspended"&&ct.resume();return}try{ct=new(window.AudioContext||window.webkitAudioContext)}catch{ct=null;return}Jn=ct.createGain(),Jn.gain.value=lh?0:.9,Jn.connect(ct.destination),Ks=ct.createConvolver(),Ks.buffer=Iy();let i=ct.createGain();i.gain.value=.5,Ks.connect(i),i.connect(Jn),gi=ct.createGain(),gi.gain.value=.55,gi.connect(Jn);let t=ct.createGain();t.gain.value=.55,gi.connect(t),t.connect(Ks),Ni=ct.createGain(),Ni.gain.value=.8,Ni.connect(Jn);let e=ct.createGain();e.gain.value=.35,Ni.connect(e),e.connect(Ks),Ql=ct.createBuffer(1,ct.sampleRate*2,ct.sampleRate);let n=Ql.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;let s=ct.createBufferSource();s.buffer=Ql,s.loop=!0,js=ct.createBiquadFilter(),js.type="lowpass",js.frequency.value=500,mo=ct.createGain(),mo.gain.value=0,s.connect(js),js.connect(mo),mo.connect(Jn),s.start(),ge.t0=ct.currentTime+.3,ge.i=0,ge.next=ge.t0}function go(i,t,e,n=1.9,s=0){let r=tc(t),a=ct.createGain();a.gain.value=1;let o=gi;if(ct.createStereoPanner){let l=ct.createStereoPanner();l.pan.value=s,a.connect(l),l.connect(gi)}else a.connect(gi);for(let[l,c,u]of[[1,1,n],[2,.22,n*.5],[4.2,.07,.25],[6.8,.03,.12]]){let h=ct.createOscillator(),f=ct.createGain();h.type="sine",h.frequency.value=r*l,f.gain.setValueAtTime(0,i),f.gain.linearRampToValueAtTime(e*c,i+.004),f.gain.exponentialRampToValueAtTime(1e-4,i+u),h.connect(f),f.connect(a),h.start(i),h.stop(i+u+.05)}}function Di(i,t,e,n=Ni){let s=tc(t);for(let[r,a,o]of[[1,1,1.6],[2.76,.35,.6],[5.4,.12,.25]]){let l=ct.createOscillator(),c=ct.createGain();l.type="sine",l.frequency.value=s*r,c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(e*a,i+.003),c.gain.exponentialRampToValueAtTime(1e-4,i+o),l.connect(c),c.connect(n),l.start(i),l.stop(i+o+.05)}}function mi(i,t,e,n,s,r,a=1){let o=ct.createBufferSource();o.buffer=Ql;let l=ct.createBiquadFilter();l.type=e,l.Q.value=a,l.frequency.setValueAtTime(n,i),l.frequency.exponentialRampToValueAtTime(s,i+t);let c=ct.createGain();c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(r,i+t*.2),c.gain.exponentialRampToValueAtTime(1e-4,i+t),o.connect(l),l.connect(c),c.connect(Ni),o.start(i,Math.random()),o.stop(i+t+.05)}function Mp(i,t,e){let n=tc(t);for(let[s,r,a]of[[.5,.5,6],[1,.9,4.5],[1.19,.45,3.2],[1.5,.3,2.6],[2,.55,2.4],[2.52,.2,1.4],[3.01,.12,1],[4.1,.06,.6]]){let o=ct.createOscillator(),l=ct.createGain();o.type="sine",o.frequency.value=n*s,l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(e*r,i+.008),l.gain.exponentialRampToValueAtTime(1e-4,i+a),o.connect(l),l.connect(Ni),o.start(i),o.stop(i+a+.1)}mi(i,.08,"bandpass",2400,1800,e*.25,3)}function Ly(i,t,e,n){let s=ct.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(500,i),s.frequency.linearRampToValueAtTime(1100,i+e*.5),s.frequency.linearRampToValueAtTime(600,i+e),s.Q.value=.4;let r=ct.createGain();r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(n,i+e*.35),r.gain.linearRampToValueAtTime(n*.8,i+e*.7),r.gain.linearRampToValueAtTime(0,i+e+.4),s.connect(r),r.connect(gi);for(let a of t)for(let o of[-7,0,6]){let l=ct.createOscillator();l.type="sawtooth",l.frequency.value=tc(a),l.detune.value=o;let c=ct.createGain();c.gain.value=.33,l.connect(c),c.connect(s),l.start(i),l.stop(i+e+.5)}}function Dy(i,t,e,n,s,r){let a=ct.createOscillator(),o=ct.createOscillator(),l=ct.createGain(),c=ct.createOscillator(),u=ct.createGain();a.type="sine",o.type="triangle",a.frequency.setValueAtTime(t,i),a.frequency.exponentialRampToValueAtTime(e,i+n*.6),a.frequency.exponentialRampToValueAtTime(t*.92,i+n),o.frequency.setValueAtTime(t*2.01,i),o.frequency.exponentialRampToValueAtTime(e*2.01,i+n*.6),o.frequency.exponentialRampToValueAtTime(t*1.85,i+n),c.frequency.value=5.5,u.gain.value=t*.015,c.connect(u),u.connect(a.frequency),u.connect(o.frequency),l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(s,i+n*.3),l.gain.linearRampToValueAtTime(s*.7,i+n*.75),l.gain.linearRampToValueAtTime(0,i+n);let h=ct.createGain();h.gain.value=.25,a.connect(l),o.connect(h),h.connect(l);let f=l;if(ct.createStereoPanner){let y=ct.createStereoPanner();y.pan.value=r,l.connect(y),f=y}let d=ct.createGain();d.gain.value=.35,f.connect(d),d.connect(Jn);let m=ct.createGain();m.gain.value=1.2,f.connect(m),m.connect(Ks);for(let y of[a,o,c])y.start(i),y.stop(i+n+.1)}var ge={t0:0,i:0,next:0,pass:0,layer:[1,0,0,0,0],on:!1,lvl:0,stop:!1};function Ny(){if(!(!ct||!ge.on))for(;ge.next<ct.currentTime+.25;){let[i,t]=vp[ge.i],e=ge.next,n=ge.pass%2===1?12:0;go(e,ch[i]+12+n*0,.16,1.9,(Math.random()-.5)*.3),ge.layer[3]>0&&t>=3&&Di(e+.01,ch[i]+24,.03*ge.layer[3],gi);let s=Math.round((e-ge.t0)/is),r=Math.floor(s/6),a=s%6;if(t>=1)for(let o=0;o<t;o++){let l=s+o;if(l%3===0){let c=_p[Math.floor(l/6)%_p.length],u=ge.t0+l*is;ge.layer[1]>0&&l%6===0&&go(u,Py[c],.12*ge.layer[1],2.6,-.2),ge.layer[4]>0&&l%6===0&&Ly(u,yp[c].map(h=>h-12),6*is,.05*ge.layer[4]),ge.layer[2]>0&&yp[c].forEach((f,d)=>go(u+.02+d*.07,f,.045*ge.layer[2],1.6,.25))}}ge.next+=t*is,ge.i++,ge.i>=vp.length&&(ge.i=0,ge.pass++,ge.next+=is*6,ge.t0=ge.next)}}var Te={init:Fy,get ctx(){return ct},mute(i){lh=i,Jn&&Jn.gain.setTargetAtTime(i?0:.9,ct.currentTime,.05)},get muted(){return lh},music(i){ct&&(i&&!ge.on&&(ge.on=!0,ge.i=0,ge.pass=0,ge.t0=ge.next=ct.currentTime+.4),ge.on=i)},layers(i){let t=[[1,0,0,0,0],[1,1,0,0,0],[1,1,1,0,0],[1,1,.6,0,1],[1,1,1,1,.7]][i]||[1,0,0,0,0];ge.layer=t},tick(i,t){if(!ct)return;Ny();let e=ct.currentTime;mo.gain.setTargetAtTime(.025+Math.max(0,i-1)*.09+t*.08,e,.3),js.frequency.setTargetAtTime(380+i*260+t*600,e,.3)},deliver(i){if(!ct)return;let t=ct.currentTime+.02,e=84+[0,2,4,5,7,9][i%6];[0,4,7,12].forEach((n,s)=>Di(t+s*.085,e+n-12,.11)),mi(t,.35,"highpass",3e3,6e3,.05)},drop(){if(!ct)return;let i=ct.currentTime;mi(i,.45,"bandpass",1800,900,.07,2)},pickup(i){if(!ct)return;let t=ct.currentTime;Di(t,88,.07),Di(t+.1,i>=3?95:91,.07),i>=3&&Di(t+.2,100,.06)},graze(i){if(!ct)return;let t=ct.currentTime;mi(t,.5,"bandpass",500+i*400,2600+i*900,.14+i*.06,1.4)},crash(){if(!ct)return;let i=ct.currentTime;for(let n=0;n<5;n++)mi(i+n*.05,.12,"bandpass",1200+Math.random()*2400,700,.15,2);let t=ct.createOscillator(),e=ct.createGain();t.frequency.setValueAtTime(140,i),t.frequency.exponentialRampToValueAtTime(50,i+.3),e.gain.setValueAtTime(.25,i),e.gain.exponentialRampToValueAtTime(1e-4,i+.35),t.connect(e),e.connect(Ni),t.start(i),t.stop(i+.4)},revive(){if(!ct)return;let i=ct.currentTime;[0,5,9,12].forEach((t,e)=>Di(i+e*.06,79+t,.08))},cloud(){if(!ct)return;let i=ct.currentTime;mi(i,2.4,"lowpass",300,2200,.22,.7)},bell(i){ct&&(Mp(ct.currentTime+.02,50,.32),i===11&&setTimeout(()=>{ct&&Mp(ct.currentTime,62,.18)},400))},ending(){if(!ct)return;ge.on=!1;let i=ct.currentTime+9.5;[["C5",3],["G4",1],["E4",2],["G4",3],["F4",1],["D4",2],["C4",12]].reduce((t,[e,n])=>(go(t,ch[e]+12,.16,2.6),t+n*is*1.35),i),[60,64,67,72].forEach((t,e)=>go(i+7.5*1.35*is*1.6+e*.12,t,.05,4))},dash(){if(!ct)return;let i=ct.currentTime;mi(i,.7,"bandpass",400,3800,.26,1.1),mi(i+.05,.5,"highpass",2e3,7e3,.06),[79,84,88,91].forEach((t,e)=>Di(i+e*.045,t,.06))},whale(i=0,t=.1){if(!ct)return;let e=ct.currentTime+.05,n=140+Math.random()*90;Dy(e,n,n*(1.4+Math.random()*.5),2.6+Math.random()*1.6,t,i)},spout(i=.1){if(!ct)return;let t=ct.currentTime;mi(t,1.1,"bandpass",900,2600,i,.8)},sparkle(){if(!ct)return;let i=ct.currentTime;[96,100,103].forEach((t,e)=>Di(i+e*.05,t,.025))}};function Sp(){let i={scene:new T.Scene,cap:{value:null},center:{value:new T.Vector2},rad:{value:100},res:{value:new T.Vector2(1,1)}},t=i.scene,e={body:$s({rim:.25}),hull:Yl()},n=new wn,s=Y(new T.BoxGeometry(14,.5,4).translate(0,-.25,.6),"#F3E6CC",{ink:"#8A7458",w:2});n.addGroup(s);let r=Y(new T.BoxGeometry(14,9,.4).translate(0,-4.9,2.2),"#E7D6B6",{ink:"#8A7458",w:1.6});n.addGroup(r);for(let _ of[-1.6,-3.4])n.addGroup(Y(new T.BoxGeometry(14,.12,.1).translate(0,_,2.42),"#C9B48E",{outline:!1}));let a=Y(new T.BoxGeometry(14.2,.22,.3).translate(0,-.42,2.6),"#E9D8B8",{ink:"#8A7458",w:2});n.addGroup(a);for(let[_,b]of[[-5.2,3.6],[5.2,3.6]]){let S=Y(new T.BoxGeometry(b,9,.4).translate(_,4,-1.6),"#5A6496",{ink:"#2A3060",w:1.6});n.addGroup(S)}{let _=Y(new T.BoxGeometry(14,1.6,.4).translate(0,8,-1.6),"#5A6496",{ink:"#2A3060",w:1.6});n.addGroup(_)}for(let _ of[-3.3,0,3.3]){let b=Y(new T.BoxGeometry(.28,7.4,.3).translate(_,3.6,-1.35),"#2E8C78",{ink:"#0E4A40",w:1.6});n.addGroup(b)}for(let _ of[.05,3.6,7.2]){let b=Y(new T.BoxGeometry(6.9,.28,.3).translate(0,_,-1.35),"#2E8C78",{ink:"#0E4A40",w:1.6});n.addGroup(b)}for(let _ of[-1,1]){let b=new T.PlaneGeometry(2.4,8.2,24,1),S=b.attributes.position;for(let x=0;x<S.count;x++){let M=S.getX(x);S.setZ(x,Math.cos(M*6.5)*.14)}b.computeVertexNormals(),b.translate(_*4.35,3.9,-1);let v=Y(b,"#F6A9C6",{ink:"#9A4A6A",w:1.4,shadow:!1});n.addGroup(v);let w=Y(new T.TorusGeometry(.5,.06,6,16).rotateX(Math.PI/2).translate(_*4.2,2.3,-.95),tt.gold,{ink:"#7A5A20",w:1});n.addGroup(w)}let o=new T.LatheGeometry([[0,0],[1.25,0],[1.3,.1],[1.2,.5],[.95,.75],[.85,.8],[0,.8]].map(([_,b])=>new T.Vector2(_,b)),32);n.addGroup(Y(o,"#9A6A48",{ink:"#4A2A18",w:1.8})),n.addGroup(Y(new T.TorusGeometry(1.24,.045,6,40).rotateX(Math.PI/2).translate(0,.45,0),tt.gold,{ink:"#7A5A20",w:1}));{let _=Y(new T.BoxGeometry(.9,.26,.05).translate(0,.38,1.17),"#E8C26A",{ink:"#7A5A20",w:1});_.rotation.x=-.18,n.addGroup(_)}{let _=ju(),b=new T.Mesh(_);b.userData.p={col:Qt(tt.plane),ink:Qt("#9A3A38"),w:1.4,outline:!0,shadow:!1,emis:0},b.position.set(2.5,.22,1.3),b.rotation.set(0,-.7,.25),b.scale.setScalar(.95),n.addGroup(b)}{let _=Y(new T.CylinderGeometry(.16,.16,.7,14).translate(-2.7,.35,.6),"#FFF3E2",{ink:"#8A7458"});n.addGroup(_);let b=Y(new T.SphereGeometry(.08,8,6).scale(1,1.8,1).translate(-2.7,.83,.6),"#FFC86A",{outline:!1,emis:1.01});n.addGroup(b);let S=Y(new T.CylinderGeometry(.34,.38,.06,16).translate(-2.7,.03,.6),tt.gold,{ink:"#7A5A20"});n.addGroup(S)}{let _=Y(new T.BoxGeometry(1.1,.04,.72).translate(-1.6,.02,1.7),"#FFF8EC",{ink:"#8A7458",w:1.3});_.rotation.y=.3,n.addGroup(_);let b=Y(new T.CylinderGeometry(.09,.09,.02,12).translate(-1.6,.05,1.7),tt.gold,{outline:!1});n.addGroup(b)}let l=n.build(e);t.add(l);let c=new T.ShaderMaterial({uniforms:Object.assign({},Ct),vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; varying vec2 vUv; ${Qe}
void main(){ vec3 c = mix(vec3(.23,.28,.52), vec3(.08,.10,.24), smoothstep(.1,1.,vUv.y));
  float hill = .22 + fbm2(vec2(vUv.x*3.,1.))*.08; float h2 = .15 + fbm2(vec2(vUv.x*5.+4.,2.))*.06;
  c = mix(c, vec3(.36,.42,.66), step(vUv.y, hill)); c = mix(c, vec3(.55,.6,.82), step(vUv.y, h2));
  vec2 g = vec2(vUv.x*60., vUv.y*60.); float l = step(.93, h21(floor(g)))*step(vUv.y, hill)*step(h2, vUv.y); c = mix(c, vec3(1.,.78,.42), l*smoothstep(.5,.0,length(fract(g)-.5)));
  float st = step(.995, h21(floor(vUv*vec2(140.,90.))))*step(.35, vUv.y); c += st*.6;
  for(int i=0;i<3;i++){ float fi=float(i); vec2 q = vUv*vec2(18.+fi*8., 10.+fi*5.) + vec2(sin(uTime*.4+fi)*.3, uTime*(.25+fi*.12)); vec2 cell = floor(q); vec2 f = fract(q)-.5 + (vec2(h21(cell), h21(cell+3.))-.5)*.6; float s = smoothstep(.07+fi*.01, .0, length(f))*step(.6, h21(cell+7.)); c = mix(c, vec3(.95,.97,1.), s*.85); }
  gl_FragColor = vec4(c,1.); }`}),u=new T.Mesh(new T.PlaneGeometry(7,7.4),c);u.position.set(0,3.6,-1.5),t.add(u);let h=new T.Mesh(new T.PlaneGeometry(60,40),new T.MeshBasicMaterial({color:"#2A3060"}));h.position.set(0,4,-3),t.add(h);let f=new T.Group;f.position.set(0,.8,.6),t.add(f),i.globe=f;let d=1.15;i.RAD=d;let m=new T.ShaderMaterial({uniforms:{tCap:i.cap,uC:i.center,uR:i.rad,uRes:i.res,uTime:Ct.uTime},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform sampler2D tCap; uniform vec2 uC, uRes; uniform float uR, uTime; varying vec3 vN; varying vec3 vV;
void main(){ vec2 q = (gl_FragCoord.xy - uC)/(2.*uR);
  vec2 uv = vec2(.5 + q.x, .5 + q.y*uRes.x/uRes.y);
  float r = length(q)*2.; uv = .5 + (uv-.5)*(1. - .10*r*r);      // \u73BB\u7483\u7684\u8F7B\u5FAE\u9C7C\u773C
  vec3 c = texture2D(tCap, uv).rgb;
  float edge = smoothstep(.75, 1.0, r); c = mix(c, c*vec3(.82,.86,1.), edge*.5);
  gl_FragColor = vec4(c, 1.); }`}),y=new T.Mesh(new T.SphereGeometry(d*.985,48,32),m);f.add(y),y.position.y=d;let g=new T.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:Ct.uTime},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN = normalize(normalMatrix*normal); vP = position; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float f = pow(1.-max(dot(normalize(vN), vV),0.), 2.2);
  vec3 n = normalize(vN); float hl = smoothstep(.93,.985, dot(n, normalize(vec3(-.45,.55,.7)))) ; float arc = smoothstep(.02,.0, abs(length(n.xy-vec2(.18,-.1))-.82))*step(n.x,-.1)*step(-.2,n.y)*.6;
  vec3 c = vec3(1.,.98,.95); float a = f*.55 + hl*.85 + arc*.5; gl_FragColor = vec4(c, clamp(a,0.,1.)); }`}),p=new T.Mesh(new T.SphereGeometry(d,48,32),g);p.position.y=d,p.renderOrder=5,f.add(p);{let b=new T.BufferGeometry,S=new Float32Array(260*3),v=new Float32Array(260),w=An(3);for(let D=0;D<260;D++){let F,P,E;do F=w()*2-1,P=w()*2-1,E=w()*2-1;while(F*F+P*P+E*E>1);S.set([F*d*.9,P*d*.9,E*d*.9],D*3),v[D]=w()}b.setAttribute("position",new T.BufferAttribute(S,3)),b.setAttribute("r",new T.BufferAttribute(v,1));let x=new T.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:Ct.uTime,uRes:Ct.uRes,uRad:{value:d*.9}},vertexShader:"uniform float uTime, uRad; uniform vec2 uRes; attribute float r; varying float vA; void main(){ vec3 p = position; p.y = mod(p.y - uTime*(.08+r*.1) + uRad, 2.*uRad) - uRad; float lim = sqrt(max(uRad*uRad - p.y*p.y, 0.)); float l = length(p.xz); if(l > lim) p.xz *= lim/max(l,.001); p.x += sin(uTime*.6+r*20.)*.04; vA = .5+.5*r; vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = (2.+r*3.)*(uRes.y/1920.)*(9./max(-mv.z,1.))*2.; }",fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord-.5); gl_FragColor = vec4(1., 1., 1., smoothstep(.5,.1,d)*vA*.9); }"}),M=new T.Points(b,x);M.position.y=d,M.renderOrder=4,f.add(M)}return i.camera=new T.PerspectiveCamera(40,9/16,.05,200),i.globeCenter=new T.Vector3(0,.8+d,.6),i}var wp='"Songti SC","STSong","Noto Serif SC","Source Han Serif SC","Noto Sans CJK SC",serif',nc="#C8962C",Uy=`
#pa{position:fixed;inset:0;pointer-events:none;font-family:${wp};-webkit-user-select:none;user-select:none;color:#34345A;z-index:5}
#pa .b{pointer-events:auto;cursor:pointer}
#pa-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;transition:opacity .9s;pointer-events:auto}
#pa-title .t1{margin-top:calc(env(safe-area-inset-top) + 15vh);font-size:clamp(40px,13vw,64px);letter-spacing:.32em;padding-left:.32em;color:#34345A;font-weight:600}
#pa-title .t2{margin-top:10px;font-size:clamp(15px,4.4vw,20px);letter-spacing:.6em;padding-left:.6em;color:#5A5A7A}
#pa-title .t3{margin-top:22px;font-size:13px;letter-spacing:.2em;color:#7A7A92;max-width:80vw;text-align:center;line-height:1.9}
#pa-title .go{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 13vh);font-size:15px;letter-spacing:.5em;padding-left:.5em;color:${nc};animation:paB 2.2s ease-in-out infinite}
@keyframes paB{0%,100%{opacity:.45}50%{opacity:1}}
#pa-hud{position:absolute;inset:0;opacity:0;transition:opacity .8s}
#pa-n{position:absolute;top:calc(env(safe-area-inset-top) + 14px);left:50%;transform:translateX(-50%);white-space:nowrap;font-size:14px;letter-spacing:.24em;padding:5px 12px 5px 16px;border-radius:16px;background:rgba(255,248,236,.86);box-shadow:0 1px 6px rgba(40,40,80,.18);color:${nc};transition:transform .25s}
#pa-n b{font-size:19px;font-weight:600;margin:0 .2em;letter-spacing:.02em;line-height:1}
#pa-env{position:absolute;top:calc(env(safe-area-inset-top) + 18px);right:16px;display:flex;gap:5px}
#pa-env i{display:block;width:17px;height:12px;border:1.4px solid rgba(255,255,255,.85);border-radius:2px;position:relative;opacity:.45;box-shadow:0 0 3px rgba(40,40,80,.25)}
#pa-env i:after{content:"";position:absolute;left:1px;right:1px;top:0;height:6px;border-bottom:1.4px solid rgba(255,255,255,.85);transform:skewY(0);clip-path:polygon(0 0,50% 100%,100% 0)}
#pa-env i.on{background:#FFF6E6;border-color:${nc};opacity:1}
#pa-env.rev i{box-shadow:0 0 7px rgba(255,214,140,.95);border-color:#E2B04A}
#pa-dash{position:absolute;top:calc(env(safe-area-inset-top) + 38px);right:18px;display:flex;gap:9px;padding-right:2px}
#pa-dash i{display:block;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.28);box-shadow:0 0 2px rgba(40,40,80,.3);transition:background .2s,box-shadow .2s,transform .2s}
#pa-dash i.on{background:#FFF3D6;box-shadow:0 0 6px rgba(255,214,140,.95)}
#pa-dash.go i.on{background:#FFFFFF;box-shadow:0 0 10px rgba(255,236,190,1)}
#pa-dash.bump i{transform:scale(1.6)}
#pa-btns{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:12px;display:flex;gap:4px}
#pa-btns div{width:34px;height:34px;display:flex;align-items:center;justify-content:center;opacity:.8}
#pa-btns svg{width:18px;height:18px}
#pa-cap{position:absolute;left:0;right:0;top:24vh;text-align:center;opacity:0;transition:opacity 1.2s}
#pa-cap b{display:block;font-size:22px;letter-spacing:.5em;padding-left:.5em;font-weight:500}
#pa-cap small{display:block;margin-top:10px;font-size:13px;letter-spacing:.25em;opacity:.8}
#pa-pops{position:absolute;inset:0;overflow:hidden}
.pa-pop{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font-size:14px;letter-spacing:.12em;transition:transform 1.6s ease-out,opacity 1.6s ease-in;text-shadow:0 0 5px rgba(255,250,240,.9)}
#pa-flash{position:absolute;inset:0;background:#FFF8EC;opacity:0;transition:opacity .35s}
#pa-pause{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:30px;background:rgba(247,241,228,.82);pointer-events:auto;font-size:19px;letter-spacing:.5em}
#pa-pause div{padding:6px 18px}
#pa-pc{position:absolute;left:0;right:0;bottom:0;top:0;display:none;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:calc(env(safe-area-inset-bottom) + 3vh);pointer-events:none;opacity:0;transition:opacity 1.2s}
#pa-pc img{width:min(70vw,46vh*0.75);height:auto;box-shadow:0 8px 28px rgba(10,14,40,.45);border-radius:3px;pointer-events:auto;-webkit-touch-callout:default}
#pa-pc .row{display:flex;gap:14px;margin-top:14px}
#pa-pc .row div{white-space:nowrap;pointer-events:auto;font-size:14px;letter-spacing:.3em;padding:9px 16px 9px 20px;border-radius:22px;color:#FFF6E6;border:1px solid rgba(255,240,210,.7);background:rgba(200,150,44,.85)}
#pa-pc .row div.ghost{background:rgba(255,255,255,.08)}
#pa-pc .tip{margin-top:9px;font-size:12px;letter-spacing:.2em;color:rgba(255,246,230,.75)}
`;function Ap(i){let t=document.createElement("style");t.textContent=Uy,document.head.appendChild(t);let e=document.createElement("div");e.id="pa",e.innerHTML=`
<div id="pa-hud"><div id="pa-n">\u9001\u51FA<b>0</b>\u5C01\u4FE1</div><div id="pa-env"><i></i><i></i><i></i></div><div id="pa-dash"><i></i><i></i><i></i></div>
<div id="pa-btns"><div class="b" id="pa-bp"><svg viewBox="0 0 20 20"><rect x="5" y="4" width="3" height="12" rx="1" fill="#fff"/><rect x="12" y="4" width="3" height="12" rx="1" fill="#fff"/></svg></div><div class="b" id="pa-bs"><svg viewBox="0 0 20 20"><path d="M3 8h3l4-3v10l-4-3H3z" fill="#fff"/><path d="M13 7c1.5 1.5 1.5 4.5 0 6" stroke="#fff" stroke-width="1.6" fill="none"/></svg></div></div></div>
<div id="pa-cap"><b></b><small></small></div>
<div id="pa-pops"></div>
<div id="pa-title"><div class="t1">\u5E73\u5B89\u591C</div><div class="t2">\u7EB8\u98DE\u673A\u9001\u4FE1</div><div class="t3">\u4ECA\u665A\uFF0C\u66FF\u98CE\u628A\u4FE1\u9001\u7ED9\u8DEF\u4E0A\u7684\u5C0F\u5C0F\u65C5\u884C\u8005<br>\u98DE\u8FC7\u7684\u5730\u65B9\uFF0C\u4F1A\u88AB\u753B\u4E0A\u989C\u8272</div><div class="go">\u8F7B\u89E6\u8D77\u98DE</div></div>
<div id="pa-pause"><div class="b" id="pa-res">\u7EE7\u7EED</div><div class="b" id="pa-re">\u91CD\u65B0\u98DE</div></div>
<div id="pa-pc"><img id="pa-pcimg" alt="\u6211\u7684\u5E73\u5B89\u591C"><div class="row"><div class="b" id="pa-save">\u4FDD\u5B58\u660E\u4FE1\u7247</div><div class="b ghost" id="pa-again">\u518D\u98DE\u4E00\u6B21</div></div><div class="tip">\u957F\u6309\u660E\u4FE1\u7247\u4E5F\u80FD\u4FDD\u5B58 \xB7 \u70B9\u6C34\u6676\u7403\u518D\u98DE\u4E00\u6B21</div></div>
<div id="pa-flash"></div>`,document.body.appendChild(e);let n=o=>e.querySelector(o),s=o=>l=>{l.stopPropagation(),l.preventDefault&&l.preventDefault(),o(l)};n("#pa-bp").addEventListener("pointerdown",s(()=>i.pause())),n("#pa-bs").addEventListener("pointerdown",s(()=>{let o=i.mute();n("#pa-bs").style.opacity=o?.35:.8})),n("#pa-res").addEventListener("pointerdown",s(()=>i.resume())),n("#pa-re").addEventListener("pointerdown",s(()=>i.restart())),n("#pa-save").addEventListener("pointerdown",s(()=>i.save())),n("#pa-again").addEventListener("pointerdown",s(()=>i.again()));let r=0,a={el:e,$:n,title(o){let l=n("#pa-title");l.style.opacity=o?1:0,l.style.pointerEvents=o?"auto":"none"},hud(o){n("#pa-hud").style.opacity=o?1:0},count(o,l){if(n("#pa-n").innerHTML=`\u9001\u51FA<b>${o}</b>\u5C01\u4FE1`,l){let c=n("#pa-n");c.style.transform="translateX(-50%) scale(1.18)",setTimeout(()=>c.style.transform="translateX(-50%)",220)}},env(o,l){n("#pa-env").querySelectorAll("i").forEach((c,u)=>c.className=u<o?"on":""),n("#pa-env").className=l?"rev":""},dashOn:0,dash(o,l,c){let u=n("#pa-dash");u.querySelectorAll("i").forEach((h,f)=>h.className=f<o?"on":""),a.dashOn=l?1:0,u.className=(l?"go":"")+(c?" bump":""),c&&setTimeout(()=>u.classList.remove("bump"),220)},caption(o,l,c=3.6,u="#34345A"){let h=n("#pa-cap");h.querySelector("b").textContent=o,h.querySelector("small").textContent=l||"",h.style.color=u,h.style.textShadow=u==="#34345A"?"0 0 8px rgba(255,250,240,.9)":"0 1px 10px rgba(10,14,40,.55)",h.style.opacity=1,r=c},tick(o){r>0&&(r-=o,r<=0&&(n("#pa-cap").style.opacity=0))},pop(o,l,c,u={}){let h=document.createElement("div");h.className="pa-pop",h.textContent=o,h.style.left=Math.max(60,Math.min(window.innerWidth-60,l))+"px",h.style.top=c+"px",h.style.color=u.col||"#34345A",h.style.fontSize=(u.size||14)+"px",u.glow&&(h.style.textShadow=u.glow),n("#pa-pops").appendChild(h),requestAnimationFrame(()=>{h.style.transform=`translate(-50%,-50%) translateY(${-(u.rise??40)}px)`,h.style.opacity=0}),h.style.transitionDuration=(u.life||1.6)+"s",setTimeout(()=>h.remove(),(u.life||1.6)*1e3+100)},flash(o,l="#FFF8EC",c=.35){let u=n("#pa-flash");u.style.transition=`opacity ${c}s`,u.style.background=l,u.style.opacity=o},pause(o){n("#pa-pause").style.display=o?"flex":"none"},postcard(o){let l=n("#pa-pc");if(!o){l.style.opacity=0,setTimeout(()=>l.style.display="none",600);return}n("#pa-pcimg").src=o,l.style.display="flex",requestAnimationFrame(()=>l.style.opacity=1)},pcShown(){return n("#pa-pc").style.display==="flex"}};return a}function ec(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function bp(i,t,e,n,s,r){let a=t.width,o=t.height,l=Math.max(s/a,r/o),c=s/l,u=r/l;i.drawImage(t,(a-c)/2,(o-u)/2,c,u,e,n,s,r)}function Ep(i,t,e,n){let a=document.createElement("canvas");a.width=1080,a.height=1440;let o=a.getContext("2d");o.fillStyle="#F7F1E4",o.fillRect(0,0,1080,1440);for(let x=0;x<9e3;x++){let M=Math.random()*1080,D=Math.random()*1440;o.fillStyle=`rgba(120,100,70,${Math.random()*.045})`,o.fillRect(M,D,1.6,1.6)}let l=70,c=70,u=940,h=760;o.save(),ec(o,l,c,u,h,14),o.clip(),i&&bp(o,i,l,c,u,h),o.restore(),o.strokeStyle="rgba(52,52,90,.25)",o.lineWidth=2,ec(o,l,c,u,h,14),o.stroke();let f=Math.max(1,t.length),d=16,m=(u-d*(f-1))/f,y=m*1.33,g=c+h+28;t.forEach((x,M)=>{let D=l+M*(m+d);o.save(),ec(o,D,g,m,y,10),o.clip(),x?bp(o,x,D,g,m,y):(o.fillStyle="#EDE5D4",o.fillRect(D,g,m,y)),o.restore(),o.strokeStyle="rgba(52,52,90,.2)",o.lineWidth=1.5,ec(o,D,g,m,y,10),o.stroke()});let p=wp;o.fillStyle="#34345A",o.textAlign="left";let _=g+y+86;o.font=`600 64px ${p}`,o.fillText("\u6211\u7684\u5E73\u5B89\u591C",l,_),o.font=`34px ${p}`,o.fillStyle="#5A5A7A",o.fillText("\u4ECA\u665A\u4F60\u9001\u51FA\u4E86 ",l,_+66);let b=o.measureText("\u4ECA\u665A\u4F60\u9001\u51FA\u4E86 ").width;o.fillStyle=nc,o.font=`600 46px ${p}`,o.fillText(String(e),l+b,_+68);let S=o.measureText(String(e)).width;o.fillStyle="#5A5A7A",o.font=`34px ${p}`,o.fillText(" \u5C01\u4FE1",l+b+S,_+66);let v=860,w=_-80;return o.fillStyle="#FFF8EC",o.fillRect(v,w,150,180),o.strokeStyle="#D4A43E",o.lineWidth=4,o.setLineDash([7,6]),o.strokeRect(v+5,w+5,140,170),o.setLineDash([]),o.fillStyle="#EE6455",o.beginPath(),o.moveTo(v+30,w+110),o.lineTo(v+122,w+58),o.lineTo(v+80,w+128),o.closePath(),o.fill(),o.fillStyle="#F2978C",o.beginPath(),o.moveTo(v+80,w+128),o.lineTo(v+122,w+58),o.lineTo(v+74,w+104),o.closePath(),o.fill(),o.fillStyle="#C8962C",o.font=`22px ${p}`,o.textAlign="center",o.fillText("\u5E73\u5B89\u591C",v+75,w+160),o.save(),o.translate(v-40,w+120),o.rotate(-.18),o.strokeStyle="rgba(52,52,90,.45)",o.lineWidth=3,o.beginPath(),o.arc(0,0,62,0,Math.PI*2),o.stroke(),o.beginPath(),o.arc(0,0,50,0,Math.PI*2),o.stroke(),o.fillStyle="rgba(52,52,90,.55)",o.font=`20px ${p}`,o.textAlign="center",o.fillText(n,0,7),o.font=`16px ${p}`,o.fillText("\u7EB8\u98DE\u673A\u90AE\u5C40",0,-20),o.fillText("00:00",0,32),o.restore(),o.strokeStyle="rgba(52,52,90,.18)",o.lineWidth=2,o.beginPath(),o.moveTo(l,1324),o.lineTo(1080-l,1324),o.stroke(),o.fillStyle="#5A5A7A",o.font=`30px ${p}`,o.textAlign="center",o.fillText("\u5C0F\u7EA2\u4E66\u641C\u300C\u7EB8\u98DE\u673A\u9001\u4FE1\u300D",1080/2,1378),a}var Tp=15,I={state:"title",d:20,x:0,y:3,tx:0,ty:3,vx:0,vy:0,t:0,n:0,env:0,rev:0,invul:0,fall:0,grz:0,grzT:0,acc:0,cp:0,spMul:1,dash:0,dashT:0,hold:0,fovK:0,paused:!1,e:0,g:0,seg:0,k:0,auto:!1};window.__S=I;var In=document.getElementById("game");In||(In=document.createElement("canvas"),document.body.appendChild(In));var Kt=new T.WebGLRenderer({canvas:In,antialias:!1,powerPreference:"high-performance",stencil:!0});Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Kt.info.autoReset=!1;var Wb=Kt.getContext(),Lp=Kt.extensions.has("EXT_color_buffer_half_float")||Kt.extensions.has("EXT_color_buffer_float"),mn=new T.Scene,he=new T.PerspectiveCamera(60,9/16,.1,2e3),ls=null,dh=0,fh=0,ss=null,re=xp(mn);window.__W=re;var Co=Jf("#DDB295"),qe=Co.mesh;mn.add(qe);qe.add(Co.shadow);Co.shadow.visible=!1;var Do=new ql(mn,34,"#FFF8EE",tt.sakura,.04,.3,.5),Mh=$f(900,[40,24,70],"#FFFFFF",6);mn.add(Mh);var By=256,Oy=4096,Ui={x0:-64,z0:40,w:128,h:2048},mc=new T.WebGLRenderTarget(By,Oy,{depthBuffer:!1,stencilBuffer:!1,magFilter:T.LinearFilter,minFilter:T.LinearFilter,generateMipmaps:!1});Ct.uPaintT.value=mc.texture;Ct.uPaintBox.value.set(Ui.x0,Ui.z0,1/Ui.w,-1/Ui.h);var Dp=new T.Scene,sr=new T.OrthographicCamera(-64,64,1024,-1024,-10,10);sr.position.set(0,5,Ui.z0-Ui.h/2);sr.up.set(0,0,-1);sr.lookAt(0,0,Ui.z0-Ui.h/2);sr.updateMatrixWorld();var Np=i=>(i.blending=T.CustomBlending,i.blendEquation=T.MaxEquation,i.blendSrc=T.OneFactor,i.blendDst=T.OneFactor,i.depthTest=!1,i.depthWrite=!1,i.transparent=!0,i),Up=160,Oi=new T.InstancedBufferGeometry;{let i=new T.PlaneGeometry(2,2).rotateX(-Math.PI/2);Oi.index=i.index,Oi.attributes.position=i.attributes.position,Oi.attributes.uv=i.attributes.uv}var Bp=new Float32Array(Up*4);Oi.setAttribute("st",new T.InstancedBufferAttribute(Bp,4));Oi.instanceCount=0;var zy=Np(new T.ShaderMaterial({uniforms:Object.assign({},Ct),vertexShader:"attribute vec4 st; varying vec2 vUv; varying float vS; varying vec2 vW; void main(){ vUv = uv; vS = st.w; vec3 p = vec3(position.x*st.z + st.x, 0., position.z*st.z + st.y); vW = p.xz; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec2 vUv; varying float vS; varying vec2 vW; ${Qe} void main(){ float d = length(vUv*2.-1.); d += (fbm2(vW*.25)-.5)*.35; float v = vS*(1.-smoothstep(.4,1.,d)); gl_FragColor = vec4(v, 0., 0., 0.); }`})),Op=new T.Mesh(Oi,zy);Op.frustumCulled=!1;Dp.add(Op);var ph=Np(new T.ShaderMaterial({uniforms:{uG:{value:0},uRamp:{value:.1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"uniform float uG, uRamp; varying vec2 vUv; void main(){ float e = smoothstep(0., uRamp, vUv.y)*smoothstep(0., uRamp, 1.-vUv.y); gl_FragColor = vec4(0., uG*e, 0., 0.); }"})),yo=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),ph);yo.frustumCulled=!1;var zp=new T.Scene;zp.add(yo);var Mo=[];function Qs(i,t,e,n){Mo.length<Up&&Mo.push(i,t,e,n)}var sc=po.slice();function kp(i,t){let e=We[i],n=i>0?(We[i-1].d1+e.d0)/2-18:-60,s=i<We.length-1?(e.d1+We[i+1].d0)/2+18:2100;yo.scale.set(300,1,s-n),yo.position.set(0,0,-(n+s)/2),ph.uniforms.uG.value=t,ph.uniforms.uRamp.value=36/(s-n),yo.updateMatrixWorld();let r=Kt.autoClear;Kt.autoClear=!1,Kt.setRenderTarget(mc),Kt.render(zp,sr),Kt.setRenderTarget(null),Kt.autoClear=r}function Gp(){Kt.setRenderTarget(mc),Kt.setClearColor(0,0),Kt.clear(!0,!1,!1),Kt.setRenderTarget(null);for(let i=0;i<We.length;i++)sc[i]=po[i],po[i]>0&&kp(i,po[i])}function ky(){let i=Mo.length/4;if(!i)return;Bp.set(Mo),Oi.attributes.st.needsUpdate=!0,Oi.instanceCount=i;let t=Kt.autoClear;Kt.autoClear=!1,Kt.setRenderTarget(mc),Kt.render(Dp,sr),Kt.setRenderTarget(null),Kt.autoClear=t,Mo=[]}var So=[],jn=new T.ShaderMaterial({uniforms:{tD:{value:null},tF:{value:null},uFz:{value:0},uRes:Ct.uRes,uTime:Ct.uTime,uNoiseT:Ct.uNoiseT,uGrain:{value:1},uVeil:{value:0},uVeilCol:{value:Qt("#FFD6E6")},uFlash:{value:0},uFlashCol:{value:Qt("#FFF8EC")},uVig:{value:1}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D tD, tF; uniform vec2 uRes; uniform float uGrain, uTime, uVeil, uFlash, uFz, uVig; uniform vec3 uVeilCol, uFlashCol; varying vec2 vUv; ${Qe}
vec3 tx(vec2 u){ return texture2D(tD, u).rgb; }
void main(){
  vec2 px = 1./uRes; vec2 a = vec2(uRes.x/uRes.y, 1.);
  vec2 w = (vec2(fbm(vUv*a*7.), fbm(vUv*a*7.+9.1))-.5) * 2.2 * px * (uRes.y/1920.);
  vec2 u = vUv + w;
  vec3 c = tx(u);
  vec3 s = tx(u+vec2(px.x*1.5,0.)) + tx(u-vec2(px.x*1.5,0.)) + tx(u+vec2(0.,px.y*1.5)) + tx(u-vec2(0.,px.y*1.5));
  float e = length(c*4.-s);
  c *= 1. - clamp(e*.35, 0., .10);
  // \u7A7F\u4E91\uFF1A\u4E00\u56E2\u4E00\u56E2\u7684\u7C89\u8272\u96FE\u5E55\u4ECE\u8FB9\u7F18\u6D8C\u8FDB\u6765\u518D\u6563\u5F00
  if(uVeil>.001){ float n = fbm(vUv*a*2.4 + vec2(0., uTime*.6)) + fbm2(vUv*a*6. - uTime*.3)*.3; float r = length((vUv-.5)*a*vec2(1.6,1.));
    float k = smoothstep(.0,.25, uVeil*1.9 - r*.6 + (n-.6)*.9); c = mix(c, uVeilCol*(1.+(n-.6)*.12), clamp(k,0.,1.)*min(1., uVeil*1.05)); }
  vec2 pp = vUv*uRes/(uRes.y/1920.);
  float g = fbm(pp*.55), fib = fbm2(pp*vec2(.03,.21)+3.), tooth = vnoise(pp*1.3);
  c *= mix(1., .955 + .07*g + .025*fib, uGrain);
  c = mix(c, vec3(1.,.985,.95), smoothstep(.86,.98,tooth)*.05*uGrain);
  vec2 v = vUv-.5; c *= mix(1., .93, smoothstep(.35,.85,length(v*vec2(.9,1.)))*uGrain*uVig);
  c = mix(c, uFlashCol, uFlash);
  gl_FragColor = vec4(c,1.);
  #include <colorspace_fragment>
  if(uFz>.001){ vec3 f = texture2D(tF, vUv).rgb; f = mix(f*12.92, 1.055*pow(f, vec3(1./2.4))-.055, step(.0031308, f)); gl_FragColor.rgb = mix(gl_FragColor.rgb, f, uFz); }
}`}),Vp=new T.Mesh(new T.PlaneGeometry(2,2),jn);Vp.frustumCulled=!1;var Sh=new T.Scene;Sh.add(Vp);var Hp=new T.Camera,Xb=new T.ShaderMaterial({uniforms:{tD:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D tD; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tD, vUv); }"}),Gn=Sp(),Gy=(()=>{let i=new wn;return i.addGroup(lp(1)),i.build(re.MAT)})(),Wp=()=>{let i=Gy.clone();return mn.add(i),i.visible=!1,i},mh=Array.from({length:6},Wp),bo=[];re.pick.forEach(i=>{i.mesh=Wp(),i.mesh.scale.setScalar(1.5)});var Vy=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,240,200,1)"),e.addColorStop(.35,"rgba(255,214,140,.55)"),e.addColorStop(1,"rgba(255,200,120,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new T.CanvasTexture(i)})(),dc=260,vo=new Float32Array(dc*3),Xp=new Float32Array(dc),Ro=new T.BufferGeometry;Ro.setAttribute("position",new T.BufferAttribute(vo,3));Ro.setAttribute("sz",new T.BufferAttribute(Xp,1));var Hy=new T.ShaderMaterial({uniforms:{tG:{value:Vy},uRes:Ct.uRes},transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,vertexShader:"attribute float sz; uniform vec2 uRes; varying float vA; void main(){ vA = clamp(sz,0.,1.); vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = min(abs(sz)*120.*(uRes.y/1920.)*(10./max(-mv.z,1.)), 160.*(uRes.y/1920.)); }",fragmentShader:"uniform sampler2D tG; varying float vA; void main(){ vec4 t = texture2D(tG, gl_PointCoord); gl_FragColor = vec4(t.rgb, t.a*.9); }"}),bh=new T.Points(Ro,Hy);bh.frustumCulled=!1;bh.renderOrder=6;mn.add(bh);var er=[];function gc(i,t,e,n,s=3){for(let r=0;r<n;r++){let a=Math.random()*6.28,o=Math.random()*3.14,l=s*(.4+Math.random()*.8);er.push({x:i,y:t,z:e,vx:Math.cos(a)*Math.sin(o)*l,vy:Math.cos(o)*l+1,vz:Math.sin(a)*Math.sin(o)*l,l:.8+Math.random()*.6,s:.25+Math.random()*.3})}}var wh=70,qp=new Float32Array(wh*6),Yp=[];for(let i=0;i<wh;i++)Yp.push({a:Math.random()*6.28,r:1.6+Math.random()*4.5,z:-Math.random()*34,l:.6+Math.random()});var Ah=new T.BufferGeometry;Ah.setAttribute("position",new T.BufferAttribute(qp,3));var Zp=new T.LineBasicMaterial({color:"#FFFFFF",transparent:!0,opacity:0,depthWrite:!1}),Eh=new T.LineSegments(Ah,Zp);Eh.frustumCulled=!1;Eh.renderOrder=7;mn.add(Eh);var rr=700,_o=new Float32Array(rr*3),rc=new Float32Array(rr*3),$p=new Float32Array(rr),Jp=new Float32Array(rr),or=new T.BufferGeometry;or.setAttribute("position",new T.BufferAttribute(_o,3));or.setAttribute("col",new T.BufferAttribute(rc,3));or.setAttribute("sz",new T.BufferAttribute($p,1));or.setAttribute("kk",new T.BufferAttribute(Jp,1));var Wy=new T.ShaderMaterial({uniforms:{uRes:Ct.uRes,uTime:Ct.uTime},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 col; attribute float sz, kk; uniform vec2 uRes; varying vec3 vC; varying float vA, vK, vR; void main(){ vC = col; vK = kk; vA = clamp(sz, 0., 1.); vR = position.x*7.+position.z*3.; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = clamp(abs(sz)*(kk>.5?40.:150.)*(uRes.y/1920.)*(10./max(-mv.z,.5)), 0., 260.*(uRes.y/1920.)); }",fragmentShader:`uniform float uTime; varying vec3 vC; varying float vA, vK, vR; void main(){ vec2 q = gl_PointCoord-.5; float a;
 if(vK>.5){ float c = cos(uTime*7.+vR), s = sin(uTime*7.+vR); vec2 r = vec2(c*q.x-s*q.y, s*q.x+c*q.y); r.y *= 1.+.8*abs(sin(uTime*5.+vR)); a = step(max(abs(r.x),abs(r.y)), .3); }
 else { float d = length(q)*2.; a = smoothstep(1., .25, d)*.8; }
 if(a<.01) discard; gl_FragColor = vec4(vC, a*vA); }`}),Th=new T.Points(or,Wy);Th.frustumCulled=!1;Th.renderOrder=6;mn.add(Th);var wo=[];function Ch(i){wo.length<rr&&wo.push(i)}function Xy(i){let t=["#FFF8EC","#F7F1E4","#FEA9C8","#EE6455","#FFFFFF"];for(let e=0;e<34;e++){let n=Qt(t[e%t.length]);Ch({x:i.x,y:i.y,z:i.z,vx:(Math.random()-.5)*6,vy:Math.random()*4+1,vz:(Math.random()-.5)*6,g:5,dr:1.6,l:1.2+Math.random()*.8,l0:2,s:.5+Math.random()*.5,k:1,c:n})}}function oc(i,t,e,n,s="#FFFFFF",r=1,a=.6,o=3){let l=Qt(s);for(let c=0;c<n;c++)Ch({x:i+(Math.random()-.5)*.3*r,y:t,z:e+(Math.random()-.5)*.3*r,vx:(Math.random()-.5)*1.6*r,vy:o*(.6+Math.random()*.7),vz:(Math.random()-.5)*1.6*r,g:o*.35,dr:.8,l:1.4+Math.random()*1,l0:2.2,s:a*(.6+Math.random()*.8),grow:1.2,k:0,c:l})}window.__FX={mist:oc,burstPaper:Xy};function qy(i){let t=0;for(let e=wo.length-1;e>=0;e--){let n=wo[e];if(n.l-=i,n.l<=0){wo.splice(e,1);continue}let s=Math.exp(-n.dr*i);n.vx*=s,n.vz*=s,n.vy=n.vy*s-n.g*i,n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i,n.grow&&(n.s+=n.grow*i),_o[t*3]=n.x,_o[t*3+1]=n.y,_o[t*3+2]=n.z,rc[t*3]=n.c.r,rc[t*3+1]=n.c.g,rc[t*3+2]=n.c.b,Jp[t]=n.k,$p[t]=n.s*Math.min(1,n.l/Math.min(n.l0,.6))*(n.k?1:Math.min(1,n.l*.9)),t++}for(let e=t;e<rr;e++)_o[e*3+1]=-9999;for(let e of["position","col","sz","kk"])or.attributes[e].needsUpdate=!0}var ac=[],Kp=new T.ShaderMaterial({transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uA; varying vec2 vUv; void main(){ float d = length(vUv-.5)*2.; float a = smoothstep(.8,.92,d)*(1.-smoothstep(.94,1.,d)); gl_FragColor = vec4(1.,.82,.5, a*uA); }"}),lc=Array.from({length:4},()=>{let i=new T.Mesh(new T.PlaneGeometry(1,1),Kp.clone());return i.visible=!1,mn.add(i),{m:i,t:9}}),ne=Ap({pause(){I.state==="play"&&(I.paused=!0,ne.pause(!0))},resume(){I.paused=!1,ne.pause(!1),vh=performance.now()},restart(){I.paused=!1,ne.pause(!1),Uo()},mute(){return Te.mute(!Te.muted),Te.muted},save(){f1()},again(){um()}}),ir=i=>{let t=i.clone().project(he);return[(t.x*.5+.5)*window.innerWidth,(-t.y*.5+.5)*window.innerHeight]},No=new Array(We.length).fill(null),cs=-1,fc=0,Yy=()=>{let i=document.createElement("canvas");return i.width=270,i.height=480,i};function Zy(i){let t=Yy(),e=t.getContext("2d"),n=In.width,s=In.height,r=Math.max(270/n,480/s),a=270/r,o=480/r;e.drawImage(In,(n-a)/2,(s-o)/2,a,o,0,0,270,480),No[i]=t}var jp=null;function $y(){for(let i of re.trav)i.done=0,i.t=0,i.idle.visible=!0,i.w1.visible=i.w2.visible=!1,i.root.position.y=i.root.userData.y0??i.root.position.y;for(let i of re.pick)i.got=0,i.mesh.visible=!0;bo.length=0,mh.forEach(i=>i.visible=!1),So.length=0,er.length=0;for(let i of re.anim)i.t=0;Gp(),Do.reset(),No=new Array(We.length).fill(null),jp=null,Ct.uLitAll.value=0,Ct.uWave.value=-50,Ct.uWaveOn.value=0,I.n=0,I.env=0,I.rev=0,I.dash=0,I.dashT=0,ne.count(0),ne.env(0,0),ne.dash(0,0);for(let i of re.whales||[])i.t=0}re.trav.forEach(i=>i.root.userData.y0=i.root.position.y);function Uo(){$y(),Object.assign(I,{state:"play",d:0,x:0,y:3,tx:0,ty:3,vx:0,vy:0,invul:1,fall:0,bump:0,grz:0,grzT:0,acc:0,cp:0,e:0,g:0,seg:0,dash:0,dashT:0,hold:0,fovK:0,paused:!1}),ne.title(!1),ne.hud(!0),ne.postcard(null),jn.uniforms.uFz.value=0,Te.music(!0),Te.layers(0),cc=-1,En={},ne.caption("\u5E73\u5B89\u591C","\u98CE\u628A\u4E00\u6C93\u4FE1\u4EA4\u7ED9\u4E86\u7EB8\u98DE\u673A",3.4)}var cc=-1,En={},xc=!1,gh=0,xh=0,Ao=null,Po=new Map,kn={};function Jy(i){if(!(i.target.closest&&i.target.closest(".b"))&&(Te.init(),Po.set(i.pointerId,1),!(Po.size>1))){if(Ao=i.pointerId,gh=i.clientX,xh=i.clientY,I.state==="title"){Uo();return}if(I.state==="globe"&&I.g>2.5){let t=Gn.center.value,e=Gn.rad.value,n=Kt.getPixelRatio(),s=i.clientX*n,r=(window.innerHeight-i.clientY)*n;Math.hypot(s-t.x,r-t.y)<e*1.15&&um();return}if(I.state==="play"){xc=!0;let t=performance.now();t-rs.t<300&&Math.hypot(i.clientX-rs.x,i.clientY-rs.y)<48?(tm(),rs.t=-1e9):(rs.t=t,rs.x=i.clientX,rs.y=i.clientY)}}}var rs={t:-1e9,x:0,y:0},Cp=3,Qp=2,Ky=4;function tm(){if(I.state!=="play"||I.fall>0||I.paused)return;if(I.dashT>0){I.dashT=Cp;return}if(I.dash<=0){let[n,s]=ir(qe.position);ne.pop("\u63A5\u4F4F\u4FE1\u5C01\uFF0C\u624D\u6709\u51B2\u523A",n,s-56,{col:"#FFFFFF",size:13,glow:"0 0 6px rgba(60,40,90,.55)",life:1.2});return}I.dash--,I.dashT=Cp,ne.dash(I.dash,1),I.fovK=Math.max(I.fovK,9),I.shake=Math.max(I.shake||0,.12),I.paintBoost=Math.max(I.paintBoost||0,.7);let i=qe.position;for(let n=0;n<18;n++)er.push({x:i.x,y:i.y,z:i.z+.4,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*2+.6,vz:4+Math.random()*5,l:.5+Math.random()*.4,s:.2+Math.random()*.22});Te.dash();let[t,e]=ir(i);ne.pop("\u51B2\u523A \xD7"+Qp,t,e-60,{col:"#FFF6E6",size:17,glow:"0 0 8px rgba(200,150,44,.9)",life:1.1})}function jy(i){if(i.pointerId!==Ao||!xc||I.paused)return;let t=13/Math.min(window.innerWidth,500);I.tx+=(i.clientX-gh)*t,I.ty-=(i.clientY-xh)*t,gh=i.clientX,xh=i.clientY}function em(i){if(Po.delete(i.pointerId),i.pointerId===Ao){Ao=null,xc=!1;let t=[...Po.keys()][0];t!==void 0&&(Ao=t)}}window.addEventListener("pointerdown",Jy);window.addEventListener("pointermove",jy);window.addEventListener("pointerup",em);window.addEventListener("pointercancel",em);document.addEventListener("touchmove",i=>i.preventDefault(),{passive:!1});var pc={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};window.addEventListener("keydown",i=>{pc[i.key]&&(kn[pc[i.key]]=1),(i.key===" "||i.key==="Enter")&&I.state==="title"&&(Te.init(),Uo()),i.key==="Shift"&&(kn.fast=1)});window.addEventListener("keyup",i=>{pc[i.key]&&(kn[pc[i.key]]=0),i.key==="Shift"&&(kn.fast=0)});var qb=new T.Color,Yb=new T.Color,nm=new T.Vector3,Rp=jl.map(i=>({L:new T.Vector3(...i.L).normalize(),tint:Qt(i.tint),fog:Qt(i.fog),sky:i.sky.map(t=>[t[0],Qt(t[1])])})),Xe={top:0,spd:1,y0:1.2,y1:7.4,snow:0,night:0};function im(i){let{a:t,b:e,t:n}=oh(i),s=jl[t],r=jl[e],a=Rp[t],o=Rp[e],l=(d,m)=>d+(m-d)*n;Ct.uL.value.copy(a.L).lerp(o.L,n).normalize(),t===3&&e===4?(Ct.uTint.value.copy(a.tint).lerpHSL(o.tint,n),Ct.uFogCol.value.copy(a.fog).lerpHSL(o.fog,n)):(Ct.uTint.value.copy(a.tint).lerp(o.tint,n),Ct.uFogCol.value.copy(a.fog).lerp(o.fog,n)),Ct.uFogNear.value=l(s.fn,r.fn),Ct.uFogFar.value=l(s.ff,r.ff),Ct.uNight.value=l(s.night,r.night),Xe.top=l(s.top,r.top),Xe.spd=l(s.spd,r.spd),Xe.y0=l(s.y[0],r.y[0]),Xe.y1=l(s.y[1],r.y[1]),Xe.snow=l(s.snow,r.snow);let c=re.sky.material.uniforms;for(let d=0;d<bn;d++)c.uSA.value[d].copy(a.sky[d][1]),c.uHA.value[d]=a.sky[d][0],c.uSB.value[d].copy(o.sky[d][1]),c.uHB.value[d]=o.sky[d][0];c.uSoftA.value=s.soft,c.uSoftB.value=r.soft;let u=0;t!==e&&(u=(i-We[t].d1)/(We[e].d0-We[t].d1)),c.uBlend.value=t===e?0:Math.min(1,u*1.15),c.uPencil.value=l(s.pencil,r.pencil),Mh.material.uniforms.uA.value=Xe.snow;let h=tr(706,714,i)*(1-tr(718,727,i))*.7,f=tr(1480,1485,i)*(1-tr(1487,1493,i))*.8;return jn.uniforms.uVeil.value=Math.max(h,f),jn.uniforms.uVeilCol.value.set(f>h?"#4E6CCB":"#FFD9E8"),Math.max(h,f)}var tr=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},uc=.34,Bi=new T.Vector3;function sm(i,t,e,n){let s=-i.d;if(i.t==="cyl")return e>i.y1+.2||e<i.y0?9:Math.hypot(i.x-t,s-n)-i.r;if(i.t==="sph"){let r=i.x,a=i.y,o=s;return i.ref&&(i.ref.getWorldPosition(Bi),r=Bi.x,a=Bi.y,o=Bi.z),Math.hypot(r-t,a-e,o-n)-i.r}if(i.t==="box"){let r=Math.max(0,Math.abs(t-i.x)-i.hx),a=Math.max(0,Math.abs(n-s)-i.hz),o=Math.max(0,e-i.y1);return Math.hypot(r,o,a)-.05}if(i.t==="seg"){let r=Math.max(0,Math.min(1,(t-i.ax)/(i.bx-i.ax))),a=i.y-Math.sin(Math.PI*r)*i.sag,o=i.ax+(i.bx-i.ax)*r;return Math.hypot(t-o,e-a,n-s)-i.r}if(i.t==="whale"){let r=i.ref,a=r.scale.x,o=nm.set(0,0,1).applyQuaternion(r.quaternion),l=r.position,c=t-l.x,u=e-l.y,h=n-l.z,f=c*o.x+u*o.y+h*o.z;f=Math.max(-4.3*a,Math.min(4.8*a,f));let d=f/a,m=l.x+o.x*f,y=l.y+o.y*f,g=l.z+o.z*f,p=a*(d<-3?.45+(d+4.3)*.4:d<1?.96:Math.max(.22,.96-(d-1)*.2));return Math.hypot(t-m,(e-y)*1.25,n-g)-p}return 9}function rm(i){return i.ref?(i.ref.getWorldPosition(Bi),Bi.z):-i.d}var om=0;function Qy(i){let t=9;for(let e of re.obst){let n=rm(e),s=e.t==="whale"?6*e.ref.scale.x+8:8;if(n>i.z+s||n<i.z-s)continue;let r=sm(e,i.x,i.y,i.z)-uc;if(Math.abs(n-i.z)<3&&(t=Math.min(t,r)),r<0&&I.invul<=0&&I.fall<=0)return e1(),9;n<=om+.01&&n>i.z-.01&&r>0&&r<1.6&&I.invul<=0&&t1(r)}return t}function t1(i){I.grz=Math.min(6,I.grz+1),I.grzT=2.6;let t=1-i/1.6,[e,n]=ir(qe.position);ne.pop("\u64E6\u8FB9 \xD7"+(1+I.grz*.1).toFixed(1),e,n-60,{col:"#FFFFFF",size:13+I.grz*1.2,glow:"0 0 6px rgba(60,40,90,.55)",life:1.1}),Te.graze(t),gc(qe.position.x,qe.position.y,qe.position.z,6+(t*10|0),2+t*2),t>.55&&(I.hold=Math.max(I.hold,.035),I.shake=Math.max(I.shake||0,.08+t*.08),I.fovK=Math.max(I.fovK,3+t*4)),I.paintBoost=Math.max(I.paintBoost||0,.55+.45*t)}function e1(){window.__DBG&&console.log("CRASH d="+(I.d|0)+" seg="+I.seg);let[i,t]=ir(qe.position),e=qe.position;if(I.invul=2,I.grz=0,I.shake=.12,I.rev){I.rev=0,I.env=0,ne.env(0,0),Te.revive(),ne.pop("\u62A4\u4F4F\u4E86",i,t-50,{col:"#C8962C",size:18}),gc(e.x,e.y,e.z,16,2.5);return}Te.crash(),ne.pop("\u7A7F\u8FC7\u53BB\uFF01",i,t-50,{col:"#34345A",size:15});let n=["#FFF8EC","#F7F1E4","#FEA9C8"];for(let s=0;s<8;s++)Ch({x:e.x,y:e.y,z:e.z,vx:(Math.random()-.5)*3,vy:Math.random()*1.5,vz:(Math.random()-.5)*3,g:1.5,dr:1.6,l:.7+Math.random()*.4,l0:1.1,s:.25+Math.random()*.25,k:1,c:Qt(n[s%3])})}var Pp=!1;function n1(i){let t=i<1;!t&&!Pp||(Pp=t,qe.traverse(e=>{if(!e.material)return;let n=Array.isArray(e.material)?e.material:[e.material];for(let s of n)s.userData.o0===void 0&&(s.userData.o0=s.opacity,s.userData.t0=s.transparent,s.userData.d0=s.depthWrite),s.transparent=t||s.userData.t0,s.opacity=t?s.userData.o0*i:s.userData.o0,s.depthWrite=t?!1:s.userData.d0,s.needsUpdate=!0}))}var Ip=new T.Vector3;function Io(i){return i.root.getWorldPosition(Ip),Ip}function am(i){i.done=1,i.t=0;let t=Io(i).clone();t.y+=.9,window.__DBG&&console.log("DELIVER d="+(I.d|0)+" trav="+i.i);let e=mh.find(n=>!n.visible)||mh[0];e.visible=!0,e.scale.setScalar(1.3),bo.push({m:e,a:qe.position.clone(),b:t,t:0,trav:i}),Te.drop()}function i1(i){let t=i.trav;i.m.visible=!1,I.n++,ne.count(I.n,!0),Te.deliver(I.n);let e=Io(t);So.push({x:e.x,z:e.z,t:0}),gc(e.x,e.y+.8,e.z,40,3.2),I.hold=Math.max(I.hold,.05),I.fovK=Math.max(I.fovK,4),ac.push({x:e.x,y:e.y+.9,z:e.z,t:0}),sc[t.seg]=Math.min(.62,sc[t.seg]+.13),kp(t.seg,sc[t.seg]);let[n,s]=ir(e.clone().setY(e.y+1.2));ne.pop(t.line,n,s-30,{col:I.seg===4?"#FFF2D6":"#34345A",size:14,life:2.6,rise:46,glow:I.seg===4?"0 1px 8px rgba(10,14,40,.7)":void 0}),No[t.seg]==null&&(cs=t.seg,fc=.55),En.first||(En.first=1)}var vh=performance.now();var hc=0,_h=0,Yt=new T.Vector3,Fo=new T.Vector3(0,4,8),Lo=new T.Vector3(0,3,-10),Eo=new T.Vector3,Fp=new T.Vector3,nr=60,yh=1,uh=0;function s1(i){I.t+=i,Ct.uTime.value=I.t,ne.tick(i),I.state==="title"&&(I.d=20+Math.sin(I.t*.2)*2,I.x=Math.sin(I.t*.35)*1.6,I.y=3.2+Math.sin(I.t*.7)*.4,I.vx=Math.cos(I.t*.35)*.56,I.vy=Math.cos(I.t*.7)*.28);let t=im(I.d);if(I.state==="play"&&!I.paused){I.grzT-=i,I.grzT<0&&I.grz>0&&(I.grz=Math.max(0,I.grz-i));let o=(Po.size>=2||kn.fast)&&I.fall<=0?1:0;I.acc+=(o-I.acc)*Math.min(1,i*(o?2.2:1.4)),I.dashT=Math.max(0,I.dashT-i),I.dashT<=0&&ne.dashOn&&ne.dash(I.dash,0);let l=Math.min(Ky,(1+I.grz*.1)*(1+I.acc*.25)*(I.dashT>0?Qp:1));I.spMul+=(l-I.spMul)*Math.min(1,i*3);let c=Tp*Xe.spd*I.spMul*(I.fall>0?.45:1)*(I.bump>0?1-.45*I.bump/.9:1);if(I.d+=c*i,I.invul=Math.max(0,I.invul-i),I.bump=Math.max(0,(I.bump||0)-i),I.shake=Math.max(0,(I.shake||0)-i),I.fall>0)I.fall-=i,I.y-=i*2.4,I.x+=I.vx*i*.3,I.fall<=0&&afterFall();else{kn.up&&(I.ty+=7*i),kn.down&&(I.ty-=7*i),kn.left&&(I.tx-=9*i),kn.right&&(I.tx+=9*i),I.auto?a1(i):!xc&&!kn.up&&!kn.down&&(I.ty-=i*.5),I.tx=Math.max(-7,Math.min(7,I.tx)),I.ty=Math.max(Xe.y0,Math.min(Xe.y1,I.ty));let h=I.x,f=I.y;I.x+=(I.tx-I.x)*Math.min(1,i*5),I.y+=(I.ty-I.y)*Math.min(1,i*5),I.vx=(I.x-h)/i,I.vy=(I.y-f)/i}I.d>I.cp+80&&I.fall<=0&&(I.cp=I.d-10);let u=ah(I.d);I.seg=u,u!==cc&&(cc>=0&&(I.fovK=Math.max(I.fovK,12),I.shake=Math.max(I.shake||0,.06)),cc=u,Te.layers(u),u>0&&ne.caption(We[u].name,["","","\u4FEF\u77B0 \xB7 \u624B\u6307\u5F80\u4E0A\u63A8\uFF0C\u98DE\u5F97\u66F4\u9AD8","","\u5348\u591C\u5FEB\u5230\u4E86"][u],3.2,u===4?"#FFF2D6":"#34345A")),!En.t0&&I.d>28&&(En.t0=1,ne.caption("","\u98DE\u8FC7\u7684\u5730\u65B9\uFF0C\u4F1A\u88AB\u753B\u4E0A\u989C\u8272",3)),!En.t1&&I.d>58&&(En.t1=1,ne.caption("","\u9760\u8FD1\u5C0F\u5C0F\u7684\u65C5\u884C\u8005\uFF0C\u4FE1\u4F1A\u81EA\u5DF1\u843D\u4E0B",3.4)),I.d>=rh&&lm()}let e=(Xe.y0+Xe.y1)/2;if(Yt.set(I.x,I.y,-I.d-(I.y-e)*.55*Xe.top),I.state==="ending"&&u1(i),I.state!=="globe"){qe.position.copy(Yt);let o=I.fall>0?I.t*9:-I.vx*.085+(I.bump>0?Math.sin(I.t*22)*.5*I.bump:0),l=I.fall>0?-.6:I.vy*.05;qe.rotation.set(l,-I.vx*.03,o,"YXZ"),I.state!=="globe"&&(qe.visible=!0),n1(I.invul>0&&I.state==="play"?.4+.6*Math.max(0,1-I.invul/.35)*(I.invul<.35?1:0):1);let c=I.d>735&&I.d<1092||I.d>1505;Co.shadow.visible=c&&I.state!=="globe",Co.shadow.material.uniforms.uTintS.value.set(I.d>1400?"#9AA6D8":"#DDB295")}let n=9;if(I.state==="play"&&!I.paused){n=Qy(Yt),om=Yt.z;for(let o of re.trav){if(o.done)continue;let l=Io(o);Math.abs(l.z-Yt.z)<1.6&&Math.hypot(l.x-Yt.x,l.y+.8-Yt.y)<4.8&&am(o)}for(let o of re.pick)if(!o.got&&Math.abs(-o.d-Yt.z)<1.2&&Math.hypot(o.x-Yt.x,o.y-Yt.y)<1.5){o.got=1,o.mesh.visible=!1,I.rev||(I.env=Math.min(3,I.env+1),I.env>=3&&(I.rev=1)),ne.env(I.env,I.rev),Te.pickup(I.env);let l=!En.dash;I.dash=3,ne.dash(3,I.dashT>0?1:0,!0),l&&(En.dash=1,setTimeout(()=>ne.caption("","\u53CC\u51FB\u5C4F\u5E55 \xB7 \u51B2\u523A\uFF08\u4FE1\u98CE 3 \u6B21\uFF09",3),700)),gc(o.x,o.y,-o.d,14,2);let[c,u]=ir(new T.Vector3(o.x,o.y,-o.d));ne.pop(I.rev&&I.env>=3?"\u6512\u591F\u4E09\u5C01 \xB7 \u591A\u4E00\u5C42\u62A4\u76FE":"\u62FE\u5230\u4FE1\u5C01 "+I.env+"/3",c,u-40,{col:"#C8962C",size:14})}}if(I.state==="play"||I.state==="title"||I.state==="ending"){I.paintBoost=Math.max(0,(I.paintBoost||0)-i*.8);let o=Math.max(I.paintBoost||0,Math.max(0,1-n/2.2)),l=.62+.38*o,c=2.3*(1+.55*o)*(1+Xe.top*.25);if(I.state!=="title"||I.t>.1){Qs(Yt.x,Yt.z,c,l);let u=I.vx*.25;Qs(Yt.x+u*1.5,Yt.z-5,c*1.15,l*.9),Qs(Yt.x+u*3,Yt.z-10,c*1.35,l*.78),Qs(Yt.x+u*4.5,Yt.z-16,c*1.5,l*.66),ic.unshift([Yt.x,Yt.z,l,c]),ic.length>80&&ic.pop();for(let[h,f]of[[20,1.7],[45,2.3],[75,2.7]]){let d=ic[h];d&&Qs(d[0],d[1],d[3]*f,d[2]*(1-h/220))}}}for(let o=So.length-1;o>=0;o--){let l=So[o];l.t+=i;let c=1-Math.pow(1-Math.min(1,l.t/1.4),3);Qs(l.x,l.z,1+13*c,1),l.t>1.5&&So.splice(o,1)}ky();for(let o of re.trav){if(!o.done)continue;o.t+=i;let l=Math.floor(o.t/.26)%2;o.idle.visible=!1,o.w1.visible=l===0,o.w2.visible=l===1,o.root.position.y=o.root.userData.y0+Math.max(0,Math.sin(Math.min(o.t,1.2)*Math.PI/.6))*.18*(o.t<1.2?1:0)}for(let o=bo.length-1;o>=0;o--){let l=bo[o];l.t+=i/.85;let c=Math.min(1,l.t),u=c*c*(3-2*c);l.m.position.lerpVectors(l.a,l.b,u),l.m.position.y+=Math.sin(c*Math.PI)*1.2,l.m.rotation.set(Math.sin(I.t*9)*.4,I.t*3,Math.cos(I.t*7)*.3),c>=1&&(i1(l),bo.splice(o,1))}for(let o of re.pick)o.got||(o.mesh.position.set(o.x,o.y+Math.sin(I.t*2+o.d)*.15,-o.d),o.mesh.rotation.set(Math.PI/2-.25-Xe.top*1.1,Math.sin(I.t*1.3+o.d)*.5,Math.sin(I.t*1.7+o.d)*.15));for(let o of re.anim)if(o.t=(o.t||0)+i,o.k==="aircraft"){let l=o.d0+Math.max(0,I.d-360)*.72;o.o.position.set(o.x+Math.sin(I.t*.3)*1.2,o.y+Math.sin(I.t*.8)*.3,-l),o.o.rotation.set(0,0,Math.sin(I.t*.6)*.08)}else if(o.k==="carry"){let l=o.d0+Math.max(0,I.d-1120)*.2;o.o.position.set(o.x,o.y+Math.sin(I.t*.7)*.15,-l),o.o.rotation.set(Math.sin(I.t*.7)*.04,Math.PI,0)}if(o1(i),re.sun){let o=tr(380,470,I.d)*(1-tr(640,705,I.d));re.sun.visible=o>.01&&I.state!=="globe",re.sun.visible&&(re.sun.position.set(he.position.x+75,he.position.y+48,he.position.z-330),re.sun.lookAt(he.position),re.sun.material.uniforms.uA.value=o*.42)}for(let o of re.takeoff||[]){let l=(I.d-o.d0)*.55-16;if(o.o.visible=I.d>o.d0&&l<40&&I.state!=="globe",!o.o.visible){o.roar=0;continue}let c=Math.max(0,l+8),u=.36*o.s0+Math.pow(c,1.25)*.32;o.o.position.set(o.x+Math.sign(o.x)*Math.pow(Math.max(0,l-10),2)*.02,u,-(I.d+l)),o.o.rotation.set(Math.min(.3,c*.03),Math.sign(o.x)*-Math.max(0,l-12)*.015,Math.sign(o.x)*-Math.min(.7,Math.max(0,l-6)*.04)+Math.sin(I.t*2+o.x)*.03,"YXZ"),!o.roar&&l>-10&&I.state==="play"&&(o.roar=1,Te.cloud())}let s=0,r=(o,l,c,u)=>{s>=dc||(vo[s*3]=o,vo[s*3+1]=l,vo[s*3+2]=c,Xp[s]=u,s++)};if(I.state==="play"||I.state==="title")for(let o of re.trav){if(o.done)continue;let l=Io(o);l.z>Yt.z+2||l.z<Yt.z-130||r(l.x,l.y+1.75+Math.sin(I.t*3+o.i)*.1,l.z,.7+.25*Math.sin(I.t*4+o.i))}for(let o of re.pick)!o.got&&Math.abs(-o.d-Yt.z)<120&&r(o.x,o.y+Math.sin(I.t*2+o.d)*.15,-o.d,.9);for(let o=er.length-1;o>=0;o--){let l=er[o];if(l.l-=i,l.l<=0){er.splice(o,1);continue}l.x+=l.vx*i,l.y+=l.vy*i,l.z+=l.vz*i,l.vy-=2*i,r(l.x,l.y,l.z,l.s*Math.min(1,l.l*2))}I.state==="ending"&&re.towerTop&&r(re.towerTop.x,re.towerTop.y,re.towerTop.z,4+Math.sin(I.t*2)*.5);for(let o=s;o<dc;o++)vo[o*3+1]=-9999;Ro.attributes.position.needsUpdate=!0,Ro.attributes.sz.needsUpdate=!0,qy(i);for(let o=ac.length-1;o>=0;o--){let l=ac[o];l.t+=i,l.m||(l.m=lc[0].m.clone(),l.m.material=Kp.clone(),mn.add(l.m)),l.m.visible=!0,l.m.position.set(l.x,l.y,l.z),l.m.scale.setScalar(.6+l.t*9),l.m.lookAt(he.position),l.m.material.uniforms.uA.value=Math.max(0,1-l.t/.9),l.t>.9&&(mn.remove(l.m),ac.splice(o,1))}let a=Math.max(0,Math.min(1,(I.spMul-1.08)*3))*(I.state==="play"?1:0);if(Zp.opacity=a*.4,a>0){let o=Tp*I.spMul;for(let l=0;l<wh;l++){let c=Yp[l];c.z+=o*i*1.4,c.z>-.5&&(c.z-=34,c.a=Math.random()*6.28,c.r=1.3+Math.random()*3);let u=Yt.x+Math.cos(c.a)*c.r,h=Yt.y+Math.sin(c.a)*c.r*.7,f=Yt.z+c.z,d=Math.min(-c.z-.2,c.l*(1.5+o*.12));qp.set([u,h,f,u,h,f+Math.max(0,d)],l*6)}Ah.attributes.position.needsUpdate=!0}if(I.state!=="globe"){let o=nm.set(0,0,-1).applyEuler(qe.rotation);Eo.copy(he.position).sub(qe.position);let l=o.clone().cross(Eo).normalize();Fp.set(0,-.02,.62).applyEuler(qe.rotation).add(qe.position),Do.push(Fp,l)}if(I.state!=="ending"&&I.state!=="globe"){let o=Xe.top,l=o*o*(3-2*o),c=Math.max(0,1-(Yt.y-Xe.y0)/1.1)*(1-l),u=Yt.x*.55,h=new T.Vector3(u,Yt.y+1.25-c*.55,Yt.z+5.4-c*.6),f=new T.Vector3(Yt.x*.75,Yt.y+.3,Yt.z-9),d=-I.d,m=new T.Vector3(Yt.x*.45,16.5,d+8.2),y=new T.Vector3(Yt.x*.62,0,d-2.6),g=h.lerp(m,l),p=f.lerp(y,l),_=I.state==="title"||yh?1:Math.min(1,i*7);yh=0,Fo.lerp(g,_),Lo.lerp(p,_),I.fovK=Math.max(0,I.fovK-i*14);let b=60+-14*l+Math.max(0,I.spMul-1)*9*(1-l*.6)+c*4;nr+=(b-nr)*Math.min(1,i*4),he.position.copy(Fo),I.shake>0&&he.position.add(Eo.set((Math.random()-.5)*I.shake,(Math.random()-.5)*I.shake,0)),he.lookAt(Lo),uh+=(-I.vx*.018*(1-l)-uh)*Math.min(1,i*3),he.rotateZ(Math.max(-.16,Math.min(.16,uh))),he.fov=nr+I.fovK}if(window.__CAM&&(he.position.set(...window.__CAM.p),he.lookAt(...window.__CAM.l),he.fov=window.__CAM.fov||50),Mh.material.uniforms.uO.value.set(he.position.x,he.position.y-8,he.position.z+6),re.stars.position.copy(he.position),re.sky.position.copy(he.position),re.moon.position.set(he.position.x+230,he.position.y+260,he.position.z-640),re.moon.lookAt(he.position),Te.tick(I.spMul,t),t>.5&&!En["v"+(I.d>1200?2:1)]&&(En["v"+(I.d>1200?2:1)]=1,Te.cloud()),cs>=0&&(fc-=i),I.state==="play"){let o=ah(I.d),l=We[o];!No[o]&&I.d>(l.d0+l.d1)/2+60&&cs<0&&(cs=o,fc=0)}}var ic=[],Kn=new T.Vector3,hh=3,r1=i=>1-Math.pow(1-i,3);function o1(i){let t=re.whales||[],e=I.d>1040&&I.d<1530&&I.state!=="globe";for(let n of t){if(n.o.visible=e,!e)continue;n.t+=i;let s=2.1/Math.sqrt(Math.max(.8,n.s)/2),r=n.t*s+n.ph,a=n.x||0,o=n.y||0,l=-(n.d||n.d0),c=0,u=n.ry||0,h=0;if(n.k==="rise"){let d=Math.max(0,Math.min(1,(I.d-(n.d-120))/75)),m=r1(d);o=n.y0+(n.yE-n.y0)*m+Math.sin(r*.5)*.3*d,a=n.x-Math.sin(n.ry)*d*12,l=-n.d-Math.cos(n.ry)*d*12,c=.62*(1-m)*(d>0?1:0)+Math.sin(r*.5)*.03,h=Math.sin(r*.3)*.05,n.o.visible=d>0,!n.broke&&o>-1.2&&d>0&&(n.broke=1,n.o.updateMatrixWorld(),Kn.set(0,.6,Ie.z0+1).applyMatrix4(n.o.matrixWorld),oc(Kn.x,-.6,Kn.z,30,"#FFE3EF",2.2*n.s,1.4*n.s,2.4),oc(Kn.x,-.6,Kn.z,12,"#FFFFFF",1.4*n.s,1*n.s,3.2),I.state==="play"&&Te.whale(Math.max(-1,Math.min(1,a/20)),.14))}else if(n.k==="giant")l=-(n.d+Math.max(0,I.d-(n.d-150))*.42),o=n.y+Math.sin(r*.5)*.25,c=Math.sin(r*.5+1)*.025,u=.04;else if(n.k==="cross")a=-26+Math.max(-1,Math.min(1.4,(I.d-(n.d-60))/70))*40,o=n.y+Math.sin(r*.4)*.3,u=-Math.PI/2,h=Math.sin(r*.3)*.06,c=.04;else if(n.k==="carry")l=-(n.d0+Math.max(0,I.d-1120)*.2),o=n.y+Math.sin(r*.5)*.12,c=Math.sin(r*.5+1)*.03;else if(n.k==="swim"){let d=Math.max(0,I.d-(n.d-220))*n.sp;u=n.ry+Math.sin(r*.1)*.06,a=n.x-Math.sin(n.ry)*d,l=-n.d-Math.cos(n.ry)*d,o=n.y+Math.sin(r*.5)*.6,c=Math.sin(r*.5+1)*.04,h=Math.sin(r*.25)*.05}else n.k==="far"&&(l=-n.d+Math.sin(n.t*.05+n.ph)*6-n.t*.8,o=n.y+Math.sin(r*.4)*1.2);n.o.position.set(a,o,l),n.o.rotation.set(c,u,h,"YXZ");let f=n.o.userData.rig;if(f&&(f.rp.rotation.x=Math.sin(r)*.1,f.fp.rotation.x=Math.sin(r-1.1)*.32,f.fins[0].rotation.z=Math.sin(r*.5)*.14+.05,f.fins[1].rotation.z=-Math.sin(r*.5)*.14-.05,f.fins[0].rotation.x=f.fins[1].rotation.x=Math.sin(r*.5+.8)*.06),n.spT-=i,n.spT<=0&&n.o.visible&&o>-.5){n.spT=5+Math.random()*6,n.o.updateMatrixWorld(),Kn.set(0,Ie.blowY,Ie.blowZ).applyMatrix4(n.o.matrixWorld);let d=Kn.distanceTo(he.position);d<260&&(oc(Kn.x,Kn.y,Kn.z,16,"#FFFFFF",.5*n.s,.45*Math.sqrt(n.s)*(d>80?2.2:1),2.6*Math.sqrt(n.s)),d<45&&I.state==="play"&&Te.spout(.07+.05*(1-d/45)))}}e&&I.state==="play"&&I.d>1110&&I.d<1470&&(hh-=i,hh<=0&&(hh=4.5+Math.random()*4,Te.whale((Math.random()-.5)*1.6,.07+Math.random()*.05)))}function a1(i){let t=0,e=(Xe.y0+Xe.y1)/2-.3,n=re.trav.filter(s=>!s.done).map(s=>({t:s,p:Io(s).clone()})).filter(s=>s.p.z<Yt.z+1&&s.p.z>Yt.z-46).sort((s,r)=>r.p.z-s.p.z)[0];n&&(t=n.p.x*.62,e=Math.max(Xe.y0+.2,n.p.y+1.6));for(let s=0;s<3;s++)for(let r of re.obst){let a=rm(r);if(a>Yt.z||a<Yt.z-16*I.spMul)continue;if(sm(r,t,e,a)-uc<.45)if(r.t==="seg")e=r.y-r.sag-.9>Xe.y0+.1?r.y-r.sag-1:r.y+.9;else if(r.t==="box")e=Math.max(e,r.y1+.8);else{let l=r.ref?(r.ref.getWorldPosition(Bi),Bi.x):r.x,c=r.r||1,u=t>=l?1:-1;t=l+u*(c+uc+.55),Math.abs(t)>6.8&&(t=l-u*(c+uc+.55))}}I.tx+=(t-I.tx)*Math.min(1,i*3),I.ty+=(e-I.ty)*Math.min(1,i*3),I.autoDash=(I.autoDash||0)-i,I.dash>0&&I.dashT<=0&&I.autoDash<=0&&(I.autoDash=5,tm())}var os=0;function lm(){I.state="ending",I.e=0,os=0,Te.ending(),ne.hud(!1),ne.caption("\u5341\u4E8C\u70B9","\u5E73\u5B89\u591C\u7684\u949F\u58F0\u54CD\u4E86",4,"#FFF2D6"),as.copy(Yt),l1.copy(Fo),c1.copy(Lo)}var as=new T.Vector3,l1=new T.Vector3,c1=new T.Vector3,To=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function u1(i){I.e+=i;let t=I.e,e=re.towerTop.clone().add(Eo.set(0,1.2,3)),n=Math.min(1,t/6),s=To(n);if(I.d=-(as.z+(e.z-as.z)*s),I.x=as.x+(e.x-as.x)*s,I.y=as.y+(e.y-as.y)*s+Math.sin(n*Math.PI)*2,t>6){let p=(t-6)*.9;I.x=e.x+Math.sin(p)*2.2,I.y=e.y+Math.sin(p*1.3)*.3,I.d=-(e.z+Math.cos(p)*2.2-2.2)}Yt.set(I.x,I.y,-I.d),I.vx=0,I.vy=0;let r=1.2+os*.78;if(os<12&&t>r){Te.bell(os),os++,Ct.uLitAll.value=os>=12?1:0,I.shake=Math.max(I.shake||0,.05);let p=lc[os%lc.length];p.t=0,p.m.visible=!0}Ct.uWave.value=t<1.2?-50:(t-1.2)*8+Math.pow(Math.max(0,t-9),2)*25,Ct.uWaveOn.value=t<1.15?0:1;for(let p of lc){if(!p.m.visible)continue;p.t+=i;let _=2+p.t*26;p.m.scale.setScalar(_),p.m.position.set(0,8.4,-Li),p.m.lookAt(he.position),p.m.material.uniforms.uA.value=Math.max(0,1-p.t/1.6)*.8,p.t>1.6&&(p.m.visible=!1)}let a=new T.Vector3(Yt.x*.5,Yt.y+1.4,Yt.z+6),o=new T.Vector3(Yt.x,Yt.y+.2,Yt.z-8),l=new T.Vector3(0,46,-Li+64),c=new T.Vector3(0,0,-Li+4),u=new T.Vector3(0,120,-Li+70),h=new T.Vector3(0,0,-Li-6),f=To(Math.max(0,Math.min(1,(t-3.2)/5.5))),d=To(Math.max(0,Math.min(1,(t-7.8)/4.2))),m=a.clone().lerp(l,f).lerp(u,d),y=o.clone().lerp(c,f).lerp(h,d),g=t<.1?0:Math.min(1,i*4);Fo.lerp(m,t<1?Math.min(1,i*2):g),Lo.lerp(y,t<1?Math.min(1,i*2):g),he.position.copy(Fo),he.lookAt(Lo),nr+=(52-nr)*Math.min(1,i*2),he.fov=nr;{let p=Math.max(f,0);Ct.uFogNear.value=26+p*150+d*120,Ct.uFogFar.value=190+p*380+d*300}t>4.5&&!En.e1&&(En.e1=1,ne.caption("\u5168\u9547\u7684\u706F\u90FD\u4EAE\u4E86","",3,"#FFF2D6")),t>=12.4&&cm()}var xo=null;function cm(){let i=Kt.getDrawingBufferSize(new T.Vector2);(!ss||ss.width!==i.x)&&(ss&&ss.dispose(),ss=new T.WebGLRenderTarget(i.x,i.y,{type:Lp?T.HalfFloatType:T.UnsignedByteType}),xo&&xo.dispose(),xo=new T.WebGLRenderTarget(i.x,i.y)),Kt.setRenderTarget(ss),re.lod(-he.position.z),Kt.render(mn,he),Kt.setRenderTarget(null),jn.uniforms.tD.value=ls.texture,Kt.setRenderTarget(xo),Kt.render(Sh,Hp),Kt.setRenderTarget(null),Gn.cap.value=ss.texture,jn.uniforms.tF.value=xo.texture,I.state="globe",I.g=0,qe.visible=!1,Do.mesh.visible=!1,ne.caption("","",.1)}function h1(i){I.g+=i;let t=I.g,e=Gn.globeCenter,n=Gn.camera,s=To(Math.min(1,t/6.5)),r=3.25,o=r+(12.5-r)*s;n.position.set(e.x,e.y+0+s*1.6,e.z+o),n.lookAt(e.x,e.y-s*2.3,e.z),n.fov=40,n.aspect=Ct.uRes.value.x/Ct.uRes.value.y,n.updateProjectionMatrix(),n.updateMatrixWorld();let l=e.clone().project(n),c=Ct.uRes.value;Gn.center.value.set((l.x*.5+.5)*c.x,(l.y*.5+.5)*c.y);let u=e.clone().add(new T.Vector3().setFromMatrixColumn(n.matrixWorld,0).multiplyScalar(Gn.RAD)).project(n);if(Gn.rad.value=Math.abs(u.x-l.x)*.5*c.x,Gn.res.value.copy(c),jn.uniforms.uFz.value=Math.max(0,1-t/.9),t>6.2&&!ne.pcShown()&&!I.pcDone&&(I.pcDone=1,I.pcWant=1),I.zoomIn!=null){I.zoomIn+=i;let h=To(Math.min(1,I.zoomIn/1.3));n.position.lerp(e.clone().add(Eo.set(0,0,2.2)),h),n.lookAt(e),n.updateMatrixWorld(),jn.uniforms.uFlash.value=Math.max(0,(I.zoomIn-.8)/.5),I.zoomIn>1.35&&(I.zoomIn=null,I.pcDone=0,jn.uniforms.uFlash.value=0,Do.mesh.visible=!0,Uo(),ne.flash(1,"#FFF8EC",.01),setTimeout(()=>ne.flash(0,"#FFF8EC",.9),60))}}function d1(){let i=document.createElement("canvas");i.width=In.width,i.height=In.height,i.getContext("2d").drawImage(In,0,0),jp=i;let t=new Date,e=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0"),n=Ep(i,No.map(s=>s||null),I.n,e);I.pcURL=n.toDataURL("image/jpeg",.92),ne.postcard(I.pcURL)}function f1(){if(I.pcURL)try{let i=document.createElement("a");i.href=I.pcURL,i.download="\u6211\u7684\u5E73\u5B89\u591C.jpg",document.body.appendChild(i),i.click(),i.remove()}catch{}}function um(){I.state!=="globe"||I.zoomIn!=null||(ne.postcard(null),I.zoomIn=0,Te.init())}function p1(){let i=Kt.getDrawingBufferSize(new T.Vector2);(!ls||dh!==i.x||fh!==i.y)&&(ls&&ls.dispose(),ls=new T.WebGLRenderTarget(i.x,i.y,{type:Lp?T.HalfFloatType:T.UnsignedByteType,samples:4,stencilBuffer:!0,depthBuffer:!0}),dh=i.x,fh=i.y),Ct.uRes.value.set(i.x,i.y)}function m1(){p1();let i=Kt.autoClear;if(Kt.autoClear=!0,Kt.setRenderTarget(ls),Kt.setClearColor(16777215,1),Kt.clear(!0,!0,!0),I.state==="globe"){let t=Ct.uPaintOn.value;Ct.uPaintOn.value=0;let e=Ct.uL.value.clone(),n=Ct.uTint.value.clone(),s=Ct.uFogCol.value.clone(),r=Ct.uFogNear.value,a=Ct.uFogFar.value;Ct.uL.value.set(-.6,.55,.6).normalize(),Ct.uTint.value.set("#9C9AD8"),Ct.uFogNear.value=200,Ct.uFogFar.value=400,Kt.render(Gn.scene,Gn.camera),Ct.uPaintOn.value=t,Ct.uL.value.copy(e),Ct.uTint.value.copy(n),Ct.uFogCol.value.copy(s),Ct.uFogNear.value=r,Ct.uFogFar.value=a}else he.aspect=dh/fh,he.far=I.state==="ending"?2e3:Ct.uFogFar.value+50,he.updateProjectionMatrix(),re.lod(-he.position.z),Kt.render(mn,he);Kt.setRenderTarget(null),jn.uniforms.tD.value=ls.texture,Kt.render(Sh,Hp),Kt.autoClear=i}function hm(){Kt.setSize(window.innerWidth,window.innerHeight,!1),In.style.width="100%",In.style.height="100%"}window.addEventListener("resize",hm);hm();function dm(i){requestAnimationFrame(dm);let t=Math.min(.05,(i-vh)/1e3);vh=i,t<=0&&(t=1/60);let e=performance.now();Kt.info.reset();let n=t;I.hold>0&&(I.hold-=t,n=t*.08),I.paused||(I.state==="globe"?(I.t+=t,Ct.uTime.value=I.t,ne.tick(t),h1(t)):s1(n));let s=cs>=0&&fc<=0&&I.state==="play";(!window.__NORENDER||s||I.pcWant||I.state==="globe"&&I.g<.1)&&m1(),s&&(Zy(cs),cs=-1),I.pcWant&&(I.pcWant=0,d1()),hc++,_h+=performance.now()-e}Gp();ne.title(!0);requestAnimationFrame(dm);window.__G={S:I,W:re,renderer:Kt,camera:he,A:Te,UI:ne,scene:mn,THREE:T,start(){Te.init(),Uo()},jump(i){I.d=i,I.cp=i,I.invul=0,Do.reset(),im(i),yh=1},auto(i=!0){I.auto=i},info(){let i=Kt.info;return{calls:i.render.calls,tris:i.render.triangles,geos:i.memory.geometries,tex:i.memory.textures,progs:(i.programs||[]).length}},perf(){let i={avgMs:_h/Math.max(1,hc),frames:hc};return _h=0,hc=0,i},end(){I.d=rh,lm()},globe(){cm()},deliverAll(i){for(let t of re.trav)!t.done&&(i==null||t.seg===i)&&am(t)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
