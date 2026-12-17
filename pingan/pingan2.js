(()=>{var $p=Object.defineProperty;var Jp=(n,t)=>{for(var e in t)$p(n,e,{get:t[e],enumerable:!0})};var P={};Jp(P,{AddEquation:()=>Ln,AdditiveBlending:()=>Wr,BackSide:()=>He,BoxGeometry:()=>Wn,BufferAttribute:()=>Pe,BufferGeometry:()=>Ae,Camera:()=>Zi,CanvasTexture:()=>yr,CapsuleGeometry:()=>br,CircleGeometry:()=>wr,Color:()=>te,ConeGeometry:()=>Ar,CustomBlending:()=>Ns,CylinderGeometry:()=>Es,DataTexture:()=>wi,DoubleSide:()=>un,DstColorFactor:()=>Bs,ExtrudeGeometry:()=>Nr,Float32BufferAttribute:()=>Jt,FrontSide:()=>_n,Group:()=>An,HalfFloatType:()=>yn,IcosahedronGeometry:()=>Ps,InstancedBufferAttribute:()=>ws,InstancedBufferGeometry:()=>Gr,LatheGeometry:()=>Ur,LineBasicMaterial:()=>As,LineSegments:()=>vr,LinearFilter:()=>Ge,Matrix4:()=>ve,MaxEquation:()=>Ha,Mesh:()=>Le,MeshBasicMaterial:()=>si,NotEqualStencilFunc:()=>Qr,OctahedronGeometry:()=>Br,OneFactor:()=>Wa,OrthographicCamera:()=>Is,PerspectiveCamera:()=>an,PlaneGeometry:()=>Yi,Points:()=>Xi,RGBAFormat:()=>dn,Raycaster:()=>Vr,RepeatWrapping:()=>yi,ReplaceStencilOp:()=>jr,Scene:()=>mr,ShaderMaterial:()=>Ve,Shape:()=>Cs,SphereGeometry:()=>Or,TorusGeometry:()=>zr,UnsignedByteType:()=>hn,Vector2:()=>ct,Vector3:()=>z,Vector4:()=>we,WebGLRenderTarget:()=>cn,WebGLRenderer:()=>Ll,ZeroFactor:()=>Us});var ad=0,Wc=1,ld=2;var Hr=1,cd=2,Ls=3,_n=0,He=1,un=2,$i=0,Ds=1,Wr=2,Xc=3,qc=4,Ns=5;var Ln=100,ud=101,hd=102,dd=103,Ha=104,Us=200,Wa=201,fd=202,pd=203,Yc=204,Zc=205,md=206,gd=207,Bs=208,xd=209,vd=210,_d=211,yd=212,Md=213,Sd=214,sa=0,ra=1,oa=2,_s=3,aa=4,la=5,ca=6,ua=7,$c=0,bd=1,wd=2,Xn=0,Jc=1,Kc=2,jc=3,Qc=4,tu=5,eu=6,nu=7;var iu=300,Ji=301,Os=302,Xa=303,qa=304,yi=1e3,Gn=1001,ha=1002,Ke=1003,Ad=1004;var Xr=1005;var Ge=1006,Ya=1007;var oi=1008;var hn=1009,su=1010,ru=1011,zs=1012,Za=1013,Dn=1014,Nn=1015,yn=1016,$a=1017,Ja=1018,Ki=1020,ou=35902,au=35899,lu=1021,cu=1022,dn=1023,ni=1026,ai=1027,uu=1028,Ka=1029,Ci=1030,ja=1031;var Qa=1033,qr=33776,Yr=33777,Zr=33778,$r=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37488,ll=37489,Jr=37490,cl=37491,ul=37808,hl=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,_l=37817,yl=37818,Ml=37819,Sl=37820,bl=37821,wl=36492,Al=36494,El=36495,Tl=36283,Cl=36284,Kr=36285,Rl=36286;var cr=2300,da=2301,na=2302,Fc=2303,Lc=2400,Dc=2401,Nc=2402;var Ed=3200;var hu=0,Td=1,li="",gn="srgb",ur="srgb-linear",hr="linear",ye="srgb";var ia=7680,jr=7681;var Qr=517;var Cd=519,Rd=512,Pd=513,Id=514,du=515,Fd=516,Ld=517,fu=518,pu=519,Dd=35044;var mu="300 es",wn=2e3,dr=2001;function Kp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nd(){let n=fr("canvas");return n.style.display="block",n}var Eh={},ys=null;function gu(...n){let t="THREE."+n.shift();ys?ys("log",t,...n):console.log(t,...n)}function Ud(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=Ud(n);let t="THREE."+n.shift();if(ys)ys("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=Ud(n);let t="THREE."+n.shift();if(ys)ys("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function or(...n){let t=n.join(" ");t in Eh||(Eh[t]=!0,Ht(...n))}function Bd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Od={[sa]:sa,[oa]:ca,[aa]:aa,[_s]:la,[ra]:ra,[ca]:oa,[ua]:ua,[la]:_s},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,fa=180/Math.PI;function ks(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Qp(n,t){return(n%t+t)%t}function lc(n,t,e){return(1-e)*n+e*t}function zd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tm(n,t){if(t.constructor===Float32Array)return n;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function em(n,t){if(t.constructor===Float32Array)return n;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var bu=class bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bu.prototype.isVector2=!0;var ct=bu,Hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(h!==y||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*y;g<0&&(f=-f,d=-d,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+y*o}else{l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-o*d,t[e+2]=c*m+u*d+o*f-l*h,t[e+3]=u*m-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wu=class wu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wu.prototype.isVector3=!0;var z=wu,cc=new z,Th=new Hn,Au=class Au{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],_=s[1],b=s[4],S=s[7],v=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*v,r[3]=a*g+o*b+l*w,r[6]=a*p+o*S+l*x,r[1]=c*y+u*_+h*v,r[4]=c*g+u*b+h*w,r[7]=c*p+u*S+h*x,r[2]=f*y+d*_+m*v,r[5]=f*g+d*b+m*w,r[8]=f*p+d*S+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=e*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Au.prototype.isMatrix3=!0;var Yt=Au,uc=new Yt,Ch=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var fe=nm();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rs===void 0&&(rs=fr("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},im=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var sm=0,dc=new z,ln=class n extends Vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gn,s=Gn,r=Ge,a=oi,o=dn,l=hn,c=n.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ks(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=iu;ln.DEFAULT_ANISOTROPY=1;var Eu=class Eu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(d+1)/2,v=(p+1)/2,w=(u+f)/4,x=(h+y)/4,M=(m+g)/4;return b>S&&b>v?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=x/i):S>v?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=M/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=x/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eu.prototype.isVector4=!0;var we=Eu,ma=class extends Vn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ma{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,i,s,r,a,o,l,c,u,h,f,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,f,d,m,y,g)}set(t,e,i,s,r,a,o,l,c,u,h,f,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,m=c*u,y=c*h;e[0]=f+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,m=c*u,y=c*h;e[0]=f-y*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-y*h}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,om)}lookAt(t,e,i){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),pi.crossVectors(i,pn),pi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),pi.crossVectors(i,pn)),pi.normalize(),Po.crossVectors(pn,pi),s[0]=pi.x,s[4]=Po.x,s[8]=pn.x,s[1]=pi.y,s[5]=Po.y,s[9]=pn.y,s[2]=pi.z,s[6]=Po.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],_=i[3],b=i[7],S=i[11],v=i[15],w=s[0],x=s[4],M=s[8],F=s[12],I=s[1],C=s[5],R=s[9],N=s[13],T=s[2],B=s[6],V=s[10],O=s[14],$=s[3],q=s[7],nt=s[11],rt=s[15];return r[0]=a*w+o*I+l*T+c*$,r[4]=a*x+o*C+l*B+c*q,r[8]=a*M+o*R+l*V+c*nt,r[12]=a*F+o*N+l*O+c*rt,r[1]=u*w+h*I+f*T+d*$,r[5]=u*x+h*C+f*B+d*q,r[9]=u*M+h*R+f*V+d*nt,r[13]=u*F+h*N+f*O+d*rt,r[2]=m*w+y*I+g*T+p*$,r[6]=m*x+y*C+g*B+p*q,r[10]=m*M+y*R+g*V+p*nt,r[14]=m*F+y*N+g*O+p*rt,r[3]=_*w+b*I+S*T+v*$,r[7]=_*x+b*C+S*B+v*q,r[11]=_*M+b*R+S*V+v*nt,r[15]=_*F+b*N+S*O+v*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15],_=l*d-c*f,b=o*d-c*h,S=o*f-l*h,v=a*d-c*u,w=a*f-l*u,x=a*h-o*u;return e*(y*_-g*b+p*S)-i*(m*_-g*v+p*w)+s*(m*b-y*v+p*x)-r*(m*S-y*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],_=e*o-i*a,b=e*l-s*a,S=e*c-r*a,v=i*l-s*o,w=i*c-r*o,x=s*c-r*l,M=u*y-h*m,F=u*g-f*m,I=u*p-d*m,C=h*g-f*y,R=h*p-d*y,N=f*p-d*g,T=_*N-b*R+S*C+v*I-w*F+x*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/T;return t[0]=(o*N-l*R+c*C)*B,t[1]=(s*R-i*N-r*C)*B,t[2]=(y*x-g*w+p*v)*B,t[3]=(f*w-h*x-d*v)*B,t[4]=(l*I-a*N-c*F)*B,t[5]=(e*N-s*I+r*F)*B,t[6]=(g*S-m*x-p*b)*B,t[7]=(u*x-f*S+d*b)*B,t[8]=(a*R-o*I+c*M)*B,t[9]=(i*I-e*R-r*M)*B,t[10]=(m*w-y*S+p*_)*B,t[11]=(h*S-u*w-d*_)*B,t[12]=(o*F-a*C-l*M)*B,t[13]=(e*C-i*F+s*M)*B,t[14]=(y*b-m*v-g*_)*B,t[15]=(u*v-h*b+f*_)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,y=a*u,g=a*h,p=o*h,_=l*c,b=l*u,S=l*h,v=i.x,w=i.y,x=i.z;return s[0]=(1-(y+p))*v,s[1]=(d+S)*v,s[2]=(m-b)*v,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+p))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(m+b)*x,s[9]=(g-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let c=1/a,u=1/o,h=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,e.setFromRotationMatrix(Rn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=wn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===wn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===dr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=wn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===wn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===dr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Va.prototype.isMatrix4=!0;var ve=Va,os=new z,Rn=new ve,rm=new z(0,0,0),om=new z(1,1,1),pi=new z,Po=new z,pn=new z,Ph=new ve,Ih=new Hn,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,Fh=new z,as=new Hn,Jn=new ve,Io=new z,tr=new z,lm=new z,cm=new Hn,Lh=new z(1,0,0),Dh=new z(0,1,0),Nh=new z(0,0,1),Uh={type:"added"},um={type:"removed"},ls={type:"childadded",child:null},fc={type:"childremoved",child:null},fn=class n extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Mi,i=new Hn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Yt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Io.copy(t):Io.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(tr,Io,this.up):Jn.lookAt(Io,tr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Jn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),ls.child=t,this.dispatchEvent(ls),ls.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new z(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function pc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Qp(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=pc(a,r,t+1/3),this.g=pc(a,r,t),this.b=pc(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let i=kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return fe.workingToColorSpace(sn.copy(this),t),Math.round(oe(sn.r*255,0,255))*65536+Math.round(oe(sn.g*255,0,255))*256+Math.round(oe(sn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=gn){fe.workingToColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Fo);let i=lc(mi.h,Fo.h,e),s=lc(mi.s,Fo.s,e),r=lc(mi.l,Fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new te;te.NAMES=kd;var mr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new z,Kn=new z,mc=new z,jn=new z,cs=new z,us=new z,Bh=new z,gc=new z,xc=new z,vc=new z,_c=new we,yc=new we,Mc=new we,_i=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),Kn.subVectors(i,e),mc.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(Kn),l=Pn.dot(mc),c=Kn.dot(Kn),u=Kn.dot(mc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return _c.setScalar(0),yc.setScalar(0),Mc.setScalar(0),_c.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),Kn.subVectors(t,e),Pn.cross(Kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Pn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,i),us.subVectors(r,i),gc.subVectors(t,i);let l=cs.dot(gc),c=us.dot(gc);if(l<=0&&c<=0)return e.copy(i);xc.subVectors(t,s);let u=cs.dot(xc),h=us.dot(xc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(cs,a);vc.subVectors(t,r);let d=cs.dot(vc),m=us.dot(vc);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(us,o);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Bh.subVectors(r,s),o=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Bh,o);let p=1/(g+y+f);return a=y*p,o=f*p,e.copy(i).addScaledVector(cs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Do.subVectors(this.max,er),hs.subVectors(t.a,er),ds.subVectors(t.b,er),fs.subVectors(t.c,er),gi.subVectors(ds,hs),xi.subVectors(fs,ds),Oi.subVectors(hs,fs);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Oi.z,Oi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Oi.z,0,-Oi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Oi.y,Oi.x,0];return!Sc(e,hs,ds,fs,Do)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,hs,ds,fs,Do))?!1:(No.crossVectors(gi,xi),e=[No.x,No.y,No.z],Sc(e,hs,ds,fs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new z,new z,new z,new z,new z,new z,new z,new z],In=new z,Lo=new Si,hs=new z,ds=new z,fs=new z,gi=new z,xi=new z,Oi=new z,er=new z,Do=new z,No=new z,zi=new z;function Sc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zi.fromArray(n,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),u=i.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ke=new z,Uo=new ct,dm=0,Pe=class extends Vn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dd,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):em(t,this.array)}};var gr=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},fm=new Si,nr=new z,bc=new z,bi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):fm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(bc)),this.expandByPoint(nr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pm=0,bn=new ve,wc=new fn,ps=new z,mn=new Si,ir=new Si,Je=new z,Ae=class n extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kp(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(mn.min,ir.min),mn.expandByPoint(Je),Je.addVectors(mn.max,ir.max),mn.expandByPoint(Je)):(mn.expandByPoint(ir.min),mn.expandByPoint(ir.max))}mn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Je.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),Je.add(ps)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new z,l[F]=new z;let u=new z,h=new z,f=new z,d=new ct,m=new ct,y=new ct,g=new z,p=new z;function _(F,I,C){c[F]=c[I]=c[C]=1,u.fromBufferAttribute(i,F),h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,F),m.fromBufferAttribute(r,I),y.fromBufferAttribute(r,C),h.sub(u),f.sub(u),m.sub(d),y.sub(d);let R=1/(m.x*y.y-y.x*m.y);isFinite(R)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(R),o[F].add(g),o[I].add(g),o[C].add(g),l[F].add(p),l[I].add(p),l[C].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,I=b.length;F<I;++F){let C=b[F],R=C.start,N=C.count;for(let T=R,B=R+N;T<B;T+=3)_(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let S=new z,v=new z,w=new z,x=new z;function M(F){w.fromBufferAttribute(s,F),x.copy(w);let I=o[F];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),v.crossVectors(x,I);let R=v.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,R)}for(let F=0,I=i.count;F<I;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Pe(f,u,h)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ac=new z,mm=new z,gm=new Yt,Fn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ac.subVectors(i,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gm.getNormalMatrix(t),s=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xm=0,ii=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Ds,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ti=new z,Ec=new z,Bo=new z,Oo=new z,Hi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ec.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),Oo.copy(this.origin).sub(Ec);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Bo),o=Oo.dot(this.direction),l=-Oo.dot(Bo),c=Oo.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ec).addScaledVector(Bo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,p=i.x-a.x,_=i.y-a.y,b=i.z-a.z,S=Math.abs(l),v=Math.abs(c),w=Math.abs(u),x,M,F,I,C,R,N,T,B,V,O,$;if(S>=v&&S>=w?(F=l,R=h,B=m,$=p,l>=0?(x=c,M=u,I=f,C=d,N=y,T=g,V=_,O=b):(x=u,M=c,I=d,C=f,N=g,T=y,V=b,O=_)):v>=w?(F=c,R=f,B=y,$=_,c>=0?(x=u,M=l,I=d,C=h,N=g,T=m,V=b,O=p):(x=l,M=u,I=h,C=d,N=m,T=g,V=p,O=b)):(F=u,R=d,B=g,$=b,u>=0?(x=l,M=c,I=h,C=f,N=m,T=y,V=p,O=_):(x=c,M=l,I=f,C=h,N=y,T=m,V=_,O=p)),F===0)return null;let q=x/F,nt=M/F,rt=1/F,Et=I-q*R,Ot=C-nt*R,K=N-q*B,Mt=T-nt*B,Pt=V-q*$,kt=O-nt*$,St=Pt*Mt-kt*K,Gt=Et*kt-Ot*Pt,Ce=K*Ot-Mt*Et;if(s){if(St<0||Gt<0||Ce<0)return null}else if((St<0||Gt<0||Ce<0)&&(St>0||Gt>0||Ce>0))return null;let Wt=St+Gt+Ce;if(Wt===0)return null;let ie=rt*(St*R+Gt*B+Ce*$);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Oh=new ve,ki=new Hi,zo=new bi,zh=new z,ko=new z,Go=new z,Vo=new z,Tc=new z,Ho=new z,kh=new z,Wo=new z,Le=class extends fn{constructor(t=new Ae,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Tc.fromBufferAttribute(h,t),a?Ho.addScaledVector(Tc,u):Ho.addScaledVector(Tc.sub(e),u))}e.add(Ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(zo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(zo,zh)===null||ki.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Oh),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,v=b;S<v;S+=3){let w=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);s=Xo(this,p,t,i,c,u,h,w,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=Xo(this,a,t,i,c,u,h,_,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,v=b;S<v;S+=3){let w=S,x=S+1,M=S+2;s=Xo(this,p,t,i,c,u,h,w,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=g,b=g+1,S=g+2;s=Xo(this,a,t,i,c,u,h,_,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vm(n,t,e,i,s,r,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===_n,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:n}}function Xo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ko),n.getVertexPosition(l,Go),n.getVertexPosition(c,Vo);let u=vm(n,t,e,i,ko,Go,Vo,kh);if(u){let h=new z;_i.getBarycoord(kh,ko,Go,Vo,h),s&&(u.uv=_i.getInterpolatedAttribute(s,o,l,c,h,new ct)),r&&(u.uv1=_i.getInterpolatedAttribute(r,o,l,c,h,new ct)),a&&(u.normal=_i.getInterpolatedAttribute(a,o,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};_i.getNormal(ko,Go,Vo,f.normal),u.face=f,u.barycoord=h}return u}var wi=class extends ln{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ke,u=Ke,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Gi=new bi,_m=new ct(.5,.5),qo=new z,Wi=class{constructor(t=new Fn,e=new Fn,i=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],_=r[12],b=r[13],S=r[14],v=r[15];if(s[0].setComponents(c-a,d-u,p-m,v-_).normalize(),s[1].setComponents(c+a,d+u,p+m,v+_).normalize(),s[2].setComponents(c+o,d+h,p+y,v+b).normalize(),s[3].setComponents(c-o,d-h,p-y,v-b).normalize(),i)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,d-f,p-g,v-S).normalize();else if(s[4].setComponents(c-l,d-f,p-g,v-S).normalize(),e===wn)s[5].setComponents(c+l,d+f,p+g,v+S).normalize();else if(e===dr)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=_m.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new ve,xa=class n{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wi),i[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var As=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new z,_a=new z,Vh=new ve,sr=new Hi,Yo=new bi,Cc=new z,Hh=new z,ya=class extends fn{constructor(t=new Ae,e=new As){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),_a.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=va.distanceTo(_a);t.setAttribute("lineDistance",new Jt(i,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;Vh.copy(s).invert(),sr.copy(t.ray).applyMatrix4(Vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let p=u.getX(y),_=u.getX(y+1),b=Zo(this,t,sr,l,p,_,y);b&&e.push(b)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(d),p=Zo(this,t,sr,l,y,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let p=Zo(this,t,sr,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Zo(this,t,sr,l,m-1,d,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(va.fromBufferAttribute(o,s),_a.fromBufferAttribute(o,r),e.distanceSqToSegment(va,_a,Cc,Hh)>i)return;Cc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:Hh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Wh=new z,Xh=new z,vr=class extends ya{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Wh.fromBufferAttribute(e,s),Xh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wh.distanceTo(Xh);t.setAttribute("lineDistance",new Jt(i,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ma=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qh=new ve,Uc=new Hi,$o=new bi,Jo=new z,Xi=class extends fn{constructor(t=new Ae,e=new Ma){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;qh.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,y=d;m<y;m++){let g=c.getX(m);Jo.fromBufferAttribute(h,g),Yh(Jo,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,y=d;m<y;m++)Jo.fromBufferAttribute(h,m),Yh(Jo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yh(n,t,e,i,s,r,a){let o=Uc.distanceSqToPoint(n);if(o<e){let l=new z;Uc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _r=class extends ln{constructor(t=[],e=Ji,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yr=class extends ln{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends ln{constructor(t,e,i=Dn,s,r,a,o=Ke,l=Ke,c,u=ni,h=1){if(u!==ni&&u!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends ri{constructor(t,e=Dn,i=Ji,s,r,a=Ke,o=Ke,l,c=ni){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sr=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wn=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function m(y,g,p,_,b,S,v,w,x,M,F){let I=S/x,C=v/M,R=S/2,N=v/2,T=w/2,B=x+1,V=M+1,O=0,$=0,q=new z;for(let nt=0;nt<V;nt++){let rt=nt*C-N;for(let Et=0;Et<B;Et++){let Ot=Et*I-R;q[y]=Ot*_,q[g]=rt*b,q[p]=T,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[p]=w>0?1:-1,u.push(q.x,q.y,q.z),h.push(Et/x),h.push(1-nt/M),O+=1}}for(let nt=0;nt<M;nt++)for(let rt=0;rt<x;rt++){let Et=f+rt+B*nt,Ot=f+rt+B*(nt+1),K=f+(rt+1)+B*(nt+1),Mt=f+(rt+1)+B*nt;l.push(Et,Ot,Mt),l.push(Ot,K,Mt),$+=6}o.addGroup(d,$,F),d+=$,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},br=class n extends Ae{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=i*2+r,y=s+1,g=new z,p=new z;for(let _=0;_<=m;_++){let b=0,S=0,v=0,w=0;if(_<=i){let F=_/i,I=F*Math.PI/2;S=-u-t*Math.cos(I),v=t*Math.sin(I),w=-t*Math.cos(I),b=F*h}else if(_<=i+r){let F=(_-i)/r;S=-u+F*e,v=t,w=0,b=h+F*f}else{let F=(_-i-r)/i,I=F*Math.PI/2;S=u+t*Math.sin(I),v=t*Math.cos(I),w=t*Math.sin(I),b=h+f+F*h}let x=Math.max(0,Math.min(1,b/d)),M=0;_===0?M=.5/s:_===m&&(M=-.5/s);for(let F=0;F<=s;F++){let I=F/s,C=I*Math.PI*2,R=Math.sin(C),N=Math.cos(C);p.x=-v*N,p.y=S,p.z=v*R,o.push(p.x,p.y,p.z),g.set(-v*N,w,v*R),g.normalize(),l.push(g.x,g.y,g.z),c.push(I+M,x)}if(_>0){let F=(_-1)*y;for(let I=0;I<s;I++){let C=F+I,R=F+I+1,N=_*y+I,T=_*y+I+1;a.push(C,R,N),a.push(R,T,N)}}}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},wr=class n extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,u=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Es=class n extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,y=[],g=i/2,p=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function _(){let S=new z,v=new z,w=0,x=(e-t)/i;for(let M=0;M<=r;M++){let F=[],I=M/r,C=I*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,T=N*l+o,B=Math.sin(T),V=Math.cos(T);v.x=C*B,v.y=-I*i+g,v.z=C*V,h.push(v.x,v.y,v.z),S.set(B,x,V).normalize(),f.push(S.x,S.y,S.z),d.push(N,1-I),F.push(m++)}y.push(F)}for(let M=0;M<s;M++)for(let F=0;F<r;F++){let I=y[F][M],C=y[F+1][M],R=y[F+1][M+1],N=y[F][M+1];(t>0||F!==0)&&(u.push(I,C,N),w+=3),(e>0||F!==r-1)&&(u.push(C,R,N),w+=3)}c.addGroup(p,w,0),p+=w}function b(S){let v=m,w=new ct,x=new z,M=0,F=S===!0?t:e,I=S===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,g*I,0),f.push(0,I,0),d.push(.5,.5),m++;let C=m;for(let R=0;R<=s;R++){let T=R/s*l+o,B=Math.cos(T),V=Math.sin(T);x.x=F*V,x.y=g*I,x.z=F*B,h.push(x.x,x.y,x.z),f.push(0,I,0),w.x=B*.5+.5,w.y=V*.5*I+.5,d.push(w.x,w.y),m++}for(let R=0;R<s;R++){let N=v+R,T=C+R;S===!0?u.push(T,T+1,N):u.push(T+1,T,N),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ar=class n extends Es{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Er=class n extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new z,S=new z,v=new z;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],S),d(e[w+2],v),l(b,S,v,_)}function l(_,b,S,v){let w=v+1,x=[];for(let M=0;M<=w;M++){x[M]=[];let F=_.clone().lerp(S,M/w),I=b.clone().lerp(S,M/w),C=w-M;for(let R=0;R<=C;R++)R===0&&M===w?x[M][R]=F:x[M][R]=F.clone().lerp(I,R/C)}for(let M=0;M<w;M++)for(let F=0;F<2*(w-M)-1;F++){let I=Math.floor(F/2);F%2===0?(f(x[M][I+1]),f(x[M+1][I]),f(x[M][I])):(f(x[M][I+1]),f(x[M+1][I+1]),f(x[M+1][I]))}}function c(_){let b=new z;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(_),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){let _=new z;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let S=g(_)/2/Math.PI+.5,v=p(_)/Math.PI+.5;a.push(S,1-v)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let b=a[_+0],S=a[_+2],v=a[_+4],w=Math.max(b,S,v),x=Math.min(b,S,v);w>.9&&x<.1&&(b<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),v<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let S=_*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function m(){let _=new z,b=new z,S=new z,v=new z,w=new ct,x=new ct,M=new ct;for(let F=0,I=0;F<r.length;F+=9,I+=6){_.set(r[F+0],r[F+1],r[F+2]),b.set(r[F+3],r[F+4],r[F+5]),S.set(r[F+6],r[F+7],r[F+8]),w.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),M.set(a[I+4],a[I+5]),v.copy(_).add(b).add(S).divideScalar(3);let C=g(v);y(w,I+0,_,C),y(x,I+2,b,C),y(M,I+4,S,C)}}function y(_,b,S,v){v<0&&_.x===1&&(a[b]=_.x-1),S.x===0&&S.z===0&&(a[b]=v/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new ve;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ts=class extends xn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sa=class extends Ts{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Zh=new z,$h=new z,Rc=new vu,Pc=new vu,Ic=new vu,ba=class extends xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($h.subVectors(s[0],s[1]).add(s[0]),c=$h);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Rc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,g),Pc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,g),Ic.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Pc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ic.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Rc.calc(l),Pc.calc(l),Ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jh(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function ym(n,t){let e=1-n;return e*e*t}function Mm(n,t){return 2*(1-n)*n*t}function Sm(n,t){return n*n*t}function ar(n,t,e,i){return ym(n,t)+Mm(n,e)+Sm(n,i)}function bm(n,t){let e=1-n;return e*e*e*t}function wm(n,t){let e=1-n;return 3*e*e*n*t}function Am(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function lr(n,t,e,i,s){return bm(n,t)+wm(n,e)+Am(n,i)+Em(n,s)}var Tr=class extends xn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lr(t,s.x,r.x,a.x,o.x),lr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends xn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lr(t,s.x,r.x,a.x,o.x),lr(t,s.y,r.y,a.y,o.y),lr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends xn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends xn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends xn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends xn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y),ar(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Jh(o,l.x,c.x,u.x,h.x),Jh(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Bc=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:ba,CubicBezierCurve:Tr,CubicBezierCurve3:wa,EllipseCurve:Ts,LineCurve:Cr,LineCurve3:Aa,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:Ea,SplineCurve:Pr}),Ta=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ir=class extends Ta{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Cr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Rr(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Tr(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ts(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends Ir{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ir().fromJSON(s))}return this}};function Tm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Gd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Fm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,h=l;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Fr(r,a,e,o,l,c,0),a}function Gd(n,t,e,i,s){let r;if(s===Hm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Kh(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Kh(a/i|0,n[a],n[a+1],r);return r&&Rs(r,r.next)&&(Dr(r),r=r.next),r}function qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Rs(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Bm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Rm(n,i,s,r):Cm(n)){t.push(l.i,n.i,c.i),Dr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Pm(qi(n),t),Fr(n,t,e,i,s,r,2)):a===2&&Im(n,t,e,i,s,r):Fr(qi(n),t,e,i,s,r,1);break}}}function Cm(n){let t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&rr(s,o,r,l,a,c,m.x,m.y)&&Fe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Fe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),y=Math.max(o,l,c),g=Math.max(u,h,f),p=Oc(d,m,t,e,i),_=Oc(y,g,t,e,i),b=n.prevZ,S=n.nextZ;for(;b&&b.z>=p&&S&&S.z<=_;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&rr(o,u,l,h,c,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&rr(o,u,l,h,c,f,S.x,S.y)&&Fe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&rr(o,u,l,h,c,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&rr(o,u,l,h,c,f,S.x,S.y)&&Fe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Pm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Rs(i,s)&&Hd(i,e,e.next,s)&&Lr(i,s)&&Lr(s,i)&&(t.push(i.i,e.i,s.i),Dr(e),Dr(e.next),e=n=s),e=e.next}while(e!==n);return qi(e)}function Im(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=Wd(a,o);a=qi(a,a.next),l=qi(l,l.next),Fr(a,t,e,i,s,r,0),Fr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Fm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Gd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zm(c))}s.sort(Lm);for(let r=0;r<s.length;r++)e=Dm(s[r],e);return e}function Lm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Dm(n,t){let e=Nm(n,t);if(!e)return t;let i=Wd(e,n);return qi(i,i.next),qi(e,e.next)}function Nm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Rs(n,e))return e;do{if(Rs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Vd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Lr(e,n)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Um(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Um(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function Bm(n,t,e,i){let s=n;do s.z===0&&(s.z=Oc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Om(s)}function Om(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Oc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function zm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function rr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Vd(n,t,e,i,s,r,a,o)}function km(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Gm(n,t)&&(Lr(n,t)&&Lr(t,n)&&Vm(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||Rs(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Rs(n,t){return n.x===t.x&&n.y===t.y}function Hd(n,t,e,i){let s=jo(Fe(n,t,e)),r=jo(Fe(n,t,i)),a=jo(Fe(e,i,n)),o=jo(Fe(e,i,t));return!!(s!==r&&a!==o||s===0&&Ko(n,e,t)||r===0&&Ko(n,i,t)||a===0&&Ko(e,n,i)||o===0&&Ko(e,t,i))}function Ko(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jo(n){return n>0?1:n<0?-1:0}function Gm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lr(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function Vm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wd(n,t){let e=zc(n.i,n.x,n.y),i=zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Kh(n,t,e,i){let s=zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var kc=class{static triangulate(t,e,i=2){return Tm(t,e,i)}},Vi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];jh(t),Qh(i,t);let a=t.length;e.forEach(jh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Qh(i,e[l]);let o=kc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Nr=class n extends Ae{constructor(t=new Cs([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Wm,b,S=!1,v,w,x,M;if(p){b=p.getSpacedPoints(u),S=!0,f=!1;let st=p.isCatmullRomCurve3?p.closed:!1;v=p.computeFrenetFrames(u,st),w=new z,x=new z,M=new z}f||(g=0,d=0,m=0,y=0);let F=o.extractPoints(c),I=F.shape,C=F.holes;if(!Vi.isClockWise(I)){I=I.reverse();for(let st=0,ft=C.length;st<ft;st++){let ut=C[st];Vi.isClockWise(ut)&&(C[st]=ut.reverse())}}function N(st){let ut=10000000000000001e-36,Tt=st[0];for(let yt=1;yt<=st.length;yt++){let jt=yt%st.length,Ut=st[jt],le=Ut.x-Tt.x,ue=Ut.y-Tt.y,ge=le*le+ue*ue,G=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Tt.x),Math.abs(Tt.y)),Oe=ut*G*G;if(ge<=Oe){st.splice(jt,1),yt--;continue}Tt=Ut}}N(I),C.forEach(N);let T=C.length,B=I;for(let st=0;st<T;st++){let ft=C[st];I=I.concat(ft)}function V(st,ft,ut){return ft||Xt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ft,ut)}let O=I.length;function $(st,ft,ut){let Tt,yt,jt,Ut=st.x-ft.x,le=st.y-ft.y,ue=ut.x-st.x,ge=ut.y-st.y,G=Ut*Ut+le*le,Oe=Ut*ge-le*ue;if(Math.abs(Oe)>Number.EPSILON){let re=Math.sqrt(G),Se=Math.sqrt(ue*ue+ge*ge),xt=ft.x-le/re,De=ft.y+Ut/re,Vt=ut.x-ge/Se,qt=ut.y+ue/Se,L=((Vt-xt)*ge-(qt-De)*ue)/(Ut*ge-le*ue);Tt=xt+Ut*L-st.x,yt=De+le*L-st.y;let A=Tt*Tt+yt*yt;if(A<=2)return new ct(Tt,yt);jt=Math.sqrt(A/2)}else{let re=!1;Ut>Number.EPSILON?ue>Number.EPSILON&&(re=!0):Ut<-Number.EPSILON?ue<-Number.EPSILON&&(re=!0):Math.sign(le)===Math.sign(ge)&&(re=!0),re?(Tt=-le,yt=Ut,jt=Math.sqrt(G)):(Tt=Ut,yt=le,jt=Math.sqrt(G/2))}return new ct(Tt/jt,yt/jt)}let q=[];for(let st=0,ft=B.length,ut=ft-1,Tt=st+1;st<ft;st++,ut++,Tt++)ut===ft&&(ut=0),Tt===ft&&(Tt=0),q[st]=$(B[st],B[ut],B[Tt]);let nt=[],rt,Et=q.concat();for(let st=0,ft=T;st<ft;st++){let ut=C[st];rt=[];for(let Tt=0,yt=ut.length,jt=yt-1,Ut=Tt+1;Tt<yt;Tt++,jt++,Ut++)jt===yt&&(jt=0),Ut===yt&&(Ut=0),rt[Tt]=$(ut[Tt],ut[jt],ut[Ut]);nt.push(rt),Et=Et.concat(rt)}let Ot;if(g===0)Ot=Vi.triangulateShape(B,C);else{let st=[],ft=[];for(let ut=0;ut<g;ut++){let Tt=ut/g,yt=d*Math.cos(Tt*Math.PI/2),jt=m*Math.sin(Tt*Math.PI/2)+y;for(let Ut=0,le=B.length;Ut<le;Ut++){let ue=V(B[Ut],q[Ut],jt);Gt(ue.x,ue.y,-yt),Tt===0&&st.push(ue)}for(let Ut=0,le=T;Ut<le;Ut++){let ue=C[Ut];rt=nt[Ut];let ge=[];for(let G=0,Oe=ue.length;G<Oe;G++){let re=V(ue[G],rt[G],jt);Gt(re.x,re.y,-yt),Tt===0&&ge.push(re)}Tt===0&&ft.push(ge)}}Ot=Vi.triangulateShape(st,ft)}let K=Ot.length,Mt=m+y;for(let st=0;st<O;st++){let ft=f?V(I[st],Et[st],Mt):I[st];S?(x.copy(v.normals[0]).multiplyScalar(ft.x),w.copy(v.binormals[0]).multiplyScalar(ft.y),M.copy(b[0]).add(x).add(w),Gt(M.x,M.y,M.z)):Gt(ft.x,ft.y,0)}for(let st=1;st<=u;st++)for(let ft=0;ft<O;ft++){let ut=f?V(I[ft],Et[ft],Mt):I[ft];S?(x.copy(v.normals[st]).multiplyScalar(ut.x),w.copy(v.binormals[st]).multiplyScalar(ut.y),M.copy(b[st]).add(x).add(w),Gt(M.x,M.y,M.z)):Gt(ut.x,ut.y,h/u*st)}for(let st=g-1;st>=0;st--){let ft=st/g,ut=d*Math.cos(ft*Math.PI/2),Tt=m*Math.sin(ft*Math.PI/2)+y;for(let yt=0,jt=B.length;yt<jt;yt++){let Ut=V(B[yt],q[yt],Tt);Gt(Ut.x,Ut.y,h+ut)}for(let yt=0,jt=C.length;yt<jt;yt++){let Ut=C[yt];rt=nt[yt];for(let le=0,ue=Ut.length;le<ue;le++){let ge=V(Ut[le],rt[le],Tt);S?Gt(ge.x,ge.y+b[u-1].y,b[u-1].x+ut):Gt(ge.x,ge.y,h+ut)}}}Pt(),kt();function Pt(){let st=s.length/3;if(f){let ft=0,ut=O*ft;for(let Tt=0;Tt<K;Tt++){let yt=Ot[Tt];Ce(yt[2]+ut,yt[1]+ut,yt[0]+ut)}ft=u+g*2,ut=O*ft;for(let Tt=0;Tt<K;Tt++){let yt=Ot[Tt];Ce(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let ft=0;ft<K;ft++){let ut=Ot[ft];Ce(ut[2],ut[1],ut[0])}for(let ft=0;ft<K;ft++){let ut=Ot[ft];Ce(ut[0]+O*u,ut[1]+O*u,ut[2]+O*u)}}i.addGroup(st,s.length/3-st,0)}function kt(){let st=s.length/3,ft=0;St(B,ft),ft+=B.length;for(let ut=0,Tt=C.length;ut<Tt;ut++){let yt=C[ut];St(yt,ft),ft+=yt.length}i.addGroup(st,s.length/3-st,1)}function St(st,ft){let ut=st.length;for(;--ut>=0;){let Tt=ut,yt=ut-1;yt<0&&(yt=st.length-1);for(let jt=0,Ut=u+g*2;jt<Ut;jt++){let le=O*jt,ue=O*(jt+1),ge=ft+Tt+le,G=ft+yt+le,Oe=ft+yt+ue,re=ft+Tt+ue;Wt(ge,G,Oe,re)}}}function Gt(st,ft,ut){l.push(st),l.push(ft),l.push(ut)}function Ce(st,ft,ut){ie(st),ie(ft),ie(ut);let Tt=s.length/3,yt=_.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);ae(yt[0]),ae(yt[1]),ae(yt[2])}function Wt(st,ft,ut,Tt){ie(st),ie(ft),ie(Tt),ie(ft),ie(ut),ie(Tt);let yt=s.length/3,jt=_.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);ae(jt[0]),ae(jt[1]),ae(jt[3]),ae(jt[1]),ae(jt[2]),ae(jt[3])}function ie(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ae(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Xm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bc[s.type]().fromJSON(s)),new n(i,t.options)}},Wm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-h),new ct(f,1-m),new ct(y,1-p)]:[new ct(o,1-l),new ct(u,1-h),new ct(d,1-m),new ct(g,1-p)]}};function Xm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ps=class n extends Er{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ur=class n extends Ae{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new z,f=new ct,d=new z,m=new z,y=new z,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let _=0;_<=e;_++){let b=i+_*u*s,S=Math.sin(b),v=Math.cos(b);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*S,h.y=t[w].y,h.z=t[w].x*v,a.push(h.x,h.y,h.z),f.x=_/e,f.y=w/(t.length-1),o.push(f.x,f.y);let x=l[3*w+0]*S,M=l[3*w+1],F=l[3*w+0]*v;c.push(x,M,F)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let S=b+_*t.length,v=S,w=S+t.length,x=S+t.length+1,M=S+1;r.push(v,w,M),r.push(x,M,w)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Br=class n extends Er{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Yi=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let _=p*f-a;for(let b=0;b<c;b++){let S=b*h-r;m.push(S,-_,0),y.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let b=_+c*p,S=_+c*(p+1),v=_+1+c*(p+1),w=_+1+c*p;d.push(b,S,w),d.push(S,v,w)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Or=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new z,f=new z,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let _=[],b=p/i,S=a+b*o,v=t*Math.cos(S),w=Math.sqrt(t*t-v*v),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let F=M/e,I=s+F*r;h.x=-w*Math.cos(I),h.y=v,h.z=w*Math.sin(I),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),g.push(F+x,1-b),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let b=u[p][_+1],S=u[p][_],v=u[p+1][_],w=u[p+1][_+1];(p!==0||a>0)&&d.push(b,S,w),(p!==i-1||l<Math.PI)&&d.push(S,v,w)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zr=class n extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new z,d=new z,m=new z;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let p=0;p<=s;p++){let _=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,S=(s+1)*y+g;l.push(p,_,S),l.push(_,b,S)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ji(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(td(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function rn(n){let t={};for(let e=0;e<n.length;e++){let i=ji(n[e]);for(let s in i)t[s]=i[s]}return t}function td(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _u(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Xd={clone:ji,merge:rn},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ai=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Ai{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,o=2*e-i;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,l=2*i-e;break;case Nc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*y+.5*m,S=d*g-d*y;for(let v=0;v!==o;++v)r[v]=p*a[u+v]+_*a[c+v]+b*a[l+v]+S*a[h+v];return r}},Fa=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},La=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends Ai{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],p=d*f+m*2,_=h[p],b=h[p+1],S=t*f+m*2,v=u[S],w=u[S+1],x=Jm(i,e,_,v,s);r[m]=qd(x,y,b,w,g)}return r}};function qd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $m(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Jm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=qd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$m(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qo(t.settings)&&(i.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break;case Fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qo(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qo(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let y=e[h+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ed(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function nd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=da;var Ei=class extends vn{constructor(t,e,i){super(t,e,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=cr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};Ua.prototype.ValueTypeName="number";var Ba=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends vn{constructor(t,e,i){super(t,e,i)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=cr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};Oa.prototype.ValueTypeName="vector";var za=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yd=new za,ka=class{constructor(t){this.manager=t!==void 0?t:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=new z,ea=new Hn,kn=new z,Zi=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ta,ea,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ta,ea,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new z,id=new ct,sd=new ct,an=class extends Zi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ac*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends Zi{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Gr=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gs=-90,xs=1,Fs=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new an(gs,xs,t,e);r.layers=this.layers,this.add(r);let a=new an(gs,xs,t,e);a.layers=this.layers,this.add(a);let o=new an(gs,xs,t,e);o.layers=this.layers,this.add(o);let l=new an(gs,xs,t,e);l.layers=this.layers,this.add(l);let c=new an(gs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ga=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",Km=new RegExp("["+yu+"]","g"),Mu="[^"+yu+"]",jm="[^"+yu.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",Mu),tg=/(WCOD+)?/.source.replace("WCOD",jm),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),ig=new RegExp("^"+Qm+tg+eg+ng+"$"),sg=["material","materials","bones","map"],Gc=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Gc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var rd=new ve,Vr=class{constructor(t,e,i=0,s=1/0){this.ray=new Hi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,i=[]){return Vc(t,this,i,e),i.sort(od),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Vc(t[s],this,i,e);return i.sort(od),i}};function od(n,t){return n.distance-t.distance}function Vc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Vc(r[a],t,e,!0)}}var Tu=class Tu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Tu.prototype.isMatrix2=!0;var Hc=Tu;function Su(n,t,e,i){let s=rg(i);switch(e){case lu:return n*t;case uu:return n*t/s.components*s.byteLength;case Ka:return n*t/s.components*s.byteLength;case Ci:return n*t*2/s.components*s.byteLength;case ja:return n*t*2/s.components*s.byteLength;case cu:return n*t*3/s.components*s.byteLength;case dn:return n*t*4/s.components*s.byteLength;case Qa:return n*t*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(n,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(n,8)*Math.max(t,8)/2;case sl:case rl:case al:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case Jr:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wl:case Al:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tl:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kr:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(n){switch(n){case hn:case su:return{byteLength:1,components:1};case zs:case ru:case yn:return{byteLength:2,components:1};case $a:case Ja:return{byteLength:2,components:4};case Dn:case Za:case Nn:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function fg(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:vg,alphatest_pars_fragment:_g,aomap_fragment:yg,aomap_pars_fragment:Mg,batching_pars_vertex:Sg,batching_vertex:bg,begin_vertex:wg,beginnormal_vertex:Ag,bsdfs:Eg,iridescence_fragment:Tg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Fg,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Ng,color_vertex:Ug,common:Bg,defaultnormal_vertex:Og,displacementmap_pars_vertex:zg,displacementmap_vertex:kg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Hg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:r0,envmap_vertex:$g,fog_vertex:Jg,fog_pars_vertex:Kg,fog_fragment:jg,fog_pars_fragment:Qg,gradientmap_pars_fragment:t0,lightmap_pars_fragment:e0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:o0,lights_toon_pars_fragment:a0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:u0,lights_physical_pars_fragment:h0,lights_fragment_begin:d0,lights_fragment_maps:f0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:_0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:b0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:A0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:C0,morphtarget_pars_vertex:R0,morphtarget_vertex:P0,normal_fragment_begin:I0,normal_fragment_maps:F0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:k0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:H0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:J0,shadowmap_vertex:K0,shadowmask_pars_fragment:j0,skinbase_vertex:Q0,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:dx,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:vx,depth_vert:_x,depth_frag:yx,distance_vert:Mx,distance_frag:Sx,equirect_vert:bx,equirect_frag:wx,linedashed_vert:Ax,linedashed_frag:Ex,meshbasic_vert:Tx,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Px,meshmatcap_vert:Ix,meshmatcap_frag:Fx,meshnormal_vert:Lx,meshnormal_frag:Dx,meshphong_vert:Nx,meshphong_frag:Ux,meshphysical_vert:Bx,meshphysical_frag:Ox,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Gx,points_frag:Vx,shadow_vert:Hx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},wt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Yn={basic:{uniforms:rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:rn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:rn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new te(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:rn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:rn([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:rn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:rn([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:rn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:rn([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:rn([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:rn([wt.lights,wt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Yn.physical={uniforms:rn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Pl={r:0,b:0,g:0},Yx=new ve,xf=new Yt;xf.set(-1,0,0,0,1,0,0,0,1);function Zx(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let S=_.backgroundBlurriness>0;b=t.get(b,S)}return b}function m(_){let b=!1,S=d(_);S===null?g(a,o):S&&S.isColor&&(g(S,1),b=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,b){let S=d(b);S&&S.isCubeTexture?(c===void 0&&(c=new Le(new Wn(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:ji(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xf),c.material.toneMapped=fe.getTransfer(S.colorSpace)!==ye,(u!==S||h!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Le(new Yi(2,2),new Ve({name:"BackgroundMaterial",uniforms:ji(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=fe.getTransfer(S.colorSpace)!==ye,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(Pl,_u(n)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:y,dispose:p}}function $x(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(C,R,N,T,B){let V=!1,O=h(C,T,N,R);r!==O&&(r=O,c(r.object)),V=d(C,T,N,B),V&&m(C,T,N,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(C,R,N,T),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,R,N,T){let B=T.wireframe===!0,V=i[R.id];V===void 0&&(V={},i[R.id]=V);let O=C.isInstancedMesh===!0?C.id:0,$=V[O];$===void 0&&($={},V[O]=$);let q=$[N.id];q===void 0&&(q={},$[N.id]=q);let nt=q[B];return nt===void 0&&(nt=f(l()),q[B]=nt),nt}function f(C){let R=[],N=[],T=[];for(let B=0;B<e;B++)R[B]=0,N[B]=0,T[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:T,object:C,attributes:{},index:null}}function d(C,R,N,T){let B=r.attributes,V=R.attributes,O=0,$=N.getAttributes();for(let q in $)if($[q].location>=0){let rt=B[q],Et=V[q];if(Et===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor)),rt===void 0||rt.attribute!==Et||Et&&rt.data!==Et.data)return!0;O++}return r.attributesNum!==O||r.index!==T}function m(C,R,N,T){let B={},V=R.attributes,O=0,$=N.getAttributes();for(let q in $)if($[q].location>=0){let rt=V[q];rt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor));let Et={};Et.attribute=rt,rt&&rt.data&&(Et.data=rt.data),B[q]=Et,O++}r.attributes=B,r.attributesNum=O,r.index=T}function y(){let C=r.newAttributes;for(let R=0,N=C.length;R<N;R++)C[R]=0}function g(C){p(C,0)}function p(C,R){let N=r.newAttributes,T=r.enabledAttributes,B=r.attributeDivisors;N[C]=1,T[C]===0&&(n.enableVertexAttribArray(C),T[C]=1),B[C]!==R&&(n.vertexAttribDivisor(C,R),B[C]=R)}function _(){let C=r.newAttributes,R=r.enabledAttributes;for(let N=0,T=R.length;N<T;N++)R[N]!==C[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function b(C,R,N,T,B,V,O){O===!0?n.vertexAttribIPointer(C,R,N,B,V):n.vertexAttribPointer(C,R,N,T,B,V)}function S(C,R,N,T){y();let B=T.attributes,V=N.getAttributes(),O=R.defaultAttributeValues;for(let $ in V){let q=V[$];if(q.location>=0){let nt=B[$];if(nt===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor)),nt!==void 0){let rt=nt.normalized,Et=nt.itemSize,Ot=t.get(nt);if(Ot===void 0)continue;let K=Ot.buffer,Mt=Ot.type,Pt=Ot.bytesPerElement,kt=Mt===n.INT||Mt===n.UNSIGNED_INT||nt.gpuType===Za;if(nt.isInterleavedBufferAttribute){let St=nt.data,Gt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ce=nt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Wt=0;Wt<q.locationSize;Wt++)p(q.location+Wt,St.meshPerAttribute);C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Wt=0;Wt<q.locationSize;Wt++)g(q.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Wt=0;Wt<q.locationSize;Wt++)b(q.location+Wt,Et/q.locationSize,Mt,rt,Gt*Pt,(Ce+Et/q.locationSize*Wt)*Pt,kt)}else{if(nt.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)p(q.location+St,nt.meshPerAttribute);C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<q.locationSize;St++)g(q.location+St);n.bindBuffer(n.ARRAY_BUFFER,K);for(let St=0;St<q.locationSize;St++)b(q.location+St,Et/q.locationSize,Mt,rt,Et*Pt,Et/q.locationSize*St*Pt,kt)}}else if(O!==void 0){let rt=O[$];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(q.location,rt);break;case 3:n.vertexAttrib3fv(q.location,rt);break;case 4:n.vertexAttrib4fv(q.location,rt);break;default:n.vertexAttrib1fv(q.location,rt)}}}}_()}function v(){F();for(let C in i){let R=i[C];for(let N in R){let T=R[N];for(let B in T){let V=T[B];for(let O in V)u(V[O].object),delete V[O];delete T[B]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let N in R){let T=R[N];for(let B in T){let V=T[B];for(let O in V)u(V[O].object),delete V[O];delete T[B]}}delete i[C.id]}function x(C){for(let R in i){let N=i[R];for(let T in N){let B=N[T];if(B[C.id]===void 0)continue;let V=B[C.id];for(let O in V)u(V[O].object),delete V[O];delete B[C.id]}}}function M(C){for(let R in i){let N=i[R],T=C.isInstancedMesh===!0?C.id:0,B=N[T];if(B!==void 0){for(let V in B){let O=B[V];for(let $ in O)u(O[$].object),delete O[$];delete B[V]}delete N[T],Object.keys(N).length===0&&delete i[R]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Jx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==dn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hn&&x!==Nn&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:v,samples:w}}function jx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Fn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,b=_*4,S=p.clippingState||null;l.value=S,S=u(m,f,b,d);for(let v=0;v!==b;++v)S[v]=e[v];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,S=d;b!==y;++b,S+=4)a.copy(h[b]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var no=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:$i});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Ge),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Zd=256,Qx=3,tv=20,vf=256,_f=16,ev=3,nv=new z,iv=new te,Fl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Le(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=nv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(iv));let g=new Fs(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zd,zd(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===Os?this._setSize(t.image.length===0?Zd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$d(t,!1,!1),i=Math.log2(t)-Qx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$d(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ji||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sv(),this._integrationMaterial=rv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_f);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ev)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ov());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function $d(n,t,e){return new no(n,{minFilter:oi,generateMipmaps:t,type:yn,colorSpace:ur,depthBuffer:e})}function io(n,t,e){return new Ve({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:He,blending:$i,depthTest:!1,depthWrite:!1})}function sv(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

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
	`)}function rv(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`)}function ov(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tv}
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
	`)}function Jd(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function av(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Xa||d===qa)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new no(m.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Xa||d===qa,y=d===Ji||d===Os;if(m||y){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Fl(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Fl(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===Xa?f.mapping=Ji:d===qa&&(f.mapping=Os),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function lv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function cv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,b=g.count>=65535?xr:gr,S=new b(Math.ceil(_/3)*6,1),v=S.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,F=0;M<_;M+=3){let I=x[M+0],C=x[M+1],R=x[M+2];v[F++]=I,v[F++]=C,v[F++]=C,v[F++]=R,v[F++]=R,v[F++]=I}}else{p=g.version;for(let x=0,M=0;x<_;x+=3){let F=x+0,I=x+1,C=x+2;v[M++]=F,v[M++]=I,v[M++]=I,v[M++]=C,v[M++]=C,v[M++]=F}}S.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,S)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function uv(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dv(n,t,e){let i=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let S=o.attributes.position.count*b,v=1;S>t.maxTextureSize&&(v=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*v*4*h),x=new pr(w,S,v,h);x.type=Nn,x.needsUpdate=!0;let M=b*4;for(let I=0;I<h;I++){let C=g[I],R=p[I],N=_[I],T=S*v*4*I;for(let B=0;B<C.count;B++){let V=B*M;d===!0&&(s.fromBufferAttribute(C,B),w[T+V+0]=s.x,w[T+V+1]=s.y,w[T+V+2]=s.z,w[T+V+3]=0),m===!0&&(s.fromBufferAttribute(R,B),w[T+V+4]=s.x,w[T+V+5]=s.y,w[T+V+6]=s.z,w[T+V+7]=0),y===!0&&(s.fromBufferAttribute(N,B),w[T+V+8]=s.x,w[T+V+9]=s.y,w[T+V+10]=s.z,w[T+V+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new ct(S,v)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function fv(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var pv={[Jc]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function mv(n,t,e,i,s,r){let a=new cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ae;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Le(u,h),d=new Is(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,_=null,b=[],S=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),l!==null&&l.setSize(v,w);for(let x=0;x<b.length;x++){let M=b[x];M.setSize&&M.setSize(v,w)}},this.setEffects=function(v){b=v,S=b.length>0&&b[0].isRenderPass===!0;let w=a.width,x=a.height;b.length>0&&o===null&&(o=new cn(w,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(w,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(F=>F.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ri(w,x),r===!0&&(c.format=ai,c.type=Ki)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let F=0;F<b.length;F++){let I=b[F];I.setSize&&I.setSize(w,x),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,w){if(g||v.toneMapping===Xn&&b.length===0)return!1;if(_=w,w!==null){let x=w.width,M=w.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=Xn,!0},this.hasRenderPass=function(){return S},this.end=function(v,w){v.toneMapping=p,g=!0;let x=a,M=o;for(let F=0;F<b.length;F++){let I=b[F];I.enabled!==!1&&(I.render(v,M,x,w),I.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,h.defines={},fe.getTransfer(m)===ye&&(h.defines.SRGB_TRANSFER="");let F=pv[y];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,v.setRenderTarget(_),v.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var yf=new ln,Mf=new ri(1,1),Sf=new Mr(1),bf=new pr,wf=new ga,Af=new _r,jd=[],Qd=[],tf=new Float32Array(16),ef=new Float32Array(9),nf=new Float32Array(4);function Vs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dl(n,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;nf.set(i),n.uniformMatrix2fv(this.addr,!1,nf),Ye(e,i)}}function Mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;ef.set(i),n.uniformMatrix3fv(this.addr,!1,ef),Ye(e,i)}}function Sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;tf.set(i),n.uniformMatrix4fv(this.addr,!1,tf),Ye(e,i)}}function bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Nl(n){return n.version===0&&(n.compareFunction=pu,n.needsUpdate=!0),n}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nl(Mf):r=yf,e.setTexture2D(t||r,s)}function Fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wf,s)}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nl(Sf):r=Af,e.setTextureCube(t||r,s)}function Dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bf,s)}function Nv(n){switch(n){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return wv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Cv;case 36295:return Rv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Uv(n,t){n.uniform1fv(this.addr,t)}function Bv(n,t){let e=Vs(t,this.size,2);n.uniform2fv(this.addr,e)}function Ov(n,t){let e=Vs(t,this.size,3);n.uniform3fv(this.addr,e)}function zv(n,t){let e=Vs(t,this.size,4);n.uniform4fv(this.addr,e)}function kv(n,t){let e=Vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gv(n,t){let e=Vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vv(n,t){let e=Vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hv(n,t){n.uniform1iv(this.addr,t)}function Wv(n,t){n.uniform2iv(this.addr,t)}function Xv(n,t){n.uniform3iv(this.addr,t)}function qv(n,t){n.uniform4iv(this.addr,t)}function Yv(n,t){n.uniform1uiv(this.addr,t)}function Zv(n,t){n.uniform2uiv(this.addr,t)}function $v(n,t){n.uniform3uiv(this.addr,t)}function Jv(n,t){n.uniform4uiv(this.addr,t)}function Kv(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nl(Mf):a=yf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function jv(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wf,r[a])}function Qv(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nl(Sf):a=Af;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function t_(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bf,r[a])}function e_(n){switch(n){case 5126:return Uv;case 35664:return Bv;case 35665:return Ov;case 35666:return zv;case 35674:return kv;case 35675:return Gv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Zv;case 36295:return $v;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return t_}}var Pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nv(e.type)}},Iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},Fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function sf(n,t){n.seq.push(t),n.map[t.id]=t}function n_(n,t,e){let i=n.name,s=i.length;for(Cu.lastIndex=0;;){let r=Cu.exec(i),a=Cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sf(e,c===void 0?new Pu(o,n,t):new Iu(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Fu(o),sf(e,h)),e=h}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);n_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function rf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var i_=37297,s_=0;function r_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var of=new Yt;function o_(n){fe._getMatrix(of,fe.workingColorSpace,n);let t=`mat3( ${of.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case hr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function af(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+r_(n.getShaderSource(t),o)}else return r}function a_(n,t){let e=o_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Jc]:"Linear",[Kc]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eu]:"AgX",[nu]:"Neutral",[tu]:"Custom"};function c_(n,t){let e=l_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new z;function u_(){fe.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function d_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function eo(n){return n!==""}function lf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(n){return n.replace(p_,m_)}function m_(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lu(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(g_,x_)}function x_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var v_={[Hr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function __(n){return v_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[Os]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S_={[$c]:"ENVMAP_BLENDING_MULTIPLY",[bd]:"ENVMAP_BLENDING_MIX",[wd]:"ENVMAP_BLENDING_ADD"};function b_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=__(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M_(e),h=b_(e),f=h_(e),d=d_(r),m=s.createProgram(),y,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(eo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(eo).join(`
`),g.length>0&&(g+=`
`)):(y=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),g=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Xn?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),a=Lu(a),a=lf(a,e),a=cf(a,e),o=Lu(o),o=lf(o,e),o=cf(o,e),a=uf(a),o=uf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+y+a,b=p+g+o,S=rf(s,s.VERTEX_SHADER,_),v=rf(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,v),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(I){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(v)||"",T=C.trim(),B=R.trim(),V=N.trim(),O=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,v);else{let q=af(s,S,"vertex"),nt=af(s,v,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+q+`
`+nt)}else T!==""?Ht("WebGLProgram: Program Info Log:",T):(B===""||V==="")&&($=!1);$&&(I.diagnostics={runnable:O,programLog:T,vertexShader:{log:B,prefix:y},fragmentShader:{log:V,prefix:g}})}s.deleteShader(S),s.deleteShader(v),x=new Gs(s,m),M=f_(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,i_)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=v,this}var A_=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nu(t),e.set(t,i)),i}},Nu=class{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}};function E_(n){return n===Ci||n===Jr||n===Kr}function T_(n,t,e,i,s,r){let a=new Ss,o=new Du,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,F,I,C,R){let N=I.fog,T=C.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||B,V),$=f[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let nt=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,rt=nt!==void 0?nt.length:0,Et=0;T.morphAttributes.position!==void 0&&(Et=1),T.morphAttributes.normal!==void 0&&(Et=2),T.morphAttributes.color!==void 0&&(Et=3);let Ot,K,Mt,Pt;if($){let bt=Yn[$];Ot=bt.vertexShader,K=bt.fragmentShader}else{Ot=x.vertexShader,K=x.fragmentShader;let bt=o.getVertexShaderStage(x),Me=o.getFragmentShaderStage(x);o.update(x,bt,Me),Mt=bt.id,Pt=Me.id}let kt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Gt=C.isInstancedMesh===!0,Ce=C.isBatchedMesh===!0,Wt=!!x.map,ie=!!x.matcap,ae=!!O,st=ae&&O.isPMREMTexture===!0,ft=!!x.aoMap,ut=!!x.lightMap,Tt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,jt=!!x.displacementMap,Ut=!!x.emissiveMap,le=!!x.metalnessMap,ue=!!x.roughnessMap,ge=x.anisotropy>0,G=x.clearcoat>0,Oe=x.diffuseRoughness>0,re=x.dispersion>0,Se=x.retroreflectivity>0,xt=x.iridescence>0,De=x.sheen>0,Vt=x.transmission>0,qt=ge&&!!x.anisotropyMap,L=G&&!!x.clearcoatMap,A=G&&!!x.clearcoatNormalMap,W=G&&!!x.clearcoatRoughnessMap,ot=Oe&&!!x.diffuseRoughnessMap,it=xt&&!!x.iridescenceMap,ht=xt&&!!x.iridescenceThicknessMap,vt=De&&!!x.sheenColorMap,j=De&&!!x.sheenRoughnessMap,Q=!!x.specularMap,pt=!!x.specularColorMap,U=!!x.specularIntensityMap,et=Vt&&!!x.transmissionMap,J=Vt&&!!x.thicknessMap,mt=!!x.gradientMap,lt=!!x.alphaMap,dt=x.alphaTest>0,Bt=!!x.alphaHash,ee=!!x.extensions,at=Xn;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(at=n.toneMapping);let zt=st?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Qt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:K,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:Pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ce,batchingColor:Ce&&C._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&C.instanceColor!==null,instancingMorph:Gt&&C.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:ie,envMap:ae,envMapMode:ae&&O.mapping,envMapPMREM:st,envMapMaxLod:st?zt.length-1:null,envMapSize:st?zt[0].width:null,aoMap:ft,lightMap:ut,bumpMap:Tt,normalMap:yt,displacementMap:jt,emissiveMap:Ut,normalMapObjectSpace:yt&&x.normalMapType===Td,normalMapTangentSpace:yt&&x.normalMapType===hu,packedNormalMap:yt&&x.normalMapType===hu&&E_(x.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:ge,anisotropyMap:qt,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:Oe,diffuseRoughnessMap:ot,dispersion:re,retroreflection:Se,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:De,sheenColorMap:vt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pt,specularIntensityMap:U,transmission:Vt,transmissionMap:et,thicknessMap:J,gradientMap:mt,opaque:x.transparent===!1&&x.blending===Ds&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:dt,alphaHash:Bt,combine:x.combine,mapUv:Wt&&d(x.map.channel),aoMapUv:ft&&d(x.aoMap.channel),lightMapUv:ut&&d(x.lightMap.channel),bumpMapUv:Tt&&d(x.bumpMap.channel),normalMapUv:yt&&d(x.normalMap.channel),displacementMapUv:jt&&d(x.displacementMap.channel),emissiveMapUv:Ut&&d(x.emissiveMap.channel),metalnessMapUv:le&&d(x.metalnessMap.channel),roughnessMapUv:ue&&d(x.roughnessMap.channel),anisotropyMapUv:qt&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:pt&&d(x.specularColorMap.channel),specularIntensityMapUv:U&&d(x.specularIntensityMap.channel),transmissionMapUv:et&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:lt&&d(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(yt||ge),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!T.attributes.uv&&(Wt||lt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:R.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===He,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)M.push(F),M.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=f[x.type],F;if(M){let I=Yn[M];F=Xd.clone(I.uniforms)}else F=x.uniforms;return F}function b(x,M){let F=u.get(M);return F!==void 0?++F.usedTimes:(F=new w_(n,M,x,s),c.push(F),u.set(M,F)),F}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function v(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:v,programs:c,dispose:w}}function C_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function R_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function df(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ff(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,y,g,p){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:p},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=p),t++,_}function l(f,d,m,y,g,p,_){_.reversedDepth===!0&&(g=-g);let b=o(f,d,m,y,g,p);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(f,d,m,y,g,p){let _=o(f,d,m,y,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||R_),i.length>1&&i.sort(d||df),s.length>1&&s.sort(d||df)}function h(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ff,n.set(i,[a])):s>=r.length?(a=new ff,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new te};break;case"SpotLight":e={position:new z,direction:new z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function F_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var L_=0;function D_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N_(n){let t=new I_,e=F_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ve,a=new ve;function o(c){let u=0,h=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,_=0,b=0,S=0,v=0,w=0,x=0,M=0,F=0,I=0;c.sort(D_);for(let R=0,N=c.length;R<N;R++){let T=c[R],B=T.color,V=T.intensity,O=T.distance,$=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ci?$=T.shadow.map.texture:$=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=B.r*V,h+=B.g*V,f+=B.b*V;else if(T.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(T.sh.coefficients[q],V);I++}else if(T.isSunLight){let q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let nt=T.shadow,rt=e.get(T);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[m]=rt,i.sunShadowMap[m]=$;let Et=nt.getViewportCount();for(let Ot=0;Ot<Et;Ot++)i.sunShadowMatrix[y+Ot]=nt.getMatrix(Ot),i.sunShadowCascade[y+Ot]=nt._cascadeData[Ot];y+=Et,m++}i.sun[d]=q,d++}else if(T.isDirectionalLight){let q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let nt=T.shadow,rt=e.get(T);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,i.directionalShadow[g]=rt,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=T.shadow.matrix,v++}i.directional[g]=q,g++}else if(T.isSpotLight){let q=t.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(B).multiplyScalar(V),q.distance=O,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,i.spot[_]=q;let nt=T.shadow;if(T.map&&(i.spotLightMap[M]=T.map,M++,nt.updateMatrices(T),T.castShadow&&F++),i.spotLightMatrix[_]=nt.matrix,T.castShadow){let rt=e.get(T);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,i.spotShadow[_]=rt,i.spotShadowMap[_]=$,x++}_++}else if(T.isRectAreaLight){let q=t.get(T);q.color.copy(B).multiplyScalar(V),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),i.rectArea[b]=q,b++}else if(T.isPointLight){let q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),q.distance=T.distance,q.decay=T.decay,T.castShadow){let nt=T.shadow,rt=e.get(T);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,rt.shadowCameraNear=nt.camera.near,rt.shadowCameraFar=nt.camera.far,i.pointShadow[p]=rt,i.pointShadowMap[p]=$,i.pointShadowMatrix[p]=T.shadow.matrix,w++}i.point[p]=q,p++}else if(T.isHemisphereLight){let q=t.get(T);q.skyColor.copy(T.color).multiplyScalar(V),q.groundColor.copy(T.groundColor).multiplyScalar(V),i.hemi[S]=q,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==b||C.hemiLength!==S||C.numSunShadows!==m||C.numDirectionalShadows!==v||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==M||C.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=b,i.point.length=p,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-F,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=I,C.sunLength=d,C.directionalLength=g,C.pointLength=p,C.spotLength=_,C.rectAreaLength=b,C.hemiLength=S,C.numSunShadows=m,C.numDirectionalShadows=v,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=M,C.numLightProbes=I,i.version=L_++)}function l(c,u){let h=0,f=0,d=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let S=c[_];if(S.isSunLight){let v=i.sun[h];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),h++}else if(S.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(S.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let v=i.rectArea[y];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function pf(n){let t=new N_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pf(n),t.set(s,[o])):r>=a.length?(o=new pf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`,z_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],k_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],mf=new ve,to=new z,Ru=new z;function G_(n,t,e){let i=new Wi,s=new ct,r=new ct,a=new we,o=new Ra,l=new Pa,c={},u=e.maxTextureSize,h={[_n]:He,[He]:_n,[un]:un},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:B_,fragmentShader:O_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Le(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let p=this.type;this.render=function(w,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===cd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let F=n.getRenderTarget(),I=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending($i),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(B=>B.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,B=w.length;T<B;T++){let V=w[T],O=V.shadow;if(O===void 0){Ht("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let $=O.getFrameExtents();s.multiply($),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,O.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ls){if(V.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cn(s.x,s.y,{format:Ci,type:yn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new ri(s.x,s.y,Nn),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=ni,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke}else V.isPointLight?(O.map=new no(s.x),O.map.depthTexture=new Mr(s.x,Dn)):(O.map=new cn(s.x,s.y),O.map.depthTexture=new ri(s.x,s.y,Dn)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=ni,this.type===Hr?(O.map.depthTexture.compareFunction=q?fu:du,O.map.depthTexture.minFilter=Ge,O.map.depthTexture.magFilter=Ge):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let nt=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,M);let rt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Et=0;Et<nt;Et++){let Ot=O.getCamera(Et);if(V.isPointLight){let K=O.camera,Mt=O.matrix,Pt=V.distance||K.far;Pt!==K.far&&(K.far=Pt,K.updateProjectionMatrix()),to.setFromMatrixPosition(V.matrixWorld),K.position.copy(to),Ru.copy(K.position),Ru.add(z_[Et]),K.up.copy(k_[Et]),K.lookAt(Ru),K.updateMatrixWorld(),Mt.makeTranslation(-to.x,-to.y,-to.z),mf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(mf,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(O.map),n.clear());let K=O.getViewport(Et);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(a)}i=O.getFrustum(Et),S(x,M,Ot,V,rt,this.type)}O.isPointLightShadow!==!0&&this.type===Ls&&_(O,M),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(F,I,C)};function _(w,x){let M=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new cn(s.x,s.y,{format:Ci,type:yn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,M,d,y,null)}function b(w,x,M,F){let I=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)I=C;else if(I=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=I.uuid,N=x.uuid,T=c[R];T===void 0&&(T={},c[R]=T);let B=T[N];B===void 0&&(B=I.clone(),T[N]=B,x.addEventListener("dispose",v)),I=B}if(I.visible=x.visible,I.wireframe=x.wireframe,F===Ls?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:h[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let R=n.properties.get(I);R.light=M}return I}function S(w,x,M,F,I,C){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ls)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let T=t.update(w),B=w.material;if(Array.isArray(B)){let V=T.groups;for(let O=0,$=V.length;O<$;O++){let q=V[O],nt=B[q.materialIndex];if(nt&&nt.visible){let rt=b(w,nt,F,C);w.onBeforeShadow(n,w,x,M,T,rt,q),n.renderBufferDirect(M,null,T,rt,w,q),w.onAfterShadow(n,w,x,M,T,rt,q)}}}else if(B.visible){let V=b(w,B,F,C);w.onBeforeShadow(n,w,x,M,T,V,null),n.renderBufferDirect(M,null,T,V,w,null),w.onAfterShadow(n,w,x,M,T,V,null)}}let N=w.children;for(let T=0,B=N.length;T<B;T++)S(N[T],x,M,F,I,C)}function v(w){w.target.removeEventListener("dispose",v);for(let M in c){let F=c[M],I=w.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function V_(n,t){function e(){let U=!1,et=new we,J=null,mt=new we(0,0,0,0);return{setMask:function(lt){J!==lt&&!U&&(n.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){U=lt},setClear:function(lt,dt,Bt,ee,at){at===!0&&(lt*=ee,dt*=ee,Bt*=ee),et.set(lt,dt,Bt,ee),mt.equals(et)===!1&&(n.clearColor(lt,dt,Bt,ee),mt.copy(et))},reset:function(){U=!1,J=null,mt.set(-1,0,0,0)}}}function i(){let U=!1,et=!1,J=null,mt=null,lt=null;return{setReversed:function(dt){if(et!==dt){let Bt=t.get("EXT_clip_control");dt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),et=dt;let ee=lt;lt=null,this.setClear(ee)}},getReversed:function(){return et},setTest:function(dt){dt?St(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(dt){J!==dt&&!U&&(n.depthMask(dt),J=dt)},setFunc:function(dt){if(et&&(dt=Od[dt]),mt!==dt){switch(dt){case sa:n.depthFunc(n.NEVER);break;case ra:n.depthFunc(n.ALWAYS);break;case oa:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case la:n.depthFunc(n.GEQUAL);break;case ca:n.depthFunc(n.GREATER);break;case ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=dt}},setLocked:function(dt){U=dt},setClear:function(dt){lt!==dt&&(lt=dt,et&&(dt=1-dt),n.clearDepth(dt))},reset:function(){U=!1,J=null,mt=null,lt=null,et=!1}}}function s(){let U=!1,et=null,J=null,mt=null,lt=null,dt=null,Bt=null,ee=null,at=null;return{setTest:function(zt){U||(zt?St(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(zt){et!==zt&&!U&&(n.stencilMask(zt),et=zt)},setFunc:function(zt,Qt,bt){(J!==zt||mt!==Qt||lt!==bt)&&(n.stencilFunc(zt,Qt,bt),J=zt,mt=Qt,lt=bt)},setOp:function(zt,Qt,bt){(dt!==zt||Bt!==Qt||ee!==bt)&&(n.stencilOp(zt,Qt,bt),dt=zt,Bt=Qt,ee=bt)},setLocked:function(zt){U=zt},setClear:function(zt){at!==zt&&(n.clearStencil(zt),at=zt)},reset:function(){U=!1,et=null,J=null,mt=null,lt=null,dt=null,Bt=null,ee=null,at=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,b=null,S=null,v=null,w=null,x=null,M=new te(0,0,0),F=0,I=!1,C=null,R=null,N=null,T=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=$>=2);let nt=null,rt={},Et=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),K=new we().fromArray(Et),Mt=new we().fromArray(Ot);function Pt(U,et,J,mt){let lt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(U,dt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<J;Bt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(et+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return dt}let kt={};kt[n.TEXTURE_2D]=Pt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(n.DEPTH_TEST),a.setFunc(_s),Tt(!1),yt(Wc),St(n.CULL_FACE),ft($i);function St(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Gt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ce(U,et){return f[U]!==et?(n.bindFramebuffer(U,et),f[U]=et,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=et),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Wt(U,et){let J=m,mt=!1;if(U){J=d.get(et),J===void 0&&(J=[],d.set(et,J));let lt=U.textures;if(J.length!==lt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Bt=lt.length;dt<Bt;dt++)J[dt]=n.COLOR_ATTACHMENT0+dt;J.length=lt.length,mt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,mt=!0);mt&&n.drawBuffers(J)}function ie(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let ae={[Ln]:n.FUNC_ADD,[ud]:n.FUNC_SUBTRACT,[hd]:n.FUNC_REVERSE_SUBTRACT};ae[dd]=n.MIN,ae[Ha]=n.MAX;let st={[Us]:n.ZERO,[Wa]:n.ONE,[fd]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[vd]:n.SRC_ALPHA_SATURATE,[Bs]:n.DST_COLOR,[md]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[Zc]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[gd]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[yd]:n.ONE_MINUS_CONSTANT_COLOR,[Md]:n.CONSTANT_ALPHA,[Sd]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(U,et,J,mt,lt,dt,Bt,ee,at,zt){if(U===$i){g===!0&&(Gt(n.BLEND),g=!1);return}if(g===!1&&(St(n.BLEND),g=!0),U!==Ns){if(U!==p||zt!==I){if((_!==Ln||v!==Ln)&&(n.blendEquation(n.FUNC_ADD),_=Ln,v=Ln),zt)switch(U){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",U);break}b=null,S=null,w=null,x=null,M.set(0,0,0),F=0,p=U,I=zt}return}lt=lt||et,dt=dt||J,Bt=Bt||mt,(et!==_||lt!==v)&&(n.blendEquationSeparate(ae[et],ae[lt]),_=et,v=lt),(J!==b||mt!==S||dt!==w||Bt!==x)&&(n.blendFuncSeparate(st[J],st[mt],st[dt],st[Bt]),b=J,S=mt,w=dt,x=Bt),(ee.equals(M)===!1||at!==F)&&(n.blendColor(ee.r,ee.g,ee.b,at),M.copy(ee),F=at),p=U,I=!1}function ut(U,et){U.side===un?Gt(n.CULL_FACE):St(n.CULL_FACE);let J=U.side===He;et&&(J=!J),Tt(J),U.blending===Ds&&U.transparent===!1?ft($i):ft(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let mt=U.stencilWrite;o.setTest(mt),mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ut(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function yt(U){U!==ad?(St(n.CULL_FACE),U!==R&&(U===Wc?n.cullFace(n.BACK):U===ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),R=U}function jt(U){U!==N&&(O&&n.lineWidth(U),N=U)}function Ut(U,et,J){U?(St(n.POLYGON_OFFSET_FILL),(T!==et||B!==J)&&(T=et,B=J,a.getReversed()&&(et=-et,J=-J),n.polygonOffset(et,J))):Gt(n.POLYGON_OFFSET_FILL)}function le(U){U?St(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function ue(U){U===void 0&&(U=n.TEXTURE0+V-1),nt!==U&&(n.activeTexture(U),nt=U)}function ge(U,et,J){J===void 0&&(nt===null?J=n.TEXTURE0+V-1:J=nt);let mt=rt[J];mt===void 0&&(mt={type:void 0,texture:void 0},rt[J]=mt),(mt.type!==U||mt.texture!==et)&&(nt!==J&&(n.activeTexture(J),nt=J),n.bindTexture(U,et||kt[U]),mt.type=U,mt.texture=et)}function G(){let U=rt[nt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function re(){try{n.compressedTexImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Se(){try{n.texSubImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function xt(){try{n.texSubImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function qt(){try{n.texStorage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function L(){try{n.texStorage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function A(){try{n.texImage2D(...arguments)}catch(U){Xt("WebGLState:",U)}}function W(){try{n.texImage3D(...arguments)}catch(U){Xt("WebGLState:",U)}}function ot(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function it(U,et){h[U]!==et&&(n.pixelStorei(U,et),h[U]=et)}function ht(U){K.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function vt(U){Mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Mt.copy(U))}function j(U,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let mt=J.get(U);mt===void 0&&(mt=n.getUniformBlockIndex(et,U.name),n.uniformBlockBinding(et,mt,mt),J.set(U,mt))}function Q(U,et,J){let lt=c.get(et).get(U);l[lt]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,J),l[lt]=J)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},nt=null,rt={},f={},l={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,b=null,S=null,v=null,w=null,x=null,M=new te(0,0,0),F=0,I=!1,C=null,R=null,N=null,T=null,B=null,K.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Gt,bindFramebuffer:Ce,drawBuffers:Wt,useProgram:ie,setBlending:ft,setMaterial:ut,setFlipSided:Tt,setCullFace:yt,setLineWidth:jt,setPolygonOffset:Ut,setScissorTest:le,activeTexture:ue,bindTexture:ge,unbindTexture:G,compressedTexImage2D:Oe,compressedTexImage3D:re,texImage2D:A,texImage3D:W,pixelStorei:it,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:qt,texStorage3D:L,texSubImage2D:Se,texSubImage3D:xt,compressedTexSubImage2D:De,compressedTexSubImage3D:Vt,scissor:ht,viewport:vt,reset:pt}}function H_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return g?new OffscreenCanvas(L,A):fr("canvas")}function _(L,A,W){let ot=1,it=qt(L);if((it.width>W||it.height>W)&&(ot=W/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ht=Math.floor(ot*it.width),vt=Math.floor(ot*it.height);f===void 0&&(f=p(ht,vt));let j=A?p(ht,vt):f;return j.width=ht,j.height=vt,j.getContext("2d").drawImage(L,0,0,ht,vt),Ht("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+vt+")."),j}else return"data"in L&&Ht("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function b(L){return L.generateMipmaps}function S(L){n.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,A,W,ot,it,ht=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let vt;ot&&(vt=t.get("EXT_texture_norm16"),vt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===n.RED&&(W===n.FLOAT&&(j=n.R32F),W===n.HALF_FLOAT&&(j=n.R16F),W===n.UNSIGNED_BYTE&&(j=n.R8),W===n.UNSIGNED_SHORT&&vt&&(j=vt.R16_EXT),W===n.SHORT&&vt&&(j=vt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.R8UI),W===n.UNSIGNED_SHORT&&(j=n.R16UI),W===n.UNSIGNED_INT&&(j=n.R32UI),W===n.BYTE&&(j=n.R8I),W===n.SHORT&&(j=n.R16I),W===n.INT&&(j=n.R32I)),A===n.RG&&(W===n.FLOAT&&(j=n.RG32F),W===n.HALF_FLOAT&&(j=n.RG16F),W===n.UNSIGNED_BYTE&&(j=n.RG8),W===n.UNSIGNED_SHORT&&vt&&(j=vt.RG16_EXT),W===n.SHORT&&vt&&(j=vt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RG8UI),W===n.UNSIGNED_SHORT&&(j=n.RG16UI),W===n.UNSIGNED_INT&&(j=n.RG32UI),W===n.BYTE&&(j=n.RG8I),W===n.SHORT&&(j=n.RG16I),W===n.INT&&(j=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGB8UI),W===n.UNSIGNED_SHORT&&(j=n.RGB16UI),W===n.UNSIGNED_INT&&(j=n.RGB32UI),W===n.BYTE&&(j=n.RGB8I),W===n.SHORT&&(j=n.RGB16I),W===n.INT&&(j=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),W===n.UNSIGNED_INT&&(j=n.RGBA32UI),W===n.BYTE&&(j=n.RGBA8I),W===n.SHORT&&(j=n.RGBA16I),W===n.INT&&(j=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_SHORT&&vt&&(j=vt.RGB16_EXT),W===n.SHORT&&vt&&(j=vt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),A===n.RGBA){let Q=ht?hr:fe.getTransfer(it);W===n.FLOAT&&(j=n.RGBA32F),W===n.HALF_FLOAT&&(j=n.RGBA16F),W===n.UNSIGNED_BYTE&&(j=Q===ye?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&vt&&(j=vt.RGBA16_EXT),W===n.SHORT&&vt&&(j=vt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(L,A){let W;return L?A===null||A===Dn||A===Ki?W=n.DEPTH24_STENCIL8:A===Nn?W=n.DEPTH32F_STENCIL8:A===zs&&(W=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Dn||A===Ki?W=n.DEPTH_COMPONENT24:A===Nn?W=n.DEPTH_COMPONENT32F:A===zs&&(W=n.DEPTH_COMPONENT16),W}function M(L,A){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==Ge?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function F(L){let A=new WeakRef(L);i.get(L).__ref=A,m.add(A),y.register(L,A,A)}function I(L){let A=i.get(L).__ref;A!==void 0&&(m.delete(A),y.unregister(A))}function C(L){N(L.target)}function R(L){T(L.target)}function N(L){L.removeEventListener("dispose",C),I(L),V(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function T(L){L.removeEventListener("dispose",R),I(L),$(L)}function B(){for(let L of m){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?T(A):N(A))}m.clear(),h.clear()}function V(L){let A=i.get(L);if(A.__webglInit===void 0)return;let W=L.source,ot=d.get(W);if(ot){let it=ot[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&O(L),Object.keys(ot).length===0&&d.delete(W)}i.remove(L)}function O(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let W=L.source,ot=d.get(W);delete ot[A.__cacheKey],a.memory.textures--}function $(L){let A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&N(W),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let ht=0;ht<A.__webglFramebuffer[it].length;ht++)n.deleteFramebuffer(A.__webglFramebuffer[it][ht]);else n.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)n.deleteFramebuffer(A.__webglFramebuffer[it]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=L.textures;for(let it=0,ht=ot.length;it<ht;it++){let vt=i.get(ot[it]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(ot[it])}i.remove(L)}let q=0;function nt(){q=0}function rt(){return q}function Et(L){q=L}function Ot(){let L=q;return L>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function K(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function Mt(L,A){let W=i.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let ot=L.image;if(ot===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(W,L,A);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function Pt(L,A){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ut(W,L,A);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function kt(L,A){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ut(W,L,A);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function St(L,A){let W=i.get(L);if(L.version>0&&W.__version!==L.version){Tt(W,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let Gt={[yi]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[ha]:n.MIRRORED_REPEAT},Ce={[Ke]:n.NEAREST,[Ad]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[Ya]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},Wt={[Rd]:n.NEVER,[pu]:n.ALWAYS,[Pd]:n.LESS,[du]:n.LEQUAL,[Id]:n.EQUAL,[fu]:n.GEQUAL,[Fd]:n.GREATER,[Ld]:n.NOTEQUAL};function ie(L,A){if(A.type===Nn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ge||A.magFilter===Ya||A.magFilter===Xr||A.magFilter===oi||A.minFilter===Ge||A.minFilter===Ya||A.minFilter===Xr||A.minFilter===oi)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Gt[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Gt[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Gt[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ce[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ce[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Wt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ke||A.minFilter!==Xr&&A.minFilter!==oi||A.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ae(L,A){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),F(A));let ot=A.source,it=d.get(ot);it===void 0&&(it={},d.set(ot,it));let ht=K(A);if(ht!==L.__cacheKey){it[ht]===void 0&&(it[ht]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[ht].usedTimes++;let vt=it[L.__cacheKey];vt!==void 0&&(it[L.__cacheKey].usedTimes--,vt.usedTimes===0&&O(A)),L.__cacheKey=ht,L.__webglTexture=it[ht].texture}return W}function st(L,A,W){return Math.floor(Math.floor(L/W)/A)}function ft(L,A,W,ot){let ht=L.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,ot,A.data);else{ht.sort((U,et)=>U.start-et.start);let vt=0;for(let U=1;U<ht.length;U++){let et=ht[vt],J=ht[U],mt=et.start+et.count,lt=st(J.start,A.width,4),dt=st(et.start,A.width,4);J.start<=mt+1&&lt===dt&&st(J.start+J.count-1,A.width,4)===lt?et.count=Math.max(et.count,J.start+J.count-et.start):(++vt,ht[vt]=J)}ht.length=vt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let U=0,et=ht.length;U<et;U++){let J=ht[U],mt=Math.floor(J.start/4),lt=Math.ceil(J.count/4),dt=mt%A.width,Bt=Math.floor(mt/A.width),ee=lt,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(n.TEXTURE_2D,0,dt,Bt,ee,at,W,ot,A.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function ut(L,A,W){let ot=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=n.TEXTURE_3D);let it=ae(L,A),ht=A.source;e.bindTexture(ot,L.__webglTexture,n.TEXTURE0+W);let vt=i.get(ht);if(ht.version!==vt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let at=fe.getPrimaries(fe.workingColorSpace),zt=A.colorSpace===li?null:fe.getPrimaries(A.colorSpace),Qt=A.colorSpace===li||at===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=_(A.image,!1,s.maxTextureSize);Q=Vt(A,Q);let pt=r.convert(A.format,A.colorSpace),U=r.convert(A.type),et=w(A.internalFormat,pt,U,A.normalized,A.colorSpace,A.isVideoTexture);ie(ot,A);let J,mt=A.mipmaps,lt=A.isVideoTexture!==!0,dt=vt.__version===void 0||it===!0,Bt=ht.dataReady,ee=M(A,Q);if(A.isDepthTexture)et=x(A.format===ai,A.type),dt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,U,null));else if(A.isDataTexture)if(mt.length>0){lt&&dt&&e.texStorage2D(n.TEXTURE_2D,ee,et,mt[0].width,mt[0].height);for(let at=0,zt=mt.length;at<zt;at++)J=mt[at],lt?Bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,pt,U,J.data):e.texImage2D(n.TEXTURE_2D,at,et,J.width,J.height,0,pt,U,J.data);A.generateMipmaps=!1}else lt?(dt&&e.texStorage2D(n.TEXTURE_2D,ee,et,Q.width,Q.height),Bt&&ft(A,Q,pt,U)):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,pt,U,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){lt&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,et,mt[0].width,mt[0].height,Q.depth);for(let at=0,zt=mt.length;at<zt;at++)if(J=mt[at],A.format!==dn)if(pt!==null)if(lt){if(Bt)if(A.layerUpdates.size>0){let Qt=Su(J.width,J.height,A.format,A.type);for(let bt of A.layerUpdates){let Me=J.data.subarray(bt*Qt/J.data.BYTES_PER_ELEMENT,(bt+1)*Qt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,bt,J.width,J.height,1,pt,Me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,pt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,et,J.width,J.height,Q.depth,0,J.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,pt,U,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,et,J.width,J.height,Q.depth,0,pt,U,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{lt&&dt&&e.texStorage2D(n.TEXTURE_2D,ee,et,mt[0].width,mt[0].height);for(let at=0,zt=mt.length;at<zt;at++)J=mt[at],A.format!==dn?pt!==null?lt?Bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,pt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,at,et,J.width,J.height,0,J.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,pt,U,J.data):e.texImage2D(n.TEXTURE_2D,at,et,J.width,J.height,0,pt,U,J.data)}else if(A.isDataArrayTexture)if(lt){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,et,Q.width,Q.height,Q.depth),Bt)if(A.layerUpdates.size>0){let at=Su(Q.width,Q.height,A.format,A.type);for(let zt of A.layerUpdates){let Qt=Q.data.subarray(zt*at/Q.data.BYTES_PER_ELEMENT,(zt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,Q.width,Q.height,1,pt,U,Qt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,U,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,pt,U,Q.data);else if(A.isData3DTexture)lt?(dt&&e.texStorage3D(n.TEXTURE_3D,ee,et,Q.width,Q.height,Q.depth),Bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,U,Q.data)):e.texImage3D(n.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,pt,U,Q.data);else if(A.isFramebufferTexture){if(dt)if(lt)e.texStorage2D(n.TEXTURE_2D,ee,et,Q.width,Q.height);else{let at=Q.width,zt=Q.height;for(let Qt=0;Qt<ee;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,et,at,zt,0,pt,U,null),at>>=1,zt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Q.parentNode!==at){at.appendChild(Q),h.add(A),at.onpaint=zt=>{let Qt=zt.changedElements;for(let bt of h)Qt.includes(bt.image)&&(bt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let Qt=n.RGBA,bt=n.RGBA,Me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qt,bt,Me,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(lt&&dt){let at=qt(mt[0]);e.texStorage2D(n.TEXTURE_2D,ee,et,at.width,at.height)}for(let at=0,zt=mt.length;at<zt;at++)J=mt[at],lt?Bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,pt,U,J):e.texImage2D(n.TEXTURE_2D,at,et,pt,U,J);A.generateMipmaps=!1}else if(lt){if(dt){let at=qt(Q);e.texStorage2D(n.TEXTURE_2D,ee,et,at.width,at.height)}Bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,U,Q)}else e.texImage2D(n.TEXTURE_2D,0,et,pt,U,Q);b(A)&&A.mipmapsAutoUpdate===!0&&S(ot),vt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Tt(L,A,W){if(A.image.length!==6)return;let ot=ae(L,A),it=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);let ht=i.get(it);if(it.version!==ht.__version||ot===!0){e.activeTexture(n.TEXTURE0+W);let vt=fe.getPrimaries(fe.workingColorSpace),j=A.colorSpace===li?null:fe.getPrimaries(A.colorSpace),Q=A.colorSpace===li||vt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,et=[];for(let bt=0;bt<6;bt++)!pt&&!U?et[bt]=_(A.image[bt],!0,s.maxCubemapSize):et[bt]=U?A.image[bt].image:A.image[bt],et[bt]=Vt(A,et[bt]);let J=et[0],mt=r.convert(A.format,A.colorSpace),lt=r.convert(A.type),dt=w(A.internalFormat,mt,lt,A.normalized,A.colorSpace),Bt=A.isVideoTexture!==!0,ee=ht.__version===void 0||ot===!0,at=it.dataReady,zt=M(A,J);ie(n.TEXTURE_CUBE_MAP,A);let Qt;if(A.isDepthTexture){if(dt=x(A.format===ai,A.type),ee)if(Bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,dt,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,J.width,J.height,0,mt,lt,null)}else if(pt){Bt&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,dt,J.width,J.height);for(let bt=0;bt<6;bt++){Qt=et[bt].mipmaps;for(let Me=0;Me<Qt.length;Me++){let Ze=Qt[Me];A.format!==dn?mt!==null?Bt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,0,0,Ze.width,Ze.height,mt,Ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,dt,Ze.width,Ze.height,0,Ze.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,0,0,Ze.width,Ze.height,mt,lt,Ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me,dt,Ze.width,Ze.height,0,mt,lt,Ze.data)}}}else{if(Qt=A.mipmaps,Bt&&ee){Qt.length>0&&zt++;let bt=qt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,dt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(U){Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,et[bt].width,et[bt].height,mt,lt,et[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,et[bt].width,et[bt].height,0,mt,lt,et[bt].data);for(let Me=0;Me<Qt.length;Me++){let di=Qt[Me].image[bt].image;Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,0,0,di.width,di.height,mt,lt,di.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,dt,di.width,di.height,0,mt,lt,di.data)}}else{Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,mt,lt,et[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,dt,mt,lt,et[bt]);for(let Me=0;Me<Qt.length;Me++){let Ze=Qt[Me];Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,0,0,mt,lt,Ze.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Me+1,dt,mt,lt,Ze.image[bt])}}}b(A)&&A.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ht.__version=it.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function yt(L,A,W,ot,it,ht){let vt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=w(W.internalFormat,vt,j,W.normalized,W.colorSpace),pt=i.get(A),U=i.get(W);if(U.__renderTarget=A,!pt.__hasExternalTextures){let et=Math.max(1,A.width>>ht),J=Math.max(1,A.height>>ht);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,Q,et,J,A.depth,0,vt,j,null):e.texImage2D(it,ht,Q,et,J,0,vt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),xt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,it,U.__webglTexture,0,Se(A)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,it,U.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(L,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let ot=A.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ht=x(A.stencilBuffer,it),vt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(A),ht,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(A),ht,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ht,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,L)}else{let ot=A.textures;for(let it=0;it<ot.length;it++){let ht=ot[it],vt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),Q=w(ht.internalFormat,vt,j,ht.normalized,ht.colorSpace);xt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(A),Q,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(A),Q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Q,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(L,A,W){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(A.depthTexture);it.__renderTarget=A;let ht=ot?A.depthTexture.image[0]:A.depthTexture.image;(!it.__webglTexture||ht.width!==A.width||ht.height!==A.height)&&(ht.width=A.width,ht.height=A.height,A.depthTexture.needsUpdate=!0),ot?St(A.depthTexture,0):Mt(A.depthTexture,0);let vt=it.__webglTexture,j=Se(A),Q=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,pt=A.depthTexture.format===ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ni)xt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pt,Q,vt,0);else if(A.depthTexture.format===ai)xt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pt,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(L){let A=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=ot}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Ut(A.__webglFramebuffer[ot],L,ot);else L.texture.mipmaps.length>0?Ut(A.__webglFramebuffer[0],L,0):Ut(A.__webglFramebuffer,L,0);else if(W){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=n.createRenderbuffer(),jt(A.__webglDepthbuffer[ot],L,!1);else{let it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ht)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),jt(A.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(L,A,W){let ot=i.get(L);A!==void 0&&yt(ot.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&le(L)}function ge(L){let A=L.texture,W=i.get(L),ot=i.get(A);L.addEventListener("dispose",R),F(L);let it=L.textures,ht=L.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=A.version,a.memory.textures++),ht){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=n.createFramebuffer()}else W.__webglFramebuffer[j]=n.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)W.__webglFramebuffer[j]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(vt)for(let j=0,Q=it.length;j<Q;j++){let pt=i.get(it[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&xt(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let Q=it[j];W.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let pt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),et=w(Q.internalFormat,pt,U,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),J=Se(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,et,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,W.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ie(n.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)yt(W.__webglFramebuffer[j][Q],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else yt(W.__webglFramebuffer[j],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(A)?S(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let j=0,Q=it.length;j<Q;j++){let pt=it[j],U=i.get(pt),et=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),ie(et,pt),yt(W.__webglFramebuffer,L,pt,n.COLOR_ATTACHMENT0+j,et,0),b(pt)&&S(et)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),ie(j,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)yt(W.__webglFramebuffer[Q],L,A,n.COLOR_ATTACHMENT0,j,Q);else yt(W.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,j,0);b(A)?S(j):A.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&le(L)}function G(L){let A=L.textures;for(let W=0,ot=A.length;W<ot;W++){let it=A[W];if(b(it)&&it.mipmapsAutoUpdate===!0){let ht=v(L),vt=i.get(it).__webglTexture;e.bindTexture(ht,vt),S(ht),e.unbindTexture()}}}let Oe=[];function re(L){if(L.samples>0){if(xt(L)===!1){let A=L.textures,W=L.width,ot=L.height,it=n.COLOR_BUFFER_BIT,ht=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(L),j=A.length>1;if(j)for(let pt=0;pt<A.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let pt=0;pt<A.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);let U=i.get(A[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,W,ot,0,0,W,ot,it,n.NEAREST),l===!0&&(Oe.length=0,Oe.push(n.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Oe.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<A.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);let U=i.get(A[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Se(L){return Math.min(s.maxSamples,L.samples)}function xt(L){let A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(L){let A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Vt(L,A){let W=L.colorSpace,ot=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==ur&&W!==li&&(fe.getTransfer(W)===ye?(ot!==dn||it!==hn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",W)),A}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=nt,this.getTextureUnits=rt,this.setTextureUnits=Et,this.setTexture2D=Mt,this.setTexture2DArray=Pt,this.setTexture3D=kt,this.setTextureCube=St,this.rebindTextures=ue,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=xt,this.dispose=B}function W_(n,t){function e(i,s=li){let r,a=fe.getTransfer(s);if(i===hn)return n.UNSIGNED_BYTE;if(i===$a)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===su)return n.BYTE;if(i===ru)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===Za)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===lu)return n.ALPHA;if(i===cu)return n.RGB;if(i===dn)return n.RGBA;if(i===ni)return n.DEPTH_COMPONENT;if(i===ai)return n.DEPTH_STENCIL;if(i===uu)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===Ci)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===qr||i===Yr||i===Zr||i===$r)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===el||i===nl||i===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol||i===al||i===ll||i===Jr||i===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===al)return r.COMPRESSED_R11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ul||i===hl||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===vl||i===_l||i===yl||i===Ml||i===Sl||i===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ul)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===Al||i===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wl)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Cl||i===Kr||i===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ki?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ve({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Vn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new Uu,p={},_=e.getContextAttributes(),b=null,S=null,v=[],w=[],x=new ct,M=null,F=null,I=new an;I.viewport=new we;let C=new an;C.viewport=new we;let R=[I,C],N=new Ga,T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Mt=v[K];return Mt===void 0&&(Mt=new bs,v[K]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(K){let Mt=v[K];return Mt===void 0&&(Mt=new bs,v[K]=Mt),Mt.getGripSpace()},this.getHand=function(K){let Mt=v[K];return Mt===void 0&&(Mt=new bs,v[K]=Mt),Mt.getHandSpace()};function V(K){let Mt=w.indexOf(K.inputSource);if(Mt===-1)return;let Pt=v[Mt];Pt!==void 0&&(Pt.update(K.inputSource,K.frame,c||a),Pt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let K=0;K<v.length;K++){let Mt=w[K];Mt!==null&&(w[K]=null,v[K].disconnect(Mt))}T=null,B=null,g.reset();for(let K in p)delete p[K];if(t.setRenderTarget(b),d=null,f=null,h=null,s=null,S=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),F!==null){let K=F.camera;K.fov=F.fov,K.zoom=F.zoom,K.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,kt=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=_.stencil?ai:ni,kt=_.stencil?Ki:Dn);let Gt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new cn(f.textureWidth,f.textureHeight,{format:dn,type:hn,depthTexture:new ri(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new cn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(K){for(let Mt=0;Mt<K.removed.length;Mt++){let Pt=K.removed[Mt],kt=w.indexOf(Pt);kt>=0&&(w[kt]=null,v[kt].disconnect(Pt))}for(let Mt=0;Mt<K.added.length;Mt++){let Pt=K.added[Mt],kt=w.indexOf(Pt);if(kt===-1){for(let Gt=0;Gt<v.length;Gt++)if(Gt>=w.length){w.push(Pt),kt=Gt;break}else if(w[Gt]===null){w[Gt]=Pt,kt=Gt;break}if(kt===-1)break}let St=v[kt];St&&St.connect(Pt)}}function q(K,Mt){Mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Mt=K.near,Pt=K.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),N.near=C.near=I.near=Mt,N.far=C.far=I.far=Pt,(T!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),T=N.near,B=N.far),N.layers.mask=K.layers.mask|6,I.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let kt=K.parent,St=N.cameras;q(N,kt);for(let Gt=0;Gt<St.length;Gt++)q(St[Gt],kt);N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&K.isPerspectiveCamera&&(F={camera:K,fov:K.fov,zoom:K.zoom}),nt(K,N,kt)};function nt(K,Mt,Pt){Pt===null?K.matrix.copy(Mt.matrixWorld):(K.matrix.copy(Pt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Mt.projectionMatrix),K.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let rt=null;function Et(K,Mt){if(u=Mt.getViewerPose(c||a),m=Mt,u!==null){let Pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let kt=!1;Pt.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let Wt=0;Wt<Pt.length;Wt++){let ie=Pt[Wt],ae=null;if(d!==null)ae=d.getViewport(ie);else{let ft=h.getViewSubImage(f,ie);ae=ft.viewport,Wt===0&&(t.setRenderTargetTextures(S,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(S))}let st=R[Wt];st===void 0&&(st=new an,st.layers.enable(Wt),st.viewport=new we,R[Wt]=st),st.matrix.fromArray(ie.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ie.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ae.x,ae.y,ae.width,ae.height),Wt===0&&(N.matrix.copy(st.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(st)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let Wt=h.getDepthInformation(Pt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let Wt=0;Wt<Pt.length;Wt++){let ie=Pt[Wt].camera;if(ie){let ae=p[ie];ae||(ae=new Sr,p[ie]=ae);let st=h.getCameraImage(ie);ae.sourceTexture=st}}}}for(let Pt=0;Pt<v.length;Pt++){let kt=w[Pt],St=v[Pt];kt!==null&&St!==void 0&&St.update(kt,Mt,c||a)}rt&&rt(K,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),m=null}let Ot=new gf;Ot.setAnimationLoop(Et),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}},Y_=new ve,Ef=new Yt;Ef.set(-1,0,0,0,1,0,0,0,1);function Z_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,_u(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ef),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $_(n,t,e,i){let s={},r={};function a(_,b){let S=b.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,b){let S=s[_.id];S===void 0&&(m(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let v=b.program;i.updateUBOMapping(_,v);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let b=n.createBuffer(),S=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,v),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],S=_.uniforms,v=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,x=S.length;w<x;w++){let M=S[w];if(Array.isArray(M))for(let F=0,I=M.length;F<I;F++)u(M[F],w,F,v);else u(M,w,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,b,S,v){if(f(_,b,S,v)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let F=0;F<x.length;F++){let I=x[F],C=y(I,!0);h(I,_.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function h(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function f(_,b,S,v){let w=_.value,x=b+"_"+S;if(Array.isArray(w)){v[x]===void 0&&(v[x]=[]);let M=v[x],F=!1;for(let I=0;I<w.length;I++)d(w[I],M,I)===!0&&(F=!0);return F}return d(w,v,x)}function d(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let v=b[S];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function m(_){let b=_.uniforms,S=0,v=16;for(let x=0,M=b.length;x<M;x++){let F=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,C=F.length;I<C;I++){let R=F[I],N=Array.isArray(R.value)?R.value:[R.value],T=Array.isArray(b[x])||Array.isArray(R.value),B=S;for(let O=0,$=N.length;O<$;O++){let q=N[O],nt=y(q,T),rt=S%v,Et=rt%nt.boundary,Ot=rt+Et;S+=Et,Ot!==0&&v-Ot<nt.storage&&(S+=v-Ot),O===0&&(B=S),S+=nt.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let w=S%v;return w>0&&(S+=v-w),_.__size=S,_.__cache={},this}function y(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let b=_.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function K_(){return qn===null&&(qn=new wi(J_,16,16,Ci,yn),qn.name="DFG_LUT",qn.minFilter=Ge,qn.magFilter=Ge,qn.wrapS=Gn,qn.wrapT=Gn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Ll=class{constructor(t={}){let{canvas:e=Nd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=d,g=new Set([Qa,ja,Ka]),p=new Set([hn,Dn,zs,Ki,$a,Ja]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},v=null,w=null,x=[],M=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,C=!1,R=null,N=null,T=null,B=null;this._outputColorSpace=gn;let V=0,O=0,$=null,q=-1,nt=null,rt=new we,Et=new we,Ot=null,K=new te(0),Mt=0,Pt=e.width,kt=e.height,St=1,Gt=null,Ce=null,Wt=new we(0,0,Pt,kt),ie=new we(0,0,Pt,kt),ae=!1,st=new Wi,ft=new xa,ut=!1,Tt=!1,yt=new ve,jt=new z,Ut=new we,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ge(){return $===null?St:1}let G=i;function Oe(E,k){return e.getContext(E,k)}let re,Se,xt,De,Vt,qt,L,A,W,ot,it,ht,vt,j,Q,pt,U,et,J,mt,lt,dt,Bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),G===null){let k="webgl2";if(G=Oe(k,E),G===null)throw Oe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(E){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Xt("WebGLRenderer: "+E.message),E}function ee(){re=new lv(G),re.init(),lt=new W_(G,re),Se=new Kx(G,re,t,lt),xt=new V_(G,re),Se.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),N=G.createFramebuffer(),T=G.createFramebuffer(),B=G.createFramebuffer(),De=new hv(G),Vt=new C_,qt=new H_(G,re,xt,Vt,Se,lt,De),L=new av(I),A=new fg(G),dt=new $x(G,A),W=new cv(G,A,De,dt),ot=new fv(G,W,A,dt,De),et=new dv(G,Se,qt),Q=new jx(Vt),it=new T_(I,L,re,Se,dt,Q),ht=new Z_(I,Vt),vt=new P_,j=new U_(re),U=new Zx(I,L,xt,ot,m,l),pt=new G_(I,ot,Se),Bt=new $_(G,De,Se,xt),J=new Jx(G,re,De),mt=new uv(G,re,De),De.programs=it.programs,I.capabilities=Se,I.extensions=re,I.properties=Vt,I.renderLists=vt,I.shadowMap=pt,I.state=xt,I.info=De}y!==hn&&(F=new mv(y,e.width,e.height,o,s,r));let at=new Bu(I,G);this.xr=at,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E!==void 0&&(St=E,this.setSize(Pt,kt,!1))},this.getSize=function(E){return E.set(Pt,kt)},this.setSize=function(E,k,Y=!0){if(at.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=E,kt=k,e.width=Math.floor(E*St),e.height=Math.floor(k*St),Y===!0&&(e.style.width=E+"px",e.style.height=k+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Pt*St,kt*St).floor()},this.setDrawingBufferSize=function(E,k,Y){Pt=E,kt=k,St=Y,e.width=Math.floor(E*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(y===hn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Wt)},this.setViewport=function(E,k,Y,H){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,k,Y,H),xt.viewport(rt.copy(Wt).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,k,Y,H){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,k,Y,H),xt.scissor(Et.copy(ie).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){xt.setScissorTest(ae=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){Ce=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Y=!0){let H=0;if(E){let X=!1;if($!==null){let _t=$.texture.format;X=g.has(_t)}if(X){let _t=$.texture.type,It=p.has(_t),gt=U.getClearColor(),At=U.getClearAlpha(),Nt=gt.r,$t=gt.g,he=gt.b;It?(_[0]=Nt,_[1]=$t,_[2]=he,_[3]=At,G.clearBufferuiv(G.COLOR,0,_)):(b[0]=Nt,b[1]=$t,b[2]=he,b[3]=At,G.clearBufferiv(G.COLOR,0,b))}else H|=G.COLOR_BUFFER_BIT}k&&(H|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&G.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),U.dispose(),vt.dispose(),j.dispose(),qt.dispose(),Vt.dispose(),L.dispose(),ot.dispose(),W.dispose(),dt.dispose(),Bt.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",gh),at.removeEventListener("sessionend",xh),Ni.stop()};function zt(E){E.preventDefault(),gu("WebGLRenderer: Context Lost."),C=!0}function Qt(){gu("WebGLRenderer: Context Restored."),C=!1;let E=De.autoReset,k=pt.enabled,Y=pt.autoUpdate,H=pt.needsUpdate,X=pt.type;ee(),De.autoReset=E,pt.enabled=k,pt.autoUpdate=Y,pt.needsUpdate=H,pt.type=X}function bt(E){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Me(E){let k=E.target;k.removeEventListener("dispose",Me),Ze(k)}function Ze(E){di(E),Vt.remove(E)}function di(E){let k=Vt.get(E).programs;k!==void 0&&(k.forEach(function(Y){it.releaseProgram(Y)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Y,H,X,_t){k===null&&(k=le);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=qp(E,k,Y,H,X);xt.setMaterial(H,It);let At=Y.index,Nt=1;if(H.wireframe===!0){if(At=W.getWireframeAttribute(Y),At===void 0)return;Nt=2}let $t=Y.drawRange,he=Y.attributes.position,Lt=$t.start*Nt,de=($t.start+$t.count)*Nt;_t!==null&&(Lt=Math.max(Lt,_t.start*Nt),de=Math.min(de,(_t.start+_t.count)*Nt)),At!==null?(Lt=Math.max(Lt,0),de=Math.min(de,At.count)):he!=null&&(Lt=Math.max(Lt,0),de=Math.min(de,he.count));let ze=de-Lt;if(ze<0||ze===1/0)return;dt.setup(X,H,gt,Y,At);let Te,be=J;if(At!==null&&(Te=A.get(At),be=mt,be.setIndex(Te)),X.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*ge()),be.setMode(G.LINES)):be.setMode(G.TRIANGLES);else if(X.isLine){let tn=H.linewidth;tn===void 0&&(tn=1),xt.setLineWidth(tn*ge()),X.isLineSegments?be.setMode(G.LINES):X.isLineLoop?be.setMode(G.LINE_LOOP):be.setMode(G.LINE_STRIP)}else X.isPoints?be.setMode(G.POINTS):X.isSprite&&be.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(re.get("WEBGL_multi_draw"))be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let tn=X._multiDrawStarts,Dt=X._multiDrawCounts,on=X._multiDrawCount,xe=At?A.get(At).bytesPerElement:1,Ui=Vt.get(H).currentProgram.getUniforms();for(let en=0;en<on;en++)Ui.setValue(G,"_gl_DrawID",en),be.render(tn[en]/xe,Dt[en])}else if(X.isInstancedMesh)be.renderInstances(Lt,ze,X.count);else if(Y.isInstancedBufferGeometry){let tn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,tn);be.renderInstances(Lt,ze,Dt)}else be.render(Lt,ze)};function mh(E,k,Y,H){R!==null&&E.isNodeMaterial&&R.setObject(H,E),ut===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===un&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,Qs(E,k,H),E.side=_n,E.needsUpdate=!0,Qs(E,k,H),E.side=un):Qs(E,k,H)}this.compile=function(E,k,Y=null){Y===null&&(Y=E),R!==null&&R.renderStart(E,k,Y),w=j.get(Y),w.init(k),M.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),Tt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Tt),ut===!0&&Q.setGlobalState(this.clippingPlanes,k),R!==null&&pt.render(w.state.shadowsArray,Y,k);let H=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){let gt=_t[It];mh(gt,Y,k,X),H.add(gt)}else mh(_t,Y,k,X),H.add(_t)}),w=M.pop(),R!==null&&R.renderEnd(),H},this.compileAsync=function(E,k,Y=null){let H=this.compile(E,k,Y);return new Promise(X=>{function _t(){if(H.forEach(function(It){let At=Vt.get(It).currentProgram;(At===void 0||At.isReady())&&H.delete(It)}),H.size===0){X(E);return}setTimeout(_t,10)}re.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let rc=null;function Wp(E){rc&&rc(E)}function gh(){Ni.stop()}function xh(){Ni.start()}let Ni=new gf;Ni.setAnimationLoop(Wp),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(E){rc=E,at.setAnimationLoop(E),E===null?Ni.stop():Ni.start()},at.addEventListener("sessionstart",gh),at.addEventListener("sessionend",xh),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(E,k);let Y=at.enabled===!0&&at.isPresenting===!0,H=F!==null&&($===null||Y)&&F.begin(I,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(k),k=at.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,k,$),w=j.get(E,M.length),w.init(k),w.state.textureUnits=qt.getTextureUnits(),M.push(w),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ft.setFromArrayCamera(k):st.setFromProjectionMatrix(yt,wn,k.reversedDepth),Tt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Tt),v=vt.get(E,x.length),v.init(),x.push(v),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let It=I.xr.getDepthSensingMesh();It!==null&&oc(It,k,-1/0,I.sortObjects)}oc(E,k,0,I.sortObjects),v.finish(),R!==null&&R.updateLights(w.state.lightsArray),I.sortObjects===!0&&v.sort(Gt,Ce),ue=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ue&&U.addToRenderList(v,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let X=w.state.shadowsArray;if(pt.render(X,E,k),ut===!0&&Q.endShadows(),(H&&F.hasRenderPass())===!1){let It=v.opaque,gt=v.transmissive;if(w.setupLights(),k.isArrayCamera){let At=k.cameras;if(gt.length>0)for(let Nt=0,$t=At.length;Nt<$t;Nt++){let he=At[Nt];_h(It,gt,E,he)}ue&&U.render(E);for(let Nt=0,$t=At.length;Nt<$t;Nt++){let he=At[Nt];vh(v,E,he,he.viewport)}}else gt.length>0&&_h(It,gt,E,k),ue&&U.render(E),vh(v,E,k)}$!==null&&O===0&&(qt.updateMultisampleRenderTarget($),qt.updateRenderTargetMipmap($)),H&&F.end(I),E.isScene===!0&&E.onAfterRender(I,E,k),dt.resetDefaultState(),q=-1,nt=null,M.pop(),M.length>0?(w=M[M.length-1],qt.setTextureUnits(w.state.textureUnits),ut===!0&&Q.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,R!==null&&R.renderEnd()};function oc(E,k,Y,H){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let It=k.isArrayCamera?ft:st;if(!E.frustumCulled||E.intersectsFrustum(It)){H&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(yt);let gt=ot.update(E),At=E.material;At.visible&&v.push(E,gt,At,Y,Ut.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let It=k.isArrayCamera?ft:st;if(!E.frustumCulled||E.intersectsFrustum(It)){let gt=ot.update(E),At=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ut.copy(gt.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(yt)),Array.isArray(At)){let Nt=gt.groups;for(let $t=0,he=Nt.length;$t<he;$t++){let Lt=Nt[$t],de=At[Lt.materialIndex];de&&de.visible&&v.push(E,gt,de,Y,Ut.z,Lt,k)}}else At.visible&&v.push(E,gt,At,Y,Ut.z,null,k)}}}let _t=E.children;for(let It=0,gt=_t.length;It<gt;It++)oc(_t[It],k,Y,H)}function vh(E,k,Y,H){let{opaque:X,transmissive:_t,transparent:It}=E;w.setupLightsView(Y),ut===!0&&Q.setGlobalState(I.clippingPlanes,Y),H&&xt.viewport(rt.copy(H)),X.length>0&&Co(X,k,Y),_t.length>0&&Co(_t,k,Y),It.length>0&&Co(It,k,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function _h(E,k,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Lt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new cn(1,1,{generateMipmaps:!0,type:Lt?yn:hn,minFilter:oi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let _t=w.state.transmissionRenderTarget[H.id],It=H.viewport||rt;_t.setSize(It.z*I.transmissionResolutionScale,It.w*I.transmissionResolutionScale);let gt=I.getRenderTarget(),At=I.getActiveCubeFace(),Nt=I.getActiveMipmapLevel();I.setRenderTarget(_t),I.getClearColor(K),Mt=I.getClearAlpha(),Mt<1&&I.setClearColor(16777215,.5),I.clear(),ue&&U.render(Y);let $t=I.toneMapping;I.toneMapping=Xn;let he=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),ut===!0&&Q.setGlobalState(I.clippingPlanes,H),Co(E,Y,H),qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t),re.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let de=0,ze=k.length;de<ze;de++){let Te=k[de],{object:be,geometry:tn,material:Dt,group:on}=Te;if(Dt.side===un&&be.layers.test(H.layers)){let xe=Dt.side;Dt.side=He,Dt.needsUpdate=!0,yh(be,Y,H,tn,Dt,on),Dt.side=xe,Dt.needsUpdate=!0,Lt=!0}}Lt===!0&&(qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t))}I.setRenderTarget(gt,At,Nt),I.setClearColor(K,Mt),he!==void 0&&(H.viewport=he),I.toneMapping=$t}function Co(E,k,Y){let H=k.isScene===!0?k.overrideMaterial:null;for(let X=0,_t=E.length;X<_t;X++){let It=E[X],{object:gt,geometry:At,group:Nt}=It,$t=It.material;$t.allowOverride===!0&&H!==null&&($t=H),gt.layers.test(Y.layers)&&yh(gt,k,Y,At,$t,Nt)}}function yh(E,k,Y,H,X,_t){R!==null&&X.isNodeMaterial&&R.setObject(E,X),E.onBeforeRender(I,k,Y,H,X,_t),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(I,k,Y,H,E,_t),X.transparent===!0&&X.side===un&&X.forceSinglePass===!1?(X.side=He,X.needsUpdate=!0,I.renderBufferDirect(Y,k,H,X,E,_t),X.side=_n,X.needsUpdate=!0,I.renderBufferDirect(Y,k,H,X,E,_t),X.side=un):I.renderBufferDirect(Y,k,H,X,E,_t),E.onAfterRender(I,k,Y,H,X,_t)}function Mh(E){let k=0;for(let Y of E)Y.texture!==null&&k++;return k}function Qs(E,k,Y){k.isScene!==!0&&(k=le);let H=Vt.get(E),X=w.state.lights,_t=w.state.shadowsArray,It=X.state.version,gt=it.getParameters(E,X.state,_t,k,Y,w.state.lightProbeGridArray),At=it.getProgramCacheKey(gt),Nt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=L.get(E.envMap||H.environment,$t),H.envMapRotation=H.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Me),Nt=new Map,H.programs=Nt,H.programVariants=new Map);let he=Nt.get(At);if(he!==void 0){if(H.currentProgram===he&&H.lightsStateVersion===It)return bh(E,gt),he}else gt.uniforms=it.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,Y,gt),E.onBeforeCompile(gt,I),he=it.acquireProgram(gt,At),Nt.set(At,he),H.uniforms=gt.uniforms;let Lt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),bh(E,gt),H.needsLights=Zp(E),H.lightsStateVersion=It,H.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.lightProbe.value=X.state.probe,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=Mh(w.state.lightProbeGridArray),H.currentProgram=he,H.uniformsList=null,he}function Xp(E,k,Y,H,X){let _t=Vt.get(E),It=_t.currentProgram.id+","+H+","+X,gt=_t.programVariants.get(It);return gt===void 0?(gt=Qs(E,k,Y),_t.programVariants.set(It,gt)):(_t.currentProgram=gt,_t.uniformsList=null,_t.outputColorSpace=H,_t.toneMapping=X),gt}function Sh(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Gs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function bh(E,k){let Y=Vt.get(E);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function qp(E,k,Y,H,X){k.isScene!==!0&&(k=le),qt.resetTextureUnits();let _t=k.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,gt=$===null?I.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:fe.workingColorSpace,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Nt=L.get(H.envMap||It,At),$t=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,he=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Y.morphAttributes.position,de=!!Y.morphAttributes.normal,ze=!!Y.morphAttributes.color,Te=Xn;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Te=I.toneMapping);let be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,tn=be!==void 0?be.length:0,Dt=Vt.get(H),on=w.state.lights;if(ut===!0&&(Tt===!0||E!==nt)){let Ie=E===nt&&H.id===q;Q.setState(H,E,Ie)}let xe=!1,Ui=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==on.state.version||X.isBatchedMesh&&Dt.batching===!1||!X.isBatchedMesh&&Dt.batching===!0||X.isBatchedMesh&&Dt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Dt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Dt.instancing===!1||!X.isInstancedMesh&&Dt.instancing===!0||X.isSkinnedMesh&&Dt.skinning===!1||!X.isSkinnedMesh&&Dt.skinning===!0||X.isInstancedMesh&&Dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Dt.instancingMorph===!1&&X.morphTexture!==null||Dt.envMap!==Nt||H.fog===!0&&Dt.fog!==_t||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==he||Dt.morphTargets!==Lt||Dt.morphNormals!==de||Dt.morphColors!==ze||Dt.morphTargetsCount!==tn||Dt.numLightProbeGrids!==Mh(w.state.lightProbeGridArray)?xe=!0:(Dt.outputColorSpace!==gt||Dt.toneMapping!==Te)&&(Ui=!0):(xe=!0,Dt.__version=H.version);let en=Dt.currentProgram;(xe===!0||Ui===!0)&&(en=Ui===!0?Xp(H,k,X,gt,Te):Qs(H,k,X),R&&H.isNodeMaterial&&R.onUpdateProgram(H,en,Dt));let Ro=!1,fi=!1,Bi=!1,me=en.getUniforms(),je=Dt.uniforms;if(xt.useProgram(en.program)&&(Ro=!0,fi=!0,Bi=!0),H.id!==q&&(q=H.id,fi=!0),Ro||nt!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(G,"projectionMatrix",E.projectionMatrix),me.setValue(G,"viewMatrix",E.matrixWorldInverse);let $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(G,jt.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&me.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&me.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,fi=!0,Bi=!0)}if(Dt.needsLights&&(on.state.sunShadowMap.length>0&&me.setValue(G,"sunShadowMap",on.state.sunShadowMap,qt),on.state.directionalShadowMap.length>0&&me.setValue(G,"directionalShadowMap",on.state.directionalShadowMap,qt),on.state.spotShadowMap.length>0&&me.setValue(G,"spotShadowMap",on.state.spotShadowMap,qt),on.state.pointShadowMap.length>0&&me.setValue(G,"pointShadowMap",on.state.pointShadowMap,qt)),X.isSkinnedMesh){me.setOptional(G,X,"bindMatrix"),me.setOptional(G,X,"bindMatrixInverse");let Ie=X.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),me.setValue(G,"boneTexture",Ie.boneTexture,qt))}X.isBatchedMesh&&(me.setOptional(G,X,"batchingTexture"),me.setValue(G,"batchingTexture",X._matricesTexture,qt),me.setOptional(G,X,"batchingIdTexture"),me.setValue(G,"batchingIdTexture",X._indirectTexture,qt),me.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&me.setValue(G,"batchingColorTexture",X._colorsTexture,qt));let Cn=Y.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&et.update(X,Y,en),(fi||Dt.receiveShadow!==X.receiveShadow)&&(Dt.receiveShadow=X.receiveShadow,me.setValue(G,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(je.envMapIntensity.value=k.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=K_()),fi){if(me.setValue(G,"toneMappingExposure",I.toneMappingExposure),Dt.needsLights&&Yp(je,Bi),_t&&H.fog===!0&&ht.refreshFogUniforms(je,_t),ht.refreshMaterialUniforms(je,H,St,kt,w.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ie=S,$e=0;for(let $n of w.state.lightProbeGridArray)$n.texture!==null&&(Ie.textures[$e]=$n.texture,Ie.min[$e]=$n.boundingBox.min,Ie.max[$e]=$n.boundingBox.max,Ie.resolution[$e]=$n.resolution,$e++);for(let $n in Ie)Ie[$n].length=$e;je.probesSH.value=Ie.textures,je.probesMin.value=Ie.min,je.probesMax.value=Ie.max,je.probesResolution.value=Ie.resolution}Gs.upload(G,Sh(Dt),je,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gs.upload(G,Sh(Dt),je,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&me.setValue(G,"center",X.center),me.setValue(G,"modelViewMatrix",X.modelViewMatrix),me.setValue(G,"normalMatrix",X.normalMatrix),me.setValue(G,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Ie=H.uniformsGroups;for(let $e=0,$n=Ie.length;$e<$n;$e++){let Ah=Ie[$e];Bt.update(Ah,en),Bt.bind(Ah,en)}}return en}function Yp(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Zp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,k,Y){let H=Vt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(E.texture).__webglTexture=k,Vt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let Y=Vt.get(E);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Y=0){$=E,V=k,O=Y;let H=null,X=!1,_t=!1;if(E){let gt=Vt.get(E);if(gt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(G.FRAMEBUFFER,gt.__webglFramebuffer),rt.copy(E.viewport),Et.copy(E.scissor),Ot=E.scissorTest,xt.viewport(rt),xt.scissor(Et),xt.setScissorTest(Ot),q=-1;return}else if(gt.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(gt.__hasExternalTextures)qt.rebindTextures(E,Vt.get(E.texture).__webglTexture,Vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(gt.__boundDepthTexture!==$t){if($t!==null&&Vt.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);let Nt=Vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?H=Nt[k][Y]:H=Nt[k],X=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?H=Vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[Y]:H=Nt,rt.copy(E.viewport),Et.copy(E.scissor),Ot=E.scissorTest}else rt.copy(Wt).multiplyScalar(St).floor(),Et.copy(ie).multiplyScalar(St).floor(),Ot=ae;if(Y!==0&&(H=N),xt.bindFramebuffer(G.FRAMEBUFFER,H)&&xt.drawBuffers(E,H),xt.viewport(rt),xt.scissor(Et),xt.setScissorTest(Ot),X){let gt=Vt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,gt.__webglTexture,Y)}else if(_t){let gt=k;for(let At=0;At<E.textures.length;At++){let Nt=Vt.get(E.textures[At]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+At,Nt.__webglTexture,Y,gt)}}else if(E!==null&&Y!==0){let gt=Vt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gt.__webglTexture,Y)}q=-1};function wh(E){let k=Vt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Se.textureFormatReadable(E.format),k.__typeReadable=Se.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Y,H,X,_t,It,gt=0){if(!(E&&E.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At){xt.bindFramebuffer(G.FRAMEBUFFER,At);try{let Nt=E.textures[gt],$t=Nt.format,he=Nt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+gt);let Lt=wh(Nt);if(Lt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-H&&Y>=0&&Y<=E.height-X&&G.readPixels(k,Y,H,X,lt.convert($t),lt.convert(he),_t)}finally{let Nt=$!==null?Vt.get($).__webglFramebuffer:null;xt.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,k,Y,H,X,_t,It,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It],Array.isArray(At)&&(At=At[0])),At)if(k>=0&&k<=E.width-H&&Y>=0&&Y<=E.height-X){xt.bindFramebuffer(G.FRAMEBUFFER,At);let Nt=E.textures[gt],$t=Nt.format,he=Nt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+gt);let Lt=wh(Nt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,de),G.bufferData(G.PIXEL_PACK_BUFFER,_t.byteLength,G.STREAM_READ),G.readPixels(k,Y,H,X,lt.convert($t),lt.convert(he),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let ze=$!==null?Vt.get($).__webglFramebuffer:null;xt.bindFramebuffer(G.FRAMEBUFFER,ze);let Te=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Bd(G,Te,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,de),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_t),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(de),G.deleteSync(Te),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Y=0){let H=Math.pow(2,-Y),X=Math.floor(E.image.width*H),_t=Math.floor(E.image.height*H),It=k!==null?k.x:0,gt=k!==null?k.y:0;qt.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,It,gt,X,_t),xt.unbindTexture()},this.copyTextureToTexture=function(E,k,Y=null,H=null,X=0,_t=0){let It,gt,At,Nt,$t,he,Lt,de,ze,Te=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(Y!==null)It=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Nt=Y.min.x,$t=Y.min.y,he=Y.isBox3?Y.min.z:0;else{let me=Math.pow(2,-X);It=Math.floor(Te.width*me),gt=Math.floor(Te.height*me),E.isDataArrayTexture?At=Te.depth:E.isData3DTexture?At=Math.floor(Te.depth*me):At=1,Nt=0,$t=0,he=0}H!==null?(Lt=H.x,de=H.y,ze=H.z):(Lt=0,de=0,ze=0);let be=lt.convert(k.format),tn=lt.convert(k.type),Dt;k.isData3DTexture?(qt.setTexture3D(k,0),Dt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qt.setTexture2DArray(k,0),Dt=G.TEXTURE_2D_ARRAY):(qt.setTexture2D(k,0),Dt=G.TEXTURE_2D),xt.activeTexture(G.TEXTURE0),xt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),xt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),xt.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let on=xt.getParameter(G.UNPACK_ROW_LENGTH),xe=xt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ui=xt.getParameter(G.UNPACK_SKIP_PIXELS),en=xt.getParameter(G.UNPACK_SKIP_ROWS),Ro=xt.getParameter(G.UNPACK_SKIP_IMAGES);xt.pixelStorei(G.UNPACK_ROW_LENGTH,Te.width),xt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Te.height),xt.pixelStorei(G.UNPACK_SKIP_PIXELS,Nt),xt.pixelStorei(G.UNPACK_SKIP_ROWS,$t),xt.pixelStorei(G.UNPACK_SKIP_IMAGES,he);let fi=E.isDataArrayTexture||E.isData3DTexture,Bi=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let me=Vt.get(E),je=Vt.get(k),Cn=Vt.get(me.__renderTarget),Ie=Vt.get(je.__renderTarget);xt.bindFramebuffer(G.READ_FRAMEBUFFER,Cn.__webglFramebuffer),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let $e=0;$e<At;$e++)fi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vt.get(E).__webglTexture,X,he+$e),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vt.get(k).__webglTexture,_t,ze+$e)),G.blitFramebuffer(Nt,$t,Nt+It,$t+gt,Lt,de,Lt+It,de+gt,G.DEPTH_BUFFER_BIT,G.NEAREST);xt.bindFramebuffer(G.READ_FRAMEBUFFER,null),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Vt.has(E)){let me=Vt.get(E),je=Vt.get(k);xt.bindFramebuffer(G.READ_FRAMEBUFFER,T),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,B);for(let Cn=0;Cn<At;Cn++)fi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,me.__webglTexture,X,he+Cn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,me.__webglTexture,X),Bi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.__webglTexture,_t,ze+Cn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,je.__webglTexture,_t),X!==0?G.blitFramebuffer(Nt,$t,Nt+It,$t+gt,Lt,de,Lt+It,de+gt,G.COLOR_BUFFER_BIT,G.NEAREST):Bi?G.copyTexSubImage3D(Dt,_t,Lt,de,ze+Cn,Nt,$t,It,gt):G.copyTexSubImage2D(Dt,_t,Lt,de,Nt,$t,It,gt);xt.bindFramebuffer(G.READ_FRAMEBUFFER,null),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Bi?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Dt,_t,Lt,de,ze,It,gt,At,be,tn,Te.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Dt,_t,Lt,de,ze,It,gt,At,be,Te.data):G.texSubImage3D(Dt,_t,Lt,de,ze,It,gt,At,be,tn,Te):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,_t,Lt,de,It,gt,be,tn,Te.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,_t,Lt,de,Te.width,Te.height,be,Te.data):G.texSubImage2D(G.TEXTURE_2D,_t,Lt,de,It,gt,be,tn,Te);xt.pixelStorei(G.UNPACK_ROW_LENGTH,on),xt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xe),xt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ui),xt.pixelStorei(G.UNPACK_SKIP_ROWS,en),xt.pixelStorei(G.UNPACK_SKIP_IMAGES,Ro),_t===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Dt),xt.unbindTexture()},this.initRenderTarget=function(E){Vt.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){V=0,O=0,$=null,xt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function ci(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Tf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<a[u].length;++y)d.push(a[u][y][f]);let m=Tf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Tf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Pe(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){let y=u.getComponent(f,m);o.setComponent(f+h,m,y)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}function Ul(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,a=0,o=Object.keys(n.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],f=t*.5,d=Math.log10(1/t),m=Math.pow(10,d),y=f*m;for(let p=0;p<r;p++){let _=i?i.getX(p):p,b="";for(let S=0,v=o.length;S<v;S++){let w=o[S],x=n.getAttribute(w),M=x.itemSize;for(let F=0;F<M;F++)b+=`${Math.trunc(x[h[F]](_)*m+y)},`}b in e?u.push(e[b]):(l.push(_),e[b]=a,u.push(a),a++)}let g=n.clone();for(let p in n.attributes)g.setAttribute(p,Cf(n.attributes[p],l,c));for(let p in n.morphAttributes)g.morphAttributes[p]=n.morphAttributes[p].map(_=>Cf(_,l,c));return g.setIndex(u),g}function Cf(n,t,e=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[t[c]*r+u];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&e.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var tt={plane:"#EE6455",sakura:"#FEA9C8",peacock:"#00A88A",cobalt:"#1F5BD8",cobaltDeep:"#1A43A8",cream:"#FFF3E2",paper:"#F7F1E4",lemon:"#F9C80E",orangey:"#F4A63A",mint:"#8ED8C2",ink:"#34345A",gold:"#E2B04A",navy:"#26305C",teal:"#0E8F78",sky:"#2C86E0",warm:"#FFC86A"},se=n=>new te(n);function j_(){let t=new Uint8Array(262144),e=12345;for(let s=0;s<256*256;s++){e=e*1664525+1013904223>>>0;let r=e>>>24;t[s*4]=r,t[s*4+1]=r*7+91&255,t[s*4+2]=0,t[s*4+3]=255}let i=new wi(t,256,256,dn);return i.wrapS=i.wrapT=yi,i.magFilter=Ge,i.minFilter=Ge,i.generateMipmaps=!1,i.needsUpdate=!0,i}var Ft={uTime:{value:0},uL:{value:new z(-.5,.8,.45).normalize()},uRes:{value:new ct(1080,1920)},uTint:{value:se("#C9B8EA")},uFogCol:{value:se("#FFE6EE")},uFogNear:{value:60},uFogFar:{value:420},uInk:{value:se(tt.ink)},uPaper:{value:se(tt.paper)},uNoiseT:{value:j_()},uPaintT:{value:null},uPaintBox:{value:new we(-64,40,1/128,-1/2048)},uPaintOn:{value:1},uNight:{value:0},uLitAll:{value:0},uG:{value:0}},Qe=`
uniform sampler2D uNoiseT;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoiseT,(i+f+.5)/256.).r; }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=.5; } return s; }
float fbm2(vec2 p){ return vnoise(p)*.64 + vnoise(p*2.03+vec2(17.1,9.7))*.36; }
`,ui=`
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
`,Ff=`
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
}`;function Ws(n={}){let t=Object.assign({},Ft,{uLit:{value:se(n.lit||"#ffffff")},uShade:{value:se(n.shade||"#000")},uDeep:{value:se(n.deep||"#000")},uHasShade:{value:n.shade?1:0},uRim:{value:n.rim??.32},uRimCol:{value:se(n.rimCol||"#FFF6E8")},uFog:{value:n.fog??1},uMottle:{value:n.mottle??.08},uSoft:{value:n.soft??0},uKeyCam:{value:n.keyCam??0},uNoPaint:{value:n.noPaint?1:0}});return new Ve({uniforms:t,vertexColors:!0,side:n.side||_n,transparent:!!n.transparent,vertexShader:Ff,fragmentShader:`
uniform vec2 uRes; uniform vec3 uL, uLit, uShade, uDeep, uTint, uRimCol, uFogCol, uInk, uPaper; uniform float uHasShade, uRim, uFog, uFogNear, uFogFar, uMottle, uTime, uSoft, uKeyCam, uNoPaint, uNight, uLitAll;
varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vE;
${Qe}${ui}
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
  if(vE>.5){ float th = fract(vE); float on = step(th, .62) + step(th, uLitAll); glow = clamp(on,0.,1.); col = mix(vC*.32, vC*(1.05+.12*sin(uTime*1.7+vWP.x*3.)), glow); }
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
}`})}function Ol(){return new Ve({uniforms:Object.assign({},Ft),side:He,vertexColors:!0,vertexShader:`uniform vec2 uRes; attribute float hw; varying vec3 vWP; varying vec3 vC; ${Qe}${ui}
void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP=wp.xyz; vC=color; vec3 wn = normalize(mat3(modelMatrix)*normal);
  float wk = uPaintOn>.5 ? mix(1.7, 1., paintMask(wp.xyz).x) : 1.;
  vec4 cp = projectionMatrix*viewMatrix*wp; vec4 cn = projectionMatrix*viewMatrix*vec4(wn,0.);
  vec2 d = normalize(cn.xy + 1e-5); cp.xy += d * hw * wk * cp.w * 2. * (uRes.y/1920.) / uRes; cp.z += .0004*cp.w; gl_Position = cp; }`,fragmentShader:`uniform vec3 uInk, uFogCol; uniform float uFogNear, uFogFar; varying vec3 vWP; varying vec3 vC; ${Qe}${ui}
void main(){ vec2 pm = paintMask(vWP); vec3 c = mix(uInk, vC, pm.x);
  c = mix(c, uFogCol, smoothstep(uFogNear, uFogFar, length(cameraPosition-vWP))); gl_FragColor=vec4(c,1.); }`})}function zl(n){let t=new Ve({uniforms:Object.assign({},Ft,{uTintS:{value:se(n)}}),transparent:!0,depthWrite:!1,vertexShader:`uniform vec3 uL; uniform float uG; varying vec3 vWP;
void main(){ vec4 wp = modelMatrix*vec4(position,1.); wp.xyz -= uL * (wp.y-uG)/max(uL.y,.05); wp.y = uG+.012; vWP=wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }`,fragmentShader:`uniform vec3 uTintS, uFogCol; uniform float uFogNear, uFogFar; varying vec3 vWP; ${Qe}${ui}
void main(){ vec2 pm = paintMask(vWP); float f = 1.-smoothstep(uFogNear, uFogFar, length(cameraPosition-vWP)); vec3 t = mix(vec3(1.), uTintS, pm.x*f); gl_FragColor = vec4(t,1.); }`});return t.blending=Ns,t.blendEquation=Ln,t.blendSrc=Bs,t.blendDst=Us,t.stencilWrite=!0,t.stencilRef=1,t.stencilFunc=Qr,t.stencilZPass=jr,t}var Q_=new si;function Z(n,t,e={}){let i=new Le(n,Q_);return i.userData.p={col:se(t),ink:e.ink?se(e.ink):se(t).multiplyScalar(.42),w:e.w||1.5,outline:e.outline!==!1,shadow:e.shadow!==!1,emis:e.emis||0},i}function Rf(n,t){let e=n.index?n.toNonIndexed():n.clone();for(let i of Object.keys(e.attributes))i!=="position"&&i!=="normal"&&!(t&&i==="color")&&e.deleteAttribute(i);return e.attributes.normal||e.computeVertexNormals(),e}function ty(n){let t=n.index?n.toNonIndexed():n.clone();for(let i of Object.keys(t.attributes))i!=="position"&&t.deleteAttribute(i);let e=Ul(t,.001);return e.computeVertexNormals(),e.toNonIndexed()}function Pf(n){let t=n.attributes.position.array,e=n.attributes.normal?n.attributes.normal.array:null,i=n.attributes.color?n.attributes.color.array:null,s=(r,a)=>{if(r)for(let o=0;o<r.length;o+=a*3)for(let l=0;l<a;l++){let c=o+a+l,u=o+2*a+l,h=r[c];r[c]=r[u],r[u]=h}};s(t,3),s(e,3),s(i,3)}var Hs=new ve,If=new ve,En=class{constructor(){this.body=[],this.hull=[],this.shadow=[]}addGroup(t,e){t.updateMatrixWorld(!0),e&&(e.updateMatrixWorld(!0),If.copy(e.matrixWorld).invert()),t.traverse(i=>{if(!i.isMesh||!i.userData.p)return;let s=i.userData.p;Hs.copy(i.matrixWorld),e&&Hs.premultiply(If);let r=Hs.determinant()<0,a=Rf(i.geometry,!0);a.applyMatrix4(Hs),r&&Pf(a);let o=a.attributes.position.count,l=new Float32Array(o*3),c=new Float32Array(o),u=a.attributes.color;for(let h=0;h<o;h++){let f=s.col.r,d=s.col.g,m=s.col.b;u&&(f*=u.getX(h),d*=u.getY(h),m*=u.getZ(h)),l[h*3]=f,l[h*3+1]=d,l[h*3+2]=m,c[h]=s.emis}if(a.setAttribute("color",new Pe(l,3)),a.setAttribute("emis",new Pe(c,1)),this.body.push(a),s.outline){let h=ty(i.geometry);h.applyMatrix4(Hs),r&&Pf(h);let f=h.attributes.position.count,d=new Float32Array(f*3),m=new Float32Array(f).fill(s.w);for(let y=0;y<f;y++)d[y*3]=s.ink.r,d[y*3+1]=s.ink.g,d[y*3+2]=s.ink.b;h.setAttribute("color",new Pe(d,3)),h.setAttribute("hw",new Pe(m,1)),this.hull.push(h)}if(s.shadow){let h=Rf(i.geometry,!1);h.applyMatrix4(Hs),h.deleteAttribute("normal"),this.shadow.push(h)}})}build(t,e={}){let i=new An;if(this.body.length){let s=new Le(ci(this.body),t.body);i.add(s),i.bodyMesh=s}if(this.hull.length){let s=new Le(ci(this.hull),t.hull);i.add(s),i.hullMesh=s}if(e.shadow&&this.shadow.length&&t.shadow){let s=new Le(ci(this.shadow),t.shadow);s.renderOrder=1,i.add(s),i.shadowMesh=s}return i.traverse(s=>{s.isMesh&&(s.geometry.computeBoundingSphere(),e.noCull&&(s.frustumCulled=!1))}),i}};function Sn(n){let t=n>>>0,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return e.get=()=>t,e.set=i=>{t=i},e}var ey=Ff.replace("attribute float emis;","attribute float emis; attribute float pal; varying float vPal;").replace("vE = emis;","vE = emis; vPal = pal;");function Lf(n){let t=i=>n.map(s=>se(s[i]||"#FFFAF2"));for(;n.length<8;)n.push(n[0]);let e=i=>new Ve({uniforms:Object.assign({},Ft,{uLitA:{value:t("lit")},uMidA:{value:t("mid")},uDeepA:{value:t("deep")},uRimA:{value:t("rim")},uFeather:{value:i},uFogAmt:{value:1}}),transparent:i===1,depthWrite:i!==1,side:_n,vertexShader:ey,fragmentShader:`
uniform vec3 uLitA[8], uMidA[8], uDeepA[8], uRimA[8]; varying float vPal;
uniform vec3 uL, uFogCol, uInk, uPaper; uniform float uFeather, uFogNear, uFogFar, uFogAmt, uTime, uNight; uniform vec2 uRes;
varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vE;
${Qe}${ui}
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
}`});return[e(0),e(1),e(2)]}function Ou(n,t){let e=new Le(n,t[0]);e.renderOrder=0;let i=new Le(n,t[1]);i.renderOrder=2;let s=new An;return s.add(e,i),n.computeBoundingSphere(),s}var Mn=7;function Df(){let n=Object.assign({},Ft,{uSA:{value:Array.from({length:Mn},()=>new te)},uHA:{value:new Array(Mn).fill(0)},uSB:{value:Array.from({length:Mn},()=>new te)},uHB:{value:new Array(Mn).fill(0)},uBlend:{value:0},uSoftA:{value:.3},uSoftB:{value:.3},uPencil:{value:0},uFwd:{value:new z(0,0,-1)}});return new Ve({uniforms:n,side:He,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 uSA[${Mn}], uSB[${Mn}]; uniform float uHA[${Mn}], uHB[${Mn}]; uniform float uBlend, uSoftA, uSoftB, uPencil, uTime; uniform vec3 uInk, uPaper, uFwd; varying vec3 vD; ${Qe}
vec3 pal(vec3 S[${Mn}], float H[${Mn}], float h, float soft){ vec3 c = S[0]; for(int i=1;i<${Mn};i++){ float w = .006 + (H[i]-H[i-1])*soft; c = mix(c, S[i], smoothstep(H[i]-w, H[i]+w, h)); } return c; }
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
  gl_FragColor = vec4(c,1.); }`})}function Nf(n,t,e="#FFFFFF",i=7){let s=new Ae,r=new Float32Array(n*3),a=new Float32Array(n),o=Sn(77);for(let u=0;u<n;u++)r[u*3]=(o()-.5)*t[0],r[u*3+1]=o()*t[1],r[u*3+2]=-o()*t[2],a[u]=o();s.setAttribute("position",new Pe(r,3)),s.setAttribute("r",new Pe(a,1));let l=new Ve({uniforms:Object.assign({},Ft,{uCol:{value:se(e)},uBox:{value:new z(...t)},uO:{value:new z},uSize:{value:i},uA:{value:1}}),transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime, uSize; uniform vec3 uBox, uO; uniform vec2 uRes; attribute float r; varying float vR;
void main(){ vR=r; vec3 p = position; p.y = mod(p.y - uTime*(.6+r*.7) - uO.y, uBox.y) + uO.y - uBox.y*.35; p.x += sin(uTime*.7 + r*30.)*.4; p.x = mod(p.x - uO.x + uBox.x*.5, uBox.x) + uO.x - uBox.x*.5; p.z = mod(p.z - uO.z, -uBox.z) + uO.z;
  vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uSize*(.5+r)*(uRes.y/1920.)*(18./max(-mv.z,1.)); gl_PointSize = clamp(gl_PointSize, 1.5, 36.); }`,fragmentShader:"uniform vec3 uCol; uniform float uA; varying float vR; void main(){ vec2 q = gl_PointCoord-.5; float d = length(q); float a = smoothstep(.5,.18,d); gl_FragColor = vec4(uCol, a*(.55+.4*vR)*uA); }"}),c=new Xi(s,l);return c.frustumCulled=!1,c.renderOrder=5,c}var Bl=class{constructor(t,e=40,i="#FFF6EA",s=tt.sakura,r=.12,a=.7,o=.55){this.n=e,this.pts=[],this.w0=r,this.w1=a;let l=new Ae;this.pos=new Float32Array(e*2*3),this.uv=new Float32Array(e*2*2),l.setAttribute("position",new Pe(this.pos,3)),l.setAttribute("uv",new Pe(this.uv,2));let c=[];for(let u=0;u<e-1;u++){let h=u*2;c.push(h,h+1,h+2,h+1,h+3,h+2)}l.setIndex(c),this.geo=l,this.mat=new Ve({uniforms:Object.assign({},Ft,{uC0:{value:se(i)},uC1:{value:se(s)},uA:{value:o}}),transparent:!0,depthWrite:!1,side:un,vertexShader:"varying vec2 vUv; varying vec3 vWP; void main(){ vUv=uv; vec4 wp=modelMatrix*vec4(position,1.); vWP=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform vec3 uC0, uC1; uniform float uA; varying vec2 vUv; varying vec3 vWP; ${Qe}
void main(){ float t = vUv.x; float n = fbm(vec2(t*9., vUv.y*3.) + vWP.xz*.3);
  float side = 1.-smoothstep(.15, .5+.08*n, abs(vUv.y-.5));
  float fib = fbm2(vec2(t*60., vUv.y*14.));                                  // \u7EB8\u7EA4\u7EF4
  float a = side * pow(1.-t, 1.4) * smoothstep(0., .06, t) * (.7+.5*n) * (.85+.3*fib) * uA * smoothstep(1.6, 4.5, length(cameraPosition-vWP));
  vec3 c = mix(uC0, uC1, smoothstep(.0,.8,t + (n-.5)*.4));
  gl_FragColor = vec4(c, a); }`}),this.mesh=new Le(l,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh),this.side=new z(1,0,0)}reset(){this.pts.length=0}push(t,e){for(this.pts.unshift(t.clone()),e&&this.side.copy(e);this.pts.length>this.n;)this.pts.pop();this.update()}update(){let t=this.n;for(let e=0;e<t;e++){let i=this.pts[Math.min(e,this.pts.length-1)];if(!i)continue;let s=e/(t-1),r=this.w0+(this.w1-this.w0)*Math.pow(s,.7);this.pos.set([i.x-this.side.x*r,i.y-this.side.y*r,i.z-this.side.z*r,i.x+this.side.x*r,i.y+this.side.y*r,i.z+this.side.z*r],e*6),this.uv.set([s,0,s,1],e*4)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0}};function zu(){let n=new Ae,t=[0,0,-1.1],e=[-.8,.21,.85],i=[.8,.21,.85],s=[0,0,.85],r=[0,-.3,.78],a=[...t,...e,...s,...t,...s,...i,...t,...s,...r,...t,...r,...s];n.setAttribute("position",new Jt(a,3)),n.computeVertexNormals();let o=[];for(let l=0;l<12;l++)o.push(1,1,l>=6?.93:1);return n.setAttribute("color",new Jt(o,3)),n.setAttribute("emis",new Jt(new Array(12).fill(0),1)),n}function Uf(n){let t=zu(),e=Ws({lit:tt.plane,side:un,shade:"#DC5E5C",deep:"#C95A63",rim:.3,rimCol:"#FFE2D6",fog:0,mottle:.04,soft:1,keyCam:1,noPaint:!0,transparent:!0}),i=new Le(t,e),s=new Le(new Wn(.018,.012,1.9).translate(0,.012,-.12),new si({color:"#F7A69B"}));i.add(s),i.scale.setScalar(.72),i.renderOrder=10;let r=zl(n||"#DDB295"),a=new Le(t,r);return a.renderOrder=1,a.frustumCulled=!1,{mesh:i,shadow:a,mat:e}}var kl=(n,t)=>new P.CapsuleGeometry(n,t,3,8);function ku(n={}){let t=new P.Group,e=n.skin||"#F6D2B8",i=n.shirt||tt.cobalt,s=n.pants||"#F3E6CC",r=n.hair||tt.navy,a="#2E3355",o=n.pose||"stand";n.wave&&o!=="sit"&&(o="stand");let l=Z(kl(.058,.12),i,{w:1.3});t.add(l);let c=new P.Group;t.add(c);let u=Z(new P.SphereGeometry(.058,12,9),e,{w:1.3});c.add(u);let h=Z(new P.SphereGeometry(.064,12,9,0,Math.PI*2,0,Math.PI*.55),r,{w:1.2});h.rotation.x=-.35,h.position.y=.012,c.add(h);let f=()=>{let b=Z(kl(.026,.14),s,{w:1.2}),S=Z(kl(.028,.03),a,{w:1.1});return S.position.y=-.09,b.add(S),b},d=()=>Z(kl(.02,.11),n.sleeve||i,{w:1.1}),m=f(),y=f(),g=d(),p=d();if(t.add(m,y,g,p),o==="stand"||o==="carry"?(m.position.set(-.032,.1,0),y.position.set(.032,.1,0),l.position.y=.29,c.position.y=.43,g.position.set(-.085,.29,0),p.position.set(.085,.29,0),g.rotation.z=-.12,p.rotation.z=.12,o==="carry"&&(g.rotation.x=-.6,p.rotation.x=-.6,g.position.z=-.04,p.position.z=-.04),n.wave&&(p.position.set(.1,.38,0),p.rotation.z=n.wave===1?2.35:2.95,n.both&&(g.position.set(-.1,.38,0),g.rotation.z=-(n.wave===1?2.95:2.35)))):o==="sit"?(l.position.y=.1,c.position.y=.24,m.rotation.x=Math.PI/2,y.rotation.x=Math.PI/2,m.position.set(-.032,.03,-.07),y.position.set(.032,.03,-.07),g.position.set(-.085,.1,-.01),p.position.set(.085,.1,-.01),g.rotation.set(-.4,0,-.2),p.rotation.set(-.4,0,.2),n.wave&&(p.position.set(.1,.19,0),p.rotation.set(0,0,n.wave===1?2.35:2.95))):o==="lie"?(t.rotation.x=-Math.PI/2,t.position.y=.08,m.position.set(-.032,.1,0),y.position.set(.032,.1,0),l.position.y=.29,c.position.y=.43,g.position.set(-.07,.4,.02),p.position.set(.07,.4,.02),g.rotation.z=-2.6,p.rotation.z=2.6):o==="crouch"&&(l.position.set(0,.16,-.03),l.rotation.x=-.5,c.position.set(0,.27,-.09),c.rotation.x=.5,m.position.set(-.04,.06,0),y.position.set(.04,.06,0),m.rotation.x=.9,y.rotation.x=.9,g.position.set(-.08,.15,-.08),p.position.set(.08,.15,-.08),g.rotation.x=-1.2,p.rotation.x=-1.2),n.look&&(c.rotation.x=-.45),n.hat){let b=Z(new P.CylinderGeometry(.095,.095,.012,16),n.hat,{w:1.1}),S=Z(new P.CylinderGeometry(.05,.058,.06,12),n.hat,{w:1.1});S.position.y=.035,b.add(S),b.position.set(0,.045,0),c.add(b)}if(n.beanie){let b=Z(new P.SphereGeometry(.066,12,8,0,Math.PI*2,0,Math.PI*.5),n.beanie,{w:1.1});b.position.y=.018,c.add(b);let S=Z(new P.SphereGeometry(.022,8,6),"#FFF6EA",{w:1});S.position.y=.085,c.add(S)}if(n.scarf){let b=Z(new P.TorusGeometry(.05,.016,6,14).rotateX(Math.PI/2),n.scarf,{w:1});b.position.set(0,-.065,0),c.add(b)}if(n.bag){let b=Z(new P.BoxGeometry(.09,.1,.05),n.bag,{w:1.1});b.position.set(0,l.position.y,.07),t.add(b)}let _=new P.Group;return _.add(t),_.scale.setScalar(n.s||1.3),_}function Gl(n={}){let t=new P.Group,e=n.main||tt.cobalt,i=n.cream||"#F6ECD6",s=n.accent||tt.orangey,r=n.ink||"#18306E",a=[],o=3.6;for(let d=0;d<=24;d++){let m=d/24,y=m*o,g=.42*Math.pow(Math.sin(Math.PI*Math.min(1,m*1.08+.02)),.55);m>.78&&(g*=1-(m-.78)*2.6),a.push(new P.Vector2(Math.max(.02,g),y-o*.55))}let l=new P.LatheGeometry(a,28).rotateX(Math.PI/2);{let d=l.attributes.position,m=new Float32Array(d.count*3),y=se(e),g=se(i),p=se(s);for(let _=0;_<d.count;_++){let b=d.getY(_),S=d.getZ(_),v=y;b<-.08&&(v=g),Math.abs(b+.02)<.045&&S>-1.6&&(v=se(s).lerp(g,.15)),S<-1.72&&(v=p),m.set([v.r,v.g,v.b],_*3)}l.setAttribute("color",new P.BufferAttribute(m,3))}t.add(Z(l,"#FFFFFF",{ink:r,w:1.7}));let c=Z(new P.SphereGeometry(.3,16,10).scale(.7,.55,1.4),"#B7E2EE",{ink:"#2A4A7A"});c.position.set(0,.3,-.55),t.add(c);let u=(d,m)=>{let y=new P.ExtrudeGeometry(d,{depth:m,bevelEnabled:!0,bevelThickness:m*.35,bevelSize:.025,bevelSegments:1,curveSegments:8});return y.rotateX(Math.PI/2),y.translate(0,m/2,0),y},h=(d,m,y,g,p,_=!0)=>{let b=new P.Group,S=d-.42,v=m+(y-m)*S/d,w=new P.Shape;w.moveTo(0,-m/2),w.lineTo(S,-v/2),w.lineTo(S,v/2),w.lineTo(0,m/2),w.closePath();let x=new P.Shape;if(x.moveTo(S,-v/2),x.lineTo(d-.22,-y/2),x.quadraticCurveTo(d+.06,0,d-.22,y/2),x.lineTo(S,v/2),x.closePath(),b.add(Z(u(w,g),i,{ink:"#7A6440",w:1.5})),b.add(Z(u(x,g*1.15),s,{ink:"#8A5A20",w:1.5})),_){let M=d*.44,F=d*.52,I=m+(y-m)*M/d,C=m+(y-m)*F/d,R=new P.Shape;R.moveTo(M,-I/2),R.lineTo(F,-C/2),R.lineTo(F,C/2),R.lineTo(M,I/2),R.closePath(),b.add(Z(u(R,g*1.12),e,{ink:r,w:1.2}))}return b.scale.x=p,b};for(let d of[-1,1]){let m=h(2.15,1.05,.62,.09,d);m.position.set(d*.2,-.02,-.2),t.add(m)}for(let d of[-1,1]){let m=h(.85,.55,.32,.06,d,!1);m.position.set(d*.05,.05,1.35),t.add(m)}{let d=h(.75,.7,.38,.06,1,!1);d.rotation.z=Math.PI/2,d.position.set(.03,.12,1.32),t.add(d)}for(let d of[-1,1]){let m=new P.LatheGeometry([0,.1,.16,.17,.15,.08,.02].map((_,b)=>new P.Vector2(_+.01,b*.16-.45)),16).rotateX(-Math.PI/2),y=Z(m,i,{ink:"#6A5A40"});y.position.set(d*1.05,-.12,-.35),t.add(y);let g=Z(new P.TorusGeometry(.15,.035,6,16),s,{ink:"#7A4A20"});g.position.set(d*1.05,-.12,-.78),t.add(g);let p=Z(new P.ConeGeometry(.07,.16,10).rotateX(-Math.PI/2),s,{ink:"#7A4A20"});p.position.set(d*1.05,-.12,-.88),t.add(p);for(let _=0;_<3;_++){let b=Z(new P.BoxGeometry(.055,.32,.015).translate(0,.16,0),i,{ink:"#6A5A40",w:1.1});b.position.set(d*1.05,-.12,-.86),b.rotation.z=_*Math.PI*2/3+d*.4,t.add(b)}}for(let d=0;d<3;d++){let m=Z(new P.BoxGeometry(.065,.42,.02).translate(0,.21,0),i,{ink:"#6A5A40",w:1.1});m.position.set(0,-.02,-2.02),m.rotation.z=d*Math.PI*2/3+.3,t.add(m)}if(!n.flying)for(let[d,m]of[[-.75,-.45],[.75,-.45],[0,1.25]]){let y=Z(new P.CylinderGeometry(.025,.025,.32,6),"#5A6080",{w:1});y.position.set(d,-.3,m),t.add(y);let g=Z(new P.CylinderGeometry(.09,.09,.06,12).rotateZ(Math.PI/2),tt.navy,{w:1});g.position.set(d,-.44,m),t.add(g)}t.position.y=.53;let f=new P.Group;return f.add(t),f}function Gu(n="#A9C0D3"){let t=new P.Group,e=Z(new P.BoxGeometry(.32,.2,.22).translate(0,.14,0),n,{ink:"#4A5D75"});t.add(e);let i=Z(new P.TorusGeometry(.06,.015,5,10,Math.PI),"#F3E6CC",{ink:"#6A5A40",w:1});i.position.y=.24,e.add(i);for(let s of[-.12,.12])for(let r of[-.08,.08]){let a=Z(new P.CylinderGeometry(.03,.03,.025,8).rotateZ(Math.PI/2),tt.navy,{w:.8});a.position.set(s,.035,r),e.add(a)}return t}function Of(n=tt.orangey){let t=new P.Group,e=Z(new P.BoxGeometry(.26,.2,.1).translate(0,.12,0),n,{w:1.1});t.add(e);let i=Z(new P.TorusGeometry(.04,.012,5,10,Math.PI),tt.navy,{w:.9});i.position.y=.22,e.add(i);let s=Z(new P.BoxGeometry(.27,.03,.105).translate(0,.12,0),"#F6ECD6",{w:.8,outline:!1});return t.add(s),t}function Vl(n=1,t={}){let e=new P.Group;if(!t.noPot){let o=Z(new P.CylinderGeometry(.16,.12,.18,12).translate(0,.09,0),"#F2E4C8",{ink:"#6A5A40"});e.add(o)}let i=t.night?"#1A6E5C":tt.teal,s=t.night?"#22846C":"#13A086";for(let o=0;o<3;o++){let l=Z(new P.ConeGeometry(.3-o*.07,.32,9).translate(0,.3+o*.17,0),o%2?s:i,{ink:"#0A4A40"});if(e.add(l),t.snow){let c=Z(new P.ConeGeometry(.2-o*.055,.14,9).translate(0,.43+o*.17,0),"#F4F6FF",{ink:"#8A94B8",w:1.1});e.add(c)}}let r=Sn(t.seed||5);for(let o=0;o<9;o++){let l=r()*6.28,c=.25+r()*.45,u=(.3-(c-.2)*.35)*.95,h=Z(new P.SphereGeometry(.025,6,5),o%3===0&&t.night?"#FFE3A0":tt.gold,{outline:!1,shadow:!1,emis:t.night?1.01:0});h.position.set(Math.cos(l)*u,c,Math.sin(l)*u),e.add(h)}let a=Z(new P.OctahedronGeometry(.06),tt.gold,{ink:"#8A6420",emis:t.night?1.01:0});return a.position.y=.88,e.add(a),e.scale.setScalar(n),e}function Vu(n=1,t=1){let e=new P.Group,i=Sn(t),s=Z(new P.CylinderGeometry(.06,.08,.4,6).translate(0,.2,0),"#6A4E3E",{ink:"#3A2A20"});e.add(s);for(let r=0;r<4;r++){let a=.62-r*.13,o=.35+r*.34;e.add(Z(new P.ConeGeometry(a,.55,8).translate(0,o+.27,0),r%2?"#2E9A74":"#238462",{ink:"#0C3E34"})),e.add(Z(new P.ConeGeometry(a*.78,.26,8).translate(0,o+.47,0),"#F2F5FF",{ink:"#8890B4",w:1.1}))}return e.scale.setScalar(n*(.85+i()*.3)),e}function Hu(){let n=new P.Group,t=[tt.mint,"#F6ECD6",tt.sakura,"#F6ECD6",tt.mint];for(let i=0;i<5;i++){let s=Z(new P.BoxGeometry(.09,.025,.55),t[i],{ink:"#3A6A5A",w:1});s.position.set(-.18+i*.09,.08,0),n.add(s)}let e=new P.Group;for(let i=0;i<5;i++){let s=Z(new P.BoxGeometry(.09,.025,.3),t[i],{ink:"#3A6A5A",w:1});s.position.set(-.18+i*.09,0,-.15),e.add(s)}return e.position.set(0,.1,-.27),e.rotation.x=.6,n.add(e),n}function zf(){let n=new P.Group;for(let i=0;i<4;i++)for(let s=0;s<4;s++){let r=Z(new P.BoxGeometry(.2,.012,.2),(i+s)%2?tt.sakura:"#FFF6EA",{outline:!1,shadow:!1});r.position.set(-.3+i*.2,.006,-.3+s*.2),n.add(r)}let t=Z(new P.CylinderGeometry(.11,.09,.12,10).translate(0,.06,0),"#E2B04A",{ink:"#7A5A20"});t.position.set(.18,0,.12),n.add(t);let e=Z(new P.TorusGeometry(.09,.012,5,12,Math.PI),"#B88A30",{ink:"#6A4A20",w:1});return e.position.set(.18,.12,.12),n.add(e),n}function kf(){let n=new P.Group;for(let r of[-1,1]){let a=Z(new P.CylinderGeometry(.012,.012,.7,5).translate(0,.35,0),"#B88A5A",{w:1});a.position.x=r*.1,a.rotation.z=r*-.12,n.add(a)}let t=Z(new P.CylinderGeometry(.012,.012,.7,5).translate(0,.35,0),"#B88A5A",{w:1});t.rotation.x=.3,t.position.z=.12,n.add(t);let e=Z(new P.BoxGeometry(.32,.26,.02),"#FFF8EC",{ink:"#8A7458",w:1.1});e.position.set(0,.5,-.02),e.rotation.x=-.1,n.add(e);let i=Z(new P.BoxGeometry(.14,.1,.022),tt.peacock,{outline:!1});i.position.set(-.04,.52,-.025),i.rotation.x=-.1,n.add(i);let s=Z(new P.BoxGeometry(.1,.08,.022),tt.sakura,{outline:!1});return s.position.set(.07,.47,-.026),s.rotation.x=-.1,n.add(s),n}function Wu(n=3.4){let t=new P.Group;t.add(Z(new P.CylinderGeometry(.05,.06,n,8).translate(0,n/2,0),"#F6ECD6",{ink:"#7A6440"}));let e=Z(new P.SphereGeometry(.1,10,8),tt.lemon,{ink:"#8A6420"});e.position.y=n+.05,t.add(e);let i=Z(new P.CylinderGeometry(.2,.24,.12,12).translate(0,.06,0),tt.cobalt,{ink:"#18306E"});return t.add(i),t}function Gf(n,t,e,i,s,r=.5){let a=new P.Group,o=[tt.sakura,tt.lemon,tt.mint,tt.cobalt,"#FFF6EA"],l=Math.max(4,Math.round(Math.hypot(e-n,i-t)/.45)),c=new P.BufferGeometry;c.setAttribute("position",new P.Float32BufferAttribute([-.14,0,0,.14,0,0,0,-.3,0,.14,0,0,-.14,0,0,0,-.3,0],3)),c.computeVertexNormals();let u=Math.atan2(i-t,e-n);for(let h=0;h<=l;h++){let f=h/l,d=n+(e-n)*f,m=t+(i-t)*f,y=s-Math.sin(Math.PI*f)*r;if(h<l){let g=Z(c,o[h%o.length],{w:1,ink:"#5A5A7A"});g.position.set(d+(e-n)/l*.5,y-Math.sin(Math.PI*(f+.5/l))*0,m+(i-t)/l*.5),g.rotation.y=-u,a.add(g)}}for(let h=0;h<l;h++){let f=h/l,d=(h+1)/l,m=new P.Vector3(n+(e-n)*f,s-Math.sin(Math.PI*f)*r,t+(i-t)*f),y=new P.Vector3(n+(e-n)*d,s-Math.sin(Math.PI*d)*r,t+(i-t)*d),g=m.distanceTo(y),p=Z(new P.CylinderGeometry(.012,.012,g,4),"#6A6A8A",{outline:!1,shadow:!0});p.position.copy(m).add(y).multiplyScalar(.5),p.quaternion.setFromUnitVectors(new P.Vector3(0,1,0),y.clone().sub(m).normalize()),a.add(p)}return a}function Xu(n,t=2.6){let e=new P.Group;e.add(Z(new P.CylinderGeometry(.045,.065,t,8).translate(0,t/2,0),n?"#2E3A66":"#2F4A8A",{ink:"#151C38"}));let i=Z(new P.CylinderGeometry(.03,.03,.4,6).rotateZ(Math.PI/2).translate(.18,t,0),n?"#2E3A66":"#2F4A8A",{ink:"#151C38"});e.add(i);let s=Z(new P.CylinderGeometry(.08,.14,.2,8).translate(.36,t-.12,0),n?"#FFD27A":"#FFF3D6",{ink:"#6A5020",emis:n?1.01:0});e.add(s);let r=Z(new P.ConeGeometry(.17,.12,8).translate(.36,t+.03,0),n?"#2E3A66":"#2F4A8A",{ink:"#151C38"});if(e.add(r),n){let a=Z(new P.ConeGeometry(.16,.06,8).translate(.36,t+.1,0),"#F2F5FF",{ink:"#8890B4",w:1});e.add(a)}return e}function Vf(){let n=new P.Group,t=Z(new P.SphereGeometry(.34,14,10).translate(0,.3,0),"#F4F6FF",{ink:"#8890B4"});n.add(t);let e=Z(new P.SphereGeometry(.24,14,10).translate(0,.72,0),"#F4F6FF",{ink:"#8890B4"});n.add(e);let i=Z(new P.SphereGeometry(.17,14,10).translate(0,1.03,0),"#F4F6FF",{ink:"#8890B4"});n.add(i);let s=Z(new P.ConeGeometry(.035,.16,8).rotateX(-Math.PI/2).translate(0,1.03,-.22),tt.orangey,{ink:"#8A5A20",w:1});n.add(s);let r=Z(new P.TorusGeometry(.17,.045,6,14).rotateX(Math.PI/2).translate(0,.88,0),tt.mint,{ink:"#2A6A5A",w:1});n.add(r);let a=Z(new P.CylinderGeometry(.12,.12,.16,10).translate(0,1.24,0),tt.navy,{ink:"#10142A"});n.add(a);let o=Z(new P.CylinderGeometry(.19,.19,.025,12).translate(0,1.165,0),tt.navy,{ink:"#10142A"});n.add(o);for(let l of[-1,1]){let c=Z(new P.CylinderGeometry(.015,.012,.4,4).rotateZ(l*1).translate(l*.36,.82,0),"#6A4E3E",{w:1});n.add(c)}return n}function Hf(){let n=new P.Group;n.add(Z(new P.CylinderGeometry(.16,.16,.7,12).translate(0,.35,0),tt.cobalt,{ink:"#18306E"}));let t=Z(new P.SphereGeometry(.16,12,8,0,Math.PI*2,0,Math.PI/2).translate(0,.7,0),tt.cobalt,{ink:"#18306E"});n.add(t);let e=Z(new P.BoxGeometry(.16,.025,.02).translate(0,.58,-.16),"#F6ECD6",{outline:!1});n.add(e);let i=Z(new P.SphereGeometry(.17,12,6,0,Math.PI*2,0,Math.PI/3).translate(0,.73,0),"#F2F5FF",{ink:"#8890B4",w:1});return n.add(i),n}var Bf=["#F1E3C8","#9CC3B2","#E9A9B8","#E7B65A","#6F8FDA","#B9D8E8","#F3D2A6"];function Wf(n,t={}){let e=new P.Group,i=t.w||2+n()*1.6,s=t.d||2+n()*1.4,r=t.h||1.6+n()*1.8,a=.8+n()*.5,o=Bf[Math.floor(n()*Bf.length)];e.add(Z(new P.BoxGeometry(i,r,s).translate(0,r/2,0),o,{w:1.6}));let l=new P.Shape;l.moveTo(-i/2-.18,0),l.lineTo(0,a),l.lineTo(i/2+.18,0),l.closePath();let c=new P.ExtrudeGeometry(l,{depth:s+.3,bevelEnabled:!1});c.translate(0,r,-(s+.3)/2);let u=["#2F4F9E","#2C6E78","#3D4C96"][Math.floor(n()*3)];e.add(Z(c,u,{ink:"#141A34",w:1.6}));let h=new P.Shape;h.moveTo(-i/2-.26,-.02),h.lineTo(0,a+.1),h.lineTo(i/2+.26,-.02),h.lineTo(i/2+.1,-.02+.1),h.lineTo(0,a-.02),h.lineTo(-i/2-.1,.08),h.closePath();let f=new P.ExtrudeGeometry(h,{depth:s+.4,bevelEnabled:!1});f.translate(0,r+.04,-(s+.4)/2),e.add(Z(f,"#F2F5FF",{ink:"#8890B4",w:1.3}));let d="#FFC86A",m=Math.max(1,Math.floor(r/1));for(let y of[-1,1])for(let g=0;g<m;g++){let p=Math.max(1,Math.floor(s/1));for(let _=0;_<p;_++){if(n()<.15)continue;let b=-s/2+(_+.5)*s/p,S=.55+g*(r-.3)/m,v=1+n()*.98,w=Z(new P.BoxGeometry(.05,.36,.26),d,{outline:!1,shadow:!1,emis:v});w.position.set(y*(i/2+.01),S,b),w.userData.win=v-1,w.userData.nx=y,e.add(w);let x=Z(new P.BoxGeometry(.04,.44,.34),"#F6ECD6",{ink:"#6A5A40",w:1});x.position.set(y*(i/2+.002),S,b),e.add(x)}}for(let y of[-1,1])for(let g=0;g<m;g++){let p=Math.max(1,Math.floor(i/1));for(let _=0;_<p;_++){if(n()<.2)continue;let b=-i/2+(_+.5)*i/p,S=.55+g*(r-.3)/m,v=1+n()*.98,w=Z(new P.BoxGeometry(.26,.36,.05),d,{outline:!1,shadow:!1,emis:v});w.position.set(b,S,y*(s/2+.01)),w.userData.win=v-1,w.userData.nz=y,e.add(w);let x=Z(new P.BoxGeometry(.34,.44,.04),"#F6ECD6",{ink:"#6A5A40",w:1});x.position.set(b,S,y*(s/2+.002)),e.add(x)}}if(n()<.75){let y=(n()-.5)*i*.5,g=.7,p=Z(new P.BoxGeometry(.28,g,.28).translate(y,r+a*(1-Math.abs(y)/(i/2+.18))+g*.2,(n()-.5)*s*.4),"#9A7660",{ink:"#3A2A20"});e.add(p),e.userData.chim=1}return e.userData.size={w:i,d:s,h:r+a},e}function Xf(){let n=new P.Group;n.add(Z(new P.BoxGeometry(3,7,3).translate(0,3.5,0),"#F1E3C8",{w:2})),n.add(Z(new P.BoxGeometry(3.3,.3,3.3).translate(0,7.15,0),"#9CC3B2",{w:1.6})),n.add(Z(new P.BoxGeometry(2.6,2.4,2.6).translate(0,8.5,0),"#E7B65A",{w:1.8}));for(let[r,a,o]of[[0,1.52,0],[0,-1.52,Math.PI],[1.52,0,Math.PI/2],[-1.52,0,-Math.PI/2]]){let l=Z(new P.CircleGeometry(.95,28),"#FFF2C8",{outline:!1,shadow:!1,emis:1.2});l.position.set(r,5.2,a),l.rotation.y=o,n.add(l);let c=Z(new P.TorusGeometry(.98,.07,6,28),tt.navy,{outline:!1});c.position.set(r*1.005,5.2,a*1.005),c.rotation.y=o,n.add(c);let u=Z(new P.BoxGeometry(.07,.55,.02).translate(0,.25,0),tt.navy,{outline:!1});u.position.set(r*1.01,5.2,a*1.01),u.rotation.y=o,n.add(u);let h=Z(new P.BoxGeometry(.05,.8,.02).translate(0,.38,0),tt.navy,{outline:!1});h.position.set(r*1.012,5.2,a*1.012),h.rotation.set(0,o,.02),n.add(h);let f=Z(new P.BoxGeometry(1.1,1.4,.05),"#2A3466",{outline:!1});f.position.set(r*.87,8.4,a*.87),f.rotation.y=o,n.add(f)}let t=Z(new P.CylinderGeometry(.25,.55,.8,14).translate(0,8.3,0),tt.gold,{ink:"#7A5A20",emis:0});n.add(t);let e=Z(new P.ConeGeometry(2.2,3.6,4).rotateY(Math.PI/4).translate(0,11.5,0),"#3A4A7A",{ink:"#141A34",w:1.8});n.add(e);let i=Z(new P.ConeGeometry(1.6,2.2,4).rotateY(Math.PI/4).translate(0,12.2,0),"#F2F5FF",{ink:"#8890B4",w:1.4});n.add(i);let s=Z(new P.OctahedronGeometry(.45).scale(1,1.3,.4),tt.gold,{ink:"#8A6420",emis:1.2});s.position.y=13.9,n.add(s);for(let r=0;r<3;r++)for(let a of[-1,1]){let o=Z(new P.BoxGeometry(.05,.5,.34),"#FFC86A",{outline:!1,emis:1+r*.3+.05});o.position.set(a*1.51,1.2+r*1.3,0),n.add(o)}return n}function qf(n="#1C2A78"){let t=new P.Group,e=[];for(let o=0;o<=22;o++){let l=o/22,c=1*Math.pow(Math.sin(Math.PI*Math.min(1,l*.95+.03)),.7)*(1-l*.55);e.push(new P.Vector2(Math.max(.03,c),l*9-4))}let i=new P.LatheGeometry(e,18).rotateX(Math.PI/2);i.scale(1,.72,1),t.add(Z(i,n,{ink:"#0E1440",w:1.6}));let s=new P.Shape;s.moveTo(0,0),s.quadraticCurveTo(1.2,.5,2,1.1),s.quadraticCurveTo(1.4,.2,0,-.15),s.quadraticCurveTo(-1.4,.2,-2,1.1),s.quadraticCurveTo(-1.2,.5,0,0);let r=new P.ExtrudeGeometry(s,{depth:.1,bevelEnabled:!1});r.rotateX(Math.PI/2),r.translate(0,.05,4.9),t.add(Z(r,n,{ink:"#0E1440",w:1.4}));for(let o of[-1,1]){let l=new P.Shape;l.moveTo(0,0),l.quadraticCurveTo(.9,.3,1.9,1.2),l.quadraticCurveTo(.8,.7,0,.7);let c=new P.ExtrudeGeometry(l,{depth:.08,bevelEnabled:!1});c.rotateX(Math.PI/2);let u=Z(c,n,{ink:"#0E1440",w:1.3});u.scale.x=o,u.position.set(o*.7,-.45,-1.6),u.rotation.z=o*-.35,t.add(u)}let a=Z(new P.SphereGeometry(1,14,8).scale(.62,.3,3.2).translate(0,-.48,-.8),"#3A4FA8",{outline:!1});return t.add(a),t}function Yf(n=1){let t=new P.Group;t.add(Z(new P.BoxGeometry(.42,.03,.28),"#FFF8EC",{ink:"#8A7458",w:1.3}));let e=new P.BufferGeometry;e.setAttribute("position",new P.Float32BufferAttribute([-.21,.017,-.14,.21,.017,-.14,0,.017,.03],3)),e.computeVertexNormals(),t.add(Z(e,"#F1E6D2",{outline:!1}));let i=Z(new P.CylinderGeometry(.04,.04,.014,10).translate(0,.022,.02),tt.gold,{outline:!1,emis:0});return t.add(i),t.scale.setScalar(n),t}function Zf(n){let t=new P.Group,e=[[tt.sakura,"#FFF6EA"],[tt.mint,"#FFF6EA"],[tt.lemon,"#FFF6EA"],[tt.cobalt,"#FFF6EA"]][Math.floor(n()*4)];t.add(Z(new P.CylinderGeometry(.03,.03,1.7,6).translate(0,.85,0),"#F6ECD6",{ink:"#7A6440",w:1}));let i=8;for(let r=0;r<i;r++){let a=Z(new P.ConeGeometry(1.15,.38,2,1,!0,r*Math.PI*2/i,Math.PI*2/i).translate(0,1.82,0),e[r%2],{ink:"#5A5A7A",w:1.1});t.add(a)}let s=Z(new P.SphereGeometry(.05,6,5).translate(0,2.03,0),tt.gold,{outline:!1});return t.add(s),t.rotation.set((n()-.5)*.2,n()*6,(n()-.5)*.2),t.scale.setScalar(1.2+n()*.3),t}function $f(n){let t=new P.Group;t.add(Z(new P.CylinderGeometry(.32,.26,.36,12).translate(0,.18,0),"#F2E4C8",{ink:"#6A5A40"}));for(let e=0;e<4;e++){let i=Z(new P.SphereGeometry(.22+n()*.08,10,8).translate((n()-.5)*.25,.46+n()*.1,(n()-.5)*.25),e%2?"#13A086":tt.teal,{ink:"#0A4A40",w:1.1});t.add(i)}if(n()<.6)for(let e=0;e<4;e++){let i=Z(new P.SphereGeometry(.05,6,5).translate((n()-.5)*.4,.62+n()*.1,(n()-.5)*.4),tt.sakura,{outline:!1});t.add(i)}return t.scale.setScalar(1.3),t}function Jf(){let n=new P.Group;return n.add(Z(new P.CylinderGeometry(1.6,1.7,.4,24).translate(0,.2,0),"#F2E4C8",{ink:"#6A5A40",w:1.6})),n.add(Z(new P.CylinderGeometry(1.38,1.38,.06,24).translate(0,.38,0),"#3C7CE6",{outline:!1,shadow:!1})),n.add(Z(new P.CylinderGeometry(.18,.26,.9,12).translate(0,.6,0),"#F2E4C8",{ink:"#6A5A40"})),n.add(Z(new P.SphereGeometry(.42,14,10).scale(1,.45,1).translate(0,1.08,0),"#F2E4C8",{ink:"#6A5A40"})),n.add(Z(new P.SphereGeometry(.3,12,8).scale(1,.9,1).translate(0,1.3,0),"#B8E6F5",{ink:"#3A6A8A",w:1})),n}var Xe=[{k:"paper",name:"\u8FD8\u6CA1\u753B\u5B8C\u7684\u5929\u7A7A",d0:0,d1:300},{k:"pink",name:"\u7C89\u8272\u4E91\u6D77",d0:360,d1:690},{k:"plaza",name:"\u9EC4\u74F7\u7816\u5E7F\u573A",d0:760,d1:1060},{k:"whale",name:"\u9CB8\u9C7C\u6E38\u8FC7\u7684\u5929\u7A7A",d0:1130,d1:1460},{k:"town",name:"\u96EA\u591C\u5C0F\u9547",d0:1530,d1:1870}],qu=1870,Ri=1912,Wl=[{L:[.5,.8,-.4],tint:"#D8CFEA",fog:"#F7F1E4",fn:40,ff:330,night:0,top:0,spd:1,y:[1.2,7.4],snow:0,pencil:1,sky:[[-1,"#F2ECDD"],[0,"#F7F1E4"],[.12,"#F8F3E8"],[.3,"#F6F0E4"],[.55,"#F3ECDE"],[.8,"#F1E9DA"],[1,"#EFE6D6"]],soft:.5},{L:[.62,.5,-.6],tint:"#D9C4EC",fog:"#FFE0EB",fn:50,ff:380,night:0,top:0,spd:1,y:[1.2,7.4],snow:.25,pencil:0,sky:[[-.3,"#FFE0EB"],[.02,"#FFE0EB"],[.05,"#6FD0BC"],[.085,"#00A88A"],[.14,"#0F9BA6"],[.26,"#1A86CE"],[.5,"#1F5BD8"]],soft:.45},{L:[.48,.78,-.4],tint:"#E8C2B0",fog:"#FFF3DA",fn:60,ff:300,night:0,top:1,spd:.82,y:[1,5],snow:.35,pencil:0,sky:[[-1,"#BFE6F2"],[0,"#A6DCEF"],[.08,"#6CBDEA"],[.2,"#2C86E0"],[.4,"#2468DC"],[.7,"#1F5BD8"],[1,"#1A4CC0"]],soft:.4},{L:[.45,.55,-.7],tint:"#BCB2EA",fog:"#FFCADF",fn:50,ff:360,night:0,top:0,spd:1,y:[1.2,7.4],snow:.3,pencil:0,sky:[[-.3,"#FFD3E4"],[0,"#FFC4DA"],[.06,"#F59AC2"],[.15,"#8478D8"],[.27,"#3158D2"],[.5,"#1D3FB0"],[1,"#132A7A"]],soft:.5},{L:[-.45,.7,-.55],tint:"#6A8CE6",fog:"#2A4C9E",fn:30,ff:200,night:1,top:0,spd:1,y:[1,6.5],snow:1,pencil:0,sky:[[-.3,"#2D55B4"],[0,"#3A66C8"],[.05,"#2A52B0"],[.15,"#1F429C"],[.35,"#183588"],[.6,"#132B72"],[1,"#0E205A"]],soft:.6}],so=[0,.22,.2,.22,.4];function Yu(n){for(let t=0;t<Xe.length;t++){if(n<Xe[t].d1||t===Xe.length-1)return{a:t,b:t,t:0};if(n<Xe[t+1].d0){let e=(n-Xe[t].d1)/(Xe[t+1].d0-Xe[t].d1);return{a:t,b:t+1,t:e*e*(3-2*e)}}}return{a:0,b:0,t:0}}function Zu(n){let t=Yu(n);return t.t<.5?t.a:t.b}var Ct=n=>-n,Xs=60;function ny(){return new P.ShaderMaterial({uniforms:Object.assign({},Ft),vertexShader:"varying vec3 vWP; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform vec3 uFogCol, uInk, uPaper; uniform float uFogNear, uFogFar, uNight; varying vec3 vWP; ${Qe}${ui}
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
  gl_FragColor = vec4(c,1.); }`})}function iy(){return new P.ShaderMaterial({uniforms:Object.assign({},Ft,{uLemon:{value:se("#F8C318")},uLemon2:{value:se("#FFDB55")},uCob:{value:se("#2563D6")},uCob2:{value:se("#3C7CE6")},uGrout:{value:se("#F4E6C4")},uWash:{value:se("#5FC2A2")},uWalk:{value:se("#F3E3BF")},uLine:{value:se("#B8875A")}}),vertexShader:"varying vec3 vWP; varying vec3 vN; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP = wp.xyz; vN = normal; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`
uniform vec3 uLemon, uLemon2, uCob, uCob2, uGrout, uWash, uWalk, uLine, uInk, uPaper, uFogCol; uniform float uFogNear, uFogFar;
varying vec3 vWP; varying vec3 vN; ${Qe}${ui}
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
}`})}function sy(){return new P.ShaderMaterial({uniforms:Object.assign({},Ft,{uLamp:{value:Array.from({length:1},()=>new P.Vector4)}}),vertexShader:"varying vec3 vWP; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWP = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform vec3 uFogCol, uInk, uPaper, uL; uniform float uFogNear, uFogFar, uNight, uLitAll, uTime; varying vec3 vWP; ${Qe}${ui}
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
  gl_FragColor = vec4(c,1.); }`})}function ry(n,t,e){let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)}function Kf(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),a=n-i,o=t-s,l=e-r,c=y=>y*y*(3-2*y),u=c(a),h=c(o),f=c(l),d=(y,g,p)=>y+(g-y)*p,m=(y,g,p)=>ry(i+y,s+g,r+p);return d(d(d(m(0,0,0),m(1,0,0),u),d(m(0,1,0),m(1,1,0),u),h),d(d(m(0,0,1),m(1,0,1),u),d(m(0,1,1),m(1,1,1),u),h),f)}var Hl={};function ep(n,t){let e=n;if(!Hl[e]){Hl[e]=[];for(let i=0;i<16;i++){let s=new P.IcosahedronGeometry(1,n);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=Ul(s,1e-4);let r=s.attributes.position,a=i*13.7+3;for(let o=0;o<r.count;o++){let l=r.getX(o),c=r.getY(o),u=r.getZ(o),h=1+.13*(Kf(l*1.2+a,c*1.2,u*1.2)-.5)*2+.04*(Kf(l*3+a,c*3,u*3)-.5)*2;r.setXYZ(o,l*h,c*h,u*h)}Hl[e].push(s)}}return Hl[e][t%16]}function jf(n,t,e,i,s=3){let r=n.get(),a=Qf(n,t,e,i,s),o=n.get();return n.set(r),a.userData.lo=Qf(n,t,e,i,s-1),n.set(o),a}function Qf(n,t,e,i,s){let r=[];for(let l=0;l<26;l++){let c=Math.pow(n(),.85),u=-3.2+c*i,h=(1.65-c*.7)*(.75+n()*.4),f=(1-c*.5)*.75,d=n()*6.28,m=Math.sqrt(n())*f,y=ep(s,Math.floor(n()*16)).clone(),g=y.attributes.position;for(let p=0;p<g.count;p++)g.setXYZ(p,g.getX(p)*h+t+Math.cos(d)*m,g.getY(p)*h*.9+u,g.getZ(p)*h+e+Math.sin(d)*m);r.push(y)}let o=ci(r);return o.computeVertexNormals(),o}function We(n,t){let e=t.det??3,i=n.get(),s=tp(n,t),r=n.get();return n.set(i),s.userData.lo=tp(n,Object.assign({},t,{det:Math.max(1,e-1)})),n.set(r),s}function tp(n,t){let e=[],i=t.base,s=t.det??3;for(let a=0;a<t.n;a++){let o=t.n>1?a/(t.n-1):.5,l=t.r0+(t.r1-t.r0)*n(),c,u,h;if(t.tower){let _=Math.pow(o,1.3);c=(n()-.5)*t.w*(1-_*.5),h=(n()-.5)*t.d*(1-_*.45),u=i+_*t.h+l*.2}else{c=(n()-.5)*t.w,h=(n()-.5)*t.d;let _=1-Math.min(1,Math.hypot(c/(t.w*.5),h/(t.d*.5)));u=i+l*(.15+.45*_)+_*(t.h||0)}let f=ep(s,Math.floor(n()*16)).clone(),d=t.squash||.82,m=n()*6.28,y=Math.cos(m),g=Math.sin(m),p=f.attributes.position;for(let _=0;_<p.count;_++){let b=p.getX(_)*l,S=p.getY(_)*l*d,v=p.getZ(_)*l,w=b*y-v*g,x=b*g+v*y,M=S+u;M<i&&(M=i-(i-M)*.18),p.setXYZ(_,w+c+t.x,M+t.y,x+h+t.z)}e.push(f)}let r=ci(e);return r.computeVertexNormals(),r}function np(n){let t={obst:[],trav:[],pick:[],deco:[],anim:[],snowmen:[],glows:[],lamps:[]},e={body:Ws({}),hull:Ol(),shPlaza:zl("#DDB295"),shTown:zl("#9AA6D8")};t.MAT=e;let i=new Map,s=(v,w,x)=>{let M=v+":"+Math.floor(w/Xs)+(x?":s":"");return i.has(M)||i.set(M,{b:new En,shadow:x}),i.get(M).b},r=(v,w,x="m",M=null)=>{s(x,w,M).addGroup(v)},a=new Map,o={paper:{lit:"#FFF4F7",mid:"#FFD6E4",deep:"#F4B3CB",rim:"#FFFFFF"},paperB:{lit:"#FFFBF0",mid:"#CFF0E6",deep:"#9ED9C8",rim:"#FFFFFF"},pink:{lit:"#FFE9F1",mid:"#FEB2CE",deep:"#F08DBA",rim:"#FFF8F0"},cream:{lit:"#FFF6EE",mid:"#FFD3E2",deep:"#F6A9C9",rim:"#FFFFFF"},far:{lit:"#FFF0F5",mid:"#FFCADD",deep:"#F8B0CD",rim:"#FFFFFF"},whale:{lit:"#FFE6F0",mid:"#F8B6D3",deep:"#CDA2DE",rim:"#FFF4FA"},whaleFar:{lit:"#FFD8E8",mid:"#E9A6D0",deep:"#A98AD6",rim:"#FFF4FA"},night:{lit:"#C4D2F6",mid:"#7E9AE4",deep:"#4D69C8",rim:"#EAF0FF"}},l=Object.keys(o),c=Lf(l.map(v=>o[v]));t.CM=o;let u=(v,w)=>(v.setAttribute("pal",new P.BufferAttribute(new Float32Array(v.attributes.position.count).fill(w),1)),v),h=(v,w,x)=>{w.computeBoundingBox();let M=w.boundingBox,F=Math.min(Math.abs(M.min.x),Math.abs(M.max.x))>40&&M.min.x*M.max.x>0,I=l.indexOf(v),C=F?"F"+Math.floor(x/150):"N"+Math.floor(x/Xs);a.has(C)||a.set(C,{far:F,c:F?null:Math.floor(x/Xs),hi:[],lo:[]});let R=a.get(C),N=w.userData.lo||w;F||R.hi.push(u(w,I)),R.lo.push(u(N,I))},f=new P.Raycaster,d=(v,w,x)=>{let M=new P.Mesh(v);v.computeBoundingSphere(),v.computeBoundingBox(),f.set(new P.Vector3(w,80,x),new P.Vector3(0,-1,0));let F=f.intersectObject(M)[0];return F?F.point.y:v.boundingBox.max.y},m=new P.Mesh(new P.SphereGeometry(150,40,20),Df());m.renderOrder=-10,m.frustumCulled=!1,n.add(m),t.sky=m;let y=new P.Mesh(new P.PlaneGeometry(1600,2e3).rotateX(-Math.PI/2),ny());y.position.set(0,-3.2,-760),n.add(y),t.floor=y;let g=new P.Mesh(new P.BoxGeometry(150,1.4,350).translate(0,-.7,0),iy());g.position.set(0,0,Ct(912)),n.add(g),t.plaza=g;let p=new P.Mesh(new P.PlaneGeometry(320,520).rotateX(-Math.PI/2),sy());p.position.set(0,0,Ct(1760)),n.add(p),t.snowG=p;{let w=new P.BufferGeometry,x=new Float32Array(900*3),M=new Float32Array(900),F=Sn(9);for(let T=0;T<900;T++){let B=F()*6.28,V=.06+Math.pow(F(),.7)*1.4,O=800;x.set([Math.cos(B)*Math.cos(V)*O,Math.sin(V)*O,Math.sin(B)*Math.cos(V)*O],T*3),M[T]=F()}w.setAttribute("position",new P.BufferAttribute(x,3)),w.setAttribute("r",new P.BufferAttribute(M,1));let I=new P.ShaderMaterial({uniforms:Object.assign({},Ft),transparent:!0,depthWrite:!1,vertexShader:"uniform float uTime; uniform vec2 uRes; attribute float r; varying float vA; void main(){ vA = .55+.45*sin(uTime*(1.+r*2.)+r*40.); vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_Position.z = gl_Position.w*.9999; gl_PointSize = (1.5+r*r*3.5)*(uRes.y/1920.)*1.6; }",fragmentShader:"uniform float uNight; varying float vA; void main(){ float d = length(gl_PointCoord-.5); float a = smoothstep(.5,.0,d); gl_FragColor = vec4(1.,.95,.82, a*vA*uNight); }"}),C=new P.Points(w,I);C.frustumCulled=!1,C.renderOrder=-9,n.add(C),t.stars=C;let R=new P.ShaderMaterial({uniforms:Object.assign({},Ft),transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); p.z = p.w*.9998; gl_Position = p; }",fragmentShader:`uniform float uNight; varying vec2 vUv; ${Qe} void main(){ vec2 q = vUv-.5; float d = length(q); float disc = smoothstep(.2,.19,d); float cres = smoothstep(.2,.19,length(q-vec2(.07,.05)));
        float halo = exp(-d*d*28.)*.45; vec3 c = vec3(1.,.95,.8)*(1.-.06*fbm2(vUv*9.)); float a = (disc*(1.-cres*.0) + halo)*uNight; gl_FragColor = vec4(c, a); }`}),N=new P.Mesh(new P.PlaneGeometry(150,150),R);N.renderOrder=-8,N.frustumCulled=!1,n.add(N),t.moon=N}let _=e;function b(v,w,x,M,F,I={}){let C=new P.Group;C.position.set(w,x,Ct(M)),C.rotation.y=F.ry??0;let R=O=>{let $=new En,q=ku(Object.assign({},F,O));return $.addGroup(q),$.build({body:_.body,hull:_.hull,shadow:I.shadow?v===4?e.shTown:e.shPlaza:null},{shadow:!!I.shadow})},N=R({}),T=R({wave:1,look:1}),B=R({wave:2,look:1});T.visible=B.visible=!1,C.add(N,T,B),n.add(C);let V={seg:v,x:w,y:x,d:M,root:C,idle:N,w1:T,w2:B,done:0,t:0,line:I.line||"",parent:I.parent||null,local:new P.Vector3(w,x,Ct(M))};return I.parent&&(I.parent.add(C),C.position.copy(I.localPos)),t.trav.push(V),V}let S=(v,w,x)=>{t.pick.push({x:v,y:w,d:x,got:0})};{let v=Sn(101),w=1;for(let M=46;M<292;M+=21+v()*9){w=-w;let F=w*(1+v()*4.2),I=jf(v,F,Ct(M),12.5);if(h(v()<.72?"paper":"paperB",I,M),t.obst.push({t:"cyl",x:F,d:M,r:1.45,y0:-9,y1:9.5}),v()<.45){let C=2+v()*4,R=-w*(1.5+v()*3.5),N=M+10,T=We(v,{n:4,w:1.6,d:1.6,r0:.7,r1:1,base:C-.7,h:.3,x:R,y:0,z:Ct(N),det:3});h("paper",T,N),t.obst.push({t:"sph",x:R,y:C-.1,d:N,r:1.15})}}for(let M=0;M<70;M++){let F=-30+v()*360,I=v()<.5?-1:1,C=I*(10+Math.pow(v(),1.3)*60),R=5+v()*9,N=-3+v()*9-Math.abs(C)*.02;h(v()<.6?"paper":"paperB",We(v,{n:4+(v()*3|0),w:R,d:R*.8,r0:R*.25,r1:R*.42,base:N-1,h:.5+v(),x:C,y:0,z:Ct(F),det:2}),F)}for(let M=0;M<46;M++){let F=-20+v()*360,I=(v()-.5)*70,C=6+v()*8;h("paper",We(v,{n:5,w:C,d:C*.7,r0:C*.25,r1:C*.4,base:-5,h:.4,x:I,y:0,z:Ct(F),det:2}),F)}for(let[M,F,I]of[[-46,120,38],[64,230,46],[-80,320,56]])h("paperB",We(v,{tower:!0,n:26,w:22,d:18,h:I,r0:4,r1:7,base:-4,squash:.95,x:M,y:0,z:Ct(F),det:2}),F);let x=[[4.6,78,{pose:"sit",shirt:tt.cobalt,pants:"#F3E6CC",hair:tt.navy,scarf:tt.gold,ry:-.6},"\u7ED9\u4E91\u4E0A\u7684\u90AE\u5DEE\uFF1A\u8F9B\u82E6\u5566"],[-5,136,{pose:"stand",shirt:tt.mint,pants:tt.cobaltDeep,hair:"#5A3A2A",hat:tt.lemon,bag:tt.orangey,ry:.7},"\u7ED9\u80CC\u5305\u5BA2\uFF1A\u524D\u9762\u6709\u597D\u5929\u6C14"],[5.2,196,{pose:"sit",shirt:"#F3E6CC",pants:tt.navy,hair:"#2A2440",beanie:tt.sakura,ry:-.5},"\u7ED9\u770B\u4E91\u7684\u4EBA\uFF1A\u5723\u8BDE\u5FEB\u4E50"],[-4.4,258,{pose:"stand",shirt:tt.sakura,pants:tt.navy,hair:"#3A2A20",scarf:tt.mint,ry:.5},"\u7ED9\u7B49\u4FE1\u7684\u4EBA\uFF1A\u4FE1\u5230\u5566"]];for(let[M,F,I,C]of x){let R=We(v,{n:4,w:2.2,d:1.8,r0:.7,r1:.95,base:0,h:.2,squash:.55,x:M,y:.3,z:Ct(F),det:3});h("paper",R,F);let N=d(R,M,Ct(F))-.06;b(0,M,N,F,Object.assign({s:2.1},I),{line:C});let T=Of(I.bag||tt.orangey);T.position.set(M+.35,N,Ct(F)+.1),T.rotation.y=.4,r(T,F)}S(1.5,4.2,112),S(-2.2,2.4,232)}{let v=Sn(202);for(let C=0;C<190;C++){let R=300+v()*420,N=(v()-.5)*(46+v()*40),T=6+v()*6,B=Math.abs(N)<6?-.4:.9,V=We(v,{n:4+(v()*3|0),w:T,d:T*.8,r0:T*.3,r1:T*.52,base:-1.8,h:.2+v()*.9,x:N,y:-v()*.6,z:Ct(R),det:Math.abs(N)<11?3:2});if(V.computeBoundingBox(),V.boundingBox.max.y>B&&Math.abs(N)<9){let O=B-V.boundingBox.max.y;V.translate(0,O,0),V.userData.lo.translate(0,O,0)}h(v()<.25?"cream":"pink",V,R)}for(let C=0;C<70;C++){let R=330+v()*420,N=v()<.5?-1:1,T=N*(45+v()*140),B=1.5+v()*1.5;h(v()<.5?"far":"pink",We(v,{n:6,w:10*B,d:7*B,r0:2.6*B,r1:4*B,base:-2,h:(1+v()*2)*B,x:T,y:0,z:Ct(R),det:2}),R)}for(let[C,R,N,T]of[[-26,420,26,20],[40,520,40,26],[-58,620,52,34],[70,700,58,36]])h("pink",We(v,{tower:!0,n:34,w:T*1.1,d:T*.8,h:N*.85,r0:T*.16,r1:T*.3,base:-2,squash:.95,x:C,y:0,z:Ct(R),det:2}),R);h("cream",We(v,{n:12,w:46,d:22,r0:7,r1:12,base:0,h:6,squash:.7,x:-40,y:30,z:Ct(480),det:2}),480),h("cream",We(v,{n:8,w:26,d:14,r0:4,r1:7,base:0,h:3,squash:.65,x:44,y:44,z:Ct(600),det:2}),600);let w=1;for(let C=380;C<680;C+=22+v()*10)if(w=-w,v()<.55){let R=w*(1+v()*4);h(v()<.5?"pink":"cream",jf(v,R,Ct(C),11.5),C),t.obst.push({t:"cyl",x:R,d:C,r:1.5,y0:-9,y1:9.5})}else{let R=w*(v()*4.5),N=2.6+v()*3.6,T=1+v()*.5;h("cream",We(v,{n:5,w:T*1.6,d:T*1.6,r0:T*.62,r1:T*.85,base:N-T*.7,h:.2,x:R,y:0,z:Ct(C),det:3,squash:.9}),C),t.obst.push({t:"sph",x:R,y:N-.05,d:C,r:T*1.05})}let x=[[4.8,410,{pose:"sit",shirt:tt.cobalt,pants:"#F3E6CC",hair:tt.navy,scarf:tt.gold,ry:-.5},"\u7ED9\u4E91\u4E0A\u7684\u65C5\u4EBA\uFF1A\u7C89\u8272\u7684\u4E91\u5F88\u597D\u5403\u5417"],[-5.2,478,{pose:"stand",shirt:"#F3E6CC",pants:tt.navy,hair:"#2A2440",bag:tt.orangey,ry:.6},"\u7ED9\u62CE\u7BB1\u5B50\u7684\u4EBA\uFF1A\u4E00\u8DEF\u5E73\u5B89"],[5.4,556,{pose:"sit",shirt:tt.mint,pants:tt.cobaltDeep,hair:"#5A3A2A",hat:tt.lemon,ry:-.7},"\u7ED9\u6234\u8349\u5E3D\u7684\u4F60\uFF1A\u5E73\u5B89\u591C\u5FEB\u4E50"],[-4.8,636,{pose:"stand",shirt:tt.lemon,pants:tt.cobaltDeep,hair:tt.navy,beanie:tt.mint,ry:.4},"\u7ED9\u770B\u65E5\u843D\u7684\u4EBA\uFF1A\u660E\u5929\u89C1"]];for(let[C,R,N,T]of x){let B=We(v,{n:5,w:4.5,d:3.4,r0:1.3,r1:1.7,base:-1.6,h:.4,squash:.6,x:C,y:-.4,z:Ct(R),det:3});h("pink",B,R);let V=d(B,C,Ct(R))-.06;b(1,C,V,R,Object.assign({s:2.2},N),{line:T})}S(-1.5,3.4,470),S(2.4,5.2,612);let M=Gl({flying:!0}),F=new En;F.addGroup(M);let I=F.build(e);I.position.set(-16,9,Ct(430)),I.rotation.y=0,I.scale.setScalar(1.6),n.add(I),t.anim.push({k:"aircraft",o:I,d0:430,v:11,x:-16,y:9});for(let C=0;C<26;C++){let R=(C-12.5)*7+(v()-.5)*3,N=712+v()*10;C>=11&&C<=14||h(v()<.5?"cream":"pink",We(v,{tower:!0,n:16,w:12,d:14,h:30+v()*14,r0:4,r1:6.5,base:-3,squash:.95,x:R,y:0,z:Ct(N),det:2}),N)}}{let v=Sn(303),w=e.shPlaza,x=(C,R,N)=>{N!=null&&C.position.set(N,0,Ct(R)),r(C,R,"p",w)},M=Gl();M.position.set(3.2,0,Ct(830)),M.rotation.y=-.55,x(M,830),t.obst.push({t:"box",x:3.2,d:830,hx:2.3,hz:2,y1:1.25});let F=Gl({main:"#2BA58A",accent:tt.sakura,ink:"#0E4A40"});F.position.set(-3.6,0,Ct(1e3)),F.rotation.y=.7,x(F,1e3),t.obst.push({t:"box",x:-3.6,d:1e3,hx:2.3,hz:2,y1:1.25});for(let C of[790,905,1040]){let R=Wu(),N=Wu();R.position.set(-6.4,0,Ct(C)),N.position.set(6.4,0,Ct(C+1.5)),x(R,C),x(N,C),x(Gf(-6.4,Ct(C),6.4,Ct(C+1.5),3.3,.55),C),t.obst.push({t:"cyl",x:-6.4,d:C,r:.25,y0:0,y1:3.4},{t:"cyl",x:6.4,d:C+1.5,r:.25,y0:0,y1:3.4},{t:"seg",ax:-6.4,bx:6.4,d:C+.75,y:3.3,sag:.55,r:.28})}for(let[C,R,N]of[[-1.8,852,2.4],[2.6,940,2.2],[-.6,968,2.6],[1.2,1022,2.3],[-4.2,880,2],[5,990,2]]){let T=Vl(N,{seed:R});T.position.set(C,0,Ct(R)),x(T,R),t.obst.push({t:"cyl",x:C,d:R,r:.32*N,y0:0,y1:.92*N})}for(let C=775;C<1060;C+=30)for(let R of[-1,1]){let N=Xu(!1,2.4);N.position.set(R*7.6,0,Ct(C+(R>0?15:0))),N.rotation.y=R>0?Math.PI:0,x(N,C)}for(let C=0;C<26;C++){let R=770+v()*285,N=(v()<.5?-1:1)*(2+v()*9),T=Gu(["#A9C0D3","#F3E6CC","#B8E0D2"][C%3]);T.position.set(N,0,Ct(R)),T.rotation.y=v()*6,T.scale.setScalar(1.25),x(T,R)}for(let C=0;C<8;C++){let R=780+v()*270,N=(v()<.5?-1:1)*(6+v()*6),T=Hu();T.position.set(N,0,Ct(R)),T.rotation.y=v()*6,T.scale.setScalar(1.3),x(T,R)}for(let C=0;C<10;C++){let R=770+v()*285,N=(v()<.5?-1:1)*(8+v()*10),T=Vl(1.2+v()*.6,{seed:C});T.position.set(N,0,Ct(R)),x(T,R)}for(let C=0;C<14;C++){let R=770+v()*285,N=(v()<.5?-1:1)*(3+v()*8),T=new P.Group;for(let[B,V,O]of[[0,0,tt.cobalt],[.18,.18,"#F3E6CC"],[.12,-.18,tt.orangey]]){let $=Z(new P.CylinderGeometry(.06,.06,.12,10).translate(0,.06,0),O,{w:1});$.position.set(B,0,V),T.add($)}T.position.set(N,0,Ct(R)),T.scale.setScalar(1.4),x(T,R)}for(let C=0;C<16;C++){let R=772+C*18+v()*8,N=C%2?1:-1,T=N*(7.8+v()*4);x(Zf(v),R,T)}for(let C=0;C<18;C++){let R=770+v()*290,N=(v()<.5?-1:1)*(2.4+v()*9),T=$f(v);T.position.set(N,0,Ct(R)),x(T,R)}for(let[C,R]of[[-8.5,860],[8.8,960],[-8.2,1046]]){let N=Jf();N.position.set(C,0,Ct(R)),x(N,R)}let I=[[-4.6,812,{pose:"sit",shirt:tt.sakura,pants:tt.cobaltDeep,hair:"#2A2440",ry:.8},"\u7ED9\u91CE\u9910\u7684\u4EBA\uFF1A\u591A\u5E26\u4E00\u5757\u86CB\u7CD5","picnic"],[4.8,866,{pose:"stand",shirt:tt.mint,pants:"#F3E6CC",hair:tt.navy,scarf:tt.sakura,ry:-2.4},"\u7ED9\u753B\u753B\u7684\u4EBA\uFF1A\u4F60\u753B\u7684\u5929\u7A7A\u771F\u597D\u770B","easel"],[-4.4,924,{pose:"lie",shirt:"#F6EEDC",pants:tt.navy,hair:"#6A3A26",ry:2.4},"\u7ED9\u6652\u592A\u9633\u7684\u4EBA\uFF1A\u522B\u7761\u7740\u5566","chair"],[-1.4,1004,{pose:"crouch",shirt:"#E9A23B",pants:"#3A4A78",hair:"#3A2A20",hat:"#F3E6CC",ry:1.3},"\u7ED9\u4FEE\u98DE\u673A\u7684\u5E08\u5085\uFF1A\u660E\u5929\u4F1A\u662F\u6674\u5929","tools"],[4.6,1050,{pose:"carry",shirt:tt.cobalt,pants:"#2E3355",hair:"#1E2340",ry:.8},"\u7ED9\u4E3E\u7740\u753B\u677F\u7684\u4EBA\uFF1A\u4F60\u5728\u7B49\u8C01","board"]];for(let[C,R,N,T,B]of I){let V=b(2,C,N.pose==="lie"?.2:0,R,Object.assign({s:2.3},N),{line:T,shadow:!0});if(B==="picnic"){let O=zf();O.position.set(C+.5,0,Ct(R)+.2),O.scale.setScalar(2.1),x(O,R)}if(B==="easel"){let O=kf();O.position.set(C-.55,0,Ct(R)-.3),O.rotation.y=.6,O.scale.setScalar(2.1),x(O,R)}if(B==="chair"){let O=Hu();O.position.set(C,0,Ct(R)),O.rotation.y=2.4,O.scale.setScalar(2.1),x(O,R),V.root.position.y=.36}if(B==="tools"){let O=Gu();O.position.set(C+.8,0,Ct(R)+.5),O.scale.setScalar(2.1),x(O,R)}if(B==="board"){let O=new P.Group,$=Z(new P.BoxGeometry(.42,.02,.3),tt.sakura,{ink:"#9A4A6A"});$.position.set(0,.3*2.3,-.15*2.3),$.rotation.x=-.2,O.add($),O.position.copy(V.root.position),O.rotation.y=.8,x(O,R)}}S(0,2.2,885),S(-2.5,1.6,975);for(let C=0;C<34;C++){let R=(C-16.5)*4.4+(v()-.5)*2,N=1074+v()*22,T=6+v()*4,B=Math.abs(R)<9,V=We(v,{n:5,w:T,d:T*.9,r0:T*.28,r1:T*.45,base:-2.2,h:.3+v()*.6,x:R,y:0,z:Ct(N),det:B?3:2,squash:.7});V.computeBoundingBox();let O=B?.35:1.6+v()*1.6;if(V.boundingBox.max.y>O){let $=O-V.boundingBox.max.y;V.translate(0,$,0),V.userData.lo.translate(0,$,0)}h(C%3?"whale":"cream",V,N)}}{let v=Sn(404);for(let T=0;T<110;T++){let B=1090+v()*420,V=(v()-.5)*(60+v()*60),O=7+v()*7,$=We(v,{n:4+(v()*3|0),w:O,d:O*.8,r0:O*.3,r1:O*.5,base:-2.4,h:.2+v()*.8,x:V,y:-v()*.8,z:Ct(B),det:Math.abs(V)<11?3:2});if($.computeBoundingBox(),Math.abs(V)<10&&$.boundingBox.max.y>-.2){let q=-.2-$.boundingBox.max.y;$.translate(0,q,0),$.userData.lo.translate(0,q,0)}h("whale",$,B)}for(let T=0;T<50;T++){let B=1100+v()*420,V=v()<.5?-1:1,O=V*(40+v()*150),$=1.5+v()*2;h("whaleFar",We(v,{n:6,w:10*$,d:7*$,r0:2.6*$,r1:4*$,base:-2,h:(1+v()*3)*$,x:O,y:0,z:Ct(B),det:2}),B)}for(let T=0;T<14;T++){let B=1150+T*24,V=30+T*4+v()*8;h("whale",We(v,{n:7,w:26,d:14,r0:4,r1:7,base:6+T*.8,h:2,squash:.55,x:V,y:0,z:Ct(B),det:2}),B)}let w=1;for(let T=1150;T<1450;T+=20+v()*9){w=-w;let B=w*(v()*4.6),V=2.4+v()*4,O=1.1+v()*.5;h("whale",We(v,{n:5,w:O*1.6,d:O*1.6,r0:O*.62,r1:O*.85,base:V-O*.7,h:.2,x:B,y:0,z:Ct(T),det:3,squash:.9}),T),t.obst.push({t:"sph",x:B,y:V-.05,d:T,r:O*1.05})}let x={body:Ws({noPaint:!0,rim:.25,rimCol:"#9FB0F0",mottle:.05}),hull:e.hull},M=T=>{let B=new En;B.addGroup(qf(T));let V=B.build(x);return V.hullMesh&&(V.hullMesh.visible=!1),V},F=M("#1C2A78");F.scale.setScalar(5),F.position.set(-70,30,Ct(1300)),F.rotation.y=-.3,n.add(F),t.anim.push({k:"whale",o:F,base:F.position.clone(),ry:-.3,v:-2.2,ph:0});let I=M("#22318A");I.scale.setScalar(2.6),I.position.set(46,15,Ct(1220)),I.rotation.y=2.6,n.add(I),t.anim.push({k:"whale",o:I,base:I.position.clone(),ry:2.6,v:1.6,ph:1.3});let C=M("#1E2C80");C.scale.setScalar(1.25),C.position.set(18,8.6,Ct(1336)),C.rotation.y=-Math.PI/2+.25,n.add(C),t.anim.push({k:"cross",o:C,d:1336,y:8.6}),t.obst.push({t:"whale",ref:C,d:1336,r:1.2});let R=M("#2A3A96");R.scale.setScalar(.9),R.position.set(-6.4,-.2,Ct(1180)),R.rotation.y=Math.PI,n.add(R),t.anim.push({k:"carry",o:R,d0:1180,v:2.4,x:-6.4,y:-.2}),t.obst.push({t:"sph",ref:R,x:-6.4,y:-.2,d:1180,r:.95,move:1}),t.whaleCarry=R;let N=[[5,1214,{pose:"sit",shirt:tt.sakura,pants:tt.navy,hair:tt.navy,scarf:tt.gold,ry:-.6},"\u7ED9\u8FFD\u9CB8\u9C7C\u7684\u4EBA\uFF1A\u5B83\u4EEC\u4E5F\u5728\u9001\u4FE1"],[5.4,1296,{pose:"stand",shirt:tt.cobalt,pants:"#F3E6CC",hair:"#3A2A20",hat:"#F6ECD6",ry:-.4},"\u7ED9\u5B88\u706F\u5854\u7684\u4EBA\uFF1A\u4ECA\u665A\u6709\u661F\u661F"],[-4.6,1392,{pose:"sit",shirt:tt.lemon,pants:tt.cobaltDeep,hair:"#2A2440",beanie:tt.mint,ry:.6},"\u7ED9\u6570\u661F\u661F\u7684\u4EBA\uFF1A\u7B2C\u4E00\u9897\u662F\u4F60\u7684"]];for(let[T,B,V,O]of N){let $=We(v,{n:4,w:2.4,d:2,r0:.75,r1:1,base:0,h:.2,squash:.55,x:T,y:.2,z:Ct(B),det:3});h("whale",$,B);let q=d($,T,Ct(B))-.06;b(3,T,q,B,Object.assign({s:2.1},V),{line:O})}b(3,0,0,1180,{s:2/.9,pose:"sit",shirt:tt.mint,pants:"#F3E6CC",hair:"#5A3A2A",scarf:tt.sakura,ry:Math.PI},{line:"\u7ED9\u9A91\u9CB8\u9C7C\u7684\u5B69\u5B50\uFF1A\u6293\u7D27\u5566",parent:R,localPos:new P.Vector3(0,.62,-.6)}),S(1.2,5,1250),S(-1.8,2.6,1410);for(let T=0;T<26;T++){let B=(T-12.5)*7+(v()-.5)*3,V=1478+v()*14;T>=11&&T<=14||h(T%3?"whale":"night",We(v,{tower:!0,n:16,w:12,d:14,h:30+v()*16,r0:4,r1:6.5,base:-3,squash:.95,x:B,y:0,z:Ct(V),det:2}),V)}}{let v=Sn(505),w=e.shTown,x=(R,N)=>r(R,N,"t",w);for(let R of[-1,1])for(let N of[0,1,2]){let T=1508+v()*3;for(;T<1990;){let B=Wf(v,N===2?{h:1.4+v()*1.4}:{}),V=B.userData.size,O=R*((N===0?8.6:N===1?14.5:22)+V.w/2+v()*(N?2.5:.8));if(B.position.set(O,0,Ct(T+V.d/2)),B.rotation.y=(v()-.5)*.08,x(B,T),B.updateMatrixWorld(!0),B.traverse($=>{if($.userData.win!=null){let q=$.getWorldPosition(new P.Vector3);q.x+=($.userData.nx||0)*.25,q.z+=($.userData.nz||0)*.25,t.glows.push(q.x,q.y,q.z,$.userData.win)}}),v()<.35){let $=Vu(1.6+v(),T|0);$.position.set(O+R*(v()*2),0,Ct(T+V.d+.7)),x($,T)}T+=V.d+.9+v()*(N?2.5:1.2)}}for(let R=0;R<90;R++){let N=1500+v()*500,T=v()<.5?-1:1,B=T*(30+v()*60),V=Vu(2.5+v()*2,R);V.position.set(B,0,Ct(N)),r(V,N,"t")}for(let R=1540;R<1900;R+=20)for(let N of[-1,1]){let T=Xu(!0,2.7);T.position.set(N*5.9,0,Ct(R)),T.rotation.y=N>0?Math.PI:0,x(T,R),t.obst.push({t:"cyl",x:N*5.9,d:R,r:.22,y0:0,y1:2.9}),t.lamps.push(new P.Vector3(N*5.54,2.6,Ct(R)))}for(let[R,N,T]of[[-.8,1586,3.4],[2.2,1694,3.2],[-2.6,1782,3.6],[.6,1846,3.2]]){let B=Vl(T,{night:!0,snow:!0,noPot:!0,seed:N});B.position.set(R,0,Ct(N)),x(B,N),t.obst.push({t:"cyl",x:R,d:N,r:.3*T,y0:0,y1:.92*T})}for(let[R,N]of[[3.4,1622],[-3.6,1734],[3,1812]]){let T=Vf();T.position.set(R,0,Ct(N)),T.rotation.y=v()*.6-.3,T.scale.setScalar(1.3),x(T,N),t.obst.push({t:"sph",x:R,y:.7,d:N,r:.62})}for(let R of[1560,1662,1756,1876]){let N=new P.Group,T=24,B=.9,V=4.6;for(let O=0;O<T;O++){let $=O/T,q=(O+1)/T,nt=new P.Vector3(-8.6+17.2*$,V-Math.sin(Math.PI*$)*B,Ct(R)),rt=new P.Vector3(-8.6+17.2*q,V-Math.sin(Math.PI*q)*B,Ct(R)),Et=Z(new P.CylinderGeometry(.13,.13,nt.distanceTo(rt)+.05,6),O%2?"#1E7A62":"#196A55",{ink:"#0C3E34",w:1.2});if(Et.position.copy(nt).add(rt).multiplyScalar(.5),Et.quaternion.setFromUnitVectors(new P.Vector3(0,1,0),rt.clone().sub(nt).normalize()),N.add(Et),O%2===0){let Ot=Z(new P.SphereGeometry(.09,8,6),O%4?"#FFE3A0":tt.gold,{outline:!1,shadow:!1,emis:1.01});Ot.position.copy(nt).add(new P.Vector3(0,-.16,0)),N.add(Ot)}}r(N,R,"t"),t.obst.push({t:"seg",ax:-8.6,bx:8.6,d:R,y:V,sag:B,r:.2})}let M=[[4.4,1604,{pose:"stand",shirt:tt.cobalt,pants:tt.navy,hair:"#3A2A20",beanie:tt.lemon,scarf:tt.sakura,ry:-.9},"\u7ED9\u5806\u96EA\u4EBA\u7684\u5B69\u5B50\uFF1A\u9F3B\u5B50\u6B6A\u5566"],[-4.8,1672,{pose:"stand",shirt:tt.mint,pants:"#F3E6CC",hair:tt.navy,beanie:tt.sakura,scarf:tt.gold,ry:.9},"\u7ED9\u5531\u8BD7\u7684\u4EBA\uFF1A\u518D\u5531\u4E00\u9996"],[5.2,1744,{pose:"stand",shirt:"#F3E6CC",pants:tt.cobaltDeep,hair:"#2A2440",hat:tt.navy,scarf:tt.mint,ry:-1.2},"\u7ED9\u90AE\u7B52\u8FB9\u7684\u4EBA\uFF1A\u8FD9\u5C01\u662F\u4F60\u7684"],[-4.6,1820,{pose:"sit",shirt:tt.sakura,pants:tt.navy,hair:"#6A3A26",beanie:tt.mint,ry:1},"\u7ED9\u957F\u6905\u4E0A\u7684\u4F60\uFF1A\u5723\u8BDE\u5FEB\u4E50"]];for(let[R,N,T,B]of M)b(4,R,T.pose==="sit"?.5:0,N,Object.assign({s:2.2},T),{line:B,shadow:!0});{let R=Hf();R.position.set(6.1,0,Ct(1745.6)),R.scale.setScalar(1.6),x(R,1744)}{let R=new P.Group,N=Z(new P.BoxGeometry(1.4,.08,.42).translate(0,.42,0),"#7A5A48",{ink:"#3A2A20"});R.add(N);let T=Z(new P.BoxGeometry(1.4,.4,.06).translate(0,.7,.2),"#7A5A48",{ink:"#3A2A20"});R.add(T);for(let V of[-1,1])R.add(Z(new P.BoxGeometry(.08,.42,.4).translate(V*.6,.21,0),tt.navy,{ink:"#141A34"}));let B=Z(new P.BoxGeometry(1.4,.06,.42).translate(0,.49,0),"#F2F5FF",{ink:"#8890B4",w:1});R.add(B),R.position.set(-4.6,0,Ct(1820)),R.rotation.y=Math.PI/2+1,R.scale.setScalar(1.3),x(R,1820)}for(let R=0;R<2;R++){let N=ku({pose:"stand",shirt:[tt.lemon,tt.cobalt][R],pants:tt.navy,hair:tt.navy,beanie:[tt.mint,tt.lemon][R],s:2.2});N.position.set(-5.3-R*.5,0,Ct(1672)+(R-.5)*.9),N.rotation.y=1.2,x(N,1672)}S(0,2,1640),S(-1.6,3.4,1790);let F=Xf();F.position.set(0,0,Ct(Ri));let I=new En;I.addGroup(F);let C=I.build({body:e.body,hull:e.hull,shadow:w},{shadow:!0});n.add(C),t.tower=C,t.towerTop=new P.Vector3(0,13.9,Ct(Ri))}t.meshes=[],t.cloudLod=[];for(let v of a.values()){let w=ci(v.lo);if(w.computeBoundingSphere(),v.far){let I=new P.Mesh(w,c[2]);n.add(I),t.meshes.push(I);continue}let x=ci(v.hi),M=Ou(x,c),F=Ou(w,c);F.visible=!1,n.add(M,F),t.meshes.push(M,F),t.cloudLod.push({d0:v.c*Xs,d1:v.c*Xs+Xs,hi:M,lo:F})}t.lod=v=>{for(let w of t.cloudLod){let M=Math.max(0,w.d0-v,v-w.d1)<32;w.hi.visible=M,w.lo.visible=!M}};for(let[v,{b:w,shadow:x}]of i){let M=w.build({body:e.body,hull:e.hull,shadow:x},{shadow:!!x});n.add(M),t.meshes.push(M)}for(let v of t.lamps)t.glows.push(v.x,v.y-.1,v.z,-1);{let v=t.glows.length/4,w=new P.BufferGeometry,x=new Float32Array(v*3),M=new Float32Array(v);for(let C=0;C<v;C++)x.set(t.glows.slice(C*4,C*4+3),C*3),M[C]=t.glows[C*4+3];w.setAttribute("position",new P.BufferAttribute(x,3)),w.setAttribute("th",new P.BufferAttribute(M,1));let F=new P.ShaderMaterial({uniforms:Object.assign({},Ft),transparent:!0,depthWrite:!1,blending:P.AdditiveBlending,vertexShader:`uniform float uLitAll, uNight, uTime; uniform vec2 uRes; attribute float th; varying float vA; void main(){ float lamp = step(th, -.5); float on = max(step(th, .62), step(th, uLitAll)); on = max(on, lamp);
        vA = on*uNight*(.75+.25*sin(uTime*1.3+position.x*2.1+position.z)); vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = (lamp>.5 ? 3.2 : 1.3)*90.*(uRes.y/1920.)/max(-mv.z,1.); }`,fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord-.5)*2.; float a = exp(-d*d*3.5)*(1.-d); gl_FragColor = vec4(1.,.74,.36, max(a,0.)*vA*.72); }"}),I=new P.Points(w,F);I.renderOrder=6,n.add(I),t.glowPts=I}return t.trav.forEach((v,w)=>v.i=w),t}var Rt=null,hi=null,Pi=null,Ii=null,ro=null,oo=null,qs=null,$u=!1,Ku=n=>440*Math.pow(2,(n-69)/12),Ju={C4:60,D4:62,E4:64,F4:65,G4:67,A4:69,B4:71,C5:72,D5:74,E5:76,F5:77,G5:79},ip=[["G4",3],["A4",1],["G4",2],["E4",6],["G4",3],["A4",1],["G4",2],["E4",6],["D5",4],["D5",2],["B4",6],["C5",4],["C5",2],["G4",6],["A4",4],["A4",2],["C5",3],["B4",1],["A4",2],["G4",3],["A4",1],["G4",2],["E4",6],["A4",4],["A4",2],["C5",3],["B4",1],["A4",2],["G4",3],["A4",1],["G4",2],["E4",6],["D5",4],["D5",2],["F5",3],["D5",1],["B4",2],["C5",6],["E5",6],["C5",3],["G4",1],["E4",2],["G4",3],["F4",1],["D4",2],["C4",12]],sp=["C3","C3","C3","C3","G2","G2","C3","C3","F2","F2","C3","C3","F2","F2","C3","C3","G2","G2","C3","C3","C3","G2","C3","C3"],oy={C3:48,G2:43,F2:41},ay={C3:[60,64,67],G2:[59,62,67],F2:[60,65,69]},Zs=.36;function ly(n=2.6){let t=Rt.sampleRate*n,e=Rt.createBuffer(2,t,Rt.sampleRate);for(let i=0;i<2;i++){let s=e.getChannelData(i);for(let r=0;r<t;r++)s[r]=(Math.random()*2-1)*Math.pow(1-r/t,2.6)}return e}var Xl=null;function cy(){if(Rt){Rt.state==="suspended"&&Rt.resume();return}try{Rt=new(window.AudioContext||window.webkitAudioContext)}catch{Rt=null;return}hi=Rt.createGain(),hi.gain.value=$u?0:.9,hi.connect(Rt.destination),ro=Rt.createConvolver(),ro.buffer=ly();let n=Rt.createGain();n.gain.value=.5,ro.connect(n),n.connect(hi),Pi=Rt.createGain(),Pi.gain.value=.55,Pi.connect(hi);let t=Rt.createGain();t.gain.value=.55,Pi.connect(t),t.connect(ro),Ii=Rt.createGain(),Ii.gain.value=.8,Ii.connect(hi);let e=Rt.createGain();e.gain.value=.35,Ii.connect(e),e.connect(ro),Xl=Rt.createBuffer(1,Rt.sampleRate*2,Rt.sampleRate);let i=Xl.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;let s=Rt.createBufferSource();s.buffer=Xl,s.loop=!0,qs=Rt.createBiquadFilter(),qs.type="lowpass",qs.frequency.value=500,oo=Rt.createGain(),oo.gain.value=0,s.connect(qs),qs.connect(oo),oo.connect(hi),s.start(),pe.t0=Rt.currentTime+.3,pe.i=0,pe.next=pe.t0}function ao(n,t,e,i=1.9,s=0){let r=Ku(t),a=Rt.createGain();a.gain.value=1;let o=Pi;if(Rt.createStereoPanner){let l=Rt.createStereoPanner();l.pan.value=s,a.connect(l),l.connect(Pi)}else a.connect(Pi);for(let[l,c,u]of[[1,1,i],[2,.22,i*.5],[4.2,.07,.25],[6.8,.03,.12]]){let h=Rt.createOscillator(),f=Rt.createGain();h.type="sine",h.frequency.value=r*l,f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(e*c,n+.004),f.gain.exponentialRampToValueAtTime(1e-4,n+u),h.connect(f),f.connect(a),h.start(n),h.stop(n+u+.05)}}function Qi(n,t,e,i=Ii){let s=Ku(t);for(let[r,a,o]of[[1,1,1.6],[2.76,.35,.6],[5.4,.12,.25]]){let l=Rt.createOscillator(),c=Rt.createGain();l.type="sine",l.frequency.value=s*r,c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(e*a,n+.003),c.gain.exponentialRampToValueAtTime(1e-4,n+o),l.connect(c),c.connect(i),l.start(n),l.stop(n+o+.05)}}function Ys(n,t,e,i,s,r,a=1){let o=Rt.createBufferSource();o.buffer=Xl;let l=Rt.createBiquadFilter();l.type=e,l.Q.value=a,l.frequency.setValueAtTime(i,n),l.frequency.exponentialRampToValueAtTime(s,n+t);let c=Rt.createGain();c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(r,n+t*.2),c.gain.exponentialRampToValueAtTime(1e-4,n+t),o.connect(l),l.connect(c),c.connect(Ii),o.start(n,Math.random()),o.stop(n+t+.05)}function rp(n,t,e){let i=Ku(t);for(let[s,r,a]of[[.5,.5,6],[1,.9,4.5],[1.19,.45,3.2],[1.5,.3,2.6],[2,.55,2.4],[2.52,.2,1.4],[3.01,.12,1],[4.1,.06,.6]]){let o=Rt.createOscillator(),l=Rt.createGain();o.type="sine",o.frequency.value=i*s,l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(e*r,n+.008),l.gain.exponentialRampToValueAtTime(1e-4,n+a),o.connect(l),l.connect(Ii),o.start(n),o.stop(n+a+.1)}Ys(n,.08,"bandpass",2400,1800,e*.25,3)}var pe={t0:0,i:0,next:0,pass:0,layer:[1,0,0,0],on:!1,lvl:0,stop:!1};function uy(){if(!(!Rt||!pe.on))for(;pe.next<Rt.currentTime+.25;){let[n,t]=ip[pe.i],e=pe.next,i=pe.pass%2===1?12:0;ao(e,Ju[n]+12+i*0,.16,1.9,(Math.random()-.5)*.3),pe.layer[3]>0&&t>=3&&Qi(e+.01,Ju[n]+24,.03*pe.layer[3],Pi);let s=Math.round((e-pe.t0)/Zs),r=Math.floor(s/6),a=s%6;if(t>=1)for(let o=0;o<t;o++){let l=s+o;if(l%3===0){let c=sp[Math.floor(l/6)%sp.length],u=pe.t0+l*Zs;pe.layer[1]>0&&l%6===0&&ao(u,oy[c],.12*pe.layer[1],2.6,-.2),pe.layer[2]>0&&ay[c].forEach((f,d)=>ao(u+.02+d*.07,f,.045*pe.layer[2],1.6,.25))}}pe.next+=t*Zs,pe.i++,pe.i>=ip.length&&(pe.i=0,pe.pass++,pe.next+=Zs*6,pe.t0=pe.next)}}var Ne={init:cy,get ctx(){return Rt},mute(n){$u=n,hi&&hi.gain.setTargetAtTime(n?0:.9,Rt.currentTime,.05)},get muted(){return $u},music(n){Rt&&(n&&!pe.on&&(pe.on=!0,pe.i=0,pe.pass=0,pe.t0=pe.next=Rt.currentTime+.4),pe.on=n)},layers(n){let t=[[1,0,0,0],[1,1,0,0],[1,1,1,0],[1,1,1,0],[1,1,1,1]][n]||[1,0,0,0];pe.layer=t},tick(n,t){if(!Rt)return;uy();let e=Rt.currentTime;oo.gain.setTargetAtTime(.025+Math.max(0,n-1)*.09+t*.08,e,.3),qs.frequency.setTargetAtTime(380+n*260+t*600,e,.3)},deliver(n){if(!Rt)return;let t=Rt.currentTime+.02,e=84+[0,2,4,5,7,9][n%6];[0,4,7,12].forEach((i,s)=>Qi(t+s*.085,e+i-12,.11)),Ys(t,.35,"highpass",3e3,6e3,.05)},drop(){if(!Rt)return;let n=Rt.currentTime;Ys(n,.45,"bandpass",1800,900,.07,2)},pickup(n){if(!Rt)return;let t=Rt.currentTime;Qi(t,88,.07),Qi(t+.1,n>=3?95:91,.07),n>=3&&Qi(t+.2,100,.06)},graze(n){if(!Rt)return;let t=Rt.currentTime;Ys(t,.5,"bandpass",500+n*400,2600+n*900,.14+n*.06,1.4)},crash(){if(!Rt)return;let n=Rt.currentTime;for(let i=0;i<5;i++)Ys(n+i*.05,.12,"bandpass",1200+Math.random()*2400,700,.15,2);let t=Rt.createOscillator(),e=Rt.createGain();t.frequency.setValueAtTime(140,n),t.frequency.exponentialRampToValueAtTime(50,n+.3),e.gain.setValueAtTime(.25,n),e.gain.exponentialRampToValueAtTime(1e-4,n+.35),t.connect(e),e.connect(Ii),t.start(n),t.stop(n+.4)},revive(){if(!Rt)return;let n=Rt.currentTime;[0,5,9,12].forEach((t,e)=>Qi(n+e*.06,79+t,.08))},cloud(){if(!Rt)return;let n=Rt.currentTime;Ys(n,2.4,"lowpass",300,2200,.22,.7)},bell(n){Rt&&(rp(Rt.currentTime+.02,50,.32),n===11&&setTimeout(()=>{Rt&&rp(Rt.currentTime,62,.18)},400))},ending(){if(!Rt)return;pe.on=!1;let n=Rt.currentTime+9.5;[["C5",3],["G4",1],["E4",2],["G4",3],["F4",1],["D4",2],["C4",12]].reduce((t,[e,i])=>(ao(t,Ju[e]+12,.16,2.6),t+i*Zs*1.35),n),[60,64,67,72].forEach((t,e)=>ao(n+7.5*1.35*Zs*1.6+e*.12,t,.05,4))},sparkle(){if(!Rt)return;let n=Rt.currentTime;[96,100,103].forEach((t,e)=>Qi(n+e*.05,t,.025))}};function op(){let n={scene:new P.Scene,cap:{value:null},center:{value:new P.Vector2},rad:{value:100},res:{value:new P.Vector2(1,1)}},t=n.scene,e={body:Ws({rim:.25}),hull:Ol()},i=new En,s=Z(new P.BoxGeometry(14,.5,4).translate(0,-.25,.6),"#F3E6CC",{ink:"#8A7458",w:2});i.addGroup(s);let r=Z(new P.BoxGeometry(14,9,.4).translate(0,-4.9,2.2),"#E7D6B6",{ink:"#8A7458",w:1.6});i.addGroup(r);for(let _ of[-1.6,-3.4])i.addGroup(Z(new P.BoxGeometry(14,.12,.1).translate(0,_,2.42),"#C9B48E",{outline:!1}));let a=Z(new P.BoxGeometry(14.2,.22,.3).translate(0,-.42,2.6),"#E9D8B8",{ink:"#8A7458",w:2});i.addGroup(a);for(let[_,b]of[[-5.2,3.6],[5.2,3.6]]){let S=Z(new P.BoxGeometry(b,9,.4).translate(_,4,-1.6),"#5A6496",{ink:"#2A3060",w:1.6});i.addGroup(S)}{let _=Z(new P.BoxGeometry(14,1.6,.4).translate(0,8,-1.6),"#5A6496",{ink:"#2A3060",w:1.6});i.addGroup(_)}for(let _ of[-3.3,0,3.3]){let b=Z(new P.BoxGeometry(.28,7.4,.3).translate(_,3.6,-1.35),"#2E8C78",{ink:"#0E4A40",w:1.6});i.addGroup(b)}for(let _ of[.05,3.6,7.2]){let b=Z(new P.BoxGeometry(6.9,.28,.3).translate(0,_,-1.35),"#2E8C78",{ink:"#0E4A40",w:1.6});i.addGroup(b)}for(let _ of[-1,1]){let b=new P.PlaneGeometry(2.4,8.2,24,1),S=b.attributes.position;for(let x=0;x<S.count;x++){let M=S.getX(x);S.setZ(x,Math.cos(M*6.5)*.14)}b.computeVertexNormals(),b.translate(_*4.35,3.9,-1);let v=Z(b,"#F6A9C6",{ink:"#9A4A6A",w:1.4,shadow:!1});i.addGroup(v);let w=Z(new P.TorusGeometry(.5,.06,6,16).rotateX(Math.PI/2).translate(_*4.2,2.3,-.95),tt.gold,{ink:"#7A5A20",w:1});i.addGroup(w)}let o=new P.LatheGeometry([[0,0],[1.25,0],[1.3,.1],[1.2,.5],[.95,.75],[.85,.8],[0,.8]].map(([_,b])=>new P.Vector2(_,b)),32);i.addGroup(Z(o,"#9A6A48",{ink:"#4A2A18",w:1.8})),i.addGroup(Z(new P.TorusGeometry(1.24,.045,6,40).rotateX(Math.PI/2).translate(0,.45,0),tt.gold,{ink:"#7A5A20",w:1}));{let _=Z(new P.BoxGeometry(.9,.26,.05).translate(0,.38,1.17),"#E8C26A",{ink:"#7A5A20",w:1});_.rotation.x=-.18,i.addGroup(_)}{let _=zu(),b=new P.Mesh(_);b.userData.p={col:se(tt.plane),ink:se("#9A3A38"),w:1.4,outline:!0,shadow:!1,emis:0},b.position.set(2.5,.22,1.3),b.rotation.set(0,-.7,.25),b.scale.setScalar(.95),i.addGroup(b)}{let _=Z(new P.CylinderGeometry(.16,.16,.7,14).translate(-2.7,.35,.6),"#FFF3E2",{ink:"#8A7458"});i.addGroup(_);let b=Z(new P.SphereGeometry(.08,8,6).scale(1,1.8,1).translate(-2.7,.83,.6),"#FFC86A",{outline:!1,emis:1.01});i.addGroup(b);let S=Z(new P.CylinderGeometry(.34,.38,.06,16).translate(-2.7,.03,.6),tt.gold,{ink:"#7A5A20"});i.addGroup(S)}{let _=Z(new P.BoxGeometry(1.1,.04,.72).translate(-1.6,.02,1.7),"#FFF8EC",{ink:"#8A7458",w:1.3});_.rotation.y=.3,i.addGroup(_);let b=Z(new P.CylinderGeometry(.09,.09,.02,12).translate(-1.6,.05,1.7),tt.gold,{outline:!1});i.addGroup(b)}let l=i.build(e);t.add(l);let c=new P.ShaderMaterial({uniforms:Object.assign({},Ft),vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; varying vec2 vUv; ${Qe}
void main(){ vec3 c = mix(vec3(.23,.28,.52), vec3(.08,.10,.24), smoothstep(.1,1.,vUv.y));
  float hill = .22 + fbm2(vec2(vUv.x*3.,1.))*.08; float h2 = .15 + fbm2(vec2(vUv.x*5.+4.,2.))*.06;
  c = mix(c, vec3(.36,.42,.66), step(vUv.y, hill)); c = mix(c, vec3(.55,.6,.82), step(vUv.y, h2));
  vec2 g = vec2(vUv.x*60., vUv.y*60.); float l = step(.93, h21(floor(g)))*step(vUv.y, hill)*step(h2, vUv.y); c = mix(c, vec3(1.,.78,.42), l*smoothstep(.5,.0,length(fract(g)-.5)));
  float st = step(.995, h21(floor(vUv*vec2(140.,90.))))*step(.35, vUv.y); c += st*.6;
  for(int i=0;i<3;i++){ float fi=float(i); vec2 q = vUv*vec2(18.+fi*8., 10.+fi*5.) + vec2(sin(uTime*.4+fi)*.3, uTime*(.25+fi*.12)); vec2 cell = floor(q); vec2 f = fract(q)-.5 + (vec2(h21(cell), h21(cell+3.))-.5)*.6; float s = smoothstep(.07+fi*.01, .0, length(f))*step(.6, h21(cell+7.)); c = mix(c, vec3(.95,.97,1.), s*.85); }
  gl_FragColor = vec4(c,1.); }`}),u=new P.Mesh(new P.PlaneGeometry(7,7.4),c);u.position.set(0,3.6,-1.5),t.add(u);let h=new P.Mesh(new P.PlaneGeometry(60,40),new P.MeshBasicMaterial({color:"#2A3060"}));h.position.set(0,4,-3),t.add(h);let f=new P.Group;f.position.set(0,.8,.6),t.add(f),n.globe=f;let d=1.15;n.RAD=d;let m=new P.ShaderMaterial({uniforms:{tCap:n.cap,uC:n.center,uR:n.rad,uRes:n.res,uTime:Ft.uTime},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform sampler2D tCap; uniform vec2 uC, uRes; uniform float uR, uTime; varying vec3 vN; varying vec3 vV;
void main(){ vec2 q = (gl_FragCoord.xy - uC)/(2.*uR);
  vec2 uv = vec2(.5 + q.x, .5 + q.y*uRes.x/uRes.y);
  float r = length(q)*2.; uv = .5 + (uv-.5)*(1. - .10*r*r);      // \u73BB\u7483\u7684\u8F7B\u5FAE\u9C7C\u773C
  vec3 c = texture2D(tCap, uv).rgb;
  float edge = smoothstep(.75, 1.0, r); c = mix(c, c*vec3(.82,.86,1.), edge*.5);
  gl_FragColor = vec4(c, 1.); }`}),y=new P.Mesh(new P.SphereGeometry(d*.985,48,32),m);f.add(y),y.position.y=d;let g=new P.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:Ft.uTime},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN = normalize(normalMatrix*normal); vP = position; vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float f = pow(1.-max(dot(normalize(vN), vV),0.), 2.2);
  vec3 n = normalize(vN); float hl = smoothstep(.93,.985, dot(n, normalize(vec3(-.45,.55,.7)))) ; float arc = smoothstep(.02,.0, abs(length(n.xy-vec2(.18,-.1))-.82))*step(n.x,-.1)*step(-.2,n.y)*.6;
  vec3 c = vec3(1.,.98,.95); float a = f*.55 + hl*.85 + arc*.5; gl_FragColor = vec4(c, clamp(a,0.,1.)); }`}),p=new P.Mesh(new P.SphereGeometry(d,48,32),g);p.position.y=d,p.renderOrder=5,f.add(p);{let b=new P.BufferGeometry,S=new Float32Array(260*3),v=new Float32Array(260),w=Sn(3);for(let F=0;F<260;F++){let I,C,R;do I=w()*2-1,C=w()*2-1,R=w()*2-1;while(I*I+C*C+R*R>1);S.set([I*d*.9,C*d*.9,R*d*.9],F*3),v[F]=w()}b.setAttribute("position",new P.BufferAttribute(S,3)),b.setAttribute("r",new P.BufferAttribute(v,1));let x=new P.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:Ft.uTime,uRes:Ft.uRes,uRad:{value:d*.9}},vertexShader:"uniform float uTime, uRad; uniform vec2 uRes; attribute float r; varying float vA; void main(){ vec3 p = position; p.y = mod(p.y - uTime*(.08+r*.1) + uRad, 2.*uRad) - uRad; float lim = sqrt(max(uRad*uRad - p.y*p.y, 0.)); float l = length(p.xz); if(l > lim) p.xz *= lim/max(l,.001); p.x += sin(uTime*.6+r*20.)*.04; vA = .5+.5*r; vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = (2.+r*3.)*(uRes.y/1920.)*(9./max(-mv.z,1.))*2.; }",fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord-.5); gl_FragColor = vec4(1., 1., 1., smoothstep(.5,.1,d)*vA*.9); }"}),M=new P.Points(b,x);M.position.y=d,M.renderOrder=4,f.add(M)}return n.camera=new P.PerspectiveCamera(40,9/16,.05,200),n.globeCenter=new P.Vector3(0,.8+d,.6),n}var lp='"Songti SC","STSong","Noto Serif SC","Source Han Serif SC","Noto Sans CJK SC",serif',Yl="#C8962C",hy=`
#pa{position:fixed;inset:0;pointer-events:none;font-family:${lp};-webkit-user-select:none;user-select:none;color:#34345A;z-index:5}
#pa .b{pointer-events:auto;cursor:pointer}
#pa-title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;transition:opacity .9s;pointer-events:auto}
#pa-title .t1{margin-top:calc(env(safe-area-inset-top) + 15vh);font-size:clamp(40px,13vw,64px);letter-spacing:.32em;padding-left:.32em;color:#34345A;font-weight:600}
#pa-title .t2{margin-top:10px;font-size:clamp(15px,4.4vw,20px);letter-spacing:.6em;padding-left:.6em;color:#5A5A7A}
#pa-title .t3{margin-top:22px;font-size:13px;letter-spacing:.2em;color:#7A7A92;max-width:80vw;text-align:center;line-height:1.9}
#pa-title .go{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 13vh);font-size:15px;letter-spacing:.5em;padding-left:.5em;color:${Yl};animation:paB 2.2s ease-in-out infinite}
@keyframes paB{0%,100%{opacity:.45}50%{opacity:1}}
#pa-hud{position:absolute;inset:0;opacity:0;transition:opacity .8s}
#pa-n{position:absolute;top:calc(env(safe-area-inset-top) + 14px);left:50%;transform:translateX(-50%);white-space:nowrap;font-size:14px;letter-spacing:.24em;padding:5px 12px 5px 16px;border-radius:16px;background:rgba(255,248,236,.86);box-shadow:0 1px 6px rgba(40,40,80,.18);color:${Yl};transition:transform .25s}
#pa-n b{font-size:19px;font-weight:600;margin:0 .2em;letter-spacing:.02em;line-height:1}
#pa-env{position:absolute;top:calc(env(safe-area-inset-top) + 18px);right:16px;display:flex;gap:5px}
#pa-env i{display:block;width:17px;height:12px;border:1.4px solid rgba(255,255,255,.85);border-radius:2px;position:relative;opacity:.45;box-shadow:0 0 3px rgba(40,40,80,.25)}
#pa-env i:after{content:"";position:absolute;left:1px;right:1px;top:0;height:6px;border-bottom:1.4px solid rgba(255,255,255,.85);transform:skewY(0);clip-path:polygon(0 0,50% 100%,100% 0)}
#pa-env i.on{background:#FFF6E6;border-color:${Yl};opacity:1}
#pa-env.rev i{box-shadow:0 0 7px rgba(255,214,140,.95);border-color:#E2B04A}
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
`;function cp(n){let t=document.createElement("style");t.textContent=hy,document.head.appendChild(t);let e=document.createElement("div");e.id="pa",e.innerHTML=`
<div id="pa-hud"><div id="pa-n">\u9001\u51FA<b>0</b>\u5C01\u4FE1</div><div id="pa-env"><i></i><i></i><i></i></div>
<div id="pa-btns"><div class="b" id="pa-bp"><svg viewBox="0 0 20 20"><rect x="5" y="4" width="3" height="12" rx="1" fill="#fff"/><rect x="12" y="4" width="3" height="12" rx="1" fill="#fff"/></svg></div><div class="b" id="pa-bs"><svg viewBox="0 0 20 20"><path d="M3 8h3l4-3v10l-4-3H3z" fill="#fff"/><path d="M13 7c1.5 1.5 1.5 4.5 0 6" stroke="#fff" stroke-width="1.6" fill="none"/></svg></div></div></div>
<div id="pa-cap"><b></b><small></small></div>
<div id="pa-pops"></div>
<div id="pa-title"><div class="t1">\u5E73\u5B89\u591C</div><div class="t2">\u7EB8\u98DE\u673A\u9001\u4FE1</div><div class="t3">\u4ECA\u665A\uFF0C\u66FF\u98CE\u628A\u4FE1\u9001\u7ED9\u8DEF\u4E0A\u7684\u5C0F\u5C0F\u65C5\u884C\u8005<br>\u98DE\u8FC7\u7684\u5730\u65B9\uFF0C\u4F1A\u88AB\u753B\u4E0A\u989C\u8272</div><div class="go">\u8F7B\u89E6\u8D77\u98DE</div></div>
<div id="pa-pause"><div class="b" id="pa-res">\u7EE7\u7EED</div><div class="b" id="pa-re">\u91CD\u65B0\u98DE</div></div>
<div id="pa-pc"><img id="pa-pcimg" alt="\u6211\u7684\u5E73\u5B89\u591C"><div class="row"><div class="b" id="pa-save">\u4FDD\u5B58\u660E\u4FE1\u7247</div><div class="b ghost" id="pa-again">\u518D\u98DE\u4E00\u6B21</div></div><div class="tip">\u957F\u6309\u660E\u4FE1\u7247\u4E5F\u80FD\u4FDD\u5B58 \xB7 \u70B9\u6C34\u6676\u7403\u518D\u98DE\u4E00\u6B21</div></div>
<div id="pa-flash"></div>`,document.body.appendChild(e);let i=o=>e.querySelector(o),s=o=>l=>{l.stopPropagation(),l.preventDefault&&l.preventDefault(),o(l)};i("#pa-bp").addEventListener("pointerdown",s(()=>n.pause())),i("#pa-bs").addEventListener("pointerdown",s(()=>{let o=n.mute();i("#pa-bs").style.opacity=o?.35:.8})),i("#pa-res").addEventListener("pointerdown",s(()=>n.resume())),i("#pa-re").addEventListener("pointerdown",s(()=>n.restart())),i("#pa-save").addEventListener("pointerdown",s(()=>n.save())),i("#pa-again").addEventListener("pointerdown",s(()=>n.again()));let r=0;return{el:e,$:i,title(o){let l=i("#pa-title");l.style.opacity=o?1:0,l.style.pointerEvents=o?"auto":"none"},hud(o){i("#pa-hud").style.opacity=o?1:0},count(o,l){if(i("#pa-n").innerHTML=`\u9001\u51FA<b>${o}</b>\u5C01\u4FE1`,l){let c=i("#pa-n");c.style.transform="translateX(-50%) scale(1.18)",setTimeout(()=>c.style.transform="translateX(-50%)",220)}},env(o,l){i("#pa-env").querySelectorAll("i").forEach((c,u)=>c.className=u<o?"on":""),i("#pa-env").className=l?"rev":""},caption(o,l,c=3.6,u="#34345A"){let h=i("#pa-cap");h.querySelector("b").textContent=o,h.querySelector("small").textContent=l||"",h.style.color=u,h.style.textShadow=u==="#34345A"?"0 0 8px rgba(255,250,240,.9)":"0 1px 10px rgba(10,14,40,.55)",h.style.opacity=1,r=c},tick(o){r>0&&(r-=o,r<=0&&(i("#pa-cap").style.opacity=0))},pop(o,l,c,u={}){let h=document.createElement("div");h.className="pa-pop",h.textContent=o,h.style.left=Math.max(60,Math.min(window.innerWidth-60,l))+"px",h.style.top=c+"px",h.style.color=u.col||"#34345A",h.style.fontSize=(u.size||14)+"px",u.glow&&(h.style.textShadow=u.glow),i("#pa-pops").appendChild(h),requestAnimationFrame(()=>{h.style.transform=`translate(-50%,-50%) translateY(${-(u.rise??40)}px)`,h.style.opacity=0}),h.style.transitionDuration=(u.life||1.6)+"s",setTimeout(()=>h.remove(),(u.life||1.6)*1e3+100)},flash(o,l="#FFF8EC",c=.35){let u=i("#pa-flash");u.style.transition=`opacity ${c}s`,u.style.background=l,u.style.opacity=o},pause(o){i("#pa-pause").style.display=o?"flex":"none"},postcard(o){let l=i("#pa-pc");if(!o){l.style.opacity=0,setTimeout(()=>l.style.display="none",600);return}i("#pa-pcimg").src=o,l.style.display="flex",requestAnimationFrame(()=>l.style.opacity=1)},pcShown(){return i("#pa-pc").style.display==="flex"}}}function ql(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function ap(n,t,e,i,s,r){let a=t.width,o=t.height,l=Math.max(s/a,r/o),c=s/l,u=r/l;n.drawImage(t,(a-c)/2,(o-u)/2,c,u,e,i,s,r)}function up(n,t,e,i){let a=document.createElement("canvas");a.width=1080,a.height=1440;let o=a.getContext("2d");o.fillStyle="#F7F1E4",o.fillRect(0,0,1080,1440);for(let x=0;x<9e3;x++){let M=Math.random()*1080,F=Math.random()*1440;o.fillStyle=`rgba(120,100,70,${Math.random()*.045})`,o.fillRect(M,F,1.6,1.6)}let l=70,c=70,u=940,h=760;o.save(),ql(o,l,c,u,h,14),o.clip(),n&&ap(o,n,l,c,u,h),o.restore(),o.strokeStyle="rgba(52,52,90,.25)",o.lineWidth=2,ql(o,l,c,u,h,14),o.stroke();let f=Math.max(1,t.length),d=16,m=(u-d*(f-1))/f,y=m*1.33,g=c+h+28;t.forEach((x,M)=>{let F=l+M*(m+d);o.save(),ql(o,F,g,m,y,10),o.clip(),x?ap(o,x,F,g,m,y):(o.fillStyle="#EDE5D4",o.fillRect(F,g,m,y)),o.restore(),o.strokeStyle="rgba(52,52,90,.2)",o.lineWidth=1.5,ql(o,F,g,m,y,10),o.stroke()});let p=lp;o.fillStyle="#34345A",o.textAlign="left";let _=g+y+86;o.font=`600 64px ${p}`,o.fillText("\u6211\u7684\u5E73\u5B89\u591C",l,_),o.font=`34px ${p}`,o.fillStyle="#5A5A7A",o.fillText("\u4ECA\u665A\u4F60\u9001\u51FA\u4E86 ",l,_+66);let b=o.measureText("\u4ECA\u665A\u4F60\u9001\u51FA\u4E86 ").width;o.fillStyle=Yl,o.font=`600 46px ${p}`,o.fillText(String(e),l+b,_+68);let S=o.measureText(String(e)).width;o.fillStyle="#5A5A7A",o.font=`34px ${p}`,o.fillText(" \u5C01\u4FE1",l+b+S,_+66);let v=860,w=_-80;return o.fillStyle="#FFF8EC",o.fillRect(v,w,150,180),o.strokeStyle="#D4A43E",o.lineWidth=4,o.setLineDash([7,6]),o.strokeRect(v+5,w+5,140,170),o.setLineDash([]),o.fillStyle="#EE6455",o.beginPath(),o.moveTo(v+30,w+110),o.lineTo(v+122,w+58),o.lineTo(v+80,w+128),o.closePath(),o.fill(),o.fillStyle="#F2978C",o.beginPath(),o.moveTo(v+80,w+128),o.lineTo(v+122,w+58),o.lineTo(v+74,w+104),o.closePath(),o.fill(),o.fillStyle="#C8962C",o.font=`22px ${p}`,o.textAlign="center",o.fillText("\u5E73\u5B89\u591C",v+75,w+160),o.save(),o.translate(v-40,w+120),o.rotate(-.18),o.strokeStyle="rgba(52,52,90,.45)",o.lineWidth=3,o.beginPath(),o.arc(0,0,62,0,Math.PI*2),o.stroke(),o.beginPath(),o.arc(0,0,50,0,Math.PI*2),o.stroke(),o.fillStyle="rgba(52,52,90,.55)",o.font=`20px ${p}`,o.textAlign="center",o.fillText(i,0,7),o.font=`16px ${p}`,o.fillText("\u7EB8\u98DE\u673A\u90AE\u5C40",0,-20),o.fillText("00:00",0,32),o.restore(),o.strokeStyle="rgba(52,52,90,.18)",o.lineWidth=2,o.beginPath(),o.moveTo(l,1324),o.lineTo(1080-l,1324),o.stroke(),o.fillStyle="#5A5A7A",o.font=`30px ${p}`,o.textAlign="center",o.fillText("\u5C0F\u7EA2\u4E66\u641C\u300C\u7EB8\u98DE\u673A\u9001\u4FE1\u300D",1080/2,1378),a}var hp=15,D={state:"title",d:20,x:0,y:3,tx:0,ty:3,vx:0,vy:0,t:0,n:0,env:0,rev:0,invul:0,fall:0,grz:0,grzT:0,acc:0,cp:0,spMul:1,paused:!1,e:0,g:0,seg:0,k:0,auto:!1};window.__S=D;var Tn=document.getElementById("game");Tn||(Tn=document.createElement("canvas"),document.body.appendChild(Tn));var Kt=new P.WebGLRenderer({canvas:Tn,antialias:!1,powerPreference:"high-performance",stencil:!0});Kt.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Kt.info.autoReset=!1;var fb=Kt.getContext(),mp=Kt.extensions.has("EXT_color_buffer_half_float")||Kt.extensions.has("EXT_color_buffer_float"),zn=new P.Scene,Ee=new P.PerspectiveCamera(60,9/16,.1,2e3),is=null,Qu=0,th=0,ts=null,_e=np(zn);window.__W=_e;var _o=Uf("#DDB295"),Be=_o.mesh;zn.add(Be);Be.add(_o.shadow);_o.shadow.visible=!1;var Ks=new Bl(zn,34,"#FFF8EE",tt.sakura,.04,.3,.5),ch=Nf(900,[40,24,70],"#FFFFFF",6);zn.add(ch);var dy=256,fy=4096,Fi={x0:-64,z0:40,w:128,h:2048},nc=new P.WebGLRenderTarget(dy,fy,{depthBuffer:!1,stencilBuffer:!1,magFilter:P.LinearFilter,minFilter:P.LinearFilter,generateMipmaps:!1});Ft.uPaintT.value=nc.texture;Ft.uPaintBox.value.set(Fi.x0,Fi.z0,1/Fi.w,-1/Fi.h);var gp=new P.Scene,js=new P.OrthographicCamera(-64,64,1024,-1024,-10,10);js.position.set(0,5,Fi.z0-Fi.h/2);js.up.set(0,0,-1);js.lookAt(0,0,Fi.z0-Fi.h/2);js.updateMatrixWorld();var xp=n=>(n.blending=P.CustomBlending,n.blendEquation=P.MaxEquation,n.blendSrc=P.OneFactor,n.blendDst=P.OneFactor,n.depthTest=!1,n.depthWrite=!1,n.transparent=!0,n),vp=160,Di=new P.InstancedBufferGeometry;{let n=new P.PlaneGeometry(2,2).rotateX(-Math.PI/2);Di.index=n.index,Di.attributes.position=n.attributes.position,Di.attributes.uv=n.attributes.uv}var _p=new Float32Array(vp*4);Di.setAttribute("st",new P.InstancedBufferAttribute(_p,4));Di.instanceCount=0;var py=xp(new P.ShaderMaterial({uniforms:Object.assign({},Ft),vertexShader:"attribute vec4 st; varying vec2 vUv; varying float vS; varying vec2 vW; void main(){ vUv = uv; vS = st.w; vec3 p = vec3(position.x*st.z + st.x, 0., position.z*st.z + st.y); vW = p.xz; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec2 vUv; varying float vS; varying vec2 vW; ${Qe} void main(){ float d = length(vUv*2.-1.); d += (fbm2(vW*.25)-.5)*.35; float v = vS*(1.-smoothstep(.4,1.,d)); gl_FragColor = vec4(v, 0., 0., 0.); }`})),yp=new P.Mesh(Di,py);yp.frustumCulled=!1;gp.add(yp);var eh=xp(new P.ShaderMaterial({uniforms:{uG:{value:0},uRamp:{value:.1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:"uniform float uG, uRamp; varying vec2 vUv; void main(){ float e = smoothstep(0., uRamp, vUv.y)*smoothstep(0., uRamp, 1.-vUv.y); gl_FragColor = vec4(0., uG*e, 0., 0.); }"})),uo=new P.Mesh(new P.PlaneGeometry(1,1).rotateX(-Math.PI/2),eh);uo.frustumCulled=!1;var Mp=new P.Scene;Mp.add(uo);var ho=[];function $s(n,t,e,i){ho.length<vp&&ho.push(n,t,e,i)}var Jl=so.slice();function Sp(n,t){let e=Xe[n],i=n>0?(Xe[n-1].d1+e.d0)/2-18:-60,s=n<Xe.length-1?(e.d1+Xe[n+1].d0)/2+18:2100;uo.scale.set(300,1,s-i),uo.position.set(0,0,-(i+s)/2),eh.uniforms.uG.value=t,eh.uniforms.uRamp.value=36/(s-i),uo.updateMatrixWorld();let r=Kt.autoClear;Kt.autoClear=!1,Kt.setRenderTarget(nc),Kt.render(Mp,js),Kt.setRenderTarget(null),Kt.autoClear=r}function bp(){Kt.setRenderTarget(nc),Kt.setClearColor(0,0),Kt.clear(!0,!1,!1),Kt.setRenderTarget(null);for(let n=0;n<Xe.length;n++)Jl[n]=so[n],so[n]>0&&Sp(n,so[n])}function my(){let n=ho.length/4;if(!n)return;_p.set(ho),Di.attributes.st.needsUpdate=!0,Di.instanceCount=n;let t=Kt.autoClear;Kt.autoClear=!1,Kt.setRenderTarget(nc),Kt.render(gp,js),Kt.setRenderTarget(null),Kt.autoClear=t,ho=[]}var fo=[],Zn=new P.ShaderMaterial({uniforms:{tD:{value:null},tF:{value:null},uFz:{value:0},uRes:Ft.uRes,uTime:Ft.uTime,uNoiseT:Ft.uNoiseT,uGrain:{value:1},uVeil:{value:0},uVeilCol:{value:se("#FFD6E6")},uFlash:{value:0},uFlashCol:{value:se("#FFF8EC")},uVig:{value:1}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D tD, tF; uniform vec2 uRes; uniform float uGrain, uTime, uVeil, uFlash, uFz, uVig; uniform vec3 uVeilCol, uFlashCol; varying vec2 vUv; ${Qe}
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
}`}),wp=new P.Mesh(new P.PlaneGeometry(2,2),Zn);wp.frustumCulled=!1;var uh=new P.Scene;uh.add(wp);var Ap=new P.Camera,pb=new P.ShaderMaterial({uniforms:{tD:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D tD; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tD, vUv); }"}),Bn=op(),gy=(()=>{let n=new En;return n.addGroup(Yf(1)),n.build(_e.MAT)})(),Ep=()=>{let n=gy.clone();return zn.add(n),n.visible=!1,n},nh=Array.from({length:6},Ep),po=[];_e.pick.forEach(n=>{n.mesh=Ep(),n.mesh.scale.setScalar(1.5)});var xy=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,240,200,1)"),e.addColorStop(.35,"rgba(255,214,140,.55)"),e.addColorStop(1,"rgba(255,200,120,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new P.CanvasTexture(n)})(),Ql=260,co=new Float32Array(Ql*3),Tp=new Float32Array(Ql),yo=new P.BufferGeometry;yo.setAttribute("position",new P.BufferAttribute(co,3));yo.setAttribute("sz",new P.BufferAttribute(Tp,1));var vy=new P.ShaderMaterial({uniforms:{tG:{value:xy},uRes:Ft.uRes},transparent:!0,depthWrite:!1,blending:P.AdditiveBlending,vertexShader:"attribute float sz; uniform vec2 uRes; varying float vA; void main(){ vA = clamp(sz,0.,1.); vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = min(abs(sz)*120.*(uRes.y/1920.)*(10./max(-mv.z,1.)), 160.*(uRes.y/1920.)); }",fragmentShader:"uniform sampler2D tG; varying float vA; void main(){ vec4 t = texture2D(tG, gl_PointCoord); gl_FragColor = vec4(t.rgb, t.a*.9); }"}),hh=new P.Points(yo,vy);hh.frustumCulled=!1;hh.renderOrder=6;zn.add(hh);var mo=[];function ic(n,t,e,i,s=3){for(let r=0;r<i;r++){let a=Math.random()*6.28,o=Math.random()*3.14,l=s*(.4+Math.random()*.8);mo.push({x:n,y:t,z:e,vx:Math.cos(a)*Math.sin(o)*l,vy:Math.cos(o)*l+1,vz:Math.sin(a)*Math.sin(o)*l,l:.8+Math.random()*.6,s:.25+Math.random()*.3})}}var dh=70,Cp=new Float32Array(dh*6),Rp=[];for(let n=0;n<dh;n++)Rp.push({a:Math.random()*6.28,r:1.6+Math.random()*4.5,z:-Math.random()*34,l:.6+Math.random()});var fh=new P.BufferGeometry;fh.setAttribute("position",new P.BufferAttribute(Cp,3));var Pp=new P.LineBasicMaterial({color:"#FFFFFF",transparent:!0,opacity:0,depthWrite:!1}),ph=new P.LineSegments(fh,Pp);ph.frustumCulled=!1;ph.renderOrder=7;zn.add(ph);var _y=new P.ShaderMaterial({transparent:!0,depthWrite:!1,blending:P.AdditiveBlending,side:P.DoubleSide,uniforms:{uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uA; varying vec2 vUv; void main(){ float d = length(vUv-.5)*2.; float a = smoothstep(.8,.92,d)*(1.-smoothstep(.94,1.,d)); gl_FragColor = vec4(1.,.82,.5, a*uA); }"}),ju=Array.from({length:4},()=>{let n=new P.Mesh(new P.PlaneGeometry(1,1),_y.clone());return n.visible=!1,zn.add(n),{m:n,t:9}}),ce=cp({pause(){D.state==="play"&&(D.paused=!0,ce.pause(!0))},resume(){D.paused=!1,ce.pause(!1),oh=performance.now()},restart(){D.paused=!1,ce.pause(!1),To()},mute(){return Ne.mute(!Ne.muted),Ne.muted},save(){By()},again(){Gp()}}),Ao=n=>{let t=n.clone().project(Ee);return[(t.x*.5+.5)*window.innerWidth,(-t.y*.5+.5)*window.innerHeight]},Eo=new Array(Xe.length).fill(null),ss=-1,tc=0,yy=()=>{let n=document.createElement("canvas");return n.width=270,n.height=480,n};function My(n){let t=yy(),e=t.getContext("2d"),i=Tn.width,s=Tn.height,r=Math.max(270/i,480/s),a=270/r,o=480/r;e.drawImage(Tn,(i-a)/2,(s-o)/2,a,o,0,0,270,480),Eo[n]=t}var Ip=null;function Sy(){for(let n of _e.trav)n.done=0,n.t=0,n.idle.visible=!0,n.w1.visible=n.w2.visible=!1,n.root.position.y=n.root.userData.y0??n.root.position.y;for(let n of _e.pick)n.got=0,n.mesh.visible=!0;po.length=0,nh.forEach(n=>n.visible=!1),fo.length=0,mo.length=0;for(let n of _e.anim)n.t=0;bp(),Ks.reset(),Eo=new Array(Xe.length).fill(null),Ip=null,Ft.uLitAll.value=0,D.n=0,D.env=0,D.rev=0,ce.count(0),ce.env(0,0)}_e.trav.forEach(n=>n.root.userData.y0=n.root.position.y);function To(){Sy(),Object.assign(D,{state:"play",d:0,x:0,y:3,tx:0,ty:3,vx:0,vy:0,invul:1,fall:0,grz:0,grzT:0,acc:0,cp:0,e:0,g:0,seg:0,paused:!1}),ce.title(!1),ce.hud(!0),ce.postcard(null),Zn.uniforms.uFz.value=0,Ne.music(!0),Ne.layers(0),ih=-1,On={},ce.caption("\u5E73\u5B89\u591C","\u98CE\u628A\u4E00\u6C93\u4FE1\u4EA4\u7ED9\u4E86\u7EB8\u98DE\u673A",3.4)}var ih=-1,On={},sc=!1,sh=0,rh=0,go=null,Mo=new Map,Un={};function by(n){if(!(n.target.closest&&n.target.closest(".b"))&&(Ne.init(),Mo.set(n.pointerId,1),!(Mo.size>1))){if(go=n.pointerId,sh=n.clientX,rh=n.clientY,D.state==="title"){To();return}if(D.state==="globe"&&D.g>2.5){let t=Bn.center.value,e=Bn.rad.value,i=Kt.getPixelRatio(),s=n.clientX*i,r=(window.innerHeight-n.clientY)*i;Math.hypot(s-t.x,r-t.y)<e*1.15&&Gp();return}D.state==="play"&&(sc=!0)}}function wy(n){if(n.pointerId!==go||!sc||D.paused)return;let t=13/Math.min(window.innerWidth,500);D.tx+=(n.clientX-sh)*t,D.ty-=(n.clientY-rh)*t,sh=n.clientX,rh=n.clientY}function Fp(n){if(Mo.delete(n.pointerId),n.pointerId===go){go=null,sc=!1;let t=[...Mo.keys()][0];t!==void 0&&(go=t)}}window.addEventListener("pointerdown",by);window.addEventListener("pointermove",wy);window.addEventListener("pointerup",Fp);window.addEventListener("pointercancel",Fp);document.addEventListener("touchmove",n=>n.preventDefault(),{passive:!1});var ec={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};window.addEventListener("keydown",n=>{ec[n.key]&&(Un[ec[n.key]]=1),(n.key===" "||n.key==="Enter")&&D.state==="title"&&(Ne.init(),To()),n.key==="Shift"&&(Un.fast=1)});window.addEventListener("keyup",n=>{ec[n.key]&&(Un[ec[n.key]]=0),n.key==="Shift"&&(Un.fast=0)});var mb=new P.Color,gb=new P.Color,Lp=new P.Vector3,dp=Wl.map(n=>({L:new P.Vector3(...n.L).normalize(),tint:se(n.tint),fog:se(n.fog),sky:n.sky.map(t=>[t[0],se(t[1])])})),Ue={top:0,spd:1,y0:1.2,y1:7.4,snow:0,night:0};function Dp(n){let{a:t,b:e,t:i}=Yu(n),s=Wl[t],r=Wl[e],a=dp[t],o=dp[e],l=(d,m)=>d+(m-d)*i;Ft.uL.value.copy(a.L).lerp(o.L,i).normalize(),t===3&&e===4?(Ft.uTint.value.copy(a.tint).lerpHSL(o.tint,i),Ft.uFogCol.value.copy(a.fog).lerpHSL(o.fog,i)):(Ft.uTint.value.copy(a.tint).lerp(o.tint,i),Ft.uFogCol.value.copy(a.fog).lerp(o.fog,i)),Ft.uFogNear.value=l(s.fn,r.fn),Ft.uFogFar.value=l(s.ff,r.ff),Ft.uNight.value=l(s.night,r.night),Ue.top=l(s.top,r.top),Ue.spd=l(s.spd,r.spd),Ue.y0=l(s.y[0],r.y[0]),Ue.y1=l(s.y[1],r.y[1]),Ue.snow=l(s.snow,r.snow);let c=_e.sky.material.uniforms;for(let d=0;d<Mn;d++)c.uSA.value[d].copy(a.sky[d][1]),c.uHA.value[d]=a.sky[d][0],c.uSB.value[d].copy(o.sky[d][1]),c.uHB.value[d]=o.sky[d][0];c.uSoftA.value=s.soft,c.uSoftB.value=r.soft;let u=0;t!==e&&(u=(n-Xe[t].d1)/(Xe[e].d0-Xe[t].d1)),c.uBlend.value=t===e?0:Math.min(1,u*1.15),c.uPencil.value=l(s.pencil,r.pencil),ch.material.uniforms.uA.value=Ue.snow;let h=Zl(706,714,n)*(1-Zl(718,727,n))*.7,f=Zl(1478,1486,n)*(1-Zl(1491,1501,n))*.85;return Zn.uniforms.uVeil.value=Math.max(h,f),Zn.uniforms.uVeilCol.value.set(f>h?"#4E6CCB":"#FFD9E8"),Math.max(h,f)}var Zl=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Kl=.34,Li=new P.Vector3;function Np(n,t,e,i){let s=-n.d;if(n.t==="cyl")return e>n.y1+.2||e<n.y0?9:Math.hypot(n.x-t,s-i)-n.r;if(n.t==="sph"){let r=n.x,a=n.y,o=s;return n.ref&&(n.ref.getWorldPosition(Li),r=Li.x,a=Li.y,o=Li.z),Math.hypot(r-t,a-e,o-i)-n.r}if(n.t==="box"){let r=Math.max(0,Math.abs(t-n.x)-n.hx),a=Math.max(0,Math.abs(i-s)-n.hz),o=Math.max(0,e-n.y1);return Math.hypot(r,o,a)-.05}if(n.t==="seg"){let r=Math.max(0,Math.min(1,(t-n.ax)/(n.bx-n.ax))),a=n.y-Math.sin(Math.PI*r)*n.sag,o=n.ax+(n.bx-n.ax)*r;return Math.hypot(t-o,e-a,i-s)-n.r}if(n.t==="whale"){let r=n.ref,a=r.scale.x,o=Lp.set(0,0,1).applyQuaternion(r.quaternion),l=r.position,c=t-l.x,u=e-l.y,h=i-l.z,f=c*o.x+u*o.y+h*o.z;f=Math.max(-3.6*a,Math.min(4*a,f));let d=l.x+o.x*f,m=l.y+o.y*f,y=l.z+o.z*f,g=a*.8*(1-Math.max(0,f/a)*.1);return Math.hypot(t-d,(e-m)*1.3,i-y)-g}return 9}function Up(n){return n.ref?(n.ref.getWorldPosition(Li),Li.z):-n.d}var Bp=0;function Ay(n){let t=9;for(let e of _e.obst){let i=Up(e);if(i>n.z+8||i<n.z-8)continue;let s=Np(e,n.x,n.y,n.z)-Kl;if(Math.abs(i-n.z)<3&&(t=Math.min(t,s)),s<0&&D.invul<=0&&D.fall<=0)return Ty(),9;i<=Bp+.01&&i>n.z-.01&&s>0&&s<1.6&&D.invul<=0&&Ey(s)}return t}function Ey(n){D.grz=Math.min(6,D.grz+1),D.grzT=2.6;let t=1-n/1.6,[e,i]=Ao(Be.position);ce.pop("\u64E6\u8FB9 \xD7"+(1+D.grz*.1).toFixed(1),e,i-60,{col:"#FFFFFF",size:13+D.grz*1.2,glow:"0 0 6px rgba(60,40,90,.55)",life:1.1}),Ne.graze(t),ic(Be.position.x,Be.position.y,Be.position.z,6,2),D.paintBoost=Math.max(D.paintBoost||0,.55+.45*t)}function Ty(){window.__DBG&&console.log("CRASH d="+(D.d|0)+" seg="+D.seg),D.fall=1,D.grz=0,D.acc=0,Ne.crash(),ce.flash(.55,"#FFF8EC",.08),setTimeout(()=>ce.flash(0,"#FFF8EC",.5),90);let[n,t]=Ao(Be.position);ce.pop("\u98CE\u6563\u4E86",n,t-50,{col:"#34345A",size:16}),D.shake=.35}function Cy(){if(D.rev){D.rev=0,D.env=0,ce.env(0,0),D.invul=2.2,D.ty=Math.max(D.y,Ue.y0+1.5),Ne.revive();let[n,t]=Ao(Be.position);ce.pop("\u590D\u6D3B",n,t-50,{col:"#C8962C",size:20}),ic(Be.position.x,Be.position.y,Be.position.z,24,3);return}ce.flash(1,"#FFF8EC",.12),setTimeout(()=>ce.flash(0,"#FFF8EC",.6),160),D.d=Math.max(D.cp,D.d-40),D.x=D.tx=0,D.y=D.ty=(Ue.y0+Ue.y1)/2,D.invul=2.4,Ks.reset()}var fp=new P.Vector3;function So(n){return n.root.getWorldPosition(fp),fp}function Op(n){n.done=1,n.t=0;let t=So(n).clone();t.y+=.9,window.__DBG&&console.log("DELIVER d="+(D.d|0)+" trav="+n.i);let e=nh.find(i=>!i.visible)||nh[0];e.visible=!0,e.scale.setScalar(1.3),po.push({m:e,a:Be.position.clone(),b:t,t:0,trav:n}),Ne.drop()}function Ry(n){let t=n.trav;n.m.visible=!1,D.n++,ce.count(D.n,!0),Ne.deliver(D.n);let e=So(t);fo.push({x:e.x,z:e.z,t:0}),ic(e.x,e.y+.8,e.z,26,2.6),Jl[t.seg]=Math.min(.62,Jl[t.seg]+.13),Sp(t.seg,Jl[t.seg]);let[i,s]=Ao(e.clone().setY(e.y+1.2));ce.pop(t.line,i,s-30,{col:D.seg===4?"#FFF2D6":"#34345A",size:14,life:2.6,rise:46,glow:D.seg===4?"0 1px 8px rgba(10,14,40,.7)":void 0}),Eo[t.seg]==null&&(ss=t.seg,tc=.55),On.first||(On.first=1)}var oh=performance.now();var jl=0,ah=0,Zt=new P.Vector3,bo=new P.Vector3(0,4,8),wo=new P.Vector3(0,3,-10),xo=new P.Vector3,pp=new P.Vector3,Js=60,lh=1;function Py(n){D.t+=n,Ft.uTime.value=D.t,ce.tick(n),D.state==="title"&&(D.d=20+Math.sin(D.t*.2)*2,D.x=Math.sin(D.t*.35)*1.6,D.y=3.2+Math.sin(D.t*.7)*.4,D.vx=Math.cos(D.t*.35)*.56,D.vy=Math.cos(D.t*.7)*.28);let t=Dp(D.d);if(D.state==="play"&&!D.paused){D.grzT-=n,D.grzT<0&&D.grz>0&&(D.grz=Math.max(0,D.grz-n));let o=(Mo.size>=2||Un.fast)&&D.fall<=0?1:0;D.acc+=(o-D.acc)*Math.min(1,n*(o?2.2:1.4));let l=(1+D.grz*.1)*(1+D.acc*.25);D.spMul+=(l-D.spMul)*Math.min(1,n*3);let c=hp*Ue.spd*D.spMul*(D.fall>0?.45:1);if(D.d+=c*n,D.invul=Math.max(0,D.invul-n),D.shake=Math.max(0,(D.shake||0)-n),D.fall>0)D.fall-=n,D.y-=n*2.4,D.x+=D.vx*n*.3,D.fall<=0&&Cy();else{Un.up&&(D.ty+=7*n),Un.down&&(D.ty-=7*n),Un.left&&(D.tx-=9*n),Un.right&&(D.tx+=9*n),D.auto?Iy(n):!sc&&!Un.up&&!Un.down&&(D.ty-=n*.5),D.tx=Math.max(-7,Math.min(7,D.tx)),D.ty=Math.max(Ue.y0,Math.min(Ue.y1,D.ty));let h=D.x,f=D.y;D.x+=(D.tx-D.x)*Math.min(1,n*5),D.y+=(D.ty-D.y)*Math.min(1,n*5),D.vx=(D.x-h)/n,D.vy=(D.y-f)/n}D.d>D.cp+80&&D.fall<=0&&(D.cp=D.d-10);let u=Zu(D.d);D.seg=u,u!==ih&&(ih=u,Ne.layers(u),u>0&&ce.caption(Xe[u].name,["","","\u4FEF\u77B0 \xB7 \u624B\u6307\u5F80\u4E0A\u63A8\uFF0C\u98DE\u5F97\u66F4\u9AD8","","\u5348\u591C\u5FEB\u5230\u4E86"][u],3.2,u===4?"#FFF2D6":"#34345A")),!On.t0&&D.d>28&&(On.t0=1,ce.caption("","\u98DE\u8FC7\u7684\u5730\u65B9\uFF0C\u4F1A\u88AB\u753B\u4E0A\u989C\u8272",3)),!On.t1&&D.d>58&&(On.t1=1,ce.caption("","\u9760\u8FD1\u5C0F\u5C0F\u7684\u65C5\u884C\u8005\uFF0C\u4FE1\u4F1A\u81EA\u5DF1\u843D\u4E0B",3.4)),D.d>=qu&&zp()}let e=(Ue.y0+Ue.y1)/2;if(Zt.set(D.x,D.y,-D.d-(D.y-e)*.55*Ue.top),D.state==="ending"&&Dy(n),D.state!=="globe"){Be.position.copy(Zt);let o=D.fall>0?D.t*9:-D.vx*.085,l=D.fall>0?-.6:D.vy*.05;Be.rotation.set(l,-D.vx*.03,o,"YXZ"),D.invul>0&&D.state==="play"?Be.visible=(D.t*10|0)%2===0||D.invul<.3:Be.visible=!0;let c=D.d>735&&D.d<1092||D.d>1505;_o.shadow.visible=c&&D.state!=="globe",_o.shadow.material.uniforms.uTintS.value.set(D.d>1400?"#9AA6D8":"#DDB295")}let i=9;if(D.state==="play"&&!D.paused){i=Ay(Zt),Bp=Zt.z;for(let o of _e.trav){if(o.done)continue;let l=So(o);Math.abs(l.z-Zt.z)<1.6&&Math.hypot(l.x-Zt.x,l.y+.8-Zt.y)<4.8&&Op(o)}for(let o of _e.pick)if(!o.got&&Math.abs(-o.d-Zt.z)<1.2&&Math.hypot(o.x-Zt.x,o.y-Zt.y)<1.5){o.got=1,o.mesh.visible=!1,D.rev||(D.env=Math.min(3,D.env+1),D.env>=3&&(D.rev=1)),ce.env(D.env,D.rev),Ne.pickup(D.env),ic(o.x,o.y,-o.d,14,2);let[l,c]=Ao(new P.Vector3(o.x,o.y,-o.d));ce.pop(D.rev&&D.env>=3?"\u6512\u591F\u4E09\u5C01 \xB7 \u591A\u4E00\u6B21\u590D\u6D3B":"\u62FE\u5230\u4FE1\u5C01 "+D.env+"/3",l,c-40,{col:"#C8962C",size:14})}}if(D.state==="play"||D.state==="title"||D.state==="ending"){D.paintBoost=Math.max(0,(D.paintBoost||0)-n*.8);let o=Math.max(D.paintBoost||0,Math.max(0,1-i/2.2)),l=.62+.38*o,c=2.3*(1+.55*o)*(1+Ue.top*.25);if(D.state!=="title"||D.t>.1){$s(Zt.x,Zt.z,c,l);let u=D.vx*.25;$s(Zt.x+u*1.5,Zt.z-5,c*1.15,l*.9),$s(Zt.x+u*3,Zt.z-10,c*1.35,l*.78),$s(Zt.x+u*4.5,Zt.z-16,c*1.5,l*.66),$l.unshift([Zt.x,Zt.z,l,c]),$l.length>80&&$l.pop();for(let[h,f]of[[20,1.7],[45,2.3],[75,2.7]]){let d=$l[h];d&&$s(d[0],d[1],d[3]*f,d[2]*(1-h/220))}}}for(let o=fo.length-1;o>=0;o--){let l=fo[o];l.t+=n;let c=1-Math.pow(1-Math.min(1,l.t/1.4),3);$s(l.x,l.z,1+13*c,1),l.t>1.5&&fo.splice(o,1)}my();for(let o of _e.trav){if(!o.done)continue;o.t+=n;let l=Math.floor(o.t/.26)%2;o.idle.visible=!1,o.w1.visible=l===0,o.w2.visible=l===1,o.root.position.y=o.root.userData.y0+Math.max(0,Math.sin(Math.min(o.t,1.2)*Math.PI/.6))*.18*(o.t<1.2?1:0)}for(let o=po.length-1;o>=0;o--){let l=po[o];l.t+=n/.85;let c=Math.min(1,l.t),u=c*c*(3-2*c);l.m.position.lerpVectors(l.a,l.b,u),l.m.position.y+=Math.sin(c*Math.PI)*1.2,l.m.rotation.set(Math.sin(D.t*9)*.4,D.t*3,Math.cos(D.t*7)*.3),c>=1&&(Ry(l),po.splice(o,1))}for(let o of _e.pick)o.got||(o.mesh.position.set(o.x,o.y+Math.sin(D.t*2+o.d)*.15,-o.d),o.mesh.rotation.set(Math.PI/2-.25-Ue.top*1.1,Math.sin(D.t*1.3+o.d)*.5,Math.sin(D.t*1.7+o.d)*.15));for(let o of _e.anim)if(o.t=(o.t||0)+n,o.k==="aircraft"){let l=o.d0+Math.max(0,D.d-360)*.72;o.o.position.set(o.x+Math.sin(D.t*.3)*1.2,o.y+Math.sin(D.t*.8)*.3,-l),o.o.rotation.set(0,0,Math.sin(D.t*.6)*.08)}else if(o.k==="whale")o.o.position.copy(o.base),o.o.position.z+=o.t*o.v*0+Math.sin(D.t*.2+o.ph)*3,o.o.position.y+=Math.sin(D.t*.35+o.ph)*1.2,o.o.rotation.set(Math.sin(D.t*.35+o.ph)*.06,o.ry,Math.sin(D.t*.25)*.05);else if(o.k==="cross"){let l=Math.max(-1,Math.min(1.4,(D.d-(o.d-60))/70));o.o.position.set(26-l*40,o.y+Math.sin(D.t*.5)*.3,-o.d),o.o.rotation.set(0,-Math.PI/2+.25,Math.sin(D.t*.5)*.06)}else if(o.k==="carry"){let l=o.d0+Math.max(0,D.d-1120)*.2;o.o.position.set(o.x,o.y+Math.sin(D.t*.7)*.15,-l),o.o.rotation.set(Math.sin(D.t*.7)*.04,Math.PI,0)}let s=0,r=(o,l,c,u)=>{s>=Ql||(co[s*3]=o,co[s*3+1]=l,co[s*3+2]=c,Tp[s]=u,s++)};if(D.state==="play"||D.state==="title")for(let o of _e.trav){if(o.done)continue;let l=So(o);l.z>Zt.z+2||l.z<Zt.z-130||r(l.x,l.y+1.75+Math.sin(D.t*3+o.i)*.1,l.z,.7+.25*Math.sin(D.t*4+o.i))}for(let o of _e.pick)!o.got&&Math.abs(-o.d-Zt.z)<120&&r(o.x,o.y+Math.sin(D.t*2+o.d)*.15,-o.d,.9);for(let o=mo.length-1;o>=0;o--){let l=mo[o];if(l.l-=n,l.l<=0){mo.splice(o,1);continue}l.x+=l.vx*n,l.y+=l.vy*n,l.z+=l.vz*n,l.vy-=2*n,r(l.x,l.y,l.z,l.s*Math.min(1,l.l*2))}D.state==="ending"&&_e.towerTop&&r(_e.towerTop.x,_e.towerTop.y,_e.towerTop.z,4+Math.sin(D.t*2)*.5);for(let o=s;o<Ql;o++)co[o*3+1]=-9999;yo.attributes.position.needsUpdate=!0,yo.attributes.sz.needsUpdate=!0;let a=Math.max(0,Math.min(1,(D.spMul-1.08)*3))*(D.state==="play"?1:0);if(Pp.opacity=a*.4,a>0){let o=hp*D.spMul;for(let l=0;l<dh;l++){let c=Rp[l];c.z+=o*n*1.4,c.z>-.5&&(c.z-=34,c.a=Math.random()*6.28,c.r=1.3+Math.random()*3);let u=Zt.x+Math.cos(c.a)*c.r,h=Zt.y+Math.sin(c.a)*c.r*.7,f=Zt.z+c.z,d=Math.min(-c.z-.2,c.l*(1.5+o*.12));Cp.set([u,h,f,u,h,f+Math.max(0,d)],l*6)}fh.attributes.position.needsUpdate=!0}if(D.state!=="globe"){let o=Lp.set(0,0,-1).applyEuler(Be.rotation);xo.copy(Ee.position).sub(Be.position);let l=o.clone().cross(xo).normalize();pp.set(0,-.02,.62).applyEuler(Be.rotation).add(Be.position),Ks.push(pp,l)}if(D.state!=="ending"&&D.state!=="globe"){let o=Ue.top,l=o*o*(3-2*o),c=Zt.x*.55,u=new P.Vector3(c,Zt.y+1.25,Zt.z+5.4),h=new P.Vector3(Zt.x*.75,Zt.y+.3,Zt.z-9),f=-D.d,d=new P.Vector3(Zt.x*.45,16.5,f+8.2),m=new P.Vector3(Zt.x*.62,0,f-2.6),y=u.lerp(d,l),g=h.lerp(m,l),p=D.state==="title"||lh?1:Math.min(1,n*7);lh=0,bo.lerp(y,p),wo.lerp(g,p),Js+=(60+-14*l-Js)*Math.min(1,n*4),Ee.position.copy(bo),D.shake>0&&Ee.position.add(xo.set((Math.random()-.5)*D.shake,(Math.random()-.5)*D.shake,0)),Ee.lookAt(wo),Ee.fov=Js}if(ch.material.uniforms.uO.value.set(Ee.position.x,Ee.position.y-8,Ee.position.z+6),_e.stars.position.copy(Ee.position),_e.sky.position.copy(Ee.position),_e.moon.position.set(Ee.position.x+230,Ee.position.y+260,Ee.position.z-640),_e.moon.lookAt(Ee.position),Ne.tick(D.spMul,t),t>.5&&!On["v"+(D.d>1200?2:1)]&&(On["v"+(D.d>1200?2:1)]=1,Ne.cloud()),ss>=0&&(tc-=n),D.state==="play"){let o=Zu(D.d),l=Xe[o];!Eo[o]&&D.d>(l.d0+l.d1)/2+60&&ss<0&&(ss=o,tc=0)}}var $l=[];function Iy(n){let t=0,e=(Ue.y0+Ue.y1)/2-.3,i=_e.trav.filter(s=>!s.done).map(s=>({t:s,p:So(s).clone()})).filter(s=>s.p.z<Zt.z+1&&s.p.z>Zt.z-46).sort((s,r)=>r.p.z-s.p.z)[0];i&&(t=i.p.x*.62,e=Math.max(Ue.y0+.2,i.p.y+1.6));for(let s=0;s<3;s++)for(let r of _e.obst){let a=Up(r);if(a>Zt.z||a<Zt.z-16)continue;if(Np(r,t,e,a)-Kl<.45)if(r.t==="seg")e=r.y-r.sag-.9>Ue.y0+.1?r.y-r.sag-1:r.y+.9;else if(r.t==="box")e=Math.max(e,r.y1+.8);else{let l=r.ref?(r.ref.getWorldPosition(Li),Li.x):r.x,c=r.r||1,u=t>=l?1:-1;t=l+u*(c+Kl+.55),Math.abs(t)>6.8&&(t=l-u*(c+Kl+.55))}}D.tx+=(t-D.tx)*Math.min(1,n*3),D.ty+=(e-D.ty)*Math.min(1,n*3)}var es=0;function zp(){D.state="ending",D.e=0,es=0,Ne.ending(),ce.hud(!1),ce.caption("\u5341\u4E8C\u70B9","\u5E73\u5B89\u591C\u7684\u949F\u58F0\u54CD\u4E86",4,"#FFF2D6"),ns.copy(Zt),Fy.copy(bo),Ly.copy(wo)}var ns=new P.Vector3,Fy=new P.Vector3,Ly=new P.Vector3,vo=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function Dy(n){D.e+=n;let t=D.e,e=_e.towerTop.clone().add(xo.set(0,1.2,3)),i=Math.min(1,t/6),s=vo(i);if(D.d=-(ns.z+(e.z-ns.z)*s),D.x=ns.x+(e.x-ns.x)*s,D.y=ns.y+(e.y-ns.y)*s+Math.sin(i*Math.PI)*2,t>6){let p=(t-6)*.9;D.x=e.x+Math.sin(p)*2.2,D.y=e.y+Math.sin(p*1.3)*.3,D.d=-(e.z+Math.cos(p)*2.2-2.2)}Zt.set(D.x,D.y,-D.d),D.vx=0,D.vy=0;let r=1.2+es*.78;if(es<12&&t>r){Ne.bell(es),es++,Ft.uLitAll.value=es/12;let p=ju[es%ju.length];p.t=0,p.m.visible=!0}for(let p of ju){if(!p.m.visible)continue;p.t+=n;let _=2+p.t*26;p.m.scale.setScalar(_),p.m.position.set(0,8.4,-Ri),p.m.lookAt(Ee.position),p.m.material.uniforms.uA.value=Math.max(0,1-p.t/1.6)*.8,p.t>1.6&&(p.m.visible=!1)}let a=new P.Vector3(Zt.x*.5,Zt.y+1.4,Zt.z+6),o=new P.Vector3(Zt.x,Zt.y+.2,Zt.z-8),l=new P.Vector3(0,46,-Ri+64),c=new P.Vector3(0,0,-Ri+4),u=new P.Vector3(0,120,-Ri+70),h=new P.Vector3(0,0,-Ri-6),f=vo(Math.max(0,Math.min(1,(t-3.2)/5.5))),d=vo(Math.max(0,Math.min(1,(t-7.8)/4.2))),m=a.clone().lerp(l,f).lerp(u,d),y=o.clone().lerp(c,f).lerp(h,d),g=t<.1?0:Math.min(1,n*4);bo.lerp(m,t<1?Math.min(1,n*2):g),wo.lerp(y,t<1?Math.min(1,n*2):g),Ee.position.copy(bo),Ee.lookAt(wo),Js+=(52-Js)*Math.min(1,n*2),Ee.fov=Js;{let p=Math.max(f,0);Ft.uFogNear.value=26+p*150+d*120,Ft.uFogFar.value=190+p*380+d*300}t>4.5&&!On.e1&&(On.e1=1,ce.caption("\u5168\u9547\u7684\u706F\u90FD\u4EAE\u4E86","",3,"#FFF2D6")),t>=12.4&&kp()}var lo=null;function kp(){let n=Kt.getDrawingBufferSize(new P.Vector2);(!ts||ts.width!==n.x)&&(ts&&ts.dispose(),ts=new P.WebGLRenderTarget(n.x,n.y,{type:mp?P.HalfFloatType:P.UnsignedByteType}),lo&&lo.dispose(),lo=new P.WebGLRenderTarget(n.x,n.y)),Kt.setRenderTarget(ts),_e.lod(-Ee.position.z),Kt.render(zn,Ee),Kt.setRenderTarget(null),Zn.uniforms.tD.value=is.texture,Kt.setRenderTarget(lo),Kt.render(uh,Ap),Kt.setRenderTarget(null),Bn.cap.value=ts.texture,Zn.uniforms.tF.value=lo.texture,D.state="globe",D.g=0,Be.visible=!1,Ks.mesh.visible=!1,ce.caption("","",.1)}function Ny(n){D.g+=n;let t=D.g,e=Bn.globeCenter,i=Bn.camera,s=vo(Math.min(1,t/6.5)),r=3.25,o=r+(12.5-r)*s;i.position.set(e.x,e.y+0+s*1.6,e.z+o),i.lookAt(e.x,e.y-s*2.3,e.z),i.fov=40,i.aspect=Ft.uRes.value.x/Ft.uRes.value.y,i.updateProjectionMatrix(),i.updateMatrixWorld();let l=e.clone().project(i),c=Ft.uRes.value;Bn.center.value.set((l.x*.5+.5)*c.x,(l.y*.5+.5)*c.y);let u=e.clone().add(new P.Vector3().setFromMatrixColumn(i.matrixWorld,0).multiplyScalar(Bn.RAD)).project(i);if(Bn.rad.value=Math.abs(u.x-l.x)*.5*c.x,Bn.res.value.copy(c),Zn.uniforms.uFz.value=Math.max(0,1-t/.9),t>6.2&&!ce.pcShown()&&!D.pcDone&&(D.pcDone=1,D.pcWant=1),D.zoomIn!=null){D.zoomIn+=n;let h=vo(Math.min(1,D.zoomIn/1.3));i.position.lerp(e.clone().add(xo.set(0,0,2.2)),h),i.lookAt(e),i.updateMatrixWorld(),Zn.uniforms.uFlash.value=Math.max(0,(D.zoomIn-.8)/.5),D.zoomIn>1.35&&(D.zoomIn=null,D.pcDone=0,Zn.uniforms.uFlash.value=0,Ks.mesh.visible=!0,To(),ce.flash(1,"#FFF8EC",.01),setTimeout(()=>ce.flash(0,"#FFF8EC",.9),60))}}function Uy(){let n=document.createElement("canvas");n.width=Tn.width,n.height=Tn.height,n.getContext("2d").drawImage(Tn,0,0),Ip=n;let t=new Date,e=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0"),i=up(n,Eo.map(s=>s||null),D.n,e);D.pcURL=i.toDataURL("image/jpeg",.92),ce.postcard(D.pcURL)}function By(){if(D.pcURL)try{let n=document.createElement("a");n.href=D.pcURL,n.download="\u6211\u7684\u5E73\u5B89\u591C.jpg",document.body.appendChild(n),n.click(),n.remove()}catch{}}function Gp(){D.state!=="globe"||D.zoomIn!=null||(ce.postcard(null),D.zoomIn=0,Ne.init())}function Oy(){let n=Kt.getDrawingBufferSize(new P.Vector2);(!is||Qu!==n.x||th!==n.y)&&(is&&is.dispose(),is=new P.WebGLRenderTarget(n.x,n.y,{type:mp?P.HalfFloatType:P.UnsignedByteType,samples:4,stencilBuffer:!0,depthBuffer:!0}),Qu=n.x,th=n.y),Ft.uRes.value.set(n.x,n.y)}function zy(){Oy();let n=Kt.autoClear;if(Kt.autoClear=!0,Kt.setRenderTarget(is),Kt.setClearColor(16777215,1),Kt.clear(!0,!0,!0),D.state==="globe"){let t=Ft.uPaintOn.value;Ft.uPaintOn.value=0;let e=Ft.uL.value.clone(),i=Ft.uTint.value.clone(),s=Ft.uFogCol.value.clone(),r=Ft.uFogNear.value,a=Ft.uFogFar.value;Ft.uL.value.set(-.6,.55,.6).normalize(),Ft.uTint.value.set("#9C9AD8"),Ft.uFogNear.value=200,Ft.uFogFar.value=400,Kt.render(Bn.scene,Bn.camera),Ft.uPaintOn.value=t,Ft.uL.value.copy(e),Ft.uTint.value.copy(i),Ft.uFogCol.value.copy(s),Ft.uFogNear.value=r,Ft.uFogFar.value=a}else Ee.aspect=Qu/th,Ee.far=D.state==="ending"?2e3:Ft.uFogFar.value+50,Ee.updateProjectionMatrix(),_e.lod(-Ee.position.z),Kt.render(zn,Ee);Kt.setRenderTarget(null),Zn.uniforms.tD.value=is.texture,Kt.render(uh,Ap),Kt.autoClear=n}function Vp(){Kt.setSize(window.innerWidth,window.innerHeight,!1),Tn.style.width="100%",Tn.style.height="100%"}window.addEventListener("resize",Vp);Vp();function Hp(n){requestAnimationFrame(Hp);let t=Math.min(.05,(n-oh)/1e3);oh=n,t<=0&&(t=1/60);let e=performance.now();Kt.info.reset(),D.paused||(D.state==="globe"?(D.t+=t,Ft.uTime.value=D.t,ce.tick(t),Ny(t)):Py(t));let i=ss>=0&&tc<=0&&D.state==="play";(!window.__NORENDER||i||D.pcWant||D.state==="globe"&&D.g<.1)&&zy(),i&&(My(ss),ss=-1),D.pcWant&&(D.pcWant=0,Uy()),jl++,ah+=performance.now()-e}bp();ce.title(!0);requestAnimationFrame(Hp);window.__G={S:D,W:_e,renderer:Kt,camera:Ee,A:Ne,UI:ce,scene:zn,THREE:P,start(){Ne.init(),To()},jump(n){D.d=n,D.cp=n,D.invul=0,Ks.reset(),Dp(n),lh=1},auto(n=!0){D.auto=n},info(){let n=Kt.info;return{calls:n.render.calls,tris:n.render.triangles,geos:n.memory.geometries,tex:n.memory.textures,progs:(n.programs||[]).length}},perf(){let n={avgMs:ah/Math.max(1,jl),frames:jl};return ah=0,jl=0,n},end(){D.d=qu,zp()},globe(){kp()},deliverAll(n){for(let t of _e.trav)!t.done&&(n==null||t.seg===n)&&Op(t)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
